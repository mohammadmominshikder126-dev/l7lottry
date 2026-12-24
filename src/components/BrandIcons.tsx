import React from 'react';

interface IconProps {
  className?: string;
}

export function TelegramIcon({ className = 'w-8 h-8' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M21.944 4.212c.24-.978-.342-1.362-.984-1.12L2.37 10.26c-.896.35-.884.855-.162 1.078l4.765 1.488 11.064-6.976c.521-.317.997-.146.606.201l-8.963 8.088-.348 4.922c.487 0 .702-.222.976-.486l2.345-2.28 4.876 3.601c.898.496 1.543.241 1.767-.83l3.148-14.854z" />
    </svg>
  );
}
