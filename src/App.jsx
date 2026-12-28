import Hero from './components/Hero'
import Navbar from './layout/Navbar'

function App() {
    return (
        // Navbar and hero fill the first screen together
        <div className="flex min-h-svh flex-col">
            <Navbar />
            <main className="flex grow flex-col">
                <Hero />
            </main>
        </div>
    )
}

export default App
