import React from 'react'
import Container from './ui/container'
import Logo from './ui/Logo'
import Nav from './ui/Nav'

const Header = ({
    user, onSignUpClick, onLogout
}) => {
    return (
        <header className='sticky top-0 z-40 h-20 w-full bg-white shadow-sm'>
            <Container className='flex h-full items-center justify-between'>
                <div className='flex gap-8 items-center desktop:gap-16'>
                    <Logo className='h-14 w-20.5 shrink-0' />
                    <Nav className='tablet:block max-tablet:hidden' />
                </div>
                <div className='flex items-center gap-4'>
                    {
                        user ? (
                            <button type='button' onClick={onLogout} title='Log out' className='max-w-35 truncate font-alt font-medium text-[13px] transition-colors hover:text-brand'>
                                {user.username}
                            </button>
                        ) : (
                            <button type='button' onClick={onSignUpClick} className='btn-pill px-5 py-2.5 text-[12px]'>Sign Up</button>
                        )
                    }

                    <img src="/assets/avatar.png" alt="User avatar" className='h-12.5 w-12.5 rounded-full object-cover'/>

                </div>
            </Container>
        </header>
    )
}

export default Header