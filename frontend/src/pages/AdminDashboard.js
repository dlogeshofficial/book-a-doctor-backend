import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const AdminDashboard = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchUnverified = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        const { data } = await axios.get('/api/doctors/unverified', config);
        setDoctors(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching unverified doctors", error);
        setLoading(false);
      }
    };

    if (user && user.role === 'admin') {
      fetchUnverified();
    }
  }, [user]);

  const handleVerify = async (id) => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      await axios.put(`/api/doctors/${id}/verify`, {}, config);
      setDoctors(doctors.filter(d => d._id !== id));
      alert('Doctor verified successfully');
    } catch (error) {
      alert('Verification failed');
    }
  };

  if (loading) return <div className="text-center mt-5"><div className="spinner-border text-primary" role="status"></div></div>;

  return (
    <div className="mt-4">
      <h2 className="mb-4 text-center">Admin Dashboard - Doctor Approvals</h2>
      <div className="card shadow-sm">
        <div className="card-body">
          {doctors.length === 0 ? (
            <p className="text-center">No pending doctor verifications.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Specialization</th>
                    <th>Experience</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {doctors.map((doctor) => (
                    <tr key={doctor._id}>
                      <td>{doctor.userId?.name}</td>
                      <td>{doctor.specialization}</td>
                      <td>{doctor.experience} years</td>
                      <td>
                        <button 
                          className="btn btn-sm btn-success" 
                          onClick={() => handleVerify(doctor._id)}
                        >
                          Verify
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
