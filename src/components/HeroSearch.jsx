import './HeroSearch.css'

const links = [
    { label: 'Browse services', href: '#services' },
    { label: 'Explore public projects', href: '#projects' },
]

function Chevron() {
    return (
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="search-chevron"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="m9 5 7 7-7 7" />
        </svg>
    )
}

function HeroSearch() {
    return (
        <div className="search">
            {/* Goes to #services with the search words in ?q= */}
            <form role="search" action="#services" className="search-form">
                <label className="search-field">
                    <span className="sr-only">Search Better Gerona</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="search-icon" strokeLinecap="round">
                        <circle cx="11" cy="11" r="7" />
                        <path d="m16 16 5 5" />
                    </svg>
                    <input
                        type="search"
                        name="q"
                        required
                        placeholder="Search services, offices or hotlines"
                        className="search-input"
                    />
                </label>
                <button type="submit" className="search-button">
                    Search
                    <Chevron />
                </button>
            </form>
            <ul className="search-links">
                {links.map(({ label, href }) => (
                    <li key={href}>
                        <a href={href} className="search-link">
                            {label}
                            <Chevron />
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default HeroSearch
