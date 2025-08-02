import React, { useState } from 'react';
import Passenger from './Passenger';

function App() {
  const [passengers, setPassengers] = useState([
    {
      name: "Rahul",
      mobile: "1234567891",
      source: "Vijayawada",
      destination: "Hyderabad",
      date: "23-07-2025",
    },
    {
      name: "Sneha",
      mobile: "9876543210",
      source: "Chennai",
      destination: "Bangalore",
      date: "24-07-2025",
    },
  ]);

  const addPassenger = (newPassenger) => {
    setPassengers([...passengers, newPassenger]);
  };

  return (
    <div>
      <h1>Passenger List</h1>
      <Passenger passengers={passengers} onAddPassenger={addPassenger} />
    </div>
  );
}

export default App;
