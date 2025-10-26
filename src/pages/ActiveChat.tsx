import React, { useEffect, useRef } from 'react';
import { Box, Container, Paper, Typography } from '@mui/material';
import { useChatStore } from '../store/useChatStore';
import MessageBubble from '../components/MessageBubble';
import ChatInput from '../components/ChatInput';

export default function ActiveChat() {
  const { chats, currentChatId } = useChatStore();
  const chat = chats.find(c => c.id === currentChatId);
  const endRef = useRef<HTMLDivElement | null>(null);

    // scroll 
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [chat?.messages.length]);

    // no chat
  if (!chat) return <Container sx={{ py: 4 }}><Typography>Select or create a chat</Typography></Container>;

  return (
    <Container maxWidth={false} sx={{ display: 'flex', flexDirection: 'column', height: '100vh', py: 2 }}>
      <Paper sx={{ p: 2, mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant='h6'>{chat.title}</Typography>
        <Typography variant='caption' color='text.secondary'>{chat.messages.length} messages</Typography>
      </Paper>
      
      <Box sx={{ flex: 1, overflowY: 'auto', p: 2 }}>
        {chat.messages.map(m => <MessageBubble key={m.id} message={m} />)}
        <div ref={endRef} />
      </Box>
      <Box sx={{ mt: 2 }}><ChatInput /></Box>
    </Container>
  );
}