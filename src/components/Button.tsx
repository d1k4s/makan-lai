import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'disabled';
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', href, className = '', children, ...props }) => {
  const baseStyle = "px-6 py-3 font-sans uppercase tracking-wider text-sm font-bold transition-all text-center flex items-center justify-center border";
  
  let variantStyle = "";
  if (variant === 'primary') {
    variantStyle = "bg-emas text-primary-dark border-transparent hover:bg-canvas";
  } else if (variant === 'secondary') {
    variantStyle = "border-primary text-primary hover:bg-primary hover:text-canvas";
  } else if (variant === 'disabled' || props.disabled) {
    variantStyle = "bg-canvas text-text-muted border-primary/10 cursor-not-allowed";
  }

  if (href && variant !== 'disabled' && !props.disabled) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${baseStyle} ${variantStyle} ${className}`}>
        {children}
      </a>
    );
  }

  return (
    <button className={`${baseStyle} ${variantStyle} ${className}`} disabled={variant === 'disabled'} {...props}>
      {children}
    </button>
  );
};