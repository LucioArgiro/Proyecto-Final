const Metricas = () => {
  return (
    <section className="py-16 px-10 bg-[url('/image/FONDO2.png')] bg-cover bg-center">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-white">
        
        <div className="flex items-center gap-4">
          <img src="/image/Iconos/corazon.png" alt="Corazon" className="w-12 h-12 filter invert brightness-0" />
          <div>
            <h3 className="text-4xl font-bold">985+</h3>
            <p className="mt-1 text-lg opacity-90">Donation Received</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <img src="/image/Iconos/caja-abierta-con-dos-corazones.png" alt="Caja con Corazones" className="w-12 h-12 filter invert brightness-0" />
          <div>
            <h3 className="text-4xl font-bold">$10M</h3>
            <p className="mt-1 text-lg opacity-90">Money Donated</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <img src="/image/Iconos/altavoz.png" alt="Altavoz" className="w-12 h-12 filter invert brightness-0" />
          <div>
            <h3 className="text-4xl font-bold">12+</h3>
            <p className="mt-1 text-lg opacity-90">Active Campaigns</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <img src="/image/Iconos/simbolo-de-la-paz.png" alt="Moneda" className="w-16 h-16 filter invert brightness-0" />
          <div>
            <h3 className="text-4xl font-bold">$60M</h3>
            <p className="mt-1 text-lg opacity-90">Charity in last Year</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export { Metricas };
