import React from 'react';
import LogoIcon from './Icons/Logo.icon';
import LoginWithGoogleIcon from './Icons/LoginWithGoogle.icon';
import ChevronLeftIcon from './Icons/ChevronLeft.icon';
import NewChatIcon from './Icons/NewChat.icon';
import RecentIcon from './Icons/Recent.icon';
import PinIcon from './Icons/Pin.icon';
import ChevronRightIcon from './Icons/ChevronRight.icon';
import CircleAddIcon from './Icons/CircleAdd.icon';
import ChevronDownIcon from './Icons/ChevronDown.icon';
import SendIcon from './Icons/Send.icon';
import SearchIcon from './Icons/Search.icon';
import FileIcon from './Icons/File.icon';
import DirectoryIcon from './Icons/Directory.icon';
import XCloseIcon from './Icons/XClose.icon';
import MoreIcon from './Icons/More.icon';
import DeleteIcon from './Icons/Delete.icon';
import EditIcon from './Icons/Edit.icon';
import ChatBubbleIcon from './Icons/ChatBubble.icon';
import CloudDirectoryIcon from './Icons/CloudDirectory.icon';
import CheckIcon from './Icons/Check.icon';
import SettingsIcon from './Icons/Settings.icon';
import PlayIcon from './Icons/Play.icon';
import PlusIcon from './Icons/Plus.icon';
import RetryIcon from './Icons/Retry.icon';
import StopIcon from './Icons/Stop.icon';
import VsCodeIcon from './Icons/VsCode.icon';
import VsCodeWhiteIcon from './Icons/VsCodeWhite.icon';
import Copyicon from './Icons/Copy.icon';

export type IconType = "logo" | "loginWithGoogle" | "chevronLeft" | "newChat" | "recent" | "pin" | "chevronRight" | "circleAdd" | "chevronDown" | "send" | "search" | "file" | "directory" | "xClose" | "more" | "delete" | "edit" | "chatBubble" | "cloudDirectory" | "check" | "settings" | "play" | "plus" | "retry" | "stop" | "vsCode" | "vsCodeWhite" | "copy"
interface IconProps {
    className?: string;
    icon: IconType
    useGradient?: boolean
}

const Icon: React.FC<IconProps> = ({
    className = '', icon, useGradient = false
}) => {
    switch (icon) {
        case "logo":
            return <LogoIcon className={className} useGradient={useGradient} />
        case 'loginWithGoogle':
            return <LoginWithGoogleIcon className={className} />
        case 'chevronLeft':
            return <ChevronLeftIcon className={className} />
        case 'newChat':
            return <NewChatIcon className={className} />
        case 'recent':
            return <RecentIcon className={className} />
        case 'pin':
            return <PinIcon className={className} />
        case 'chevronRight':
            return <ChevronRightIcon className={className} />
        case 'circleAdd':
            return <CircleAddIcon className={className} />
        case 'chevronDown':
            return <ChevronDownIcon className={className} />
        case 'send':
            return <SendIcon className={className} />
        case 'search':
            return <SearchIcon className={className} />
        case 'file':
            return <FileIcon className={className} />
        case 'directory':
            return <DirectoryIcon className={className} />
        case 'xClose':
            return <XCloseIcon className={className} />
        case 'more':
            return <MoreIcon className={className} />
        case 'delete':
            return <DeleteIcon className={className} />
        case 'edit':
            return <EditIcon className={className} />
        case 'chatBubble':
            return <ChatBubbleIcon className={className} />
        case 'cloudDirectory':
            return <CloudDirectoryIcon className={className} />
        case 'check':
            return <CheckIcon className={className} />
        case 'settings':
            return <SettingsIcon className={className} />
        case 'play':
            return <PlayIcon className={className} />
        case "plus":
            return <PlusIcon className={className} />
        case 'retry':
            return <RetryIcon className={className} />
        case 'stop':
            return <StopIcon className={className} />
        case 'vsCode':
            return <VsCodeIcon className={className} />
        case 'vsCodeWhite':
            return <VsCodeWhiteIcon className={className} />
        case 'copy':
            return <Copyicon className={className} />
        default:
            return (
                <></>
            )
            break;
    }

};

export default Icon;