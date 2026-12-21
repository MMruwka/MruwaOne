import React from 'react';

interface ChevronLeftIconProps {
    className?: string;
}

const ChevronLeftIcon: React.FC<ChevronLeftIconProps> = ({ className }) => {
    return (
        <svg className={className} width="12" height="19" viewBox="0 0 12 19" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M3.94951 9.25387L11.0695 2.79231C11.7088 2.15385 11.7088 1.12308 11.0695 0.484615C10.4311 -0.161538 9.39491 -0.161538 8.75568 0.484615L0.473372 7.99232C0.127218 8.33847 -0.0251073 8.80002 0.00335422 9.25387C-0.0251073 9.70771 0.127218 10.1693 0.473372 10.5154L8.75568 18.0231C9.39491 18.6693 10.4311 18.6693 11.0695 18.0231C11.7088 17.3847 11.7088 16.3539 11.0695 15.7154L3.94951 9.25387Z" fill="white" />
        </svg>
    );
};

export default ChevronLeftIcon;