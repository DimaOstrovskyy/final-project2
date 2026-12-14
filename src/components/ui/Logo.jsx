import React from 'react'

const Logo = ({ className = "" }) => {
    return (
        <a className={`inline-block ${className}`} aria-label="24/7 Forecast — home">
            <img src="/assets/logo.png" alt="24/7 Forecast — home" className='h-full w-full object-contain' />
        </a>
    )
}

export default Logo