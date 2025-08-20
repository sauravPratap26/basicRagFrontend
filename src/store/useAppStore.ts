import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export interface UploadedFile {
  id: string;
  name: string;
  type: 'pdf' | 'csv' | 'text' | 'website';
  uploadDate: Date;
  size?: number;
  url?: string; // for website uploads
}

interface AppState {
  // Collection state
  collectionName: string | null;
  setCollectionName: (name: string) => void;
  
  // Messages state
  messages: ChatMessage[];
  messageCount: number;
  addMessage: (text: string, isUser: boolean) => void;
  clearMessages: () => void;
  
  // Upload state
  uploadedFiles: UploadedFile[];
  addUploadedFile: (file: UploadedFile) => void;
  
  // UI state
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  
  // Reset all state
  resetApp: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Collection state
      collectionName: null,
      setCollectionName: (name: string) => set({ collectionName: name }),
      
      // Messages state
      messages: [],
      messageCount: 0,
      addMessage: (text: string, isUser: boolean) => {
        const currentCount = get().messageCount;
        if (isUser && currentCount >= 10) {
          return; // Don't add more user messages if limit reached
        }
        
        const newMessage: ChatMessage = {
          id: Date.now().toString(),
          text,
          isUser,
          timestamp: new Date(),
        };
        
        set(state => ({
          messages: [...state.messages, newMessage],
          messageCount: isUser ? state.messageCount + 1 : state.messageCount,
        }));
      },
      clearMessages: () => set({ messages: [], messageCount: 0 }),
      
      // Upload state
      uploadedFiles: [],
      addUploadedFile: (file: UploadedFile) => {
        set(state => ({
          uploadedFiles: [...state.uploadedFiles, file]
        }));
      },
      
      // UI state
      isLoading: false,
      setIsLoading: (loading: boolean) => set({ isLoading: loading }),
      
      // Reset all state
      resetApp: () => set({
        collectionName: null,
        messages: [],
        messageCount: 0,
        uploadedFiles: [],
        isLoading: false,
      }),
    }),
    {
      name: 'app-storage',
      partialize: (state) => ({
        collectionName: state.collectionName,
        messages: state.messages,
        messageCount: state.messageCount,
        uploadedFiles: state.uploadedFiles,
      }),
    }
  )
);