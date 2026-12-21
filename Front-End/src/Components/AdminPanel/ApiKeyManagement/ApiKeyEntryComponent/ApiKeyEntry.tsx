import React from 'react';

interface ApiKeyEntryCompnenyProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

const ApiKeyEntryCompneny: React.FC<ApiKeyEntryCompnenyProps> = ({
  children,
  onClick,
  disabled = false,
  className = ''
}) => {
  return (
    <div
      className={` ${className}`}
    >
      {children}
    </div>
  );
};

export default ApiKeyEntryCompneny;