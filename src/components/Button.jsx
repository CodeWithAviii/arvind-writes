import React from 'react'

export default function Button({
    children,
    type = "button",
    bgColor,
    textColor = "text-white",
    className = "",
    disabled = false,
    ...props
}) {
  const baseClasses = bgColor 
    ? `px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${bgColor} ${textColor}`
    : 'btn-primary';
    
  return (
    <button 
      className={`${baseClasses} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`} 
      type={type}
      disabled={disabled}
      {...props}
    >
        {children}
    </button>
  )
}
