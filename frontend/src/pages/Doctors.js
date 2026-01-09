import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const { data } = await axios.get('/api/doctors');
        setDoctors(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching doctors", error);
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  if (loading) return <div className="text-center mt-5"><div className="spinner-border text-primary" role="status"></div></div>;

  return (
    <div className="mt-4">
      <h2 className="mb-4 text-center">Our Doctors</h2>
      <div className="row">
        {doctors.length === 0 ? (
          <div className="col-12 text-center">
            <p className="lead">No doctors available at the moment.</p>
          </div>
        ) : (
          doctors.map((doctor) => (
            <div key={doctor._id} className="col-md-4 mb-4">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title">{doctor.userId?.name}</h5>
                  <h6 className="card-subtitle mb-2 text-muted">{doctor.specialization}</h6>
                  <p className="card-text">
                    <strong>Experience:</strong> {doctor.experience} years<br />
                    <strong>Bio:</strong> {doctor.bio?.substring(0, 100)}...
                  </p>
                  <Link to={`/doctor/${doctor._id}`} className="btn btn-outline-primary w-100">View Profile & Book</Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Doctors;
