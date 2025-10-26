import React, { useState } from 'react';
import { Box, TextField, IconButton, Paper } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import { useChatStore } from '../store/useChatStore';

// input box
export default function ChatInput() {
  const [value, setValue] = useState('');
  const sendMessage = useChatStore(s => s.sendMessage);
  const onSend = () => { if (!value.trim()) return; sendMessage(value.trim()); setValue(''); };

  return (
    <Paper sx={{ p: 1 }}>
      <Box display='flex' gap={1} alignItems='center'>
        <IconButton size='small'><AttachFileIcon /></IconButton>
        <TextField fullWidth size='small' placeholder='Type a message...' value={value} onChange={e => setValue(e.target.value)} onKeyDown={e => e.key === 'Enter' && onSend()} />
        <IconButton color='primary' onClick={onSend}><SendIcon /></IconButton>
      </Box>
    </Paper>
  );
}