const Donacion = () => {
  return (
    <section className="relative bg-[#00715D] min-h-[320px] flex items-center justify-evenly overflow-hidden">
      {/* SVG Líneas decorativas */}
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 800 400"
      >
        {/* Línea superior */}
        <path
          d="M 0 100 C 200 0, 600 200, 800 100"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="30"
          fill="none"
        />
        {/* Línea central */}
        <path
          d="M 0 250 C 250 150, 550 350, 800 250"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="30"
          fill="none"
        />
        {/* Línea inferior */}
        <path
          d="M 0 380 C 300 280, 500 480, 800 380"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="30"
          fill="none"
        />
      </svg>

      {/* Contenido */}
      <div className="relative z-10 flex items-center justify-evenly w-[100%]">
        {/* Texto */}
        <h2 className="text-white text-5xl font-bold max-w-xl mr-[25%]">
          Let’s Help Other With <br /> Your Charity
        </h2>

        {/* Botón */}
        <button className="bg-[#FDD65B] text-[#1A3A2D] font-semibold px-6 py-3 rounded-sm shadow hover:bg-[#fcd34d]/90 transition">
          Donate Now
        </button>
      </div>
    </section>
  );
};

export { Donacion };
