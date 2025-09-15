const prisma = require('./prisma');

/**
 * Setup WebSocket handlers for real-time polling updates
 * @param {Server} io - Socket.IO server instance
 */
const setupWebSocket = (io) => {
  // Store the io instance for use in routes
  io.engine.on('connection_error', (err) => {
    console.error('WebSocket connection error:', err);
  });

  io.on('connection', (socket) => {
    console.log(`Client connected: ${socket.id}`);

    /**
     * Join a poll room to receive real-time updates
     * @param {Object} data - { pollId: number }
     */
    socket.on('join_poll', async (data) => {
      try {
        const { pollId } = data;

        if (!pollId || isNaN(parseInt(pollId))) {
          socket.emit('error', { message: 'Invalid poll ID' });
          return;
        }

        // Verify poll exists and is published
        const poll = await prisma.poll.findUnique({
          where: { id: parseInt(pollId) },
          select: { id: true, isPublished: true }
        });

        if (!poll) {
          socket.emit('error', { message: 'Poll not found' });
          return;
        }

        if (!poll.isPublished) {
          socket.emit('error', { message: 'Poll is not published' });
          return;
        }

        // Join the poll room
        const roomName = `poll_${pollId}`;
        socket.join(roomName);
        
        console.log(`Client ${socket.id} joined poll room: ${roomName}`);
        
        // Send confirmation
        socket.emit('joined_poll', { 
          pollId: parseInt(pollId),
          message: 'Successfully joined poll updates' 
        });

        // Send current poll data
        const currentPollData = await getPollData(parseInt(pollId));
        socket.emit('poll_data', currentPollData);

      } catch (error) {
        console.error('Error joining poll:', error);
        socket.emit('error', { message: 'Failed to join poll' });
      }
    });

    /**
     * Leave a poll room
     * @param {Object} data - { pollId: number }
     */
    socket.on('leave_poll', (data) => {
      try {
        const { pollId } = data;
        
        if (!pollId || isNaN(parseInt(pollId))) {
          socket.emit('error', { message: 'Invalid poll ID' });
          return;
        }

        const roomName = `poll_${pollId}`;
        socket.leave(roomName);
        
        console.log(`Client ${socket.id} left poll room: ${roomName}`);
        
        socket.emit('left_poll', { 
          pollId: parseInt(pollId),
          message: 'Successfully left poll updates' 
        });

      } catch (error) {
        console.error('Error leaving poll:', error);
        socket.emit('error', { message: 'Failed to leave poll' });
      }
    });

    /**
     * Handle client disconnect
     */
    socket.on('disconnect', (reason) => {
      console.log(`Client disconnected: ${socket.id}, reason: ${reason}`);
    });

    /**
     * Handle errors
     */
    socket.on('error', (error) => {
      console.error(`Socket error for client ${socket.id}:`, error);
    });
  });

  // Make io instance available to routes
  return io;
};

/**
 * Get formatted poll data with vote counts
 * @param {number} pollId - Poll ID
 * @returns {Object} Formatted poll data
 */
const getPollData = async (pollId) => {
  try {
    const poll = await prisma.poll.findUnique({
      where: { id: pollId },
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

    if (!poll) {
      return null;
    }

    return {
      id: poll.id,
      question: poll.question,
      isPublished: poll.isPublished,
      totalVotes: poll._count.votes,
      options: poll.options.map(option => ({
        id: option.id,
        text: option.text,
        voteCount: option._count.votes
      }))
    };
  } catch (error) {
    console.error('Error getting poll data:', error);
    return null;
  }
};

/**
 * Broadcast poll update to all clients in a poll room
 * @param {Server} io - Socket.IO server instance
 * @param {number} pollId - Poll ID
 * @param {Object} pollData - Updated poll data
 */
const broadcastPollUpdate = async (io, pollId, pollData) => {
  try {
    const roomName = `poll_${pollId}`;
    io.to(roomName).emit('poll_updated', {
      pollId,
      poll: pollData,
      timestamp: new Date().toISOString()
    });
    
    console.log(`Broadcasted poll update to room: ${roomName}`);
  } catch (error) {
    console.error('Error broadcasting poll update:', error);
  }
};

module.exports = {
  setupWebSocket,
  getPollData,
  broadcastPollUpdate
};
