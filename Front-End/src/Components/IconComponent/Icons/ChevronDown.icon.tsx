import React from 'react';

interface ChevronDownIconProps {
    className?: string;
}

const ChevronDownIcon: React.FC<ChevronDownIconProps> = ({ className }) => {
    return (
        <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_3_83)">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M19.5042 4.275C18.8134 3.58333 17.6917 3.58333 17.0008 4.275L10.0133 11.9833L3.025 4.275C2.33417 3.58333 1.21248 3.58333 0.521642 4.275C-0.169191 4.96667 -0.169191 6.09168 0.521642 6.78334L8.65081 15.75C9.02498 16.125 9.52415 16.2917 10.0133 16.2583C10.5025 16.2917 11.0008 16.125 11.375 15.75L19.5042 6.78334C20.195 6.09168 20.195 4.96667 19.5042 4.275Z" fill="white" />
            </g>
            <defs>
                <clipPath id="clip0_3_83">
                    <rect width="20" height="20" fill="white" />
                </clipPath>
            </defs>
        </svg>

    );
};

export default ChevronDownIcon;