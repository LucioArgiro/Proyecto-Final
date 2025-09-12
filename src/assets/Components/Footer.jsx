const Footer = () => {
  return (
    <footer className="bg-[#f9f6ef] text-gray-800 px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h2 className="text-lg font-semibold mb-2">Newsletter</h2>
          <p className="text-sm mb-4">
            Subscribe to our newsletter to get more informations
          </p>
          <div className="flex">
            <input type="email" placeholder="Email" className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-700 transition"/>
            <button className="bg-green-800 text-white px-4 py-2 transition-all duration-300 hover:bg-green-700 hover:scale-105 hover:shadow-lg">
              Subscribe
            </button>
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-2">Navigation</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="transition-colors hover:text-green-800">Home</a></li>
            <li><a href="#" className="transition-colors hover:text-green-800">Campaign</a></li>
            <li><a href="#" className="transition-colors hover:text-green-800">Team</a></li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-2">About Us</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="transition-colors hover:text-green-800">About Us</a></li>
            <li><a href="#" className="transition-colors hover:text-green-800">Contact</a></li>
            <li><a href="#" className="transition-colors hover:text-green-800">Address</a></li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-2">Help</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="transition-colors hover:text-green-800">Donor Guide</a></li>
            <li><a href="#" className="transition-colors hover:text-green-800">FAQ</a></li>
            <li><a href="#" className="transition-colors hover:text-green-800">We Are Hiring</a></li>
            <li><a href="#" className="transition-colors hover:text-green-800">Returns</a></li>
          </ul>
        </div>
      </div>
      <hr className="my-8 border-gray-300" />
      <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
        <p className="hover:text-gray-800 transition-colors">© 2025 Your Charity. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-green-800 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-green-800 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export { Footer };
