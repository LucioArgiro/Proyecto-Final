const Donacion = () => {
  return (
    <section
      className="relative min-h-[320px] flex items-center justify-evenly overflow-hidden bg-no-repeat bg-cover bg-center bg-[url('/image/FONDO.png')]">
      <div className="relative z-10 flex items-center justify-evenly w-full px-6">
        <h2 className="text-white text-5xl font-bold max-w-xl mr-[10%]">
          Let’s Help Other With <br /> Your Charity
        </h2>
        <button className="bg-[#FDD65B] text-[#1A3A2D] font-semibold px-6 py-3 rounded-sm shadow transition-all duration-300 ease-in-out transform hover:bg-[#fcd34d]/90 hover:scale-105 hover:shadow-lg">Donate Now</button>
      </div>
    </section>
  );
};

export { Donacion };
