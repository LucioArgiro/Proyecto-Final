const Footer = () => {
  return (
    <footer className="bg-[#f9f6ef] text-gray-800 px-8 py-12">
      {/* Grid principal */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Newsletter */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Newsletter</h2>
          <p className="text-sm mb-4">
            Subscribe to our newsletter to get more informations
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Email"
              className="w-full px-3 py-2 border border-gray-300 focus:outline-none"
            />
            <button className="bg-green-800 text-white px-4 py-2 hover:bg-green-700">
              Subscribe
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Navigation</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Home</a></li>
            <li><a href="#" className="hover:underline">Campaign</a></li>
            <li><a href="#" className="hover:underline">Team</a></li>
          </ul>
        </div>

        {/* About Us */}
        <div>
          <h2 className="text-lg font-semibold mb-2">About Us</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">About Us</a></li>
            <li><a href="#" className="hover:underline">Contact</a></li>
            <li><a href="#" className="hover:underline">Address</a></li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Help</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Donor Guide</a></li>
            <li><a href="#" className="hover:underline">FAQ</a></li>
            <li><a href="#" className="hover:underline">We Are Hiring</a></li>
            <li><a href="#" className="hover:underline">Returns</a></li>
          </ul>
        </div>
      </div>

      {/* Línea divisoria */}
      <hr className="my-8 border-gray-300" />

      {/* Bottom */}
      <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
       
      </div>
    </footer>
  );
};

export { Footer };