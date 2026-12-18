import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import About from '../components/About'
import Programs from '../components/Programs'
import Mentoring from '../components/Mentoring'
import CoreValues from '../components/CoreValues'
import CorePillars from '../components/CorePillars'
import { MENTORING_APPLICATIONS_OPEN } from '../config/features'

function Home() {
    const { state } = useLocation()

    useEffect(() => {
        if (state?.scrollToPrograms) {
            document.getElementById('programs')?.scrollIntoView()
        }
    }, [state])

    return (
        <div>
            <Hero />
            <About />
            <CoreValues />
            <CorePillars />
            <Programs />
            {MENTORING_APPLICATIONS_OPEN && <Mentoring />}
        </div>
    )
}

export default Home
