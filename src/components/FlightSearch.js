import React, { useState } from 'react';
import {
  Card,
  CardHeader,
  Label,
  Input,
  DatePicker,
  Select,
  Option,
  Button,
  FlexBox,
  SegmentedButton,
  SegmentedButtonItem
} from '@ui5/webcomponents-react';
import '@ui5/webcomponents/dist/Assets.js';
import '@ui5/webcomponents-fiori/dist/Assets.js';

const FlightSearch = ({ onSearch }) => {
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    departureDate: '',
    returnDate: '',
    passengers: '1',
    class: 'Economy',
    tripType: 'oneway' // Added trip type
  });

  // Get today's date in yyyy-MM-dd format for minDate
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const minDepartureDate = `${yyyy}-${mm}-${dd}`;

  // Helper to check if round trip
  const isRoundTrip = searchData.tripType === 'roundtrip';
  const handleInputChange = (field, value) => {
    setSearchData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSearch = () => {
    if (
      searchData.from &&
      searchData.to &&
      searchData.departureDate &&
      (!isRoundTrip || (isRoundTrip && searchData.returnDate))
    ) {
      onSearch(searchData);
    } else {
      let msg = 'Please fill in all required fields';
      if (isRoundTrip && !searchData.returnDate) {
        msg = 'Return date is required for round trip';
      }
      alert(msg);
    }
  };

  return (
    <Card
      style={{
        width: '100%',
        maxWidth: '900px',
        margin: '20px auto',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        maxHeight: '300px',
      }}
    >
      <CardHeader
        titleText="Search Flights"
        subtitleText="Find the best flights for your journey"
      />
      <div style={{ padding: '20px' }}>
        <FlexBox direction="Column" style={{ gap: '20px' }}>
          {/* Trip Type Selection */}
          <FlexBox direction="Row" style={{ gap: '20px', flexWrap: 'wrap' }}>
            {/* <FlexBox direction="Column" style={{ flex: '1', minWidth: '250px', gap: '10px', border: '1.5px solid #d0d0d0', borderRadius: '8px', padding: '16px', background: '#fff' }}> */}
              <Label required style={{ minWidth: '100px' }}>Trip Type</Label>
              <SegmentedButton
                onSelectionChange={(e) => handleInputChange('tripType', e.detail.selectedItems[0].valueOf().getAttribute('value'))}
              >
                <SegmentedButtonItem value="oneway">One Way</SegmentedButtonItem>
                <SegmentedButtonItem value="roundtrip">Round Trip</SegmentedButtonItem>
              </SegmentedButton>
            {/* </FlexBox> */}
          </FlexBox>

          {/* From and To */}
          <FlexBox direction="Row" style={{ gap: '20px', flexWrap: 'wrap' }}>
            <FlexBox direction="Column" style={{ flex: '1', minWidth: '250px', gap: '10px', border: '1.5px solid #d0d0d0', borderRadius: '8px', padding: '16px', background: '#fff' }}>
              <Label required style={{ minWidth: '100px' }}>From</Label>
              <Input
                placeholder="Departure City"
                value={searchData.from}
                onInput={(e) => handleInputChange('from', e.target.value)}
                style={{ width: '100%', border: 'none', outline: 'none', boxShadow: 'none', background: 'transparent' }}
              />
            </FlexBox>
            <FlexBox direction="Column" style={{ flex: '1', minWidth: '250px', gap: '10px', border: '1.5px solid #d0d0d0', borderRadius: '8px', padding: '16px', background: '#fff' }}>
              <Label required style={{ minWidth: '100px' }}>To</Label>
              <Input
                placeholder="Destination City"
                value={searchData.to}
                onInput={(e) => handleInputChange('to', e.target.value)}
                style={{ width: '100%', border: 'none', outline: 'none', boxShadow: 'none', background: 'transparent' }}
              />
            </FlexBox>
          </FlexBox>

          {/* Dates */}
          <FlexBox direction="Row" style={{ gap: '20px', flexWrap: 'wrap' }}>
            <FlexBox direction="Column" style={{ flex: '1', minWidth: '250px', gap: '10px', border: '1.5px solid #d0d0d0', borderRadius: '8px', padding: '16px', background: '#fff' }}>
              <Label required style={{ minWidth: '100px' }}>Departure Date</Label>
              <DatePicker
                value={searchData.departureDate}
                onChange={(e) => handleInputChange('departureDate', e.target.value)}
                style={{ width: '100%', border: 'none', outline: 'none', boxShadow: 'none', background: 'transparent' }}
                formatPattern="dd/MM/yyyy"
                minDate={minDepartureDate}
              />
            </FlexBox>
            <FlexBox direction="Column" style={{ flex: '1', minWidth: '250px', gap: '10px', border: '1.5px solid #d0d0d0', borderRadius: '8px', padding: '16px', background: '#fff' }}>
              <Label required={isRoundTrip} style={{ minWidth: '100px' }}>Return Date{isRoundTrip ? ' (Required)' : ' (Optional)'}</Label>
              <DatePicker
                value={searchData.returnDate}
                onChange={(e) => handleInputChange('returnDate', e.target.value)}
                style={{ width: '100%', border: 'none', outline: 'none', boxShadow: 'none', background: 'transparent' }}
                formatPattern="dd/MM/yyyy"
                required={isRoundTrip}
                disabled={searchData.tripType === 'oneway'}
                minDate={searchData.departureDate ? searchData.departureDate.split('/').reverse().join('-') : minDepartureDate}
              />
            </FlexBox>
          </FlexBox>

          {/* Passengers and Class */}
          <FlexBox direction="Row" style={{ gap: '20px', flexWrap: 'wrap' }}>
            <FlexBox direction="Column" style={{ flex: '1', minWidth: '250px', gap: '10px', border: '1.5px solid #d0d0d0', borderRadius: '8px', padding: '16px', background: '#fff' }}>
              <Label style={{ minWidth: '100px' }}>Passengers</Label>
              <Select
                value={searchData.passengers}
                onChange={(e) => handleInputChange('passengers', e.detail.selectedOption.value)}
                style={{ width: '100%', border: 'none', outline: 'none', boxShadow: 'none', background: 'transparent' }}
              >
                <Option value="1">1 Passenger</Option>
                <Option value="2">2 Passengers</Option>
                <Option value="3">3 Passengers</Option>
                <Option value="4">4 Passengers</Option>
                <Option value="5">5 Passengers</Option>
                <Option value="6">6+ Passengers</Option>
              </Select>
            </FlexBox>
            <FlexBox direction="Column" style={{ flex: '1', minWidth: '250px', gap: '10px', border: '1.5px solid #d0d0d0', borderRadius: '8px', padding: '16px', background: '#fff' }}>
              <Label style={{ minWidth: '100px' }}>Class</Label>
              <Select
                value={searchData.class}
                onChange={(e) => handleInputChange('class', e.detail.selectedOption.value)}
                style={{ width: '100%', border: 'none', outline: 'none', boxShadow: 'none', background: 'transparent' }}
              >
                <Option value="Economy">Economy</Option>
                <Option value="Premium Economy">Premium Economy</Option>
                <Option value="Business">Business</Option>
                <Option value="First Class">First Class</Option>
              </Select>
            </FlexBox>
          </FlexBox>

          {/* Search Button */}
          <FlexBox justifyContent="Center" style={{ marginTop: '10px' }}>
            <Button
              design="Emphasized"
              onClick={handleSearch}
              style={{ minWidth: '200px' }}
            >
              Search Flights
            </Button>
          </FlexBox>
        </FlexBox>
      </div>
    </Card>
  );
};

export default FlightSearch;