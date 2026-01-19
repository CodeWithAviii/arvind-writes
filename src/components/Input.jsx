import React, { forwardRef } from 'react'
import { useId } from 'react'

const Input = forwardRef(({
    label,
    type = "text",
    className = "",
    ...props
}, ref) => {
    const id = useId()
     return (
        <div className='w-full'>
            {label && <label
            className='block text-sm font-medium text-theme-secondary mb-2'
            htmlFor={id}>
                {label}
            </label>}
            <input
                type={type}
                className={`input-modern w-full ${className}`}
                ref={ref}
                {...props}
                id={id}
            />
        </div>
     )
})

export default Input