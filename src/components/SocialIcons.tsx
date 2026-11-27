import React from 'react';
import type { SocialPlatformId } from '../data/brandData';

interface IconProps {
  className?: string;
}

export const StarOfDavidMark: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <polygon points="12 2.5 20.5 17 3.5 17" />
    <polygon points="12 21.5 20.5 7 3.5 7" />
  </svg>
);

export const SocialGlyph: React.FC<{ id: SocialPlatformId; className?: string }> = ({
  id,
  className = 'w-5 h-5',
}) => {
  switch (id) {
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.13c-.3-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.34H7.4v3.2h2.75V22h3.35z" />
        </svg>
      );
    case 'email':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
          <path d="m3.5 6 8.5 6.8L20.5 6" />
        </svg>
      );
    case 'snapchat':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12.166 3c2.838 0 4.622 1.808 4.776 4.632.02.37-.013.843-.046 1.247-.015.19-.03.368-.038.522.25.107.56.174.872.174.24 0 .48-.044.696-.126a.83.83 0 0 1 .93.243.82.82 0 0 1-.178 1.202c-.433.298-.945.495-1.392.642-.14.047-.28.093-.392.14.072.345.28.786.652 1.258.597.76 1.44 1.38 2.435 1.797.434.182.68.637.59 1.098-.076.387-.372.69-.756.784-.664.16-1.26.35-1.694.576-.13.068-.222.24-.293.495-.097.345-.252.712-.77.712-.295 0-.627-.09-.987-.187-.465-.126-1.044-.283-1.716-.283-.69 0-1.158.187-1.653.44-.568.292-1.156.594-2.063.594h-.05c-.907 0-1.495-.302-2.062-.593-.495-.254-.963-.44-1.654-.44-.672 0-1.251.156-1.716.282-.36.098-.692.188-.987.188-.518 0-.673-.367-.77-.712-.07-.256-.162-.427-.292-.495-.435-.227-1.03-.416-1.695-.576a.993.993 0 0 1-.756-.784.996.996 0 0 1 .59-1.098c.996-.417 1.839-1.038 2.436-1.797.37-.472.58-.913.652-1.258-.112-.047-.252-.093-.393-.14-.446-.147-.958-.344-1.391-.642a.82.82 0 0 1-.178-1.202.83.83 0 0 1 .93-.243c.215.082.456.126.696.126.311 0 .62-.067.872-.174-.008-.154-.023-.332-.038-.522-.033-.404-.067-.877-.046-1.247C7.543 4.808 9.328 3 12.166 3z" />
        </svg>
      );
    case 'telegram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M21.944 4.198a1.25 1.25 0 0 0-1.304-.195L3.093 11.127a1.15 1.15 0 0 0 .06 2.155l4.383 1.482 1.694 5.383a1.05 1.05 0 0 0 1.728.438l2.587-2.495 4.544 3.35a1.2 1.2 0 0 0 1.884-.71l2.82-15.172a1.25 1.25 0 0 0-.849-1.36zm-4.12 3.748-8.176 7.36-.343 3.222-1.205-3.83 9.724-6.752z" />
        </svg>
      );
  }
};
