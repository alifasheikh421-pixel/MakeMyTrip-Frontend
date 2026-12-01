import React, { useState } from "react";
import axios from "axios";
import { Search, Plane, Building2, MapPin, Calendar, Users, Umbrella, Train, Bus, Car, CreditCard, Shield } from "lucide-react";

const BACKEND_URL = "http://localhost:8081";

export default function Home() {
  const [activeTab, setActiveTab] = useState("Flights");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState("1");

  const [flights, setFlights] = useState<any[]>([]);
  const [hotels, setHotels] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // --- SEARCH FUNCTION ---
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (activeTab === "Flights") {
        const response = await axios.get(`${BACKEND_URL}/api/flights/search`, {
          params: { from, to }
        });
        setFlights(response.data);
      } else if (activeTab === "Hotels") {
        const response = await axios.get(`${BACKEND_URL}/api/hotels/search`, {
          params: { city }
        });
        setHotels(response.data);
      }
    } catch (error) {
      console.error("Search failed:", error);
      alert("Failed to fetch data. Make sure the backend is running!");
    } finally {
      setLoading(false);
    }
  };

  // --- BOOKING FUNCTIONS ---
  const handleBookFlight = async (flight: any) => {
    try {
      console.log("Booking flight:", flight);
      await axios.post(`${BACKEND_URL}/api/bookings`, {
        bookingType: "FLIGHT",
        referenceId: flight.id,
        details: `${flight.airline} ${flight.flightNumber} from ${flight.origin} to ${flight.destination}`,
        travelDate: date || "2026-12-01",
        quantity: parseInt(travelers),
        totalPrice: flight.price * parseInt(travelers),
        userEmail: "john@travel.com",
        userName: "John Doe"
      });
      alert("🎉 Flight booked successfully!");
    } catch (error: any) {
      console.error("Booking error:", error);
      alert("Booking failed. Check the browser console for details.");
    }
  };

  const handleBookHotel = async (hotel: any) => {
    try {
      console.log("Booking hotel:", hotel);
      await axios.post(`${BACKEND_URL}/api/bookings`, {
        bookingType: "HOTEL",
        referenceId: hotel.id,
        details: `${hotel.name} in ${hotel.city}`,
        travelDate: date || "2026-12-01",
        quantity: parseInt(travelers),
        totalPrice: hotel.pricePerNight * parseInt(travelers),
        userEmail: "john@travel.com",
        userName: "John Doe"
      });
      alert("🎉 Hotel booked successfully!");
    } catch (error: any) {
      console.error("Booking error:", error);
      alert("Booking failed. Check the browser console for details.");
    }
  };

  return (
      <div className="min-h-screen bg-cover bg-center relative" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop")' }}>
        <div className="absolute inset-0 bg-white/20 backdrop-blur-sm"></div>

        <div className="relative z-10 container mx-auto px-4 py-8">
          {/* Navbar */}
          <div className="flex justify-between items-center mb-10">
            <div className="text-2xl font-bold text-red-500 flex items-center gap-2">
              <Plane className="w-8 h-8" /> MakeMyTour
            </div>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
              Sign Up
            </button>
          </div>

          {/* Search Tabs */}
          <div className="bg-white rounded-t-2xl shadow-lg flex justify-around p-4 overflow-x-auto">
            <TabButton icon={<Plane />} label="Flights" active={activeTab === "Flights"} onClick={() => setActiveTab("Flights")} />
            <TabButton icon={<Building2 />} label="Hotels" active={activeTab === "Hotels"} onClick={() => setActiveTab("Hotels")} />
            <TabButton icon={<MapPin />} label="Homestays" active={activeTab === "Homestays"} onClick={() => setActiveTab("Homestays")} />
            <TabButton icon={<Umbrella />} label="Holiday" active={activeTab === "Holiday"} onClick={() => setActiveTab("Holiday")} />
            <TabButton icon={<Train />} label="Trains" active={activeTab === "Trains"} onClick={() => setActiveTab("Trains")} />
            <TabButton icon={<Bus />} label="Buses" active={activeTab === "Buses"} onClick={() => setActiveTab("Buses")} />
            <TabButton icon={<Car />} label="Cabs" active={activeTab === "Cabs"} onClick={() => setActiveTab("Cabs")} />
            <TabButton icon={<CreditCard />} label="Forex" active={activeTab === "Forex"} onClick={() => setActiveTab("Forex")} />
            <TabButton icon={<Shield />} label="Insurance" active={activeTab === "Insurance"} onClick={() => setActiveTab("Insurance")} />
          </div>

          {/* Search Box */}
          <form onSubmit={handleSearch} className="bg-white rounded-b-2xl shadow-lg p-6 grid grid-cols-1 md:grid-cols-5 gap-4 items-end">

            {activeTab === "Flights" && (
                <>
                  <InputField label="From" placeholder="Enter city or airport" value={from} onChange={setFrom} />
                  <InputField label="To" placeholder="Enter city or airport" value={to} onChange={setTo} />
                </>
            )}

            {activeTab === "Hotels" && (
                <div className="md:col-span-2">
                  <InputField label="City" placeholder="Enter city" value={city} onChange={setCity} />
                </div>
            )}

            <div>
              <label className="text-sm font-semibold text-gray-500">Date</label>
              <div className="flex items-center border-b border-gray-300 py-2">
                <Calendar className="w-5 h-5 text-gray-400 mr-2" />
                <input type="date" className="w-full outline-none text-gray-700" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-500">Travelers</label>
              <div className="flex items-center border-b border-gray-300 py-2">
                <Users className="w-5 h-5 text-gray-400 mr-2" />
                <input type="number" min="1" className="w-full outline-none text-gray-700" value={travelers} onChange={(e) => setTravelers(e.target.value)} />
              </div>
            </div>

            <button type="submit" className="bg-gray-900 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:bg-gray-800 transition">
              {loading ? "Searching..." : "Search"}
            </button>
          </form>

          {/* Results Section */}
          <div className="mt-8 bg-white/90 p-6 rounded-xl shadow-lg min-h-[200px]">
            {loading && <p className="text-center text-gray-600 font-semibold">Searching...</p>}

            {!loading && activeTab === "Flights" && flights.length === 0 && (
                <p className="text-gray-500 text-center">NO flights available for the selected criteria. Please try different options.</p>
            )}

            {!loading && activeTab === "Hotels" && hotels.length === 0 && (
                <p className="text-gray-500 text-center">NO hotels available for the selected criteria. Please try different options.</p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeTab === "Flights" && flights.map((flight: any) => (
                  <div key={flight.id} className="border p-4 rounded-lg flex justify-between items-center shadow-sm">
                    <div>
                      <h3 className="font-bold text-lg">{flight.airline}</h3>
                      <p className="text-sm text-gray-500">{flight.flightNumber}</p>
                      <p className="text-sm mt-1">{flight.origin} &rarr; {flight.destination}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-blue-600">${flight.price}</p>
                      <button
                          onClick={() => handleBookFlight(flight)}
                          className="mt-2 bg-blue-500 text-white px-4 py-1 rounded text-sm hover:bg-blue-600 transition">
                        Book
                      </button>
                    </div>
                  </div>
              ))}

              {activeTab === "Hotels" && hotels.map((hotel: any) => (
                  <div key={hotel.id} className="border p-4 rounded-lg flex justify-between items-center shadow-sm">
                    <div>
                      <h3 className="font-bold text-lg">{hotel.name}</h3>
                      <p className="text-sm text-gray-500">{hotel.city}</p>
                      <p className="text-sm mt-1">Rating: {hotel.rating} ⭐</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-blue-600">${hotel.pricePerNight} / night</p>
                      <button
                          onClick={() => handleBookHotel(hotel)}
                          className="mt-2 bg-blue-500 text-white px-4 py-1 rounded text-sm hover:bg-blue-600 transition">
                        Book
                      </button>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </div>
      </div>
  );
}

// Helper Components
function TabButton({ icon, label, active, onClick }: any) {
  return (
      <button type="button" onClick={onClick} className={`flex flex-col items-center gap-1 px-4 py-2 ${active ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500 hover:text-blue-500"}`}>
        {icon}
        <span className="text-sm font-medium">{label}</span>
      </button>
  );
}

function InputField({ label, placeholder, value, onChange }: any) {
  return (
      <div>
        <label className="text-sm font-semibold text-gray-500">{label}</label>
        <input
            type="text"
            placeholder={placeholder}
            className="w-full border-b border-gray-300 py-2 outline-none text-gray-700"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            required
        />
      </div>
  );
}