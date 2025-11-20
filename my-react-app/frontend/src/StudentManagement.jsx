import React, { useState, useEffect } from "react";
import { Card, Table, Button, Modal } from "react-bootstrap";
import { motion } from "framer-motion";
import axios from "axios";
import { FaBus, FaUsers, FaInfoCircle } from "react-icons/fa"; // ✅ added icons

const StudentManagement = () => {
  const [busData, setBusData] = useState([]);
  const [selectedBus, setSelectedBus] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/bus-requests/bus-wise-students"
        );

        const data = res.data; // ✅ FIXED

        const grouped = Object.entries(data).map(([busNumber, students]) => ({
          busNumber,
          totalStudents: students.length,
          students,
        }));

        setBusData(grouped);
      } catch (err) {
        console.error("Error fetching student data", err);
        setBusData([]);
      }
    };
    fetchData();
  }, []);

  const handleViewDetails = (busIndex) => {
    setSelectedBus(busIndex);
    setShowModal(true);
  };

  return (
    <motion.div
      className="p-4"
      style={{
        background: "linear-gradient(to right, #83a4d4, #b6fbff)",
        minHeight: "100vh",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="shadow border-0" style={{ borderRadius: "20px" }}>
        <Card.Body>
          <h3 className="mb-4 text-center text-primary fw-bold">
            🎓 Student Management
          </h3>
          <Table striped bordered hover responsive className="text-center">
            <thead className="table-info">
              <tr>
                <th><FaBus className="me-2 text-danger" /> Bus Number</th>
                <th><FaUsers className="me-2 text-success" /> Total Students</th>
                <th><FaInfoCircle className="me-2 text-warning" /> Details</th>
              </tr>
            </thead>
            <tbody>
              {busData.length > 0 ? (
                busData.map((bus, index) => (
                  <tr key={index}>
                    <td>
                      <FaBus className="me-2 text-primary" />
                      {bus.busNumber}
                    </td>
                    <td>
                      <FaUsers className="me-2 text-success" />
                      {bus.totalStudents}
                    </td>
                    <td>
                      <Button
                        variant="info"
                        size="sm"
                        onClick={() => handleViewDetails(index)}
                      >
                        <FaInfoCircle className="me-1" /> View Details
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3">No buses assigned yet</td>
                </tr>
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            Students in Bus #{busData[selectedBus]?.busNumber}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {busData[selectedBus]?.students.length > 0 ? (
            <Table striped bordered hover responsive>
              <thead className="table-warning text-center">
                <tr>
                  <th>Name</th>
                  <th>Father Name</th>
                  <th>Class</th>
                  <th>Shift</th>
                  <th>Stop</th>
                  <th>Email</th>
                  <th>Phone</th>
                </tr>
              </thead>
              <tbody className="text-center">
                {busData[selectedBus]?.students.map((student, idx) => (
                  <tr key={idx}>
                    <td>{student.name}</td>
                    <td>{student.fatherName || "-"}</td>
                    <td>{student.classSemester || "-"}</td>
                    <td>{student.shift}</td>
                    <td>{student.stop}</td>
                    <td>{student.email}</td>
                    <td>{student.phone || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <p className="text-center">No students assigned to this bus.</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </motion.div>
  );
};

export default StudentManagement;
