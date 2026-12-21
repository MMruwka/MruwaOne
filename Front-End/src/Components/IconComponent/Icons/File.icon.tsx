import React from 'react';

interface FileIconProps {
    className?: string;
}

const FileIcon: React.FC<FileIconProps> = ({ className }) => {
    return (
        <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.5 14.1667H12.5M7.5 10.8333H12.5M7.5 7.5H8.33333M15.8333 7.5L10.8333 2.5H6.83333C5.89992 2.5 5.4332 2.5 5.07668 2.68166C4.76308 2.84144 4.50811 3.09641 4.34833 3.41002C4.16667 3.76653 4.16667 4.23325 4.16667 5.16667V14.8333C4.16667 15.7667 4.16667 16.2335 4.34833 16.59C4.50811 16.9036 4.76308 17.1586 5.07668 17.3183C5.4332 17.5 5.89992 17.5 6.83333 17.5H13.1667C14.1001 17.5 14.5668 17.5 14.9233 17.3183C15.2369 17.1586 15.4919 16.9036 15.6517 16.59C15.8333 16.2335 15.8333 15.7667 15.8333 14.8333V7.5ZM10.8333 2.5V6.16667C10.8333 6.63337 10.8333 6.86673 10.9242 7.04499C11.0041 7.20179 11.1315 7.32928 11.2883 7.40918C11.4666 7.5 11.6999 7.5 12.1667 7.5H15.8333" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>

    );
};

export default FileIcon;