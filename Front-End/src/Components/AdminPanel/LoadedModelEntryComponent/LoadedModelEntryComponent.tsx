import React from 'react';
import IconButton from '../../Buttons/IconButton/IconButton';

interface LoadedModelEntryComponentProps {
    name: string
    size: number
}

const LoadedModelEntryComponent: React.FC<LoadedModelEntryComponentProps> = ({
    name,size
}) => {
  return (
    <div
      className={`flex flex-row w-full h-fit gap-2 items-center`}
    >
        <text className='flex flex-1 text-white'>{name}</text>
        <text className='text-text-secondary'>{size > 1024 ? `${(size/1024).toFixed(2)}Gb` : `${size}Mb`}</text>
        <IconButton icon='retry'/>
        <IconButton icon='stop'/>
    </div>
  );
};

export default LoadedModelEntryComponent;