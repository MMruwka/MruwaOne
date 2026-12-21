import React, { useContext, useState } from 'react';
import IconButton from '../../Buttons/IconButton/IconButton';
import { useNavigate } from 'react-router';
import ChatEntrySettingsComponent from './ChatEntrySettings/ChatEntrySettingsComponent';
import { ChatbotContext } from '../../../Contexts/ChatbotContext/ChatbotContext';
import Icon from '../../IconComponent/IconProvider';

interface ChatEntryComponentProps {
  chatName?: String
  id: number
  current: boolean
  pinned: boolean
}

const ChatEntryComponent: React.FC<ChatEntryComponentProps> = ({
  chatName = "", id, current, pinned
}) => {
  const navigate = useNavigate()
  const [isHovered, setIsHovered] = useState<boolean>(false)
  const [showMenu, setShowMenu] = useState<boolean>(false)
  const [isEditingName, setIsEditingName] = useState<boolean>(false)
  const [newName, setNewName] = useState<string>("")

  const { renameChat, fetchChats } = useContext(ChatbotContext)

  const handleStartEditingName = () => {
    setIsEditingName(true)
    setNewName(chatName.toString())
    setShowMenu(false)
  }

  const handleChangeName = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (chatName == newName) {
      return
    }
    await renameChat(id, newName)
    setIsEditingName(false)
    fetchChats()
  }


  return (
    <div className='w-full flex flex-row items-center gap-1 relative p-0.5 rounded-md px-2 overflow-visible' style={{ background: `${current ? "#2C2C2C" : ""}` }} onMouseEnter={() => { setIsHovered(true) }} onMouseLeave={() => { setIsHovered(false) }}>
      {isEditingName ? (
        <form className='flex flex-row items-center' onSubmit={handleChangeName}>
          <input autoFocus onBlur={() => setIsEditingName(false)} className='focus:outline-0 focus:border focus:border-text-secondary rounded-md' value={newName} onChange={(e) => setNewName(e.target.value)} />
          <div onMouseDown={(e) => e.preventDefault()}>
            <IconButton icon='check' type='submit' />
          </div>
        </form>
      ) : (
        <button className="flex-1" onClick={() => navigate(`/chatbot/${id}`)}>
          <div className='flex overflow-hidden max-w-[90%] text-nowrap'>
            <text>{chatName}</text>
          </div>
        </button>
      )}
      <div className='flex flex-1 flex-row justify-end items-center z-10 absolute right-5' onMouseLeave={() => setShowMenu(false)}>
        {(showMenu && isHovered) && (
          <ChatEntrySettingsComponent closeMenu={() => setShowMenu(false)} chatId={id} startEditingName={() => handleStartEditingName()} />
        )}
        {((!showMenu && isHovered) && <IconButton icon='more' onClick={() => setShowMenu(true)} />)}
        {(pinned && !isHovered && !showMenu) && (<Icon icon='pin' />)}
      </div>
    </div>
  );
};

export default ChatEntryComponent;