# Flight Booking Application

A modern flight booking application built with React and UI5 Web Components.

## Features

- **Flight Search**: Search for flights by entering departure/destination cities, dates, number of passengers, and travel class
- **Flight Results**: View available flights with detailed information including airline, timing, duration, stops, and pricing
- **Booking Form**: Complete passenger information and confirm booking
- **Booking Confirmation**: View booking details with a unique reference number
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Built with SAP UI5 Web Components for a professional look and feel

## Technologies Used

- **React**: Frontend framework
- **UI5 Web Components for React**: Enterprise-grade UI component library
- **JavaScript (ES6+)**: Modern JavaScript features
- **CSS3**: Styling and animations

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd flight-booking-app
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## Usage

### Searching for Flights

1. Enter your departure city (e.g., "New York")
2. Enter your destination city (e.g., "Los Angeles")
3. Select departure date (required)
4. Optionally select return date for round trips
5. Choose number of passengers
6. Select travel class (Economy, Premium Economy, Business, First Class)
7. Click "Search Flights"

### Booking a Flight

1. Browse the available flights in the results
2. Click "Select Flight" on your preferred option
3. Fill in passenger details:
   - First Name (required)
   - Last Name (required)
   - Email (required)
   - Phone Number (required)
   - Passport Number (optional)
4. Agree to terms and conditions
5. Click "Confirm Booking"

### After Booking

- View your booking confirmation with a unique reference number
- Email the confirmation to yourself
- Print your ticket
- Book another flight

## Project Structure

```
flight-booking-app/
├── public/
├── src/
│   ├── components/
│   │   ├── FlightSearch.js       # Search form component
│   │   ├── FlightResults.js      # Flight results display
│   │   ├── BookingForm.js        # Passenger information form
│   │   └── BookingConfirmation.js # Booking confirmation page
│   ├── App.js                     # Main application component
│   ├── App.css                    # Application styles
│   └── index.js                   # Application entry point
├── package.json
└── README.md
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Features in Detail

### Flight Search Component
- Intuitive form with validation
- Date picker for easy date selection
- Dropdown selectors for passengers and class
- Responsive layout

### Flight Results Component
- Displays multiple flight options
- Shows airline logos, flight numbers, and timings
- Visual representation of flight duration and stops
- Price comparison
- Amenities badges (WiFi, Meals, Entertainment, etc.)
- Hover effects for better UX

### Booking Form Component
- Comprehensive passenger information collection
- Real-time form validation
- Flight summary with total price calculation
- Terms and conditions checkbox
- Success message on booking completion

### Booking Confirmation Component
- Unique booking reference number
- Complete passenger and flight details
- Email and print functionality
- Option to book another flight

## Mock Data

The application uses mock flight data for demonstration purposes. In a production environment, this would be replaced with actual API calls to a flight booking service.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Integration with real flight booking APIs
- User authentication and profile management
- Payment gateway integration
- Multi-passenger booking support
- Flight status tracking
- Booking history
- Email notifications
- Multi-language support

## License

This project is created for demonstration purposes.

## Contact

For questions or feedback, please contact the development team.