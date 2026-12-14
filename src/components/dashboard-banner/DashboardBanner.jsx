import React from 'react'
import { getHeroDate } from '../../utils/dateTime'
import Container from '../ui/Container'
import SearchBar from './SearchBar'

const DashboardBanner = ({ onAddCity }) => {
    const { day, monthYear, weekday } = getHeroDate()

    return (
        <section className='relative w-full bg-cover bg-center' style={{ backgroundImage: "url(/assets/hero.jpg)" }}>
            <div className='absolute inset-0 bg-black/48' />
            <Container className="relative flex flex-col min-h-130 items-center py-16 text-white tablet:min-h-148.75 tablet:py-25">
                <h1 className='text-center font-semibold text-[32px] tablet:text-40px'>Weather dashboard</h1>
                <div className='mt-10 flex flex-col items-center gap-4 tablet:mt-12.5 tablet:flex-row tablet:items-stretch tablet:justify-center tablet:gap-10'>
                    <p className='max-w-86.25 text-center text-[18px] font-medium tablet:text-right tablet:text-[24px]'>Create your personal list of favorite cities and always be aware of the weather.</p>
                    <span className='w-px bg-white/50 hidden tablet:block' />
                    <p className='text-center font-medium text-[18px] tablet:text-left tablet:text-[24px]'>
                        {monthYear}
                        <br />
                        {weekday}, {day}
                    </p>
                </div>
                <div className='mt-10 flex w-full justify-center tablet:mt-19'>
                    <SearchBar onAddCity={onAddCity} />
                </div>
            </Container>
        </section>

    )
}

export default DashboardBanner