import React, { useContext, useEffect, useState } from 'react';
import { ApiContext } from '../ApiContext/ApiContext';
import type { ChatbotMessageEntry, ChatEntry } from '../../Types/Chatbot/types';
import { useNavigate, useParams } from 'react-router';

interface ChatbotContextType {
  pinChat: (id: number) => Promise<void>
  deleteChat: (id: number) => Promise<void>
  renameChat: (id: number, name: string) => Promise<void>

  chats: ChatEntry[];
  chatHistory: ChatbotMessageEntry[];
  disableTextInput: boolean;
  chatId: number;
  contextEnabled: boolean

  setChatId: React.Dispatch<React.SetStateAction<number>>;
  setChatHistory: React.Dispatch<React.SetStateAction<ChatbotMessageEntry[]>>;
  fetchChats: () => Promise<void>;
  sendToMiddleware: (prompt: string, images: string[]) => Promise<void>;
  toggleContext: () => Promise<boolean>,
  disableContext: () => void
}

const defaultState: ChatbotContextType = {
  pinChat: async () => { },
  deleteChat: async () => { },
  renameChat: async () => { },

  chats: [],
  chatHistory: [],
  disableTextInput: false,
  chatId: -1,
  contextEnabled: false,

  setChatId: () => { },
  setChatHistory: () => { },
  fetchChats: async () => { },
  sendToMiddleware: async () => { },
  toggleContext: async () => false,
  disableContext: () => {}
};

export const ChatbotContext = React.createContext<ChatbotContextType>(defaultState);


export const ChatbotProvider = ({ children }: { children: React.ReactNode }) => {

  const { chatId: urlChatId } = useParams();
  const USE_CLAUDE = false;
  const [chatHistory, setChatHistory] = useState<ChatbotMessageEntry[]>([])
  const [disableTextInput, setDisableTextInput] = useState<boolean>(false)
  const [chatId, setChatId] = useState<number>(Number(urlChatId) || -1)
  const [contextEnabled, setContextEnabled] = useState<boolean>(false)
  const [chats, setChats] = useState<ChatEntry[]>([])

  const { apiFetch } = useContext(ApiContext);
  const navigate = useNavigate()

  const fetchChats = async () => {
    try {
      const res = await apiFetch(`/chat/chats`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        credentials: "include"
      });
      setChats(res);
      console.log(res)

    } catch (error) {
      console.error("Błąd podczas pobierania czatów:", error);
    }
  };

  async function sendToMiddleware(prompt: string, images: string[]) {
    if (prompt == "") {
      return
    }
    setDisableTextInput(true)
    setChatHistory(prevHistory => [
      ...prevHistory,
      { role: "user", content: prompt, images: images.join("|") },
      { role: "system", content: "", images: "" }
    ]);
    const response = await apiFetch(`/chat/${chatId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: prompt, images: images, context: contextEnabled, modelId: USE_CLAUDE ? "claude-sonnet-4-6" : "llama" }),
      credentials: "include"
    }, false);
    const newChatIdHeader = response.headers.get('X-Chat-ID');

    if (newChatIdHeader && chatId === -1) {
      const realId = Number(newChatIdHeader);
      setChatId(realId);
      window.history.replaceState(null, '', `/chatbot/${realId}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value);

      const lines = chunk.split('\n');
      for (const line of lines) {
        if (line.startsWith('data: ') && !line.includes('[DONE]')) {
          const jsonStr = line.replace('data: ', '');
          const parsed = JSON.parse(jsonStr);

          const token = parsed.choices[0]?.delta?.content || '';

          setChatHistory(prev => {
            const newHistory = [...prev];
            const lastIndex = newHistory.length - 1;

            newHistory[lastIndex] = {
              ...newHistory[lastIndex],
              content: newHistory[lastIndex].content + token
            };

            return newHistory;
          });
        }
      }
    }
    setDisableTextInput(false)

    setTimeout(() => {
      fetchChats();
    }, 2000);
  }


  const toggleContext = async () => {
    const nextVal = !contextEnabled;
    setContextEnabled(nextVal);
    if (chatId == -1) return true
    try {
      await apiFetch(`/chat/${chatId}/toggleContext`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ toggled: nextVal })
      })
      setChats(prev => prev.map(c => c.id === chatId ? { ...c, usingContext: Number(nextVal) } : c));
      return true;
    } catch (error) {
      console.error("Nie udało się przełączyć kontekstu czatu:", error);
      setContextEnabled(!nextVal);
      return false;
    }
  }

  const disableContext = () => {
    setContextEnabled(false)
  }

  const pinChat = async (id: number) => {
    try {
      await apiFetch(`/chat/${id}/pin`, {
        method: "PATCH",
        credentials: "include"
      })
    } catch (error) {
      console.error("Nie udało się przypiac czatu:", error);
    }
    setChats(prev => prev.map(c => c.id === id ? { ...c, pinned: Number(!c.pinned) } : c))
    return
  };

  const deleteChat = async (id: number) => {
    try {
      await apiFetch(`/chat/${id}`, {
        method: "DELETE",
        credentials: "include"
      });
      if (id == chatId) {
        navigate(`/chatbot/-1`)
      }
      setChats(prev => prev.filter(c => c.id !== id));
    } catch (error) {
      console.error("Nie udało się usunąć czatu:", error);
    }
    return
  };

  const renameChat = async (id: number, newName: string) => {
    if (!newName.trim()) return;


    try {
      await apiFetch(`/chat/${id}`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ title: newName })
      });
      setChats(prev => prev.map(c => c.id === id ? { ...c, title: newName } : c));
    } catch (error) {
      console.error("Nie udało się zmienić nazwy czatu:", error);
    }
    return
  };

  useEffect(() => {
    const parsedId = Number(urlChatId) || -1;
    setChatId(parsedId);

    if (parsedId === -1) {
      setChatHistory([]);
      setContextEnabled(false);
    } else {
      const fetchChatHistory = async () => {
        try {
          const res = await apiFetch(`/chat/${parsedId}/history`, {
            credentials: "include"
          });
          setChatHistory(res);
        } catch (error) {
          console.error("Błąd pobierania historii:", error);
        }
      };
      fetchChatHistory();
    }
  }, [urlChatId]);

  useEffect(() => {
    if (chatId === -1) return;
    const currentChat = chats.find(c => c.id === chatId);
    if (currentChat) {
      setContextEnabled(Boolean(currentChat.usingContext));
    }
  }, [chatId, chats]);

  useEffect(() => {
    fetchChats();
  }, [])

  return (
    <ChatbotContext.Provider value={{
      pinChat,
      deleteChat,
      renameChat,
      chats,
      chatHistory,
      disableTextInput,
      chatId,
      contextEnabled,
      setChatHistory,
      setChatId,
      fetchChats,
      sendToMiddleware,
      toggleContext,
      disableContext
    }}>
      {children}
    </ChatbotContext.Provider>
  );
};
