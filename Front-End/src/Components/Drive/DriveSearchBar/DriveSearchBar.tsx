import React, { useState } from 'react';
import IconButton from '../../Buttons/IconButton/IconButton';

interface DriveSearchBarProps {
}

const DriveSearchBar: React.FC<DriveSearchBarProps> = ({
}) => {
    const [filePath,setFilePath] = useState<string>("")
    return (
        <div className='flex flex-row w-full h-fit rounded-2xl drop-shadow-xl bg-tetiary text-text-white p-2'>
            <input className='flex w-full' placeholder='File path' value={filePath} onChange={(e) => setFilePath(e.target.value)}/>
            <IconButton icon='search' />
        </div>
    );
};

export default DriveSearchBar;