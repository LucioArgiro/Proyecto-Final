const Acerca = () => {
  return (
    <section className="bg-[#FAF7F2] relative">
      <div className="flex justify-center">
        <div className="w-[75%] border-t border-gray-300"></div>
      </div>

      <div className="flex justify-center py-16 relative">
        <div className="flex items-center w-[70%] max-w-5xl bg-white relative mt-20">
          {/* Imagen redonda */}
          <div className="absolute left-9 bottom-0 -ml-20 z-20">
            <div className="w-[380px] h-[380px] bg-[#d1bfa7] rounded-t-full overflow-hidden">
              <img src="/image/Personas/Acerca.jpg" alt="About us" className="w-full h-full object-cover object-top"/>
            </div>
          </div>
          <div className="ml-[40%] text-left p-7 relative z-20 w-[100%]">
            <h2 className="text-5xl font-bold text-black mb-4">About Us</h2>
            <div className="w-12 h-[2px] bg-[#1A3A2D] mb-6"></div>
            <p className="text-gray-700 leading-relaxed mb-6">
              The legal definition of a charitable organization (and of charity)
              varies between countries and in some instances regions of the country.
              The regulation, the tax treatment, and the way in which charity law
              affects charitable organizations also vary.
            </p>
            <a href="#" className="font-semibold text-[#1A3A2D] underline">Read More</a>
          </div>
        </div>
      </div>
      <div className="flex justify-center">
        <div className="w-[75%] border-t border-gray-300"></div>
      </div>
    </section>
  );
};

export { Acerca };
