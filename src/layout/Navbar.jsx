import geronaLogo from '../assets/better-gerona-logo.svg'

const hotlines = [
    { label: 'PNP', number: '09318981844' },
    { label: 'BFP', number: '09321339523' },
    { label: 'MDRRMO', number: '09178079276' },
]

function Navbar() {
    return (
        <header className="font-[Inter,system-ui,sans-serif] text-neutral-900 antialiased">
            {/* Emergency hotlines */}
            <section aria-label="Emergency hotlines" className="bg-[#1A3B9C] text-white">
                <div className="mx-auto flex max-w-6xl flex-col px-4 pt-2 text-[13px] sm:flex-row sm:items-center sm:justify-between sm:pt-0">
                    <p className="font-semibold">Emergency Hotlines</p>
                    <ul className="grid grid-cols-3 gap-2 sm:flex sm:gap-5 md:gap-8">
                        {hotlines.map(({ label, number }) => (
                            <li key={label}>
                                <a
                                    href={`tel:${number}`}
                                    className="flex min-h-11 flex-col justify-center leading-tight underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-white sm:flex-row sm:items-center sm:gap-1.5"
                                >
                                    <span className="font-semibold">{label}</span>
                                    <span>{number}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Parent project */}
            <div className="border-b border-neutral-200 bg-neutral-100">
                <div className="mx-auto flex max-w-6xl px-4">
                    <a
                        href="https://bettergov.ph"
                        className="flex min-h-11 items-center text-[13px] text-neutral-600 underline-offset-4 hover:text-[#1A3B9C] hover:underline focus-visible:outline-2 focus-visible:outline-[#1A3B9C] sm:min-h-9"
                    >
                        BetterGov Philippines
                    </a>
                </div>
            </div>

            {/* Main navigation */}
            <nav aria-label="Main" className="border-b border-neutral-200 bg-white">
                <div className="mx-auto flex min-h-20 max-w-6xl items-center justify-between gap-6 px-4 py-2">
                    <a
                        href="/"
                        className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A3B9C]"
                    >
                        <img
                            className="h-auto w-36 sm:w-40"
                            src={geronaLogo}
                            alt="Better Gerona home"
                            width="1840"
                            height="700"
                        />
                    </a>
                </div>
            </nav>
        </header>
    )
}

export default Navbar
