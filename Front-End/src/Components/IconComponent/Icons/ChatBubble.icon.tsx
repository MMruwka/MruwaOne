import React from 'react';

interface ChatBubbleIconProps {
    className?: string;
}

const ChatBubbleIcon: React.FC<ChatBubbleIconProps> = ({ className }) => {
    return (
        <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_24_149)">
                <path d="M14.1667 2.78151C12.9409 2.07247 11.5178 1.66666 10 1.66666C5.39762 1.66666 1.66666 5.39762 1.66666 10C1.66666 11.3331 1.97968 12.593 2.53621 13.7104C2.68411 14.0073 2.73334 14.3467 2.6476 14.6672L2.15126 16.5222C1.93579 17.3275 2.67251 18.0642 3.47779 17.8487L5.33282 17.3524C5.65327 17.2667 5.99267 17.3159 6.28961 17.4637C7.40697 18.0203 8.66691 18.3333 10 18.3333C14.6023 18.3333 18.3333 14.6023 18.3333 10C18.3333 8.48216 17.9275 7.05906 17.2185 5.83333" stroke="white" stroke-width="1.5" stroke-linecap="round" />
            </g>
            <defs>
                <clipPath id="clip0_24_149">
                    <rect width="20" height="20" fill="white" />
                </clipPath>
            </defs>
        </svg>

    );
};

export default ChatBubbleIcon;