import React, { useEffect, useState } from "react";
import { Card, Table, Button, ButtonGroup, Badge } from "react-bootstrap";
import { motion } from "framer-motion";
import axios from "axios";
import {
  FaUserGraduate,
  FaUserTie,
  FaSchool,
  FaClock,
  FaMapMarkerAlt,
  FaInfoCircle,
  FaCheckCircle,
  FaTimesCircle,
  FaBus,
} from "react-icons/fa"; // ✅ Icons added

const ViewRequests = () => {
  const [requests, setRequests] = useState([]);

  const load = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/bus-requests/all");
      console.log("Response from backend:", res.data);
      setRequests(res.data);
    } catch (error) {
      console.error("Failed to fetch requests:", error);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleUpdateStatus = async (id, newStatus) => {
    const ok = window.confirm(
      `Are you sure you want to ${newStatus} this request?`
    );
    if (!ok) return;

    try {
      await axios.put(
        `http://localhost:5000/api/bus-requests/${id}/status`,
        { status: newStatus }
      );

      await load();

      if (newStatus === "Approved") {
        alert(
          "✅ Request approved and bus assigned automatically based on Stop & Shift."
        );
      } else if (newStatus === "Rejected") {
        alert("❌ Request rejected.");
      }
    } catch (error) {
      console.error("Failed to update status:", error);
      alert(error?.response?.data?.message || "❗ Failed to update request status.");
    }
  };

  return (
    <div
      className="py-5 px-3"
      style={{
        background: "linear-gradient(to right, #83a4d4, #b6fbff)", // ✅ Same background
        minHeight: "100vh",
      }}
    >
      <motion.div
        className="container"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card
          className="shadow-lg border-0 mx-auto"
          style={{ maxWidth: "1000px", borderRadius: "20px" }}
        >
          <Card.Body>
            <h3 className="mb-4 fw-bold text-success">
              📋 View Transport Requests
            </h3>
            <Table striped bordered hover responsive className="text-center align-middle">
              <thead className="table-primary">
                <tr>
                  <th>#</th>
                  <th><FaUserGraduate className="me-2 text-primary" /> Name</th>
                  <th><FaUserTie className="me-2 text-secondary" /> Father</th>
                  <th><FaSchool className="me-2 text-success" /> Class/Sem</th>
                  <th><FaClock className="me-2 text-warning" /> Shift</th>
                  <th><FaMapMarkerAlt className="me-2 text-danger" /> Stop</th>
                  <th><FaInfoCircle className="me-2 text-info" /> Status</th>
                  <th>⚙️ Action</th>
                </tr>
              </thead>
              <tbody>
                {requests.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center">
                      No requests found.
                    </td>
                  </tr>
                ) : (
                  requests.map((req, index) => (
                    <tr key={req._id}>
                      <td>{index + 1}</td>
                      <td>{req.name}</td>
                      <td>{req.fatherName}</td>
                      <td>{req.classSemester}</td>
                      <td>{req.shift}</td>
                      <td>{req.Stop}</td>
                      <td>
                        <Badge
                          bg={
                            req.status === "Pending"
                              ? "warning"
                              : req.status === "Approved"
                              ? "success"
                              : "danger"
                          }
                          className="px-3 py-2"
                        >
                          {req.status}
                        </Badge>
                        {req.busNumber && req.status === "Approved" ? (
                          <div className="small mt-1">
                            <FaBus className="me-1 text-primary" /> {req.busNumber}
                          </div>
                        ) : null}
                      </td>
                      <td>
                        <ButtonGroup>
                          <Button
                            variant="success"
                            size="sm"
                            onClick={() => handleUpdateStatus(req._id, "Approved")}
                          >
                            <FaCheckCircle className="me-1" /> Approve
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleUpdateStatus(req._id, "Rejected")}
                          >
                            <FaTimesCircle className="me-1" /> Reject
                          </Button>
                        </ButtonGroup>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      </motion.div>
    </div>
  );
};

export default ViewRequests;
