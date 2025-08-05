
import React from 'react';
import { BRANDING } from '../constants';

export const Header: React.FC = () => {
  return (
    <header className="bg-secondary shadow-md p-4 flex items-center justify-between z-10">
      <div className="flex items-center">
        <img src={BRANDING.brand.logo.title} alt={`${BRANDING.brand.organizationShortName} Logo`} className="h-10" />
      </div>
      <h1 className="text-xl md:text-2xl font-bold text-primary tracking-wider">
        Automated Code Generation
      </h1>
    </header>
  );
};
