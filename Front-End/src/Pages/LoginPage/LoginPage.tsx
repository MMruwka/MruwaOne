import React from 'react';
import Icon from '../../Components/IconComponent/IconProvider';
import IconButton from '../../Components/Buttons/IconButton/IconButton';
import MyLoginComponent from '../../Components/TempGoogleLogin';

interface LoginPageProps {
}

const LoginPage: React.FC<LoginPageProps> = ({
}) => {
    return (
        <div className='bg-background items-center justify-center w-full h-full flex'>
            <div className='flex flex-col gap-6 justify-center items-center'>
                <Icon icon='logo' className='w-24 h-24' useGradient={true}/>
                <div className='flex flex-col justify-center items-center chroma-gradient-text font-bold'>
                    <text className='text-4xl'>MRUWA ONE</text>
                    <text className='text-lg'>By MMSolutions</text>
                </div>
                {/* <IconButton icon='loginWithGoogle' onClick={() => { console.log("login") }} /> */}
                <MyLoginComponent/>
            </div>
        </div>
    );
};

export default LoginPage;