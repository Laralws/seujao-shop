import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glassmorphism?: boolean;
}

export const Card: React.FC<CardProps> = ({
  glassmorphism = true,
  className = '',
  children,
  ...props
}) => {
  return (
    <div
      className={`
        ${glassmorphism
          ? 'bg-white bg-opacity-5 backdrop-blur-xl border border-white border-opacity-10'
          : 'bg-elite-gray border border-elite-gold border-opacity-30'
        }
        rounded-xl p-6 transition-all duration-300
        hover:shadow-gold-glow hover:border-elite-gold hover:border-opacity-60
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};
