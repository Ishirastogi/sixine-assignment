import "./App.css";

function App() {
  return (
    <div className="font-sans bg-background text-text-primary">
      {/* Header */}
      <header className="py-4 px-8 flex justify-between items-center">
        <div className="text-2xl font-bold text-accent">SB T</div>
        <div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
            />
          </svg>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* Hero Image */}
        <section className="px-8">
          <img
            src="https://via.placeholder.com/1200x600"
            alt="Hero Image"
            className="w-full h-auto"
          />
        </section>

        {/* Top Products */}
        <section className="px-8 py-12">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Top Products</h2>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">Sort by</span>
              <select className="border border-gray-300 rounded-md px-2 py-1">
                <option>Price</option>
                <option>Name</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="border border-secondary rounded-lg p-4">
                <img
                  src={`https://via.placeholder.com/400x300?text=Product+${index + 1}`}
                  alt={`Product ${index + 1}`}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h3 className="font-bold">Product Name</h3>
                <p className="text-gray-500">$100</p>
              </div>
            ))}
          </div>
        </section>

        {/* Top Catalogs */}
        <section className="px-8 py-12 bg-secondary">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Top Catalogs</h2>
            <button className="border border-primary text-primary rounded-full px-4 py-2 text-sm">
              View All
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="rounded-lg">
                <img
                  src={`https://via.placeholder.com/400x500?text=Catalog+${index + 1}`}
                  alt={`Catalog ${index + 1}`}
                  className="w-full h-64 object-cover rounded-md mb-4"
                />
                <h3 className="font-bold text-center">Catalog Name</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Main Products */}
        <section className="px-8 py-12">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Main Products</h2>
            <button className="border border-primary text-primary rounded-full px-4 py-2 text-sm">
              View All
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="border border-secondary rounded-lg p-4">
                <img
                  src={`https://via.placeholder.com/400x300?text=Product+${index + 5}`}
                  alt={`Product ${index + 5}`}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h3 className="font-bold">Product Name</h3>
                <p className="text-gray-500">$100</p>
              </div>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="px-8 py-12 bg-secondary">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Categories</h2>
            <button className="border border-primary text-primary rounded-full px-4 py-2 text-sm">
              View All
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="rounded-lg">
                <img
                  src={`https://via.placeholder.com/400x300?text=Category+${index + 1}`}
                  alt={`Category ${index + 1}`}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h3 className="font-bold text-center">Category Name</h3>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-text-primary text-background px-8 py-12">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-accent">SB T</h3>
            <p className="mt-4 text-sm">
              Discover a world of elegance and style with our curated collection of home decor.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">About</a></li>
              <li><a href="#" className="hover:underline">Careers</a></li>
              <li><a href="#" className="hover:underline">Press</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Help</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">FAQ</a></li>
              <li><a href="#" className="hover:underline">Shipping</a></li>
              <li><a href="#" className="hover:underline">Returns</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:underline">Facebook</a>
              <a href="#" className="hover:underline">Instagram</a>
              <a href="#" className="hover:underline">Pinterest</a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-sm">
          <p>&copy; 2024 SB T. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
