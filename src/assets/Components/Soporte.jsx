const Soporte = () => {
  return (
    <section className="bg-[#FAF7F2] py-16 px-8 md:px-16">
      <div className="max-w-6xl mx-auto">
        
        {/* Encabezado */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-[#1A3A2D] leading-snug">
            Support Your <br /> Community
          </h2>
          <div className="w-12 h-[2px] bg-[#1A3A2D] my-4"></div>
          <p className="text-gray-700 max-w-2xl">
            The legal definition of a charitable organization (and of charity) 
            varies between countries and in charity law affects charitable 
            organizations also vary.
          </p>
        </div>

        {/* Grid de campañas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="bg-white">
            <img 
              src="/image/Covid19.jpg" 
              alt="Covid-19" 
              className="w-full h-60 object-cover object-[25%_75%]"
            />
            <div className="p-4">
              <p className="font-semibold text-lg">Covid - 19</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white shadow-md">
            <img 
              src="/image/foodbank.jpg" 
              alt="Food Bank" 
              className="w-full h-60 object-cover"
            />
            <div className="p-4">
              <p className="font-semibold text-lg">Food Bank</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white shadow-md">
            <img 
              src="/image/safewater.jpg" 
              alt="Safe Water" 
              className="w-full h-60 object-cover"
            />
            <div className="p-4">
              <p className="font-semibold text-lg">Safe Water</p>
            </div>
          </div>

        </div>

        {/* Link inferior */}
        <div className="mt-6 text-right">
          <a 
            href="#"
            className="font-semibold text-[#1A3A2D] hover:underline"
          >
            View All Campaign
          </a>
        </div>

      </div>
    </section>
  );
};

export { Soporte };
