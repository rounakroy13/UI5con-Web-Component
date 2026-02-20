import React from 'react';
import {
  Card,
  CardHeader,
  Button,
  FlexBox,
  Tag,
  Title,
  Text
} from '@ui5/webcomponents-react';
import '@ui5/webcomponents-icons/dist/flight.js';
import '@ui5/webcomponents-icons/dist/time-entry-request.js';

const FlightResults = ({ flights, searchData, onSelectFlight }) => {
  if (!flights || flights.length === 0) {
    return null;
  }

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
        titleText="Available Flights"
        subtitleText={`${searchData.from} → ${searchData.to} | ${searchData.departureDate}`}
      />
      <div style={{ padding: '20px' }}>
        {flights.map((flight, index) => (
          <Card
            key={index}
            style={{
              marginBottom: '15px',
              border: '1px solid #e0e0e0',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ padding: '20px' }}>
              <FlexBox
                direction="Row"
                justifyContent="SpaceBetween"
                alignItems="Center"
                style={{ flexWrap: 'wrap', gap: '20px' }}
              >
                {/* Flight Info */}
                <FlexBox direction="Column" style={{ flex: '2', minWidth: '250px' }}>
                  <FlexBox alignItems="Center" style={{ marginBottom: '10px' }}>
                    <img
                      src={flight.airlineLogo}
                      alt={flight.airline}
                      style={{ width: '40px', height: '40px', marginRight: '10px' }}
                    />
                    <div>
                      <Title level="H5">{flight.airline}</Title>
                      <Text style={{ color: '#666', fontSize: '14px' }}>
                        {flight.flightNumber}
                      </Text>
                    </div>
                  </FlexBox>

                  <FlexBox alignItems="Center" style={{ gap: '15px' }}>
                    <div style={{ textAlign: 'center' }}>
                      <Title level="H4">{flight.departureTime}</Title>
                      <Text style={{ fontSize: '14px', color: '#666' }}>
                        {searchData.from}
                      </Text>
                    </div>
                    <div style={{ flex: '1', textAlign: 'center' }}>
                      <Text style={{ fontSize: '12px', color: '#666' }}>
                        {flight.duration}
                      </Text>
                      <div
                        style={{
                          height: '2px',
                          background: '#0070f2',
                          margin: '5px 0',
                          position: 'relative'
                        }}
                      >
                        <div
                          style={{
                            position: 'absolute',
                            right: '0',
                            top: '-3px',
                            width: '0',
                            height: '0',
                            borderLeft: '8px solid #0070f2',
                            borderTop: '4px solid transparent',
                            borderBottom: '4px solid transparent'
                          }}
                        />
                      </div>
                      <Text style={{ fontSize: '12px', color: '#666' }}>
                        {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop(s)`}
                      </Text>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <Title level="H4">{flight.arrivalTime}</Title>
                      <Text style={{ fontSize: '14px', color: '#666' }}>
                        {searchData.to}
                      </Text>
                    </div>
                  </FlexBox>
                </FlexBox>

                {/* Price and Book Button */}
                <FlexBox
                  direction="Column"
                  alignItems="End"
                  justifyContent="SpaceBetween"
                  style={{ minWidth: '150px' }}
                >
                  <div style={{ textAlign: 'right', marginBottom: '10px' }}>
                    <Text style={{ fontSize: '12px', color: '#666' }}>
                      {searchData.class}
                    </Text>
                    <Title level="H3" style={{ color: '#0070f2', margin: '5px 0' }}>
                      ${flight.price}
                    </Title>
                    <Text style={{ fontSize: '12px', color: '#666' }}>
                      per person
                    </Text>
                  </div>
                  <Button
                    design="Emphasized"
                    onClick={() => onSelectFlight(flight)}
                    style={{ width: '100%' }}
                  >
                    Select Flight
                  </Button>
                </FlexBox>
              </FlexBox>

              {/* Additional Info */}
              <FlexBox style={{ marginTop: '15px', gap: '10px', flexWrap: 'wrap' }}>
                {flight.amenities.map((amenity, idx) => (
                  <Tag key={idx} design="Positive" colorScheme="7" style={{ fontSize: '12px' }}>
                    {amenity}
                  </Tag>
                ))}
              </FlexBox>
            </div>
          </Card>
        ))}
      </div>
    </Card>
  );
};

export default FlightResults;