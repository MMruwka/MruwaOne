import React from 'react';

interface CopyiconProps {
    className?: string;
}

const Copyicon: React.FC<CopyiconProps> = ({ className }) => {
    return (
        <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 9.16666C5 6.80964 5 5.63113 5.73223 4.8989C6.46447 4.16666 7.64297 4.16666 10 4.16666H12.5C14.857 4.16666 16.0355 4.16666 16.7677 4.8989C17.5 5.63113 17.5 6.80964 17.5 9.16666V13.3333C17.5 15.6903 17.5 16.8688 16.7677 17.6011C16.0355 18.3333 14.857 18.3333 12.5 18.3333H10C7.64297 18.3333 6.46447 18.3333 5.73223 17.6011C5 16.8688 5 15.6903 5 13.3333V9.16666Z" stroke-width="1.5" stroke="white" />
            <path d="M5 15.8333C3.61929 15.8333 2.5 14.7141 2.5 13.3333V8.33333C2.5 5.19063 2.5 3.61929 3.47631 2.64297C4.45262 1.66666 6.02397 1.66666 9.16667 1.66666H12.5C13.8807 1.66666 15 2.78596 15 4.16666" stroke-width="1.5" stroke="white" />
        </svg>

    );
};

export default Copyicon;