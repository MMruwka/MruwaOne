import React from 'react';

interface ChevronRightIconProps {
    className?: string;
}

const ChevronRightIcon: React.FC<ChevronRightIconProps> = ({ className }) => {
    return (
        <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M15.3108 8.73841L7.02845 1.23071C6.38922 0.584555 5.35307 0.584555 4.71461 1.23071C4.07538 1.86917 4.07538 2.89994 4.71461 3.5384L11.8346 9.99996L4.71461 16.4615C4.07538 17.1 4.07538 18.1307 4.71461 18.7692C5.35307 19.4154 6.38922 19.4154 7.02845 18.7692L15.3108 11.2615C15.6569 10.9154 15.8092 10.4538 15.7808 9.99996C15.8092 9.54611 15.6569 9.08456 15.3108 8.73841Z" fill="white" />
        </svg>


    );
};

export default ChevronRightIcon;