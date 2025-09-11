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
                        <div className="relative">
          {/* Main Play Button - Center */}
            <div className="w-12 h-12 bg-yellow-300 rounded-full flex items-center justify-center cursor-pointer hover:bg-yellow-200 transition-colors z-10">
            {/* Play Icon */}
            
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M8 5v14l11-7z" fill="#000" />
              </svg>
            </div>

            {/* Circular Text */}
            <div className="absolute -inset-9 rounded-full flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 120 120">
                <defs>
                  <path
                    id="circle-path"
                    d="M 60, 60 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                    fill="none"
                    stroke="none"
                  />
                </defs>
                <text
                  className="text-xs font-medium fill-gray-600 text-center"
                  style={{ fontSize: '14px', letterSpacing: '3px', }}
                  >
                  <textPath href="#circle-path" startOffset="0%">
                    Learn about us  Watch this video  
                  </textPath>
                </text>
              </svg>
            </div>
          </div>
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