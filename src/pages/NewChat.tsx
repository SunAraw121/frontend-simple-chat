import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import { useChatStore } from '../store/useChatStore';

export default function NewChat() {
  const createChat = useChatStore(s => s.createChat);
  const cards = [{ title: 'Ask about React', text: 'How do I use hooks?' }, { title: 'Styling tips', text: 'How to use MUI theme?' }, { title: 'Project plan', text: 'Help me create a task list' }];

  return (
    <Container sx={{ py: 3 }}>
      <Typography variant='h5' gutterBottom>What do you want to learn today?</Typography>
      <Grid container spacing={2}>
        {cards.map((c, i) => (
          <Grid item xs={12} sm={6} md={4} key={i}>
            <Card sx={{ cursor: 'pointer' }} onClick={() => createChat(c.title)}>
              <CardContent>
                <Typography variant='subtitle1'>{c.title}</Typography>
                <Typography variant='body2' sx={{ mt: 1 }}>{c.text}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}