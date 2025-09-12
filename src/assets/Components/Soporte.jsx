const Soporte = () => {
  return (
    <section className="bg-[#F9F4E8] py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <h2 className="text-6xl font-bold text-[#1A3A2D] leading-tight">
            Support Your <br /> Community
          </h2>
          <div className="w-14 h-[2px] bg-[#1A3A2D] my-4"></div>
          <p className="text-gray-700 max-w-2xl text-base">
            The legal definition of a charitable organization (and of charity)
            varies between countries and in charity law affects charitable
            organizations also vary.
          </p>
        </div>

        {/* Grid de Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">

          {/* Card 1 */}
          <div className="bg-white overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-2 cursor-pointer">
            <div className="overflow-hidden">
              <img src="/image/Soporte/Covid19.jpg" alt="Covid - 19" className="w-full h-60 object-cover object-[25%_75%] transition-transform duration-500 hover:scale-105"/>
            </div>
            <div className="p-5">
              <p className="font-semibold text-lg text-[#1A3A2D]">Covid - 19</p>
            </div>
          </div>
          <div className="bg-white overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-2 cursor-pointer">
            <div className="overflow-hidden">
              <img src="/image/Soporte/Bolsa.jpg" alt="Food Bank" className="w-full h-60 object-cover object-[25%_75%]transition-transform duration-500 hover:scale-105" />
            </div>
            <div className="p-5">
              <p className="font-semibold text-lg text-[#1A3A2D]">Food Bank</p>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center">
            <div className="bg-white overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-2 cursor-pointer -mt-[17rem]">
              <div className="overflow-hidden">
                <img src="/image/Soporte/Botella.jpg" alt="Safe Water" className="w-full h-[28rem] object-cover object-[50%_10%] transition-transform duration-500 hover:scale-105" />
              </div>
              <div className="p-5">
                <p className="font-semibold text-lg text-[#1A3A2D]">Safe Water</p>
              </div>
            </div>
            <div className="mt-5">
              <a href="#" className="font-semibold text-[#1A3A2D] underline hover:text-green-700 transition-colors">
                View All Campaign
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export { Soporte };
