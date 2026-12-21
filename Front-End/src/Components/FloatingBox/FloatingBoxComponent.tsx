import React from 'react';

interface FloatingBoxComponentProps {
    children: React.ReactNode;
    label?: string
    className?: string
}

const FloatingBoxComponent: React.FC<FloatingBoxComponentProps> = ({
    children,label,className=""

}) => {
    return (
        <div className={`flex flex-col relative bg-background drop-shadow-2xl rounded-md border border-outline p-2 ${className}`}>
            {label && (
                <div className='absolute -top-3 left-2 bg-background text-white text-sm'>{label}</div>
            )}
            {children}
        </div>
    );
};

export default FloatingBoxComponent;