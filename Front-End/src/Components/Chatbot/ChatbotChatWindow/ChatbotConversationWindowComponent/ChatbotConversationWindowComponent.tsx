import React, { useEffect, useRef } from 'react';
import ChatbotTextBubble from '../ChatbotTextBubbleComponent/ChatbotTextBubbleComponent';
import ChatbotResponseComponent from '../ChatbotResponseComponent/ChatbotResponseComponent';
import type { ChatbotMessageEntry } from '../../../../Types/Chatbot/types';


interface ChatbotConversationWindowComponentProps {
    content: ChatbotMessageEntry[];
    bottomPadding?: number
}

const ChatbotConversationWindowComponent: React.FC<ChatbotConversationWindowComponentProps> = ({
    content, bottomPadding = 0
}) => {

    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const isAutoScrollPaused = useRef<boolean>(false);

    const handleScroll = () => {
        const container = scrollContainerRef.current;
        if (!container) return;

        const { scrollTop, scrollHeight, clientHeight } = container;
        const distanceToBottom = scrollHeight - scrollTop - clientHeight;

        if (distanceToBottom > 50) {
            isAutoScrollPaused.current = true;
        } else {
            isAutoScrollPaused.current = false;
        }
    };
    useEffect(() => {
        console.log("content")
        console.log(content)

        if (!isAutoScrollPaused.current && scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            container.scrollTop = container.scrollHeight;
        }
    }, [content]);

    return (
        <div className='w-full h-full flex flex-col gap-2 p-4 min-h-0 overflow-y-auto' ref={scrollContainerRef} onScroll={handleScroll}>
            {
                content.map((item: ChatbotMessageEntry, index: number) => {
                    if (item.role == "user") {
                        return (
                            <ChatbotTextBubble images={item.images} key={index}>{item.content}</ChatbotTextBubble>
                        )
                    }
                    else {
                        return (
                            <ChatbotResponseComponent key={index}>{item.content}</ChatbotResponseComponent>
                        )
                    }

                })
            }
            <div style={{ height: `${bottomPadding}px`, minHeight: `${bottomPadding}px` }} className="w-full shrink-0" />
        </div>
    );
};

export default ChatbotConversationWindowComponent;