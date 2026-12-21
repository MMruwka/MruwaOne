import React from 'react';

interface SecondaryButtonProps {
    children: React.ReactNode | string;
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
    type?: "submit" | "reset" | "button"
}

const SecondaryButton: React.FC<SecondaryButtonProps> = ({
    children,
    onClick,
    disabled = false,
    className = '',
    type="button"
}) => {
    return (
        <button className={`flex rounded-md border-outline border-1 drop-shadow-2xl text-white p-2 ${className}`} disabled={disabled} onClick={() => onClick()} type={type}>
            {children}
        </button>
    );
};

export default SecondaryButton;