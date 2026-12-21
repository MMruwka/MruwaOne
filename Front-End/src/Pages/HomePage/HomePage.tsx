import React from 'react';
import Icon from '../../Components/IconComponent/IconProvider';
import IconButton from '../../Components/Buttons/IconButton/IconButton';
import GlassIconButton from '../../Components/Buttons/GlassButton/GlassButton';
import { useNavigate } from "react-router";

interface HomePageProps {
}

const HomePage: React.FC<HomePageProps> = ({
}) => {
    const  navigate = useNavigate()
    return (
        <div className='bg-background items-center justify-center w-full h-full flex'>
            <div className='flex flex-col gap-6 justify-center items-center'>
                <Icon icon='logo' className='w-24 h-24' useGradient={true}/>
                <div className='flex flex-col justify-center items-center chroma-gradient-text font-bold'>
                    <text className='text-4xl'>MRUWA ONE</text>
                    <text className='text-lg'>By MMSolutions</text>
                </div>
                <div className='flex flex-row gap-10 w-fit h-fit'>
                    <GlassIconButton onClick={() => {navigate("/chatbot/-1")}}> <Icon icon='chatBubble' className='glass-button'/></GlassIconButton>
                    <GlassIconButton onClick={() => navigate("/drive")}> <Icon icon='cloudDirectory' className='glass-button'/></GlassIconButton>
                    <GlassIconButton onClick={() => navigate("/adminPanel")}><Icon icon='settings' className='glass-button'/></GlassIconButton>
                </div>
            </div>
        </div>
    );
};

export default HomePage;