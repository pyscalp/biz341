import React from 'react';

/**
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {React.ElementType} [props.as='button']
 * @param {'primary' | 'secondary'} [props.variant='primary']
 * @param {string} [props.className]
 * @param {() => void} [props.onClick]
 */
export default function Button({ children, as: Component = 'button', variant = 'primary', className = '', ...props }) {
  const baseStyles = 'inline-flex items-center justify-center px-6 py-3 font-semibold rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variants = {
    primary: 'bg-primary text-white hover:bg-opacity-90 focus:ring-primary',
    secondary: 'bg-secondary text-white hover:bg-opacity-90 focus:ring-secondary',
    outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary',
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  return (
    <Component className={combinedClassName} {...props}>
      {children}
    </Component>
  );
}