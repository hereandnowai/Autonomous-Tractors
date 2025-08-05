import React from 'react';
import { BlogIcon, GithubIcon, InstagramIcon, LinkedInIcon, XIcon, YoutubeIcon } from '../constants';

const socialMedia = [
  { name: 'Blog', url: "https://hereandnowai.com/blog", icon: BlogIcon },
  { name: 'LinkedIn', url: "https://www.linkedin.com/company/hereandnowai/", icon: LinkedInIcon },
  { name: 'Instagram', url: "https://instagram.com/hereandnow_ai", icon: InstagramIcon },
  { name: 'GitHub', url: "https://github.com/hereandnowai", icon: GithubIcon },
  { name: 'X', url: "https://x.com/hereandnow_ai", icon: XIcon },
  { name: 'YouTube', url: "https://youtube.com/@hereandnow_ai", icon: YoutubeIcon }
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black/20 py-5 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-sm text-gray-400 italic">
            designed with passion for innovation
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Developed by Manoj [ AI Products Engineering Team ]
          </p>
        </div>
        <div className="flex space-x-6">
          {socialMedia.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#FFDF00] transition-colors"
              aria-label={social.name}
            >
              <social.icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
