import React from 'react';
import IconButton from '../../Buttons/IconButton/IconButton';

interface ChatbotAttachedImageComponentProps {
    image: string
    deletable?: boolean
    onDeleteImage?: () => void
}

const ChatbotAttachedImageComponent: React.FC<ChatbotAttachedImageComponentProps> = ({
    image, deletable = false, onDeleteImage
}) => {
    return (
        <div className='flex overflow-clip relative max-w-1/4 rounded-xl'>
            <img className='block h-24 w-auto object-cover' src={image}/>
            {deletable && <IconButton className='absolute top-0.5 right-0.5' icon='xClose' onClick={onDeleteImage}/>}
        </div>
    );
};

export default ChatbotAttachedImageComponent;