const express = require('express');
const { body, validationResult } = require('express-validator');
const prisma = require('../prisma');

const router = express.Router();

// Validation middleware for casting votes
const validateVote = [
  body('userId')
    .isInt({ min: 1 })
    .withMessage('Valid user ID is required'),
  body('pollOptionId')
    .isInt({ min: 1 })
    .withMessage('Valid poll option ID is required')
];

/**
 * POST /votes
 * Cast a vote for a poll option
 */
router.post('/', validateVote, async (req, res, next) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { userId, pollOptionId } = req.body;

    // Verify user exists
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user) {
      return res.status(404).json({
        error: 'User not found'
      });
    }

    // Get poll option with poll information
    const pollOption = await prisma.pollOption.findUnique({
      where: { id: pollOptionId },
      include: {
        poll: {
          select: {
            id: true,
            isPublished: true
          }
        }
      }
    });

    if (!pollOption) {
      return res.status(404).json({
        error: 'Poll option not found'
      });
    }

    // Check if poll is published
    if (!pollOption.poll.isPublished) {
      return res.status(403).json({
        error: 'Cannot vote on unpublished poll'
      });
    }

    // Check if user has already voted on this poll
    const existingVote = await prisma.vote.findUnique({
      where: {
        userId_pollId: {
          userId,
          pollId: pollOption.poll.id
        }
      }
    });

    if (existingVote) {
      return res.status(409).json({
        error: 'User has already voted on this poll'
      });
    }

    // Create the vote
    const vote = await prisma.vote.create({
      data: {
        userId,
        pollOptionId,
        pollId: pollOption.poll.id
      },
      include: {
        pollOption: {
          select: {
            id: true,
            text: true
          }
        }
      }
    });

    // Get updated poll data with vote counts
    const updatedPoll = await prisma.poll.findUnique({
      where: { id: pollOption.poll.id },
      include: {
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

    // Format the response
    const pollData = {
      id: updatedPoll.id,
      question: updatedPoll.question,
      totalVotes: updatedPoll._count.votes,
      options: updatedPoll.options.map(option => ({
        id: option.id,
        text: option.text,
        voteCount: option._count.votes
      }))
    };

    res.status(201).json({
      message: 'Vote cast successfully',
      vote: {
        id: vote.id,
        userId: vote.userId,
        pollOption: vote.pollOption
      },
      poll: pollData
    });

    // Emit real-time update via WebSocket
    // This will be handled by the WebSocket middleware
    req.io = req.app.get('io');
    if (req.io) {
      req.io.to(`poll_${pollOption.poll.id}`).emit('poll_updated', {
        pollId: pollOption.poll.id,
        poll: pollData
      });
    }

  } catch (error) {
    next(error);
  }
});

/**
 * GET /votes/poll/:pollId
 * Get all votes for a specific poll
 */
router.get('/poll/:pollId', async (req, res, next) => {
  try {
    const pollId = parseInt(req.params.pollId);

    if (isNaN(pollId)) {
      return res.status(400).json({
        error: 'Invalid poll ID'
      });
    }

    const votes = await prisma.vote.findMany({
      where: { pollId },
      include: {
        user: {
          select: {
            id: true,
            name: true
          }
        },
        pollOption: {
          select: {
            id: true,
            text: true
          }
        }
      },
      orderBy: { id: 'desc' }
    });

    res.json({ votes });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
