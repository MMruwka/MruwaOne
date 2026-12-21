import React from 'react';

interface GlassIconButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
}

const GlassIconButton: React.FC<GlassIconButtonProps> = ({ children, onClick, className = '' }) => {
    return (
        <button
            onClick={onClick}
            className={`
        flex items-center justify-center
        w-16 h-16
        rounded-2xl 
        bg-white/[0.02] 
        border border-white/10 
        backdrop-blur-sm 
        text-white/80 transition-all duration-200 ease-in-out
        hover:bg-white/[0.06] hover:border-white/20 hover:text-white
        ${className}
      `}
        >
            {children}
        </button>
    );
};

export default GlassIconButton;