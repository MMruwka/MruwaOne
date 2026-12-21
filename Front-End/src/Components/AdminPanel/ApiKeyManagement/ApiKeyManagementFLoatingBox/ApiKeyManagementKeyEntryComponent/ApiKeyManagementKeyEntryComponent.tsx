import React from 'react';
import type { keyEntry } from '../../../../../Types/Settings/types';
import IconButton from '../../../../Buttons/IconButton/IconButton';

interface ApiKeyManagementKeyEntryComponentProps {
    keyEntry: keyEntry
    selectKey: (keyEntry) => void
}

const ApiKeyManagementKeyEntryComponent: React.FC<ApiKeyManagementKeyEntryComponentProps> = ({
    keyEntry, selectKey
}) => {
    const now = new Date()
    const expiryDate = Math.max(0, Math.ceil((new Date(keyEntry.expiryDate).getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
    return (
        <div className='w-full flex flex-row h-fit justify-around items-center text-white p-0 m-0'>
            <text>{keyEntry.name}</text>
            <text>{keyEntry.type}</text>
            <text>{expiryDate}</text>
            <IconButton icon='more' onClick={() => selectKey(keyEntry)}/>
        </div>
    );
};

export default ApiKeyManagementKeyEntryComponent;