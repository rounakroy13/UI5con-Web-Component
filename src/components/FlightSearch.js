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
  FlexBox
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
    class: 'Economy'
  });

  const handleInputChange = (field, value) => {
    setSearchData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSearch = () => {
    if (searchData.from && searchData.to && searchData.departureDate) {
      onSearch(searchData);
    } else {
      alert('Please fill in all required fields');
    }
  };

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
        titleText="Search Flights"
        subtitleText="Find the best flights for your journey"
      />
      <div style={{ padding: '20px' }}>
        <FlexBox
          direction="Column"
          style={{ gap: '20px' }}
        >
          {/* From and To */}
          <FlexBox
            direction="Row"
            style={{ gap: '20px', flexWrap: 'wrap' }}
          >
            <div style={{ flex: '1', minWidth: '250px' }}>
              <Label required>From</Label>
              <Input
                placeholder="Departure City"
                value={searchData.from}
                onInput={(e) => handleInputChange('from', e.target.value)}
                style={{ width: '100%', marginTop: '8px' }}
              />
            </div>
            <div style={{ flex: '1', minWidth: '250px' }}>
              <Label required>To</Label>
              <Input
                placeholder="Destination City"
                value={searchData.to}
                onInput={(e) => handleInputChange('to', e.target.value)}
                style={{ width: '100%', marginTop: '8px' }}
              />
            </div>
          </FlexBox>

          {/* Dates */}
          <FlexBox
            direction="Row"
            style={{ gap: '20px', flexWrap: 'wrap' }}
          >
            <div style={{ flex: '1', minWidth: '250px' }}>
              <Label required>Departure Date</Label>
              <DatePicker
                value={searchData.departureDate}
                onChange={(e) => handleInputChange('departureDate', e.target.value)}
                style={{ width: '100%', marginTop: '8px' }}
                formatPattern="dd/MM/yyyy"
              />
            </div>
            <div style={{ flex: '1', minWidth: '250px' }}>
              <Label>Return Date (Optional)</Label>
              <DatePicker
                value={searchData.returnDate}
                onChange={(e) => handleInputChange('returnDate', e.target.value)}
                style={{ width: '100%', marginTop: '8px' }}
                formatPattern="dd/MM/yyyy"
              />
            </div>
          </FlexBox>

          {/* Passengers and Class */}
          <FlexBox
            direction="Row"
            style={{ gap: '20px', flexWrap: 'wrap' }}
          >
            <div style={{ flex: '1', minWidth: '250px' }}>
              <Label>Passengers</Label>
              <Select
                value={searchData.passengers}
                onChange={(e) => handleInputChange('passengers', e.detail.selectedOption.value)}
                style={{ width: '100%', marginTop: '8px' }}
              >
                <Option value="1">1 Passenger</Option>
                <Option value="2">2 Passengers</Option>
                <Option value="3">3 Passengers</Option>
                <Option value="4">4 Passengers</Option>
                <Option value="5">5 Passengers</Option>
                <Option value="6">6+ Passengers</Option>
              </Select>
            </div>
            <div style={{ flex: '1', minWidth: '250px' }}>
              <Label>Class</Label>
              <Select
                value={searchData.class}
                onChange={(e) => handleInputChange('class', e.detail.selectedOption.value)}
                style={{ width: '100%', marginTop: '8px' }}
              >
                <Option value="Economy">Economy</Option>
                <Option value="Premium Economy">Premium Economy</Option>
                <Option value="Business">Business</Option>
                <Option value="First Class">First Class</Option>
              </Select>
            </div>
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