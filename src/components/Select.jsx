import React, {useId} from 'react'

const Select = React.forwardRef(({
    options,
    label,
    className = '',
    ...props
}, ref) => {
  const id = useId();

  return (
    <div className='w-full'>
        {label && (
            <label 
                htmlFor={id} 
                className='block text-sm font-medium text-theme-secondary mb-2'
            >
                {label}
            </label>
        )}
        <select
            {...props}
            id={id}
            ref={ref}
            className={`input-modern w-full cursor-pointer ${className}`}
        >
            {options?.map((option) => (
                <option
                    key={option}
                    value={option}
                    className="bg-theme-secondary text-theme-primary"
                >
                    {option.charAt(0).toUpperCase() + option.slice(1)}
                </option>
            ))}
        </select>
    </div>
  )
})

export default Select