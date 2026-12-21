import React from 'react';

interface CheckIconProps {
    className?: string;
}

const CheckIcon: React.FC<CheckIconProps> = ({ className }) => {
    return (
        <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.33333 10.5092L7.4359 14.5833L16.6667 5.41667" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
    );
};

export default CheckIcon;