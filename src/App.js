import React, { useState } from 'react';
import { ThemeProvider } from '@ui5/webcomponents-react';
import { ShellBar, Avatar } from '@ui5/webcomponents-react';
import { ShellBarItem } from '@ui5/webcomponents-react';
import '@ui5/webcomponents-icons/dist/heart.js';
// import '@ui5/webcomponents-icons/dist/itinerary.js';
import FlightSearch from './components/FlightSearch';
import FlightResults from './components/FlightResults';
import BookingForm from './components/BookingForm';
import BookingConfirmation from './components/BookingConfirmation';
import '@ui5/webcomponents-icons/dist/flight.js';
import './App.css';
import { airplanelogo1, airplanelogo2, airplanelogo3, airplanelogo4, airplanelogo5, flight } from './assets';

function App() {
  const [currentView, setCurrentView] = useState('search');
  const [searchData, setSearchData] = useState(null);
  const [flights, setFlights] = useState([]);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [bookingData, setBookingData] = useState(null);

  // Mock flight data generator
  const generateMockFlights = (search) => {
    const airlines = [
      { name: 'Air Global', logo: airplanelogo1 },
      { name: 'Sky Airways', logo: airplanelogo2 },
      { name: 'Ocean Airlines', logo: airplanelogo3 },
      { name: 'Continental Express', logo: airplanelogo4 },
      { name: 'Pacific Wings', logo: airplanelogo5 }
    ];

    const amenities = [
      ['WiFi', 'Meals', 'Entertainment'],
      ['WiFi', 'Snacks', 'USB Charging'],
      ['Meals', 'Entertainment', 'Extra Legroom'],
      ['WiFi', 'Meals', 'Priority Boarding'],
      ['Entertainment', 'Snacks', 'Power Outlets']
    ];

    const mockFlights = [];
    for (let i = 0; i < 5; i++) {
      const airline = airlines[i];
      const basePrice = search.class === 'Economy' ? 250 : 
                       search.class === 'Premium Economy' ? 450 :
                       search.class === 'Business' ? 850 : 1500;
      
      const priceVariation = Math.floor(Math.random() * 200) - 100;
      const stops = Math.floor(Math.random() * 3);
      const departureHour = 6 + i * 3;
      const durationHours = 2 + stops * 2 + Math.floor(Math.random() * 3);
      const arrivalHour = (departureHour + durationHours) % 24;

      mockFlights.push({
        id: i + 1,
        airline: airline.name,
        airlineLogo: airline.logo,
        flightNumber: `${airline.name.substring(0, 2).toUpperCase()}${1000 + i * 100}`,
        departureTime: `${departureHour.toString().padStart(2, '0')}:${(i * 15).toString().padStart(2, '0')}`,
        arrivalTime: `${arrivalHour.toString().padStart(2, '0')}:${((i * 15 + 30) % 60).toString().padStart(2, '0')}`,
        duration: `${durationHours}h ${Math.floor(Math.random() * 60)}m`,
        stops: stops,
        price: basePrice + priceVariation,
        amenities: amenities[i]
      });
    }

    return mockFlights.sort((a, b) => a.price - b.price);
  };

  const handleSearch = (data) => {
    setSearchData(data);
    const mockFlights = generateMockFlights(data);
    setFlights(mockFlights);
    setCurrentView('results');
  };

  const handleSelectFlight = (flight) => {
    setSelectedFlight(flight);
    setCurrentView('booking');
  };

  const handleBookingComplete = (data) => {
    setBookingData(data);
    setCurrentView('confirmation');
  };

  const handleCancelBooking = () => {
    setCurrentView('results');
  };

  const handleNewSearch = () => {
    setCurrentView('search');
    setSearchData(null);
    setFlights([]);
    setSelectedFlight(null);
    setBookingData(null);
  };

  return (
    <ThemeProvider>
      <div className="App">
        <ShellBar
          primaryTitle="Flight Booking System"
          logo={<img src={flight} alt="Logo" />}
          profile={<Avatar icon="flight" />}
          showNotifications
          showProductSwitch
          style={{ marginBottom: '20px' }}
        >
          <ShellBarItem icon="heart" text="Wishlist" />
          <ShellBarItem  text="My Trips" />
        </ShellBar>

        <div style={{
          minHeight: 'calc(100vh - 100px)',
          padding: '20px',
          width: '100%',
          maxWidth: '900px',
          margin: '0 auto',
        }}>
          {currentView === 'search' && (
            <FlightSearch onSearch={handleSearch} />
          )}

          {currentView === 'results' && (
            <>
              <FlightSearch onSearch={handleSearch} />
              <FlightResults
                flights={flights}
                searchData={searchData}
                onSelectFlight={handleSelectFlight}
              />
            </>
          )}

          {currentView === 'booking' && (
            <BookingForm
              flight={selectedFlight}
              searchData={searchData}
              onBookingComplete={handleBookingComplete}
              onCancel={handleCancelBooking}
            />
          )}

          {currentView === 'confirmation' && (
            <BookingConfirmation
              bookingData={bookingData}
              onNewSearch={handleNewSearch}
            />
          )}
        </div>

        <footer style={{
          textAlign: 'center',
          padding: '20px',
          background: '#f5f5f5',
          borderTop: '1px solid #e0e0e0',
          width: '100%'
        }}>
          <p style={{ margin: 0, color: '#666' }}>
            © 2026 Flight Booking System | Built with UI5 Web Components for React
          </p>
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;