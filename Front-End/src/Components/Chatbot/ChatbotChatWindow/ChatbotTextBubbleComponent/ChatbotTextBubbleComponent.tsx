import React, { Children } from 'react';
import ChatbotAttachedImageComponent from '../../ChatbotAttachedImageComponent/ChatbotAttachedImageComponent';

interface ChatbotTextBubbleProps {
  children: string;
  images?: string
}

const ChatbotTextBubble: React.FC<ChatbotTextBubbleProps> = ({
  children, images = ""
}) => {
  const imagesArr = images ? images.split("|") : []
  return (
    <div className='max-w-4/5 h-fit flex flex-col justify-center items-start self-end gap-2'>
      {imagesArr.length > 0 && (
        <div className='flex flex-row w-full gap-0.5 justify-end'>
          {imagesArr.map((image, index) => {
            return <ChatbotAttachedImageComponent image={image} key={index} />
          })}
        </div>
      )}
      <text className='align-baseline text-text-white w-full rounded-xl bg-tetiary p-3 overflow-x-scroll'>{children}</text>
    </div>
  );
};

export default ChatbotTextBubble;