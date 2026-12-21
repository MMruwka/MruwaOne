import React from 'react';

interface XCloseIconProps {
    className?: string;
}

const XCloseIcon: React.FC<XCloseIconProps> = ({ className }) => {
    return (
        <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.2881 2.77376C16.9627 2.44832 16.435 2.44832 16.1096 2.77376L10.0309 8.85242L3.9523 2.77376C3.62687 2.44832 3.09922 2.44832 2.77379 2.77376C2.44835 3.09919 2.44835 3.62683 2.77379 3.95227L8.85242 10.0309L2.77381 16.1095C2.44837 16.435 2.44837 16.9626 2.77381 17.2881C3.09924 17.6135 3.62688 17.6135 3.95232 17.2881L10.0309 11.2094L16.1096 17.2881C16.435 17.6135 16.9627 17.6135 17.2881 17.2881C17.6135 16.9626 17.6135 16.435 17.2881 16.1096L11.2094 10.0309L17.2881 3.95227C17.6135 3.62683 17.6135 3.09919 17.2881 2.77376Z" fill="white" />
        </svg>

    );
};

export default XCloseIcon;