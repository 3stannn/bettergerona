import { useEffect, useState } from 'react'

// Always Manila time, whatever time zone the visitor's device is set to
const format = (options) => new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', ...options })

const fullDate = format({ weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
const shortDate = format({ month: 'short', day: 'numeric' })
const clock = format({ hour: 'numeric', minute: '2-digit', second: '2-digit' })

function PhilippineTime() {
    const [now, setNow] = useState(() => new Date())

    useEffect(() => {
        let timer
        // Wait for the start of the next second each time, so no second is skipped
        const schedule = () => {
            timer = setTimeout(() => {
                setNow(new Date())
                schedule()
            }, 1000 - (Date.now() % 1000))
        }
        schedule()
        return () => clearTimeout(timer)
    }, [])

    const time = clock.format(now)

    return (
        <p className="text-sm whitespace-nowrap text-neutral-600 tabular-nums">
            {/* The full text is too wide for one line on phones */}
            <span className="sm:hidden">
                PST: {shortDate.format(now)}, {time}
            </span>
            <span className="hidden sm:inline">
                Philippine Standard Time: {fullDate.format(now)}, {time}
            </span>
        </p>
    )
}

export default PhilippineTime
