import React from 'react';
import { Box, List, ListItemButton, ListItemAvatar, Avatar, ListItemText, Divider, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import HomeIcon from '@mui/icons-material/Home';
import { useChatStore } from '../store/useChatStore';

export default function Sidebar() {
  const { chats, createChat, setCurrentChat, currentChatId } = useChatStore();

  return (
    <Box sx={{ width: 260, bgcolor: 'white', borderRight: '1px solid rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', p: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Avatar sx={{ bgcolor: 'primary.main' }}>N</Avatar>
          <strong>Frontend</strong>
        </Box>
        <Button variant='contained' size='small' startIcon={<AddIcon />} onClick={() => createChat()}>
          New
        </Button>
      </Box>
      <Divider sx={{ mb: 1 }} />
      <List sx={{ overflowY: 'auto', flex: 1 }}>
        <ListItemButton onClick={() => setCurrentChat('welcome')} selected={currentChatId === 'welcome'}>
          <ListItemAvatar><Avatar><HomeIcon /></Avatar></ListItemAvatar>
          <ListItemText primary='Home' secondary='Overview' />
        </ListItemButton>
        {chats.map(chat => (
          <ListItemButton key={chat.id} onClick={() => setCurrentChat(chat.id)} selected={currentChatId === chat.id}>
            <ListItemAvatar><Avatar>{chat.title.charAt(0)}</Avatar></ListItemAvatar>
            <ListItemText primary={chat.title} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}