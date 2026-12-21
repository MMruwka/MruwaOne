import React from 'react';

interface SmallTextInputComponentProps {
    value: string;
    setValue: (v: string) => void;
    label?: string
    className?: string;
}

const SmallTextInputComponent: React.FC<SmallTextInputComponentProps> = ({
    className = '',value,setValue,label
}) => {
    return (
        <div
            className={`flex flex-row gap-2 ${className}`}
        >
            {label && (
                <text>{label}</text>
            )}
            <input type='text' className='rounded-md border-2 border-secondary px-0.5 w-full outline-0' value={value} onChange={(e)=>{setValue(e.target.value)}}/>
        </div>
    );
};

export default SmallTextInputComponent;