import React, { useContext, useEffect, useRef, useState } from 'react';
import ChatbotSidebar from '../../Components/Chatbot/ChatbotSidebar/ChatbotSidebar';
import ChatbotTextinput from '../../Components/Chatbot/ChatbotChatWindow/ChatbotTextInput/ChatbotTextInput';
import ChatbotConversationWindowComponent from '../../Components/Chatbot/ChatbotChatWindow/ChatbotConversationWindowComponent/ChatbotConversationWindowComponent';
import { ChatbotContext } from '../../Contexts/ChatbotContext/ChatbotContext';

interface ChatbotPageProps {

}

const ChatbotPage: React.FC<ChatbotPageProps> = (
) => {


    const [prompt, setPrompt] = useState<string>("")
    const [images, setImages] = useState<string[]>([])




    const inputContainerRef = useRef<HTMLDivElement>(null);
    const [inputHeight, setInputHeight] = useState<number>(0);

    const {chatHistory,disableTextInput,sendToMiddleware,toggleContext,contextEnabled} = useContext(ChatbotContext)

    const handleDeleteImage = (indexToRemove: number) => {
        setImages((prevImages) => prevImages.filter((_, index) => index !== indexToRemove))
    }



    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        const items = e.clipboardData?.items;
        if (!items) return;

        for (const item of Array.from(items)) {
            if (item.type.indexOf('image') !== -1) {
                const file = item.getAsFile();
                if (!file) continue;

                const reader = new FileReader();
                reader.onload = (event) => {
                    const base64String = event.target?.result as string;
                    setImages((prevImages) => [...prevImages, base64String]);
                };
                reader.readAsDataURL(file);
            }
        }
        console.log("caught image, current count of images: " + images.length)
    };



    ////////////////////////////////////
    useEffect(() => {
        if (!inputContainerRef.current) return;

        const observer = new ResizeObserver((entries) => {
            for (const entry of entries) {
                setInputHeight(entry.contentRect.height + 16);
            }
        });

        observer.observe(inputContainerRef.current);

        return () => observer.disconnect();
    }, []);


    return (
        <div className='w-screen h-screen flex flex-row bg-background overflow-hidden'>
            <ChatbotSidebar/>
            <div className='flex flex-1 flex-col relative overflow-hidden'>
                <div className='flex flex-1 relative overflow-hidden'>
                    {chatHistory.length == 0 ? (
                        <div className='flex flex-col w-full text-text-white items-center justify-center font'>
                            <text className='font-semibold text-4xl flex w-fit'>Cześć szefie,</text>
                            <text className='font-semibold text-xl flex w-fit'>co dziś szponcimy?</text>
                        </div>
                    ) : (
                        <ChatbotConversationWindowComponent content={chatHistory} bottomPadding={inputHeight} />
                    )}
                </div>
                <div className='flex w-full items-center justify-center absolute bottom-2' ref={inputContainerRef}>
                    <ChatbotTextinput usingContext={contextEnabled} toggleContext={toggleContext} deleteImage={handleDeleteImage} images={images} onPaste={handlePaste} disabled={disableTextInput} prompt={prompt} setPrompt={setPrompt} sendPrompt={() => { sendToMiddleware(prompt,images); setPrompt(""); setImages([]) }} />
                </div>
            </div>
        </div>
    );
};

export default ChatbotPage;