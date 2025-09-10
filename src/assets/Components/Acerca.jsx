const Acerca = () => {
  return (
    <section className="bg-[#FAF7F2] relative">
      {/* Línea gris superior */}
      <div className="border-t border-gray-300"></div>

      <div className="flex justify-center py-16 relative">
        <div className="flex items-center w-[50%] bg-white shadow-md relative">
          {/* Texto detrás */}
          <div className="bg-white text-center md:text-left p-12 relative z-40">
            <h2 className="text-4xl font-bold text-[#1A3A2D] mb-4">About Us</h2>
            <div className="w-12 h-[2px] bg-[#1A3A2D] mx-auto md:mx-0 mb-6"></div>
            <p className="text-gray-700 leading-relaxed mb-6">
              The legal definition of a charitable organization (and of charity)
              varies between countries and in some instances regions of the country.
              The regulation, the tax treatment, and the way in which charity law affects
              charitable organizations also vary.
            </p>
            <a href="#" className="font-semibold text-[#1A3A2D] underline">Read More</a>
          </div>

          {/* Imagen encima */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 -ml-20 z-20">
            <div className="w-[400px] h-[400px] bg-[#d1bfa7] rounded-t-full overflow-hidden">
              <img src="/image/Acerca.jpg" alt="About us" className="w-full h-full object-cover object-top"/>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-300"></div>
    </section>
  );
};

export { Acerca };
