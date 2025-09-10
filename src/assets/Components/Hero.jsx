import { Navbar } from "./Navbar"


const Hero = () => {
    return (

        <section className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-[#F9F4E8] p-6 rounded-lg shadow-lg">
                <h1 className="text-2xl font-bold">Ta<span className="text-green-700">•</span></h1>
                <h2 className="text-5xl font-bold text-gray-900 leading-tight">
                    Charity Is An <br /> Act Of A Soft <br /> Heart.
                </h2>
                <p className="mt-6 text-gray-600 text-lg">
                    We've spent the last 5 years helping over <span className="font-semibold">25,000</span>
                    teams just like yourself create and sustain successful online support.
                </p>
                <div className="mt-8 flex gap-4 items-center">
                    <button className="px-6 py-3 bg-green-700 text-white font-semibold rounded-md shadow hover:bg-green-800 transition">
                        Donate Now
                    </button>
                    <button className="flex items-center gap-2 text-gray-700 hover:text-green-700 transition">
                        <span className="w-10 h-10 flex items-center justify-center bg-yellow-200 rounded-full shadow">
                            ▶
                        </span>
                        <span>Learn about us</span>
                    </button>
                </div>
                <div className="mt-10 flex gap-6 text-gray-500">
                    <a href="#">Youtube</a>
                    <span>.</span>
                    <a href="#">Facebook</a>
                    <span>.</span>
                    <a href="#">Instagram</a>
                </div>
            </div>
            <Navbar/>
        </section>
    )
}
export { Hero }