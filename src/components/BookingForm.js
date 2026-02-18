import React, { useState } from 'react';
import {
  Card,
  CardHeader,
  Label,
  Input,
  Button,
  FlexBox,
  Title,
  Text,
  MessageStrip,
  CheckBox
} from '@ui5/webcomponents-react';

const BookingForm = ({ flight, searchData, onBookingComplete, onCancel }) => {
  const [passengerData, setPassengerData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    passportNumber: '',
    agreeToTerms: false
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (field, value) => {
    setPassengerData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    if (
      passengerData.firstName &&
      passengerData.lastName &&
      passengerData.email &&
      passengerData.phone &&
      passengerData.agreeToTerms
    ) {
      setShowSuccess(true);
      setTimeout(() => {
        onBookingComplete({
          ...passengerData,
          flight,
          searchData,
          bookingReference: 'BK' + Math.random().toString(36).substr(2, 9).toUpperCase()
        });
      }, 2000);
    } else {
      alert('Please fill in all required fields and agree to terms and conditions');
    }
  };

  const totalPrice = flight.price * parseInt(searchData.passengers);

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
        titleText="Complete Your Booking"
        subtitleText="Enter passenger details"
      />
      <div style={{ padding: '20px' }}>
        {showSuccess && (
          <MessageStrip
            design="Positive"
            style={{ marginBottom: '20px' }}
          >
            Booking confirmed! Redirecting to confirmation page...
          </MessageStrip>
        )}

        {/* Flight Summary */}
        <Card style={{ marginBottom: '20px', background: '#f5f5f5' }}>
          <div style={{ padding: '15px' }}>
            <Title level="H5" style={{ marginBottom: '10px' }}>Flight Summary</Title>
            <FlexBox direction="Column" style={{ gap: '8px' }}>
              <FlexBox justifyContent="SpaceBetween">
                <Text>Airline:</Text>
                <Text style={{ fontWeight: 'bold' }}>{flight.airline} - {flight.flightNumber}</Text>
              </FlexBox>
              <FlexBox justifyContent="SpaceBetween">
                <Text>Route:</Text>
                <Text style={{ fontWeight: 'bold' }}>
                  {searchData.from} → {searchData.to}
                </Text>
              </FlexBox>
              <FlexBox justifyContent="SpaceBetween">
                <Text>Departure:</Text>
                <Text style={{ fontWeight: 'bold' }}>
                  {searchData.departureDate} at {flight.departureTime}
                </Text>
              </FlexBox>
              <FlexBox justifyContent="SpaceBetween">
                <Text>Class:</Text>
                <Text style={{ fontWeight: 'bold' }}>{searchData.class}</Text>
              </FlexBox>
              <FlexBox justifyContent="SpaceBetween">
                <Text>Passengers:</Text>
                <Text style={{ fontWeight: 'bold' }}>{searchData.passengers}</Text>
              </FlexBox>
              <div style={{ borderTop: '1px solid #ccc', margin: '10px 0' }} />
              <FlexBox justifyContent="SpaceBetween">
                <Title level="H5">Total Price:</Title>
                <Title level="H4" style={{ color: '#0070f2' }}>
                  ${totalPrice}
                </Title>
              </FlexBox>
            </FlexBox>
          </div>
        </Card>

        {/* Passenger Information Form */}
        <FlexBox direction="Column" style={{ gap: '20px' }}>
          <Title level="H5">Passenger Information</Title>

          <FlexBox direction="Row" style={{ gap: '20px', flexWrap: 'wrap' }}>
            <div style={{ flex: '1', minWidth: '250px' }}>
              <Label required>First Name</Label>
              <Input
                placeholder="Enter first name"
                value={passengerData.firstName}
                onInput={(e) => handleInputChange('firstName', e.target.value)}
                style={{ width: '100%', marginTop: '8px' }}
              />
            </div>
            <div style={{ flex: '1', minWidth: '250px' }}>
              <Label required>Last Name</Label>
              <Input
                placeholder="Enter last name"
                value={passengerData.lastName}
                onInput={(e) => handleInputChange('lastName', e.target.value)}
                style={{ width: '100%', marginTop: '8px' }}
              />
            </div>
          </FlexBox>

          <FlexBox direction="Row" style={{ gap: '20px', flexWrap: 'wrap' }}>
            <div style={{ flex: '1', minWidth: '250px' }}>
              <Label required>Email</Label>
              <Input
                type="Email"
                placeholder="Enter email address"
                value={passengerData.email}
                onInput={(e) => handleInputChange('email', e.target.value)}
                style={{ width: '100%', marginTop: '8px' }}
              />
            </div>
            <div style={{ flex: '1', minWidth: '250px' }}>
              <Label required>Phone Number</Label>
              <Input
                type="Tel"
                placeholder="Enter phone number"
                value={passengerData.phone}
                onInput={(e) => handleInputChange('phone', e.target.value)}
                style={{ width: '100%', marginTop: '8px' }}
              />
            </div>
          </FlexBox>

          <div>
            <Label>Passport Number (Optional)</Label>
            <Input
              placeholder="Enter passport number"
              value={passengerData.passportNumber}
              onInput={(e) => handleInputChange('passportNumber', e.target.value)}
              style={{ width: '100%', marginTop: '8px' }}
            />
          </div>

          <CheckBox
            text="I agree to the terms and conditions"
            checked={passengerData.agreeToTerms}
            onChange={(e) => handleInputChange('agreeToTerms', e.target.checked)}
          />

          {/* Action Buttons */}
          <FlexBox justifyContent="Center" style={{ gap: '15px', marginTop: '20px' }}>
            <Button
              design="Transparent"
              onClick={onCancel}
              style={{ minWidth: '150px' }}
            >
              Cancel
            </Button>
            <Button
              design="Emphasized"
              onClick={handleSubmit}
              disabled={showSuccess}
              style={{ minWidth: '150px' }}
            >
              {showSuccess ? 'Processing...' : 'Confirm Booking'}
            </Button>
          </FlexBox>
        </FlexBox>
      </div>
    </Card>
  );
};

export default BookingForm;