import React from 'react';

interface SecondaryButtonDeleteProps {
    children: React.ReactNode | string;
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
    type?: "submit" | "reset" | "button"
}

const SecondaryButtonDelete: React.FC<SecondaryButtonDeleteProps> = ({
    children,
    onClick,
    disabled = false,
    className = '',
    type="button"
}) => {
    return (
        <button className={`flex rounded-md border-red-500 border-1 drop-shadow-2xl text-red-500 p-2 ${className}`} disabled={disabled} onClick={() => onClick()} type={type}>
            {children}
        </button>
    );
};

export default SecondaryButtonDelete;