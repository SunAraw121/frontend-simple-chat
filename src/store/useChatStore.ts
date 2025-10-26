import create from 'zustand';
import { Message } from '../types/message';
import { v4 as uuid } from 'uuid';

type Chat = { id: string; title: string; messages: Message[] }; // define chat 

type ChatState = {
  chats: Chat[];
  currentChatId?: string;
  createChat: (title?: string) => string;
  setCurrentChat: (id: string) => void;
  sendMessage: (text: string) => void;
};

export const useChatStore = create<ChatState>((set, get) => ({
  chats: [{
    id: 'welcome',
    title: 'Welcome',
    messages: [{ id: uuid(), role: 'assistant', text: 'Hi there! What do you want to learn today?', timestamp: Date.now() }]
  }],
  currentChatId: 'welcome',

  // new chat
  createChat: (title = 'New Chat') => {
    const id = uuid();
    const chat: Chat = { id, title, messages: [] };
    set(state => ({ chats: [chat, ...state.chats], currentChatId: id }));
    return id;
  },

  setCurrentChat: id => set({ currentChatId: id }),
  
  sendMessage: (text: string) => {
    const state = get();
    let sid = state.currentChatId;
    if (!sid) sid = get().createChat();
    const userMsg: Message = { id: uuid(), role: 'user', text, timestamp: Date.now() };
    set(s => ({ chats: s.chats.map(c => c.id === sid ? { ...c, messages: [...c.messages, userMsg] } : c) }));
    setTimeout(() => {
      const reply: Message = { id: uuid(), role: 'assistant', text: 'Thanks — got it. (This is a placeholder reply.)', timestamp: Date.now() };
      set(s => ({ chats: s.chats.map(c => c.id === sid ? { ...c, messages: [...c.messages, reply] } : c) }));
    }, 600);
  }
}));