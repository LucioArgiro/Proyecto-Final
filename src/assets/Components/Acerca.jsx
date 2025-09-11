const Acerca = () => {
  return (
    <section className="bg-[#FAF7F2] relative">
      {/* Línea gris superior */}
      <div className="border-t border-gray-300 mb-20" ></div>

      <div className="flex justify-center py-16 relative">
        {/* Contenedor más chico */}
        <div className="flex items-center w-[75%] bg-white relative">
          
          {/* Imagen alineada al borde inferior */}
          <div className="absolute left-0 bottom-0 -ml-20 z-20">
            <div className="w-[400px] h-[400px] bg-[#d1bfa7] rounded-t-full overflow-hidden">
              <img src="/image/Acerca.jpg" alt="About us" className="w-full h-full object-cover object-top"/>
            </div>
          </div>

          {/* Texto alineado a la derecha, más cerca de la imagen */}
          <div className="ml-[40%] text-left p-7 relative z-20 w-[45%]">
            <h2 className="text-5xl font-bold text-[#1A3A2D] mb-4">
              About Us
            </h2>
            <div className="w-12 h-[2px] bg-[#1A3A2D] mb-6"></div>
            <p className="text-gray-700 leading-relaxed mb-6">
              The legal definition of a charitable organization (and of charity)
              varies between countries and in some instances regions of the country.
              The regulation, the tax treatment, and the way in which charity law
              affects charitable organizations also vary.
            </p>
            <a
              href="#"
              className="font-semibold text-[#1A3A2D] underline"
            >
              Read More
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-300"></div>
    </section>
  );
};

export { Acerca };
