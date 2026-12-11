import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: { box: 'w-9 h-9', px: 36 },
  md: { box: 'w-11 h-11', px: 44 },
  lg: { box: 'w-16 h-16', px: 64 },
};

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'sm', className = '' }) => {
  const dims = SIZE_MAP[size];

  return (
    <div
      className={`${dims.box} rounded-full bg-[#111A22] border border-[#00D69A]/45 p-0.5 shrink-0 overflow-hidden shadow-[0_0_20px_rgba(0,214,154,0.14)] ${className}`}
    >
      <picture>
        <source srcSet="/assets/logo-256.webp" type="image/webp" />
        <img
          src="/assets/logo-256.png"
          alt="USDT Mining application logo"
          width={dims.px}
          height={dims.px}
          className="w-full h-full object-cover rounded-full"
        />
      </picture>
    </div>
  );
};
