import React from 'react';
import {
  Card,
  CardHeader,
  Button,
  FlexBox,
  Title,
  Text,
  MessageStrip,
  Icon
} from '@ui5/webcomponents-react';
import '@ui5/webcomponents-icons/dist/accept.js';
import '@ui5/webcomponents-icons/dist/email.js';
import '@ui5/webcomponents-icons/dist/print.js';

const BookingConfirmation = ({ bookingData, onNewSearch }) => {
  const totalPrice = bookingData.flight.price * parseInt(bookingData.searchData.passengers);

  return (
    <Card
      style={{
        width: '100%',
        maxWidth: '900px',
        margin: '20px auto',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
      }}
    >
      <CardHeader
        titleText="Booking Confirmed!"
        subtitleText="Your flight has been successfully booked"
      />
      <div style={{ padding: '20px' }}>
        <MessageStrip
          design="Positive"
          style={{ marginBottom: '30px' }}
        >
          <FlexBox alignItems="Center" style={{ gap: '10px' }}>
            <Icon name="accept" />
            <Text>
              Your booking has been confirmed. A confirmation email has been sent to {bookingData.email}
            </Text>
          </FlexBox>
        </MessageStrip>

        {/* Booking Reference */}
        <Card style={{ marginBottom: '20px', background: '#e8f5e9' }}>
          <div style={{ padding: '20px', textAlign: 'center' }}>
            <Text style={{ fontSize: '14px', color: '#666' }}>Booking Reference</Text>
            <Title level="H2" style={{ color: '#2e7d32', margin: '10px 0' }}>
              {bookingData.bookingReference}
            </Title>
            <Text style={{ fontSize: '14px', color: '#666' }}>
              Please save this reference number for your records
            </Text>
          </div>
        </Card>

        {/* Passenger Details */}
        <Card style={{ marginBottom: '20px' }}>
          <div style={{ padding: '20px' }}>
            <Title level="H5" style={{ marginBottom: '15px' }}>Passenger Details</Title>
            <FlexBox direction="Column" style={{ gap: '10px' }}>
              <FlexBox justifyContent="SpaceBetween">
                <Text>Name:</Text>
                <Text style={{ fontWeight: 'bold' }}>
                  {bookingData.firstName} {bookingData.lastName}
                </Text>
              </FlexBox>
              <FlexBox justifyContent="SpaceBetween">
                <Text>Email:</Text>
                <Text style={{ fontWeight: 'bold' }}>{bookingData.email}</Text>
              </FlexBox>
              <FlexBox justifyContent="SpaceBetween">
                <Text>Phone:</Text>
                <Text style={{ fontWeight: 'bold' }}>{bookingData.phone}</Text>
              </FlexBox>
              {bookingData.passportNumber && (
                <FlexBox justifyContent="SpaceBetween">
                  <Text>Passport:</Text>
                  <Text style={{ fontWeight: 'bold' }}>{bookingData.passportNumber}</Text>
                </FlexBox>
              )}
            </FlexBox>
          </div>
        </Card>

        {/* Flight Details */}
        <Card style={{ marginBottom: '20px' }}>
          <div style={{ padding: '20px' }}>
            <Title level="H5" style={{ marginBottom: '15px' }}>Flight Details</Title>
            <FlexBox direction="Column" style={{ gap: '10px' }}>
              <FlexBox justifyContent="SpaceBetween">
                <Text>Airline:</Text>
                <Text style={{ fontWeight: 'bold' }}>
                  {bookingData.flight.airline} - {bookingData.flight.flightNumber}
                </Text>
              </FlexBox>
              <FlexBox justifyContent="SpaceBetween">
                <Text>Route:</Text>
                <Text style={{ fontWeight: 'bold' }}>
                  {bookingData.searchData.from} → {bookingData.searchData.to}
                </Text>
              </FlexBox>
              <FlexBox justifyContent="SpaceBetween">
                <Text>Departure:</Text>
                <Text style={{ fontWeight: 'bold' }}>
                  {bookingData.searchData.departureDate} at {bookingData.flight.departureTime}
                </Text>
              </FlexBox>
              <FlexBox justifyContent="SpaceBetween">
                <Text>Arrival:</Text>
                <Text style={{ fontWeight: 'bold' }}>
                  {bookingData.searchData.departureDate} at {bookingData.flight.arrivalTime}
                </Text>
              </FlexBox>
              <FlexBox justifyContent="SpaceBetween">
                <Text>Duration:</Text>
                <Text style={{ fontWeight: 'bold' }}>{bookingData.flight.duration}</Text>
              </FlexBox>
              <FlexBox justifyContent="SpaceBetween">
                <Text>Class:</Text>
                <Text style={{ fontWeight: 'bold' }}>{bookingData.searchData.class}</Text>
              </FlexBox>
              <FlexBox justifyContent="SpaceBetween">
                <Text>Passengers:</Text>
                <Text style={{ fontWeight: 'bold' }}>{bookingData.searchData.passengers}</Text>
              </FlexBox>
              <div style={{ borderTop: '1px solid #ccc', margin: '10px 0' }} />
              <FlexBox justifyContent="SpaceBetween">
                <Title level="H5">Total Amount Paid:</Title>
                <Title level="H4" style={{ color: '#0070f2' }}>
                  ${totalPrice}
                </Title>
              </FlexBox>
            </FlexBox>
          </div>
        </Card>

        {/* Important Information */}
        <MessageStrip design="Information" style={{ marginBottom: '20px' }}>
          <Text>
            Please arrive at the airport at least 2 hours before departure for domestic flights 
            and 3 hours for international flights. Don't forget to bring a valid ID and your 
            booking reference.
          </Text>
        </MessageStrip>

        {/* Action Buttons */}
        <FlexBox justifyContent="Center" style={{ gap: '15px', marginTop: '30px' }}>
          <Button
            icon="email"
            onClick={() => alert('Email sent to ' + bookingData.email)}
          >
            Email Confirmation
          </Button>
          <Button
            icon="print"
            onClick={() => window.print()}
          >
            Print Ticket
          </Button>
          <Button
            design="Emphasized"
            onClick={onNewSearch}
          >
            Book Another Flight
          </Button>
        </FlexBox>
      </div>
    </Card>
  );
};

export default BookingConfirmation;