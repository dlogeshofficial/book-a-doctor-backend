import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        const { data } = await axios.get('/api/appointments/my-appointments', config);
        setAppointments(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching appointments", error);
        setLoading(false);
      }
    };

    if (user) {
      fetchAppointments();
    }
  }, [user]);

  const handleUpload = async (id, file) => {
    if (!file) return;

    const formData = new FormData();
    formData.append('document', file);

    try {
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${user.token}`,
        },
      };
      await axios.post(`/api/appointments/${id}/upload`, formData, config);
      alert('Document uploaded successfully!');
      window.location.reload();
    } catch (error) {
      alert('Upload failed');
    }
  };

  if (loading) return <div className="text-center mt-5"><div className="spinner-border text-primary" role="status"></div></div>;

  return (
    <div className="mt-4">
      <h2 className="mb-4 text-center">My Appointments</h2>
      <div className="card shadow-sm">
        <div className="card-body">
          {appointments.length === 0 ? (
            <p className="text-center">You have no appointments booked yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead className="table-light">
                  <tr>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Document</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((apt) => (
                    <tr key={apt._id}>
                      <td>{apt.doctorId?.userId?.name}</td>
                      <td>{new Date(apt.date).toLocaleDateString()}</td>
                      <td>{apt.time}</td>
                      <td>
                        <span className={`badge ${
                          apt.status === 'confirmed' ? 'bg-success' : 
                          apt.status === 'pending' ? 'bg-warning text-dark' : 
                          apt.status === 'cancelled' ? 'bg-danger' : 'bg-secondary'
                        }`}>
                          {apt.status}
                        </span>
                      </td>
                      <td>
                        {apt.documentUrl ? (
                          <a href={apt.documentUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-info">View</a>
                        ) : (
                          <div className="input-group input-group-sm">
                            <input 
                              type="file" 
                              className="form-control" 
                              onChange={(e) => handleUpload(apt._id, e.target.files[0])} 
                            />
                          </div>
                        )}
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

export default MyAppointments;
