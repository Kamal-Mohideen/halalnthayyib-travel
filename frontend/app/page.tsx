import Image from "next/image";
export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      {/* Header */}
      <header className="bg-black text-white">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-6">
          <div className="flex items-center gap-4">

          <Image
            src="/images/logo.png"
            alt="HALAL'N THAYYIB"
            width={340}
            height={85}
            priority
          />

        </div>
          <nav className="hidden md:flex gap-8">
            <a href="#">Home</a>
            <a href="#">Flights</a>
            <a href="#">Hotels</a>
            <a href="#">Umrah</a>
            <a href="#">Destinations</a>
            <a href="#">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-green-50 py-24">
        <div className="max-w-6xl mx-auto text-center px-6">

          <h2 className="text-6xl font-bold text-teal-600 mb-6">
            Travel the World with Confidence
          </h2>

          <p className="text-2xl text-gray-600 mb-10">
            Muslim-Friendly Flights, Hotels & Umrah Packages
          </p>

          {/* Search Box */}
          <div className="bg-white shadow-xl rounded-xl p-6">

            <div className="grid md:grid-cols-5 gap-4">

              <input
                className="border rounded-lg p-3"
                placeholder="From"
              />

              <input
                className="border rounded-lg p-3"
                placeholder="To"
              />

              <input
                type="date"
                className="border rounded-lg p-3"
              />

              <input
                type="date"
                className="border rounded-lg p-3"
              />

              <button className="bg-teal-600 text-white rounded-lg p-3 font-semibold">
                Search Flights
              </button>

            </div>
          </div>

        </div>
      </section>

      {/* Popular Destinations */}
      <section className="max-w-6xl mx-auto py-20 px-6">

        <h3 className="text-4xl font-bold text-center mb-12">
          Popular Destinations
        </h3>

        <div className="grid md:grid-cols-3 gap-8">

          {[
            "Turkey",
            "Japan",
            "Korea",
            "Maldives",
            "Bosnia",
            "Saudi Arabia",
          ].map((item) => (
            <div
              key={item}
              className="border rounded-xl p-8 shadow hover:shadow-xl"
            >
              <h4 className="text-2xl font-semibold">
                {item}
              </h4>

              <p className="mt-3 text-gray-500">
                Muslim-Friendly Destination
              </p>
            </div>
          ))}

        </div>
      </section>

{/* Why Choose Us */}
<section className="bg-white py-20">
  <div className="max-w-6xl mx-auto px-6">

    <h3 className="text-4xl font-bold text-center mb-12">
      Why Choose HALAL'N THAYYIB Travel?
    </h3>

    <div className="grid md:grid-cols-4 gap-6">

      <div className="p-6 border rounded-xl shadow">
        <h4 className="text-xl font-bold mb-3">
          🕌 Muslim Friendly
        </h4>
        <p>
          Travel designed with halal food and prayer facilities in mind.
        </p>
      </div>

      <div className="p-6 border rounded-xl shadow">
        <h4 className="text-xl font-bold mb-3">
          ✈️ Best Airfares
        </h4>
        <p>
          Competitive ticket pricing from trusted airlines.
        </p>
      </div>

      <div className="p-6 border rounded-xl shadow">
        <h4 className="text-xl font-bold mb-3">
          🕋 Umrah Specialists
        </h4>
        <p>
          Carefully selected Umrah packages and support.
        </p>
      </div>

      <div className="p-6 border rounded-xl shadow">
        <h4 className="text-xl font-bold mb-3">
          📞 Personal Service
        </h4>
        <p>
          Real travel consultants ready to assist.
        </p>
      </div>

    </div>
  </div>
</section>


      {/* Umrah Packages */}
      <section className="bg-teal-50 py-20">

        <div className="max-w-6xl mx-auto px-6">

          <h3 className="text-4xl font-bold text-center mb-12">
            Featured Umrah Packages
          </h3>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white rounded-xl p-8 shadow">
              <h4 className="text-2xl font-bold">
                Economy Umrah
              </h4>
              <p className="mt-3">From SGD 2,290</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow">
              <h4 className="text-2xl font-bold">
                Premium Umrah
              </h4>
              <p className="mt-3">From SGD 3,890</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow">
              <h4 className="text-2xl font-bold">
                VIP Umrah
              </h4>
              <p className="mt-3">From SGD 5,990</p>
            </div>

          </div>

        </div>
      </section>

<section className="bg-black text-white py-20">
  <div className="max-w-4xl mx-auto text-center px-6">

    <h3 className="text-4xl font-bold mb-6">
      Need a Custom Travel Quote?
    </h3>

    <p className="mb-8 text-lg">
      Tell us your travel requirements and we'll prepare a personalised quotation.
    </p>

    <button className="bg-white text-teal-600 px-8 py-3 rounded-lg font-bold">
      Request a Quote
    </button>

  </div>
</section>



      {/* Footer */}
      <footer className="bg-green-900 text-white py-8 text-center">

        <h4 className="text-2xl font-bold">
          HALAL'N THAYYIB TRAVEL
        </h4>

        <p className="mt-2">
          Travel the Halal Way
        </p>

      </footer>

    </main>
  );
}
