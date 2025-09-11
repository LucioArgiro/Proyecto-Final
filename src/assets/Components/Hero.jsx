import { Navbar } from "./Navbar"

const Hero = () => {
  return (
    <section className="grid md:grid-cols-2 min-h-screen">
      <div className="bg-[#F9F4E8] flex flex-col justify-between p-12">
        <h1 className="text-2xl font-bold">Ta<span className="text-green-700">•</span></h1>
        <div className="mt-10">
          <h2 className="text-5xl font-bold text-gray-900 leading-tight">
            Charity Is An <br /> Act Of A Soft <br /> Heart.
          </h2>
          <p className="mt-6 text-gray-600 text-lg max-w-md">
            We've spent the last 5 years helping over{" "}
            <span className="font-semibold">25,000</span> teams just like yourself create and sustain successful online support.
          </p>
          <div className="mt-8 flex items-center gap-8 relative">

            <button className="px-6 py-3 bg-green-700 text-white font-semibold rounded-md shadow hover:bg-green-800 transition z-10">
              Donate Now
            </button>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 200 100"
              className="absolute left-36 -top-4 w-40 h-15 text-black-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            >
              <path d=" M10,60 Q40,-20 50,50 Q60,90 70,70 Q90,30 100,45 Q120,100 140,65" />
              <path d="M140,65 L145,75 L155,60 L135,55 " fill="currentColor" />
            </svg>
            <div className="relative ml-36">
              <button>
              <div className="w-14 h-14 bg-yellow-400 rounded-full flex items-center justify-center cursor-pointer hover:bg-yellow-300 transition-colors z-10">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="black">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <div className="absolute -inset-10 flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 120 120">
                  <defs>
                    <path
                      id="circle-path"
                      d="M 60, 60 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                      fill="none"
                    />
                  </defs>
                  <text className="fill-gray-600 font-medium" style={{ fontSize: "12px", letterSpacing: "3px" }}>
                    <textPath href="#circle-path" startOffset="0%">
                      Learn about us • Watch this video
                    </textPath>
                  </text>
                </svg>
              </div>
              </button>
            </div>
          </div>
        </div>

        {/* Redes Sociales */}
        <div className="mt-12 flex justify-evenly text-black">
          <a href="#">Youtube</a>
          <span>•</span>
          <a href="#">Facebook</a>
          <span>•</span>
          <a href="#">Instagram</a>
        </div>
      </div>

      {/* Columna Derecha (Navbar + Imagen) */}
      <Navbar />
    </section>
  )
}

export { Hero }
