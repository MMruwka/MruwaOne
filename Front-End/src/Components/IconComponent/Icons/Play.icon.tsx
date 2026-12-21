import React from 'react';

interface PlayIconProps {
    className?: string;
}

const PlayIcon: React.FC<PlayIconProps> = ({ className }) => {
    return (
        <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M13.8818 7.73865C15.0817 8.4885 15.6815 8.86341 15.8873 9.3435C16.0669 9.76266 16.0669 10.2372 15.8873 10.6565C15.6815 11.1365 15.0817 11.5114 13.8818 12.2613L8.24667 15.7833C6.91504 16.6156 6.24923 17.0317 5.69978 16.9875C5.22084 16.949 4.78182 16.7057 4.49533 16.32C4.16667 15.8775 4.16667 15.0923 4.16667 13.522V6.47797C4.16667 4.90766 4.16667 4.12251 4.49533 3.67998C4.78182 3.29425 5.22084 3.05092 5.69978 3.01241C6.24923 2.96825 6.91504 3.38438 8.24667 4.21665L13.8818 7.73865Z" stroke="white" stroke-width="2" stroke-linejoin="round" />
        </svg>

    );
};

export default PlayIcon;