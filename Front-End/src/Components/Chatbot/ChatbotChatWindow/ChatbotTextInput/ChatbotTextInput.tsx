import React, { } from 'react';
import Icon from '../../../IconComponent/IconProvider';
import IconButton from '../../../Buttons/IconButton/IconButton';
import ChatbotAttachedImageComponent from '../../ChatbotAttachedImageComponent/ChatbotAttachedImageComponent';

interface ChatbotTextinputProps {
    prompt: string
    setPrompt: (prompt: string) => void
    sendPrompt: () => void
    disabled: boolean
    onPaste: (event: React.ClipboardEvent<HTMLInputElement>) => void
    images: string[] | []
    deleteImage: (index: number) => void
    toggleContext: () => void
    usingContext: boolean
}

const ChatbotTextinput: React.FC<ChatbotTextinputProps> = ({
    prompt,
    setPrompt,
    sendPrompt,
    disabled,
    onPaste,
    images = [],
    deleteImage,
    toggleContext,
    usingContext
}) => {
    return (
        <form onSubmit={(e) => { e.preventDefault(); sendPrompt() }} className={`w-1/2 rounded-2xl shadow-lg drop-shadow-2xl bg-tetiary p-4 h-fit flex flex-col gap-0.5  ${disabled ? "opacity-50" : ""} `} >
            {images.length > 0 && (
                <div className='flex flex-row w-full gap-0.5'>
                    {images.map((image, index) => {
                        return <ChatbotAttachedImageComponent onDeleteImage={() => deleteImage(index)} image={image} key={index} deletable={true} />
                    })}
                </div>
            )}
            <div className='justify-around items-center flex flex-row text-text-white gap-2'>
                <IconButton icon='circleAdd' />
                <input onPaste={onPaste} disabled={disabled} value={prompt} onChange={(e) => { setPrompt(e.target.value) }} placeholder='Start chatting...' className='flex h-fit w-full outline-0' />
                {/* placeholder */}
                <div className='flex flex-row w-fit h-fit gap-2 items-center'>
                    <div className='flex flex-row gap-1 items-center'>
                        <text className='flex w-fit text-nowrap'>Qwen 4.5</text>
                        <Icon icon='chevronDown' />
                    </div>
                    <IconButton className={usingContext ? "text-green-500 rounded-md p-1" : "p-1"} type='button' disabled={disabled} icon='vsCodeWhite' onClick={() => toggleContext()} />
                    <IconButton type='submit' disabled={disabled} icon='send' />
                </div>
            </div>
        </form>
    );
};

export default ChatbotTextinput;