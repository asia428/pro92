import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 absolute top-0 left-0 w-full z-20 bg-black/30">
        <h1 className="text-2xl font-extrabold text-yellow-400">TravelMate</h1>
        <nav className="hidden md:flex space-x-6 font-medium">
          <Link href="/" className="hover:text-yellow-300">Home</Link>
          <Link href="/destinations" className="hover:text-yellow-300">Destinations</Link>
          <Link href="/about" className="hover:text-yellow-300">About</Link>
          <Link href="/contact" className="hover:text-yellow-300">Contact</Link>
        </nav>
        <button className="px-4 py-2 bg-yellow-400 text-black rounded-lg font-semibold hover:bg-yellow-300 transition">
          Book Now
        </button>
      </header>

      {/* Hero Section with Background Image */}
      <section className="relative h-screen flex items-center justify-center text-center">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          alt="Travel Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 space-y-6">
          <h2 className="text-5xl md:text-6xl font-extrabold">
            Discover The <span className="text-yellow-400">World</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto text-gray-200">
            Explore breathtaking destinations, cultures, and adventures 
            with TravelMate — your journey starts here.
          </p>
          <button className="px-6 py-3 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-300 transition">
            Start Exploring
          </button>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="px-8 py-20 bg-gray-900">
        <h3 className="text-3xl font-bold mb-10 text-center text-yellow-400">Top Destinations</h3>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          
          {/* Destination 1 */}
          <div className="bg-gray-800 rounded-xl overflow-hidden hover:scale-105 transition shadow-lg">
            <img 
              src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad" 
              alt="Paris" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6 space-y-3">
              <h4 className="text-xl font-bold">Paris, France</h4>
              <p className="text-gray-300">The city of love and lights with timeless charm.</p>
              <button className="text-yellow-400 font-semibold hover:underline">View More →</button>
            </div>
          </div>

          {/* Destination 2 */}
          <div className="bg-gray-800 rounded-xl overflow-hidden hover:scale-105 transition shadow-lg">
            <img 
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470" 
              alt="Mountains" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6 space-y-3">
              <h4 className="text-xl font-bold">Swiss Alps</h4>
              <p className="text-gray-300">Snowy mountains and scenic adventures await you.</p>
              <button className="text-yellow-400 font-semibold hover:underline">View More →</button>
            </div>
          </div>

          {/* Destination 3 */}
          <div className="bg-gray-800 rounded-xl overflow-hidden hover:scale-105 transition shadow-lg">
            <img 
              src="https://images.unsplash.com/photo-1493558103817-58b2924bce98" 
              alt="Beach" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6 space-y-3">
              <h4 className="text-xl font-bold">Bali, Indonesia</h4>
              <p className="text-gray-300">Relax on golden beaches and enjoy tropical vibes.</p>
              <button className="text-yellow-400 font-semibold hover:underline">View More →</button>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
