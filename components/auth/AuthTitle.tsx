import React from 'react';

interface AuthTitleProps {
  children: React.ReactNode;
  className?: string;
}

const AuthTitle: React.FC<AuthTitleProps> = ({ children, className }) => (
  <h1
    className={`text-center font-textFont text-[28px] font-medium leading-normal text-lightText dark:text-darkText md:text-[30px] lg:text-3.5xl ${className}`}
  >
    {children}
  </h1>
);

export default AuthTitle;
