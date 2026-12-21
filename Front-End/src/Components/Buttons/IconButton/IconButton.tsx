import React from 'react';
import type { IconType } from '../../IconComponent/IconProvider';
import Icon from '../../IconComponent/IconProvider';

interface IconButtonProps {
    icon: IconType;
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
    type?: "submit" | "reset" | "button"
}

const IconButton: React.FC<IconButtonProps> = ({
    icon,
    onClick,
    disabled = false,
    className = '',
    type = "button"
}) => {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`flex w-fit h-fit ` + className}
            type={type}
        >
            <Icon icon={icon} />
        </button>
    );
};

export default IconButton;