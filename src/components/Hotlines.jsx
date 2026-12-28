import { useEffect, useState } from 'react'
import { emergencyContacts } from '../data/emergencyContacts'
import './Hotlines.css'

const ROTATE_MS = 4000

const hotlines = emergencyContacts.map(({ label, smart, globe, landlines }) => ({
    label,
    numbers: [smart, globe, ...landlines],
}))

// Every office's first number, then every second number, and so on
const carouselItems = [0, 1, 2, 3].flatMap((round) =>
    hotlines
        .filter(({ numbers }) => numbers[round])
        .map(({ label, numbers }) => ({ label, number: numbers[round] })),
)

// 0456282098 -> (045) 628 2098, mobile numbers stay as they are
const formatNumber = (number) => number.replace(/^(045)(\d{3})(\d{4})$/, '($1) $2 $3')

// Phones and tablets
function HotlineCarousel() {
    return (
        <div className="hotline-carousel">
            <p className="hotline-carousel-title">
                <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="size-4 fill-none stroke-current stroke-2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Hotlines:
            </p>
            <div
                className="hotline-viewport"
                onBlur={(event) => {
                    // Focusing a number scrolls it into view, which would break the loop
                    event.currentTarget.scrollLeft = 0
                }}
            >
                <div className="hotline-track">
                    {/* The list is there twice so the loop has no gap */}
                    {[false, true].map((isCopy) => (
                        <ul
                            key={String(isCopy)}
                            aria-hidden={isCopy}
                            className={isCopy ? 'hotline-group hotline-group-copy' : 'hotline-group'}
                        >
                            {carouselItems.map(({ label, number }) => (
                                <li key={number} className="flex items-center">
                                    <a
                                        href={`tel:${number}`}
                                        tabIndex={isCopy ? -1 : undefined}
                                        className="hotline-link"
                                    >
                                        <span className="font-semibold">{label}</span>
                                        <span className="tabular-nums">{formatNumber(number)}</span>
                                    </a>
                                    <span className="hotline-dot" />
                                </li>
                            ))}
                        </ul>
                    ))}
                </div>
            </div>
        </div>
    )
}

// Desktop: one number per office, switching every few seconds
function HotlineList() {
    const [step, setStep] = useState(0)
    const [hovered, setHovered] = useState(false)
    const [focused, setFocused] = useState(false)
    const paused = hovered || focused

    useEffect(() => {
        // Don't change a number while someone is about to click it
        if (paused) return
        const timer = setInterval(() => setStep((current) => current + 1), ROTATE_MS)
        return () => clearInterval(timer)
    }, [paused])

    return (
        <ul
            className="hotline-list"
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            onFocus={(event) => setFocused(event.target.matches(':focus-visible'))}
            onBlur={() => setFocused(false)}
        >
            {hotlines.map(({ label, numbers }) => {
                const active = step % numbers.length

                return (
                    <li key={label}>
                        <a href={`tel:${numbers[active]}`} className="hotline-link">
                            <span className="font-semibold">{label}</span>
                            <span className="hotline-numbers">
                                {numbers.map((number, index) => (
                                    <span
                                        key={number}
                                        aria-hidden={index !== active}
                                        className={index === active ? 'is-active' : undefined}
                                    >
                                        {formatNumber(number)}
                                    </span>
                                ))}
                            </span>
                        </a>
                    </li>
                )
            })}
        </ul>
    )
}

function Hotlines() {
    return (
        <section aria-label="Emergency hotlines" className="bg-alert text-white">
            <div className="mx-auto max-w-6xl px-4 text-sm lg:flex lg:items-center lg:justify-between">
                <HotlineCarousel />
                <p className="hidden font-semibold lg:block">Emergency Hotlines</p>
                <HotlineList />
            </div>
        </section>
    )
}

export default Hotlines
