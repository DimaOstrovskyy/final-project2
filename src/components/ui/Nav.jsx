import React from 'react'

const LINKS = [
    { label: "Who we are", href: "#" },
    { label: "Contacts", href: "#" },
    { label: "Menu", href: "#" }
]

const Nav = ({ className = "" }) => {
    return (
        <nav className={className}>
            <ul className='flex items-center gap-8 tablet:gap-10 desktop:gap-12'>
                {LINKS.map(link => (
                    <li key={link.label}>
                        <a href={link.href} className='font-alt font-medium text-[12px] text-black transition-colors hover:text-brand'>
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default Nav