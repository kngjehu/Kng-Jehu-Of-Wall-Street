import React, { useRef, useState } from 'react';

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  featured?: boolean;
  onClick?: () => void;
  as?: 'div' | 'a' | 'button';
  href?: string;
  target?: string;
  rel?: string;
}

export const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = '',
  featured = false,
  onClick,
  as = 'div',
  href,
  target,
  rel,
}) => {
  const cardRef = useRef<HTMLElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const sharedClassName = `group relative overflow-hidden rounded-2xl border transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020104] ${
    featured
      ? 'bg-gradient-to-br from-[#2B064A] via-[#19032D] to-[#0D0218] border-[#D99B26]/35 hover:border-[#D99B26]/75'
      : 'bg-gradient-to-br from-[#23053C] via-[#140324] to-[#0A0213] border-[#5B1291]/45 hover:border-[#D99B26]/65'
  } hover:-translate-y-0.5 hover:shadow-[0_18px_48px_-14px_rgba(61,9,102,0.85),0_0_28px_-10px_rgba(217,155,38,0.4)] ${className}`;

  const spotlightStyle: React.CSSProperties = {
    opacity: hovered ? 1 : 0,
    background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, rgba(217, 155, 38, 0.14), rgba(91, 18, 145, 0.26) 48%, transparent 78%)`,
  };

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={spotlightStyle}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#D99B26]/65 to-transparent opacity-45 transition-opacity duration-200 group-hover:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </>
  );

  if (as === 'a' && href) {
    return (
      <a
        ref={cardRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        onPointerMove={handlePointerMove}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        className={`block ${sharedClassName}`}
      >
        {innerContent}
      </a>
    );
  }

  if (as === 'button') {
    return (
      <button
        ref={cardRef as React.RefObject<HTMLButtonElement>}
        type="button"
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        className={`w-full text-left cursor-pointer ${sharedClassName}`}
      >
        {innerContent}
      </button>
    );
  }

  return (
    <div
      ref={cardRef as React.RefObject<HTMLDivElement>}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className={sharedClassName}
    >
      {innerContent}
    </div>
  );
};
