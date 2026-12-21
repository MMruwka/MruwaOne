import React from 'react';

interface NewChatIconProps {
    className?: string;
}

const NewChatIcon: React.FC<NewChatIconProps> = ({ className }) => {
    return (
        <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 6.66667V11.6667M12.5 9.16667H7.5M10.2413 14.9987C15.0804 14.9452 17.5 13.2657 17.5 9.16667C17.5 5 15 3.33333 10 3.33333C5 3.33333 2.5 5 2.5 9.16667C2.5 11.7309 3.44686 13.3483 5.34057 14.2131L4.16667 17.5L10.2413 14.9987Z" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        </svg>


    );
};

export default NewChatIcon;