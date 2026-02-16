import React from 'react';

interface AuthTitleProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

const AuthTitle: React.FC<AuthTitleProps> = ({ children, className, id }) => (
  <h1
    id={id}
    className={`text-center font-titleFont text-3xl font-normal text-atracita dark:text-marfil md:text-[38px] ${className}`}
  >
    {children}
  </h1>
);

export default AuthTitle;
