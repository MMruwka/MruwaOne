import React, { useState } from 'react';
import Icon from '../../IconComponent/IconProvider';

interface DriveDirTreeEntryComponentProps {
    children?: React.ReactNode;
    onClick?: () => void;
    name: string
}

const DriveDirTreeEntryComponent: React.FC<DriveDirTreeEntryComponentProps> = ({
    children = undefined,
    onClick,
    name
}) => {
    const [folded, setFolded] = useState<boolean>(true)
    return (
        <div className='w-full h-fit flex flex-col'>
            <button className='w-full h-fit flex flex-row items-center' onClick={() => setFolded(!folded)}>
                <Icon icon='directory' className={children == undefined ? "" : 'fill-gray-100'}/>
                <text>{name}</text>
            </button>
            {(!folded && children != undefined) && (
                <div className='w-full h-fit pl-2 gap-1'>
                    {children}
                </div>
            )}
        </div>
    );
};

export default DriveDirTreeEntryComponent;