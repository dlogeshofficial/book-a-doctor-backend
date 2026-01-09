import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const DoctorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const { data } = await axios.get(`/api/doctors/${id}`);
        setDoctor(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching doctor", error);
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login to book an appointment");
      navigate('/login');
      return;
    }

    try {
      setBooking(true);
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      await axios.post('/api/appointments', { doctorId: id, date, time }, config);
      alert("Appointment booked successfully!");
      navigate('/');
    } catch (error) {
      alert(error.response?.data?.message || "Booking failed");
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <div className="text-center mt-5"><div className="spinner-border text-primary" role="status"></div></div>;
  if (!doctor) return <div className="text-center mt-5"><h3>Doctor not found</h3></div>;

  return (
    <div className="row mt-4">
      <div className="col-md-8">
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h2 className="card-title">{doctor.userId?.name}</h2>
            <h4 className="text-primary">{doctor.specialization}</h4>
            <hr />
            <p><strong>Experience:</strong> {doctor.experience} years</p>
            <p><strong>Bio:</strong> {doctor.bio}</p>
            <h5>Availability</h5>
            <ul className="list-group list-group-flush mb-3">
              {doctor.availability?.map((slot, index) => (
                <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                  {slot.day}
                  <span className="badge bg-info rounded-pill">{slot.slots.join(', ')}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card shadow border-primary">
          <div className="card-body">
            <h3 className="card-title text-center mb-4">Book Appointment</h3>
            <form onSubmit={handleBooking}>
              <div className="mb-3">
                <label className="form-label">Select Date</label>
                <input 
                  type="date" 
                  className="form-control" 
                  value={date} 
                  onChange={(e) => setDate(e.target.value)} 
                  required 
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Select Time</label>
                <input 
                  type="time" 
                  className="form-control" 
                  value={time} 
                  onChange={(e) => setTime(e.target.value)} 
                  required 
                />
              </div>
              <button 
                type="submit" 
                className="btn btn-primary w-100 py-2" 
                disabled={booking}
              >
                {booking ? "Booking..." : "Confirm Booking"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
