import React from 'react'

const Container = ({
    children, className
}) => {
  return (
    <div className={`mx-auto w-full max-w-285 px-5 tablet:px-8 ${className}`}>
        {children}
    </div>
  )
}

export default Container