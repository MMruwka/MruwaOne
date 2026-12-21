import React from 'react';
import { ApiProvider } from '../../Contexts/ApiContext/ApiContext';
import { Outlet } from 'react-router';

interface RootLayoutProps {
}

const RootLayout: React.FC<RootLayoutProps> = ({
}) => {
  return (
    <ApiProvider>
        <Outlet/>
    </ApiProvider>
  );
};

export default RootLayout;