import React, { useEffect, useState } from "react";
import { Card, Table, Button, ButtonGroup, Modal, Form } from "react-bootstrap";
import axios from "axios";
import "./App.css"; // ✅ make sure CSS is imported

// ✅ Import icons
import {
  FaBus,
  FaIdCard,
  FaUserTie,
  FaPhone,
  FaUsers,
  FaMapMarkerAlt,
  FaClock,
  FaTools,
} from "react-icons/fa";

const TransportDetails3 = () => {
  const [transportData, setTransportData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isAddMode, setIsAddMode] = useState(true);
  const [currentEditId, setCurrentEditId] = useState(null);
  const [editData, setEditData] = useState({
    shift: "",
    busNumber: "",
    registration: "",
    driver: "",
    driverPhone: "",
    conductor: "",
    conductorPhone: "",
    timings: "",
    stops: "",
  });

  const API = "http://localhost:5000/api/admin-transport";

  const fetchData = async () => {
    try {
      const { data } = await axios.get(API);
      setTransportData(data);
    } catch (error) {
      console.error("Error fetching transport data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddBusClick = () => {
    setIsAddMode(true);
    setCurrentEditId(null);
    setEditData({
      shift: "",
      busNumber: "",
      registration: "",
      driver: "",
      driverPhone: "",
      conductor: "",
      conductorPhone: "",
      timings: "",
      stops: "",
    });
    setShowModal(true);
  };

  const handleEdit = (bus) => {
    setIsAddMode(false);
    setCurrentEditId(bus._id);
    setEditData({
      shift: bus.shift,
      busNumber: bus.busNumber,
      registration: bus.registration,
      driver: bus.driver,
      driverPhone: bus.driverPhone || "",
      conductor: bus.conductor,
      conductorPhone: bus.conductorPhone || "",
      timings: (bus.timings || []).join("\n"),
      stops: (bus.stops || []).join("\n"),
    });
    setShowModal(true);
  };

  const handleSaveChanges = async () => {
   const payload = {
  ...editData,
  timings: editData.timings
    .split(/\n|,/)
    .map((t) => t.trim())
    .filter(Boolean),
  stops: editData.stops
    .split(/\n|,/)   // 👈 ab comma bhi split hoga
    .map((s) => s.trim())
    .filter(Boolean),
};


    try {
      if (isAddMode) {
        await axios.post(API, payload);
      } else {
        await axios.put(`${API}/${currentEditId}`, payload);
      }
      setShowModal(false);
      setEditData({
        shift: "",
        busNumber: "",
        registration: "",
        driver: "",
        driverPhone: "",
        conductor: "",
        conductorPhone: "",
        timings: "",
        stops: "",
      });
      fetchData();
    } catch (error) {
      console.error("Error saving transport data:", error);
      alert("Error adding/updating bus. Check console for details.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this bus?")) {
      try {
        await axios.delete(`${API}/${id}`);
        fetchData();
      } catch (error) {
        console.error("Error deleting bus:", error);
      }
    }
  };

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
        style={{ maxWidth: "100%", borderRadius: "20px" }} // ✅ table ko pura space
      >
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold text-primary mb-0">🚌 Transport Details</h3>
            <Button variant="success" onClick={handleAddBusClick}>
              ➕ Add Bus
            </Button>
          </div>

          <Table bordered hover responsive className="text-center w-100">
            <thead className="table-success text-center">
              <tr>
                <th>📑 Shift</th>
                <th><FaBus className="text-danger" /> Bus No.</th>
                <th><FaIdCard className="text-primary" /> Registration</th>
                <th><FaUserTie className="text-info" /> Driver</th>
                <th><FaPhone className="text-success" /> Driver Phone</th>
                <th><FaUserTie className="text-warning" /> Conductor</th>
                <th><FaPhone className="text-secondary" /> Conductor Phone</th>
                <th><FaMapMarkerAlt className="text-danger" /> Stops</th>
                <th><FaClock className="text-primary" /> Timings</th>
                <th><FaTools className="text-dark" /> Actions</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(transportData) &&
                transportData.map((bus) => (
                  <tr key={bus._id}>
                    <td>{bus.shift}</td>
                    <td><FaBus className="text-primary me-1" /> {bus.busNumber}</td>
                    <td>{bus.registration}</td>
                    <td>{bus.driver}</td>
                    <td><FaPhone className="text-success me-1" /> {bus.driverPhone}</td>
                    <td>{bus.conductor}</td>
                    <td><FaPhone className="text-secondary me-1" /> {bus.conductorPhone}</td>
                    <td>
                      <ul className="mb-0 ps-3 text-start">
                        {(bus.stops || []).map((stop, idx) => (
                          <li key={idx}><FaMapMarkerAlt className="text-danger me-1" /> {stop}</li>
                        ))}
                      </ul>
                    </td>
                    <td>
                      <ul className="mb-0 ps-3 text-start">
                        {(bus.timings || []).map((time, idx) => (
                          <li key={idx}><FaClock className="text-primary me-1" /> {time}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="text-center">
                      <ButtonGroup>
                        <Button
                          variant="warning"
                          size="sm"
                          onClick={() => handleEdit(bus)}
                        >
                          ✏️ Edit
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleDelete(bus._id)}
                        >
                          🗑️ Delete
                        </Button>
                      </ButtonGroup>
                    </td>
                  </tr>
                ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* ===== Modal ===== */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {isAddMode ? "Add New Bus" : "Edit Bus Details"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            {["shift", "busNumber", "registration", "driver", "conductor"].map(
              (field) => (
                <Form.Group className="mb-2" key={field}>
                  <Form.Label>
                    {field.charAt(0).toUpperCase() + field.slice(1)}
                  </Form.Label>
                  <Form.Control
                    type="text"
                    value={editData[field]}
                    onChange={(e) =>
                      setEditData({ ...editData, [field]: e.target.value })
                    }
                  />
                </Form.Group>
              )
            )}

            <Form.Group className="mb-2">
              <Form.Label>Driver Phone</Form.Label>
              <Form.Control
                type="text"
                value={editData.driverPhone}
                onChange={(e) =>
                  setEditData({ ...editData, driverPhone: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Conductor Phone</Form.Label>
              <Form.Control
                type="text"
                value={editData.conductorPhone}
                onChange={(e) =>
                  setEditData({ ...editData, conductorPhone: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Stops (one per line)</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={editData.stops}
                onChange={(e) =>
                  setEditData({ ...editData, stops: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group>
              <Form.Label>Timings (one per line)</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={editData.timings}
                onChange={(e) =>
                  setEditData({ ...editData, timings: e.target.value })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button type="button" variant="primary" onClick={handleSaveChanges}>
            {isAddMode ? "Add Bus" : "Save Changes"}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default TransportDetails3;
