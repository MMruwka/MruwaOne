import React from 'react';

interface VsCodeIconProps {
    className?: string;
}

const VsCodeIcon: React.FC<VsCodeIconProps> = ({ className }) => {
    return (
        <svg className={className} width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15.0013 0.797713C15.0013 0.16988 14.2983 0.169873 13.9859 0.248352C14.4232 -0.0969578 14.9362 -0.0132358 15.1184 0.0914006L19.3423 2.16249C19.7447 2.35984 20 2.77045 20 3.22043V16.8452C20 17.3012 19.7379 17.7162 19.3273 17.9103L15.3528 19.7897C15.0793 19.9074 14.4857 20.1978 13.9859 19.7896C14.6107 19.9074 14.9492 19.4627 15.0013 19.1619V0.797713Z" fill="url(#paint0_linear_116_385)" />
            <path d="M14.0367 0.237074C14.3682 0.171552 15.0014 0.201938 15.0014 0.797756V5.48757L2.19544 15.1753C1.9716 15.3447 1.65658 15.3165 1.46593 15.1103L0.146095 13.6821C-0.0606688 13.4584 -0.046202 13.1082 0.178304 12.9025L13.986 0.248395L14.0367 0.237074Z" fill="url(#paint1_linear_116_385)" />
            <path d="M15.0014 14.5507L2.19544 4.8629C1.9716 4.69356 1.65658 4.72166 1.46593 4.92796L0.146095 6.35612C-0.0606688 6.57983 -0.046202 6.93005 0.178304 7.13583L13.986 19.7899C14.6108 19.9076 14.9493 19.4629 15.0014 19.162V14.5507Z" fill="url(#paint2_linear_116_385)" />
            <defs>
                <linearGradient id="paint0_linear_116_385" x1="16.993" y1="1.94905e-08" x2="16.993" y2="20.0001" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#32B5F1" />
                    <stop offset="1" stop-color="#2B9FED" />
                </linearGradient>
                <linearGradient id="paint1_linear_116_385" x1="15.0014" y1="2.52429" x2="0.729792" y2="14.5037" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#0F6FB3" />
                    <stop offset="0.270551" stop-color="#1279B7" />
                    <stop offset="0.421376" stop-color="#1176B5" />
                    <stop offset="0.618197" stop-color="#0E69AC" />
                    <stop offset="0.855344" stop-color="#0F70AF" />
                    <stop offset="1" stop-color="#0F6DAD" />
                </linearGradient>
                <linearGradient id="paint2_linear_116_385" x1="0.825163" y1="5.70282" x2="15.0566" y2="17.4864" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#1791D2" />
                    <stop offset="1" stop-color="#1173C5" />
                </linearGradient>
            </defs>
        </svg>

    );
};

export default VsCodeIcon;