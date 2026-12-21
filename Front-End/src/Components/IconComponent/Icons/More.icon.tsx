import React from 'react';

interface MoreIconProps {
    className?: string;
}

const MoreIcon: React.FC<MoreIconProps> = ({ className }) => {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            <g clip-path="url(#clip0_82_9)">
                <path d="M9.58334 5.83333C9.58334 6.06345 9.76989 6.25 10 6.25C10.2301 6.25 10.4167 6.06345 10.4167 5.83333C10.4167 5.60321 10.2301 5.41666 10 5.41666C9.76989 5.41666 9.58334 5.60321 9.58334 5.83333Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M9.58334 10C9.58334 10.2301 9.76989 10.4167 10 10.4167C10.2301 10.4167 10.4167 10.2301 10.4167 10C10.4167 9.76988 10.2301 9.58334 10 9.58334C9.76989 9.58334 9.58334 9.76988 9.58334 10Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M9.58334 14.1667C9.58334 14.3968 9.76989 14.5833 10 14.5833C10.2301 14.5833 10.4167 14.3968 10.4167 14.1667C10.4167 13.9365 10.2301 13.75 10 13.75C9.76989 13.75 9.58334 13.9365 9.58334 14.1667Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </g>
            <defs>
                <clipPath id="clip0_82_9">
                    <rect width="20" height="20" fill="white" />
                </clipPath>
            </defs>
        </svg>


    );
};

export default MoreIcon;