import HeroSearch from './HeroSearch'
import './Hero.css'

function Hero() {
    return (
        <section className="hero">
            <p className="hero-location">Gerona, Tarlac City, Philippines</p>
            <div className="hero-body">
                <div className="hero-text">
                    <h1 className="hero-title">
                        Gerona services,
                        <br /> easier to find.
                    </h1>
                    <p className="hero-intro">
                        Public services, offices and emergency contacts for the people of Gerona, Tarlac.
                    </p>
                    <HeroSearch />
                </div>
            </div>
        </section>
    )
}

export default Hero
