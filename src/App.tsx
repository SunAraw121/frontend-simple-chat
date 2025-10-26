import React from 'react';
import Sidebar from './components/Sidebar';
import NewChat from './pages/NewChat';
import ActiveChat from './pages/ActiveChat';
import { Box } from '@mui/material';
import { useChatStore } from './store/useChatStore';

// main screen
function AppContent() {
  const currentChatId = useChatStore(s => s.currentChatId);
  if (currentChatId === 'welcome') return <NewChat />;
  return <ActiveChat />;
}

// layout
export default function App() {
  return (
    <Box className='app-container'>
      <Sidebar />
      <Box sx={{ flex: 1, height: '100vh', overflow: 'auto' }}>
        <AppContent />
      </Box>
    </Box>
  );
}