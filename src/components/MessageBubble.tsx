import React from 'react';
import { Box, Paper, Typography } from '@mui/material';
import { Message } from '../types/message';

// message
export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user';

  return (
    <Box display='flex' justifyContent={isUser ? 'flex-end' : 'flex-start'} mb={1}>
      <Paper sx={{ px: 2, py: 1, maxWidth: '75%', bgcolor: isUser ? 'primary.main' : 'common.white', color: isUser ? 'white' : 'black', borderRadius: 2 }}>
        <Typography variant='body2'>{message.text}</Typography>
      </Paper>
    </Box>
  );
}