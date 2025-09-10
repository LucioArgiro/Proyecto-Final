const Navbar = () => {
    return (
        <div>
            <section className=" bg-[#fdd65b]">
                <nav className="flex justify-around items-center text-gray-700 font-medium x-8 py-6">
                    <a href="#" className="hover:text-green-700">About Us</a>
                    <span className="text-xl font-bold text-black">.</span>
                    <a href="#" className="hover:text-green-700">Campaign</a>
                    <span className="text-xl font-bold text-black">.</span>
                    <a href="#" className="hover:text-green-700">Contact Us</a>
                </nav>
                 <div className="flex mt-10">
                <img src="https://images.pexels.com/photos/1456951/pexels-photo-1456951.jpeg" alt="Gente sonriendo" className="vh-[100%] w-[80%]" />
            </div>
            </section>
           
        </div>
    );
}

export { Navbar }