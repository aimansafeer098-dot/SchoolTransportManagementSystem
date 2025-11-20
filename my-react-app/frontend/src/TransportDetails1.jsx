import React, { useEffect, useState } from "react";
import { Card, Table } from "react-bootstrap";
import axios from "axios";

// ✅ Import icons
import {
  FaBus,
  FaIdCard,
  FaUserTie,
  FaPhone,
  FaUser,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

const TransportDetails1 = () => {
  const [transportData, setTransportData] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/admin-transport")
      .then((res) => setTransportData(res.data))
      .catch((err) => console.error("Error loading transport", err));
  }, []);

  return (
    <div
      className="py-5 px-3"
      style={{
        background: "linear-gradient(to right, #83a4d4, #b6fbff)",
        minHeight: "100vh",
      }}
    >
      <Card
        className="shadow-lg border-0 mx-auto"
        style={{ width: "100%", borderRadius: "20px" }}
      >
        <Card.Body>
          <h3 className="mb-4 fw-bold text-primary d-flex align-items-center">
            <FaBus className="me-2 text-danger" /> 🚌 Transport Details
          </h3>

          <Table
            bordered
            hover
            responsive
            className="text-center w-100"
            style={{ borderRadius: "15px", overflow: "hidden" }}
          >
            <thead
              className="text-white text-center"
              style={{
                background: "linear-gradient(to right, #4caf50, #2e7d32)", // ✅ header gradient
                fontSize: "16px",
              }}
            >
              <tr>
                <th>📑 Shift</th>
                <th><FaBus className="text-warning" /> Bus No.</th>
                <th><FaIdCard className="text-info" /> Registration</th>
                <th><FaUserTie className="text-primary" /> Driver</th>
                <th><FaPhone className="text-success" /> Driver Phone</th>
                <th><FaUser className="text-warning" /> Conductor</th>
                <th><FaPhone className="text-secondary" /> Conductor Phone</th>
                <th><FaMapMarkerAlt className="text-danger" /> Stops</th>
                <th><FaClock className="text-primary" /> Timings</th>
              </tr>
            </thead>

            <tbody>
              {transportData.map((bus) => (
                <tr key={bus._id} className="align-middle">
                  <td>{bus.shift}</td>
                  <td><FaBus className="text-primary me-1" />{bus.busNumber}</td>
                  <td>{bus.registration}</td>
                  <td>{bus.driver}</td>
                  <td><FaPhone className="text-success me-1" />{bus.driverPhone}</td>
                  <td>{bus.conductor}</td>
                  <td><FaPhone className="text-secondary me-1" />{bus.conductorPhone}</td>
                  <td className="text-start">
                    <ul className="mb-0 ps-3">
                      {(bus.stops || []).map((stop, idx) => (
                        <li key={idx}><FaMapMarkerAlt className="text-danger me-1" />{stop}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="text-start">
                    <ul className="mb-0 ps-3">
                      {(bus.timings || []).map((time, idx) => (
                        <li key={idx}><FaClock className="text-primary me-1" />{time}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </div>
  );
};

export default TransportDetails1;
