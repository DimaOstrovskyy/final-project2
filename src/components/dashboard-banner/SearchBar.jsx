import React, { useState } from 'react'
import { FiSearch } from 'react-icons/fi'

const SearchBar = ({ onAddCity }) => {
    const [value, setValue] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()
        if (value.trim() === '') return
        onAddCity(value.trim())
        setValue("")
    }
    return (
        <form onSubmit={handleSubmit} className='flex w-full h-10.5 max-w-156.25 overflow-hidden rounded-[10px] bg-box'>
            <input type="text" value={value} onChange={event => setValue(event.target.value)} placeholder='Search location...' className='min-w-0 flex-1 bg-transparent px-7.25 text-[14px] font-medium text-black placeholder:text-placeholder focus:outline-none' />
            <button type='submit' className='flex w-11.25 shrink-0 items-center justify-center border-1-2 border-black bg-brand text-black hover:bg-brand-hover'>
                <FiSearch className='text-[20px]' />
            </button>
        </form>
    )
}

export default SearchBar