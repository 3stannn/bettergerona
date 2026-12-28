import geronaLogo from '../assets/better-gerona-logo.svg'
import Hotlines from '../components/Hotlines'
import PhilippineTime from '../components/PhilippineTime'
import './Navbar.css'

function Navbar() {
    return (
        <header>
            <Hotlines />

            <div className="border-b border-neutral-200 bg-neutral-100">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4">
                    <a href="https://bettergov.ph" className="parent-link">
                        BetterGov Philippines
                    </a>
                    <PhilippineTime />
                </div>
            </div>

            <nav aria-label="Main" className="border-b border-neutral-200 bg-white">
                <div className="navbar">
                    <a href="/" className="navbar-logo">
                        <img src={geronaLogo} alt="Better Gerona home" width="1840" height="700" />
                    </a>
                </div>
            </nav>
        </header>
    )
}

export default Navbar
