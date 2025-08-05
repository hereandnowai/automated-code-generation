
import React from 'react';
import { BRANDING } from '../constants';
import { BlogIcon, GithubIcon, InstagramIcon, LinkedInIcon, XIcon, YouTubeIcon } from './Icons';

const socialLinks = [
  { name: 'Blog', href: BRANDING.brand.socialMedia.blog, icon: <BlogIcon /> },
  { name: 'LinkedIn', href: BRANDING.brand.socialMedia.linkedin, icon: <LinkedInIcon /> },
  { name: 'Instagram', href: BRANDING.brand.socialMedia.instagram, icon: <InstagramIcon /> },
  { name: 'Github', href: BRANDING.brand.socialMedia.github, icon: <GithubIcon /> },
  { name: 'X', href: BRANDING.brand.socialMedia.x, icon: <XIcon /> },
  { name: 'YouTube', href: BRANDING.brand.socialMedia.youtube, icon: <YouTubeIcon /> },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary text-primary/80 p-4 text-center z-10">
      <div className="flex justify-center items-center space-x-4 mb-3">
        {socialLinks.map(({ name, href, icon }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            className="text-primary hover:text-white transition-colors duration-200"
          >
            {icon}
          </a>
        ))}
      </div>
      <p className="text-xs text-primary/70">
        © Developed by Aadhithiyan.T | Powered by {BRANDING.brand.organizationShortName} | <em>"{BRANDING.brand.slogan}"</em>
      </p>
    </footer>
  );
};
