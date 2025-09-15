const express = require('express');
const { body, validationResult } = require('express-validator');
const prisma = require('../prisma');

const router = express.Router();

// Validation middleware for creating polls
const validatePoll = [
  body('question')
    .trim()
    .isLength({ min: 5, max: 500 })
    .withMessage('Question must be between 5 and 500 characters'),
  body('userId')
    .isInt({ min: 1 })
    .withMessage('Valid user ID is required'),
  body('options')
    .isArray({ min: 2, max: 10 })
    .withMessage('Poll must have between 2 and 10 options'),
  body('options.*')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Each option must be between 1 and 200 characters')
];

/**
 * POST /polls
 * Create a new poll with options
 */
router.post('/', validatePoll, async (req, res, next) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { question, userId, options, isPublished = false } = req.body;

    // Verify user exists
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user) {
      return res.status(404).json({
        error: 'User not found'
      });
    }

    // Create poll with options in a transaction
    const poll = await prisma.$transaction(async (tx) => {
      // Create the poll
      const newPoll = await tx.poll.create({
        data: {
          question,
          userId,
          isPublished
        }
      });

      // Create poll options
      const pollOptions = await Promise.all(
        options.map(optionText =>
          tx.pollOption.create({
            data: {
              text: optionText,
              pollId: newPoll.id
            }
          })
        )
      );

      return {
        ...newPoll,
        options: pollOptions
      };
    });

    res.status(201).json({
      message: 'Poll created successfully',
      poll
    });

  } catch (error) {
    next(error);
  }
});

/**
 * GET /polls/:id
 * Get poll by ID with options and vote counts
 */
router.get('/:id', async (req, res, next) => {
  try {
    const pollId = parseInt(req.params.id);

    if (isNaN(pollId)) {
      return res.status(400).json({
        error: 'Invalid poll ID'
      });
    }

    const poll = await prisma.poll.findUnique({
      where: { id: pollId },
      include: {
        user: {
          select: {
            id: true,
            name: true
          }
        },
        options: {
          include: {
            _count: {
              select: {
                votes: true
              }
            }
          }
        },
        _count: {
          select: {
            votes: true
          }
        }
      }
    });

    if (!poll) {
      return res.status(404).json({
        error: 'Poll not found'
      });
    }

    // Format the response with vote counts
    const formattedPoll = {
      id: poll.id,
      question: poll.question,
      isPublished: poll.isPublished,
      createdAt: poll.createdAt,
      updatedAt: poll.updatedAt,
      user: poll.user,
      totalVotes: poll._count.votes,
      options: poll.options.map(option => ({
        id: option.id,
        text: option.text,
        voteCount: option._count.votes
      }))
    };

    res.json({ poll: formattedPoll });

  } catch (error) {
    next(error);
  }
});

/**
 * GET /polls
 * Get all published polls
 */
router.get('/', async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const polls = await prisma.poll.findMany({
      where: { isPublished: true },
      include: {
        user: {
          select: {
            id: true,
            name: true
          }
        },
        _count: {
          select: {
            votes: true,
            options: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: parseInt(limit)
    });

    const totalPolls = await prisma.poll.count({
      where: { isPublished: true }
    });

    res.json({
      polls,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: totalPolls,
        pages: Math.ceil(totalPolls / parseInt(limit))
      }
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
