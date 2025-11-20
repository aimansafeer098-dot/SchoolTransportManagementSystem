import React, { useState, useEffect } from "react";
import axios from "axios";
import { Modal, Button, Form, Table, InputGroup, Card } from "react-bootstrap";
import {
  FaBell,
  FaCheck,
  FaTimes,
  FaEye,
  FaIdCard,
  FaUser,
  FaUserTie,
  FaSchool,
  FaDollarSign,
  FaCalendarAlt,
  FaTasks,
} from "react-icons/fa";

const Fees = () => {
  const [showModal, setShowModal] = useState(false);
  const [busFee, setBusFee] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [bills, setBills] = useState([]);
  const [submitted, setSubmitted] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [currentReminder, setCurrentReminder] = useState("");
  const [showProofModal, setShowProofModal] = useState(false);
  const [selectedProof, setSelectedProof] = useState(null);

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    return `${d.getDate()}-${d.getMonth() + 1}-${d.getFullYear()}`;
  };

  const getFileUrl = (filePath) => {
    if (!filePath) return null;
    return `http://localhost:5000${filePath}`;
  };

  const isPdf = (filePath) => {
    return filePath?.toLowerCase().endsWith(".pdf");
  };

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/fees/all");
      setBills(res.data);

      const proofsRes = await axios.get("http://localhost:5000/api/fees/proofs");
      setSubmitted(proofsRes.data);
    } catch (err) {
      console.error("Error loading data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleGenerateAll = async () => {
    try {
      await axios.post("http://localhost:5000/api/fees/generate", {
        feeStructure: { Standard: busFee },
        dueDate,
      });
      alert("Bills generated successfully.");
      setShowModal(false);
      setBusFee("");
      setDueDate("");
      fetchData();
    } catch (err) {
      alert("Error generating bills.");
    }
  };

  const handleOpenReminder = (student) => {
    setSelectedStudent(student);
    setCurrentReminder("");
    setShowReminderModal(true);
  };

  const handleSendReminder = async () => {
    try {
      await axios.post("http://localhost:5000/api/fees/reminder", {
        busRequestId: selectedStudent.busRequestId,
        message: currentReminder,
      });
      alert("Reminder sent.");
      setShowReminderModal(false);
    } catch (err) {
      alert("Error sending reminder.");
    }
  };

  const handleAcceptReject = async (proofId, status) => {
    try {
      await axios.post("http://localhost:5000/api/fees/proof/status", {
        proofId,
        status,
      });
      fetchData();
    } catch (err) {
      alert("Status update failed.");
    }
  };

  const filteredBills = bills.filter((b) =>
    (b?.studentName || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredSubmitted = submitted.filter((b) =>
    (b?.feeId?.busRequestId?.studentName || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-5 px-3" style={{background: "linear-gradient(to right, #83a4d4, #b6fbff)", }}>
      <div className="p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4>Transport Fee Management</h4>
          <Button variant="primary" onClick={() => setShowModal(true)}>
            Generate Bills
          </Button>
        </div>

        <InputGroup className="mb-3">
          <Form.Control
            placeholder="Search by student name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </InputGroup>

        {/* ================= Bills Table in Card ================= */}
        <Card className="mb-4 shadow-sm border-0">
          <Card.Header className="bg-success text-white">
            <h5 className="mb-0">📑 Bills Generated</h5>
          </Card.Header>
          <Card.Body>
            <Table striped bordered hover responsive>
              <thead className="table-success">
                <tr>
                  <th className="text-primary"><FaIdCard /> Reg No</th>
                  <th className="text-info"><FaUser /> Student</th>
                  <th className="text-warning"><FaUserTie /> Father</th>
                  <th className="text-success"><FaSchool /> Class</th>
                  <th className="text-danger"><FaDollarSign /> Amount</th>
                  <th className="text-secondary"><FaCalendarAlt /> Due Date</th>
                  <th className="text-dark"><FaTasks /> Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBills.map((bill) => (
                  <tr key={bill.feeId}>
                    <td>{bill.regNo}</td>
                    <td>{bill.studentName}</td>
                    <td>{bill.fatherName}</td>
                    <td>{bill.studentClass}</td>
                    <td>{bill.amount}</td>
                    <td>{formatDate(bill.dueDate)}</td>
                    <td>
                      <Button
                        size="sm"
                        variant="info"
                        onClick={() => handleOpenReminder(bill)}
                      >
                        <FaBell /> Reminder
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>

        {/* ================= Proofs Table in Card ================= */}
        <Card className="shadow-sm border-0">
          <Card.Header className="bg-primary text-white">
            <h5 className="mb-0">📂 Submitted Proofs</h5>
          </Card.Header>
          <Card.Body>
            <Table striped bordered hover responsive>
              <thead className="table-primary">
                <tr>
                  <th className="text-primary"><FaIdCard /> Roll No</th>
                  <th className="text-info"><FaUser /> Student</th>
                  <th className="text-warning"><FaUserTie /> Father</th>
                  <th className="text-success"><FaSchool /> Class</th>
                  <th className="text-danger"><FaDollarSign /> Amount</th>
                  <th className="text-secondary">Status</th>
                  <th className="text-dark"><FaTasks /> Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubmitted.map((proof) => (
                  <tr key={proof._id}>
                    <td>{proof?.studentId?.rollNumber || "-"}</td>
                    <td>{proof?.studentId?.studentName || "-"}</td>
                    <td>{proof?.studentId?.fatherName || "-"}</td>
                    <td>{proof?.studentId?.studentClass || "-"}</td>
                    <td>{proof?.feeId?.amount || "-"}</td>
                    <td>{proof?.status || "-"}</td>
                    <td>
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => {
                          setSelectedProof(proof);
                          setShowProofModal(true);
                        }}
                      >
                        <FaEye /> View
                      </Button>{" "}
                      <Button
                        size="sm"
                        variant="success"
                        onClick={() => handleAcceptReject(proof._id, "Approved")}
                      >
                        <FaCheck /> Approve
                      </Button>{" "}
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => handleAcceptReject(proof._id, "Rejected")}
                      >
                        <FaTimes /> Reject
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>

        {/* ================= Generate Bills Modal ================= */}
        <Modal show={showModal} onHide={() => setShowModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Generate Bills</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Bus Fee</Form.Label>
                <Form.Control
                  type="number"
                  value={busFee}
                  onChange={(e) => setBusFee(e.target.value)}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Due Date</Form.Label>
                <Form.Control
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Close
            </Button>
            <Button variant="primary" onClick={handleGenerateAll}>
              Generate
            </Button>
          </Modal.Footer>
        </Modal>

        {/* ================= Reminder Modal ================= */}
        <Modal show={showReminderModal} onHide={() => setShowReminderModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Send Reminder</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group>
              <Form.Label>Reminder Message</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={currentReminder}
                onChange={(e) => setCurrentReminder(e.target.value)}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowReminderModal(false)}>
              Close
            </Button>
            <Button variant="primary" onClick={handleSendReminder}>
              Send
            </Button>
          </Modal.Footer>
        </Modal>

        {/* ================= Proof View Modal ================= */}
        <Modal show={showProofModal} onHide={() => setShowProofModal(false)} centered size="lg">
          <Modal.Header closeButton>
            <Modal.Title>View Proof</Modal.Title>
          </Modal.Header>
          <Modal.Body className="text-center">
            {selectedProof?.imageUrl ? (
              isPdf(selectedProof.imageUrl) ? (
                <iframe
                  src={getFileUrl(selectedProof.imageUrl)}
                  width="100%"
                  height="500px"
                  title="PDF Proof"
                  style={{ border: "none" }}
                />
              ) : (
                <img
                  src={getFileUrl(selectedProof.imageUrl)}
                  alt="Proof"
                  style={{ maxWidth: "100%", maxHeight: "80vh" }}
                />
              )
            ) : (
              <p>No proof available</p>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowProofModal(false)}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </div>
  );
};

export default Fees;
