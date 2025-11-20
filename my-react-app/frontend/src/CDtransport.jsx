import React, { useEffect, useState } from "react";
import { Card, Table } from "react-bootstrap";
import axios from "axios";
import {
  FaBus,
  FaIdCard,
  FaUserTie,
  FaPhoneAlt,
  FaUser,
  FaClock,
  FaMapMarkerAlt,
} from "react-icons/fa";

const CDtransport = () => {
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
        style={{ maxWidth: "1200px", width: "100%", borderRadius: "20px" }}
      >
        <Card.Body>
          <h3 className="mb-4 fw-bold text-primary d-flex align-items-center">
            <FaBus className="me-2 text-success" />
            Transport Details
          </h3>

          <Table bordered hover responsive className="align-middle text-center">
            <thead
              className="text-white"
              style={{
                background: "linear-gradient(to right, #4caf50, #2e7d32)", // ✅ admin style header
              }}
            >
              <tr>
                <th>
                  <FaClock className="me-1 text-warning" /> Shift
                </th>
                <th>
                  <FaBus className="me-1 text-warning" /> Bus No.
                </th>
                <th>
                  <FaIdCard className="me-1 text-info" /> Registration
                </th>
                <th>
                  <FaUserTie className="me-1 text-primary" /> Driver
                </th>
                <th>
                  <FaPhoneAlt className="me-1 text-success" /> Driver Phone
                </th>
                <th>
                  <FaUser className="me-1 text-warning" /> Conductor
                </th>
                <th>
                  <FaPhoneAlt className="me-1 text-danger" /> Conductor Phone
                </th>
                <th>
                  <FaMapMarkerAlt className="me-1 text-info" /> Stops
                </th>
                <th>
                  <FaClock className="me-1 text-light" /> Timings
                </th>
              </tr>
            </thead>

            <tbody>
              {Array.isArray(transportData) &&
                transportData.map((bus) => (
                  <tr key={bus._id}>
                    <td>{bus.shift}</td>
                    <td>
                      <FaBus className="text-primary me-1" />
                      {bus.busNumber}
                    </td>
                    <td>{bus.registration}</td>
                    <td>{bus.driver}</td>
                    <td>
                      <FaPhoneAlt className="text-success me-1" />
                      {bus.driverPhone}
                    </td>
                    <td>{bus.conductor}</td>
                    <td>
                      <FaPhoneAlt className="text-danger me-1" />
                      {bus.conductorPhone}
                    </td>
                    <td className="text-start">
                      <ul className="mb-0 ps-3">
                        {(bus.stops || []).map((stop, idx) => (
                          <li key={idx}>
                            <FaMapMarkerAlt className="text-info me-1" />
                            {stop}
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="text-start">
                      <ul className="mb-0 ps-3">
                        {(bus.timings || []).map((time, idx) => (
                          <li key={idx}>
                            <FaClock className="text-secondary me-1" />
                            {time}
                          </li>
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

export default CDtransport;
