import React from 'react';
import Icon from '../../IconComponent/IconProvider';
import IconButton from '../../Buttons/IconButton/IconButton';

interface DriveFileEntryComponentProps {
    file?: boolean
}

const DriveFileEntryComponent: React.FC<DriveFileEntryComponentProps> = ({
    file = true
}) => {
    return (
        <div className='w-full h-fit flex flex-row pl-2 gap-0.5 items-center'>
            <div className='pl-1 h-fit w-[350px] flex flex-row items-center'>
                {file ? (
                    <Icon icon='file' className='h-ful aspect-square' />
                ) : (
                    <IconButton icon='directory'/>
                )}
                <text className='text-text-secondary'>File name</text>
            </div>
            <div className='pl-1 h-fit w-[170px] flex' >
                <text className='text-text-secondary'>File name</text>
            </div>
            <div className='pl-1 h-fit w-[231px] flex' >
                <text className='text-text-secondary'>File name</text>
            </div>
            <div className='pl-1 h-fit w-full flex'>
                <text className='text-text-secondary'>File name</text>
            </div>
        </div>
    );
};

export default DriveFileEntryComponent;