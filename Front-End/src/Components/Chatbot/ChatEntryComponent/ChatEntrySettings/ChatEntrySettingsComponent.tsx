import React, { useContext } from 'react';
import IconButton from '../../../Buttons/IconButton/IconButton';
import { ChatbotContext } from '../../../../Contexts/ChatbotContext/ChatbotContext';

interface ChatEntrySettingsComponentProps {
    className?: string;
    chatId: number
    startEditingName: () => void
    closeMenu: () => void
}

const ChatEntrySettingsComponent: React.FC<ChatEntrySettingsComponentProps> = ({
    className = '', chatId, startEditingName,closeMenu
}) => {
    const { deleteChat, pinChat } = useContext(ChatbotContext)

    return (
        <div
            className={`overflow-visible p-1 bg-tetiary rounded-md dropshadow-xl flex flex-col z-50 ${className}`}
        >
            <IconButton icon="pin" onClick={() => {pinChat(chatId);closeMenu()}} />
            <IconButton icon="edit" onClick={() => startEditingName()} />
            <IconButton icon="delete" onClick={() => {deleteChat(chatId);closeMenu()}} />
        </div>
    );
};

export default ChatEntrySettingsComponent;