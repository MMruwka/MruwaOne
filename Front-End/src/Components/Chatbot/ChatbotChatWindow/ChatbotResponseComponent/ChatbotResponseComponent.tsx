import React from 'react';
import Icon from '../../../IconComponent/IconProvider';
import MarkdownRenderer from '../../ChatbotStyledTextBubbleComponent/ChatbotStyledTextBubbleComponent';

interface ChatbotResponseComponentProps {
    children: string
}

const ChatbotResponseComponent: React.FC<ChatbotResponseComponentProps> = ({
    children,
}) => {
    return (
        <div className='flex flex-row w-fit max-w-4/5 items-start justify-start text-text-white gap-2'>
            <Icon icon='logo' className='aspect-square w-7 min-w-7!'/>
            {/* <text className='text-left '>
                {children}
            </text> */}
            <div className='max-w-full'>
                <MarkdownRenderer  content={children}/>
            </div>
        </div>
    );
};

export default ChatbotResponseComponent;