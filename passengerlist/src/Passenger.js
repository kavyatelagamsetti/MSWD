import React, { useState } from 'react';

function Passenger({ passengers, onAddPassenger }) {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    source: '',
    destination: '',
    date: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.name && formData.mobile && formData.source && formData.destination && formData.date) {
      onAddPassenger(formData);
      setFormData({
        name: '',
        mobile: '',
        source: '',
        destination: '',
        date: '',
      });
    } else {
      alert("Please fill in all fields");
    }
  };

  return (
    <div>
      {passengers.map((passenger, index) => (
        <div key={index} style={{ border: '1px solid black', marginBottom: '10px', padding: '10px' }}>
          <p><strong>Name:</strong> {passenger.name}</p>
          <p><strong>Mobile:</strong> {passenger.mobile}</p>
          <p><strong>Source:</strong> {passenger.source}</p>
          <p><strong>Destination:</strong> {passenger.destination}</p>
          <p><strong>Date of Journey:</strong> {passenger.date}</p>
        </div>
      ))}

      <h2>Add New Passenger</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
        <br></br>
        <br></br>
        <input type="text" name="mobile" placeholder="Mobile" value={formData.mobile} onChange={handleChange} />
        <br></br>
        <br></br>
        <input type="text" name="source" placeholder="Source" value={formData.source} onChange={handleChange} />
        <br></br>
        <br></br>
        <input type="text" name="destination" placeholder="Destination" value={formData.destination} onChange={handleChange} />
        <br></br>
        <br></br>
        <input type="date" name="date" value={formData.date} onChange={handleChange} />
        <br></br>
        <br></br>
        <button type="submit">Add Passenger</button>
      </form>
    </div>
  );
}

export default Passenger;
