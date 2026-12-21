import React, { useContext, useEffect, useState } from 'react';
import IconButton from '../../Buttons/IconButton/IconButton';
import Icon from '../../IconComponent/IconProvider';
import ChatEntryComponent from '../ChatEntryComponent/ChatEntryComponent';
import { useNavigate } from 'react-router';
import type { ChatEntry } from '../../../Types/Chatbot/types';
import { ChatbotContext } from '../../../Contexts/ChatbotContext/ChatbotContext';

interface ChatbotSidebarProps {
}

const ChatbotSidebar: React.FC<ChatbotSidebarProps> = ({
}) => {
    const [sidebarFolded, setSidebarFolded] = useState<boolean>(false)
    const navigate = useNavigate()
    const [sortedChats, setSortedChats] = useState<ChatEntry[] | []>([])

    const { setChatHistory,disableContext, chatId, chats } = useContext(ChatbotContext)

    useEffect(() => {
        const _sortedChats = chats.sort((a, b) => Number(a.lastUpdate < b.lastUpdate))
        setSortedChats(_sortedChats)
    }, [chats])

    return (
        <>
            {sidebarFolded ?
                (
                    <div className='p-2 w-fit h-full'>
                        <IconButton icon='chevronRight' onClick={() => setSidebarFolded(false)} />
                    </div>

                ) : (
                    <div
                        className='min-w-[18%] h-full flex flex-col p-2 bg-secondary font-semibold overflow-visible'
                    >
                        <div className='flex flex-col gap-3'>
                            <div className='flex flex-row w-full h-fit items-center justify-around'>
                                <IconButton icon='logo' className='h-6! text-white' onClick={() => navigate("/home")} />
                                <div className='w-full' />
                                <IconButton icon='chevronLeft' onClick={() => setSidebarFolded(true)} className='h-6! w-6!' />
                            </div>
                            <button className='flex flex-row items-center gap-2 text-white' onClick={() => { navigate("/chatbot/-1"); setChatHistory([]); disableContext() }}>
                                <Icon icon='newChat' />
                                <text>New chat</text>
                            </button>
                            <button className='flex flex-row items-center gap-2 text-white'>
                                <Icon icon='recent' />
                                <text>Recent</text>
                            </button>
                        </div>
                        <div className='flex flex-col gap-1 text-white overflow-auto pt-5'>
                            {chats.length != 0 && (
                                <>
                                    {chats
                                        .filter(chat => chat.pinned)
                                        .map(chat => (
                                            <ChatEntryComponent
                                                key={`pinned-${chat.id}`}
                                                pinned={true}
                                                chatName={chat.title}
                                                id={chat.id}
                                                current={chat.id === chatId}
                                            />
                                        ))
                                    }

                                    {chats
                                        .filter(chat => !chat.pinned)
                                        .map(chat => (
                                            <ChatEntryComponent
                                                key={`unpinned-${chat.id}`}
                                                pinned={false}
                                                chatName={chat.title}
                                                id={chat.id}
                                                current={chat.id === chatId}
                                            />
                                        ))
                                    }
                                </>
                            )}

                        </div>
                    </div>
                )}
        </>
    );
};

export default ChatbotSidebar;