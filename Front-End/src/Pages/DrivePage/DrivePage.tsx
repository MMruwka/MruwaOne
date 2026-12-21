import React, { useLayoutEffect, useRef, useState } from 'react';
import IconButton from '../../Components/Buttons/IconButton/IconButton';
import { useNavigate } from 'react-router';
import DriveSearchBar from '../../Components/Drive/DriveSearchBar/DriveSearchBar';
import DriveFileEntry from '../../Components/Drive/DriveFileEntry/DriveFileEntryComponent';
import DriveDirTreeEntryComponent from '../../Components/Drive/DriveDirTreeEntryComponent/DriveDirTreeEntryComponent';

interface DrivePageProps {
}

const DrivePage: React.FC<DrivePageProps> = ({
}) => {
    const navigate = useNavigate()
    const [fileNameWidth, setFileNameWidth] = useState<number>(350)
    const [fileTypeWidth, setFileTypeWidth] = useState<number>(170)
    const [fileLastModifiedWidth, setFileLastModifiedWidth] = useState<number>(231)
    const fileNameWidthAdjuster = useRef<HTMLDivElement>(null)
    const fileTypeWidthAdjuster = useRef<HTMLDivElement>(null)
    const fileLastModifiedWidthAdjuster = useRef<HTMLDivElement>(null)



    const fileNameField = useRef<HTMLDivElement>(null)
    return (
        <div
            className={`w-full h-full bg-background flex flex-col gap-2`}
        >
            <div className='w-full h-fit items-center mr-3 pt-2 flex flex-row'>
                <div className='shrink-0 w-[14%] flex h-full items-center'>
                    <IconButton className='ml-2 h-8! text-white' icon='logo' onClick={() => navigate("/home")} />
                </div>
                <DriveSearchBar />
            </div>
            <div className='w-full h-full border-secondary border-t flex flex-row'>
                <div className='shrink-0 w-[14%] border-secondary border-r h-full flex flex-col text-text-white p-0.5 pl-2'>
                    <text className='text-text-secondary'>User's drive</text>
                    <DriveDirTreeEntryComponent name='Directory' />
                    <DriveDirTreeEntryComponent name='Directory' />
                    <DriveDirTreeEntryComponent name='Directory' />
                    <DriveDirTreeEntryComponent name='Directory'>
                        <DriveDirTreeEntryComponent name='Directory' />
                        <DriveDirTreeEntryComponent name='Directory' />
                        <DriveDirTreeEntryComponent name='Directory'>
                            <DriveDirTreeEntryComponent name='Directory'/>
                        </DriveDirTreeEntryComponent>
                    </DriveDirTreeEntryComponent>
                    <DriveDirTreeEntryComponent name='Directory'/>
                </div>
                <div className='w-full h-full flex flex-col'>
                    {/* desc */}
                    <div className='w-full h-fit flex flex-row pl-2'>
                        <div className='pl-1 h-fit w-[350px] flex'>
                            <text className='text-text-secondary'>File name</text>
                        </div>
                        <div className='w-0.5 h-full border border-secondary' ref={fileNameWidthAdjuster}></div>
                        <div className='pl-1 h-fit w-[170px] flex' >
                            <text className='text-text-secondary'>Type</text>
                        </div>
                        <div className='w-0.5 h-full border border-secondary' ref={fileTypeWidthAdjuster}></div>
                        <div className='pl-1 h-fit w-[231px] flex' >
                            <text className='text-text-secondary'>Last modified</text>
                        </div>
                        <div className='w-0.5 h-full border border-secondary' ref={fileLastModifiedWidthAdjuster}>
                        </div>
                        <div className='pl-1 h-fit w-full flex'>
                            <text className='text-text-secondary'>Size</text>
                        </div>
                    </div>
                    <DriveFileEntry />
                    <DriveFileEntry file={false} />
                    <DriveFileEntry />
                    <DriveFileEntry />
                </div>
            </div>
        </div>
    );
};

export default DrivePage;