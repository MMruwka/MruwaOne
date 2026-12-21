import React from 'react';

interface VsCodeWhiteIconProps {
    className?: string;
}

const VsCodeWhiteIcon: React.FC<VsCodeWhiteIconProps> = ({ className }) => {
    return (
        <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_133_90)">
                <path d="M15.0013 2.04771C15.0013 1.41988 14.2983 1.41987 13.9859 1.49835C14.4232 1.15304 14.9362 1.23676 15.1184 1.3414L19.3423 3.41249C19.7447 3.60984 20 4.02045 20 4.47043V18.0952C20 18.5512 19.7379 18.9662 19.3273 19.1603L15.3528 21.0397C15.0793 21.1574 14.4857 21.4478 13.9859 21.0396C14.6107 21.1574 14.9492 20.7127 15.0013 20.4119V2.04771Z" fill="currentColor" />
                <path d="M14.0367 1.48707C14.3682 1.42155 15.0014 1.45194 15.0014 2.04776V6.73757L2.19544 16.4253C1.9716 16.5947 1.65658 16.5665 1.46593 16.3603L0.146095 14.9321C-0.0606688 14.7084 -0.046202 14.3582 0.178304 14.1525L13.986 1.4984L14.0367 1.48707Z" fill="currentColor" />
                <path d="M15.0014 15.8007L2.19544 6.1129C1.9716 5.94356 1.65658 5.97166 1.46593 6.17796L0.146095 7.60612C-0.0606688 7.82983 -0.046202 8.18005 0.178304 8.38583L13.986 21.0399C14.6108 21.1576 14.9493 20.7129 15.0014 20.412V15.8007Z" fill="currentColor" />
            </g>
            <defs>
                <clipPath id="clip0_133_90">
                    <rect width="20" height="20" fill="currentColor" />
                </clipPath>
            </defs>
        </svg>
    );
};

export default VsCodeWhiteIcon;