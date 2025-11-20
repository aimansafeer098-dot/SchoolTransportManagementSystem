// StudentFees.jsx
import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import {
  Card,
  Button,
  Form,
  Alert,
  Image,
  Modal,
} from "react-bootstrap";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaTrash,
  FaDownload,
  FaBell,
  FaRupeeSign,
  FaBus,
  FaCalendarAlt,
} from "react-icons/fa";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const StudentFees = () => {
  const billRef = useRef();
  const [student, setStudent] = useState(null);
  const [fee, setFee] = useState(null);
  const [reminders, setReminders] = useState([]);
  const [paymentHistory, setPaymentHistory] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalImage, setModalImage] = useState(null);
  const token = localStorage.getItem("studentToken");

  // ✅ Load student, fee, reminders, proofs
  const loadStudentData = async () => {
    try {
      // student fee info
      const feeRes = await axios.get("http://localhost:5000/api/fees/my-fee", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setStudent({
        rollNumber: feeRes.data.rollNumber,
        studentName: feeRes.data.studentName,
        fatherName: feeRes.data.fatherName,
        studentClass: feeRes.data.studentClass,
        status: feeRes.data.status,
        busNumber: feeRes.data.busNumber,
      });
      setFee(feeRes.data.fee);

      // reminders
      const reminderRes = await axios.get(
        "http://localhost:5000/api/fees/my-reminders",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setReminders(reminderRes.data || []);

      // proofs
      const proofRes = await axios.get(
        "http://localhost:5000/api/fees/my-proofs",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const formattedProofs = proofRes.data.map((p) => ({
        id: p._id,
        amount: p.feeId?.amount || "-",
        date: new Date(p.createdAt).toLocaleDateString(),
        status: p.status,
        proof: "http://localhost:5000" + p.imageUrl,
      }));
      setPaymentHistory(formattedProofs);
    } catch (err) {
      console.error("Failed to load data", err);
    }
  };

  useEffect(() => {
    loadStudentData();
  }, []);

  // ✅ Print Fee Bill
  const handlePrint = () => {
    const printContent = billRef.current.innerHTML;
    const win = window.open("", "", "width=900,height=700");
    win.document.write("<html><head><title>Fee Bill</title>");
    win.document.write(
      '<link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/4.0.0/css/bootstrap.min.css" />'
    );
    win.document.write(`</head><body>${printContent}</body></html>`);
    win.document.close();
    win.print();
  };

  // ✅ Download as PDF
  const handleDownload = () => {
    html2canvas(billRef.current).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("Fee_Bill.pdf");
    });
  };

  // ✅ Upload Proof
  const handleProofUpload = async () => {
    if (!selectedFile || !fee) return;
    const formData = new FormData();
    formData.append("proof", selectedFile);
    formData.append("feeId", fee._id);

    try {
      await axios.post("http://localhost:5000/api/fees/proof", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      alert("Payment proof uploaded successfully.");
      setSelectedFile(null);
      loadStudentData();
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Failed to upload payment proof.");
    }
  };

  // ✅ Delete Proof
  const handleDeleteProof = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/fees/proof/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Proof deleted.");
      loadStudentData();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete proof.");
    }
  };

  // ✅ Delete Reminder (UI only)
  const handleDeleteReminderUI = (index) => {
    setReminders((prev) => prev.filter((_, i) => i !== index));
  };

  return (
  <div
    style={{
      minHeight: "100vh",
      background: "linear-gradient(to right, #83a4d4, #b6fbff)", // ✅ same gradient jesa baki pages pe
      padding: "60px 0",
    }}
  >

      <div className="container">
        <h2 className="mb-4 fw-bold text-primary">💳 Student Transport Fee</h2>

        {/* ✅ Reminders */}
        {reminders.length > 0 && (
          <>
            <h5 className="fw-bold text-success">
              <FaBell /> Admin Reminders
            </h5>
            {reminders.map((r, index) => (
              <Alert
                key={index}
                variant="info"
                className="d-flex justify-content-between align-items-center shadow-sm"
              >
                <span>
                  {r.message}{" "}
                  <small className="text-muted">
                    ({new Date(r.createdAt).toLocaleDateString()})
                  </small>
                </span>
                <FaTrash
                  style={{ cursor: "pointer", color: "red" }}
                  title="Delete Reminder"
                  onClick={() => handleDeleteReminderUI(index)}
                />
              </Alert>
            ))}
          </>
        )}

        {/* ✅ Student + Fee Info */}
        {student && fee && (
          <div className="row">
            <div className="col-md-6">
              <Card className="p-3 shadow-lg border-0 rounded-3">
                <Card className="p-3 border" ref={billRef}>
                  {/* ===== Bill Header ===== */}
                  <div className="text-center mb-3">
                    <Image src="/logo.jpg" width="60" height="60" alt="logo" />
                    <h5 className="mt-2 mb-0">IMCG F/6-2 School</h5>
                    <small className="text-muted">
                      School Transport Fee Bill
                    </small>
                    <hr />
                  </div>

                  {/* ===== Bill Table ===== */}
                  <table className="table table-striped table-bordered">
                    <tbody>
                      <tr>
                        <th>Reg No</th>
                        <td>{student.rollNumber}</td>
                      </tr>
                      <tr>
                        <th>Name</th>
                        <td>{student.studentName}</td>
                      </tr>
                      <tr>
                        <th>Father Name</th>
                        <td>{student.fatherName}</td>
                      </tr>
                      <tr>
                        <th>Class</th>
                        <td>{student.studentClass}</td>
                      </tr>
                      <tr>
                        <th>
                          <FaBus /> Bus No
                        </th>
                        <td>{student.busNumber}</td>
                      </tr>
                      <tr>
                        <th>
                          <FaRupeeSign /> Monthly Fee
                        </th>
                        <td>₹{fee.feePerMonth}</td>
                      </tr>
                      <tr>
                        <th>Total Amount</th>
                        <td>₹{fee.amount}</td>
                      </tr>
                      <tr>
                        <th>
                          <FaCalendarAlt /> Due Date
                        </th>
                        <td>
                          {fee.dueDate
                            ? new Date(fee.dueDate).toLocaleDateString()
                            : "-"}
                        </td>
                      </tr>
                      <tr>
                        <th>Bill Generated</th>
                        <td>
                          {fee.createdAt
                            ? new Date(fee.createdAt).toLocaleDateString()
                            : "-"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </Card>

                <div className="d-flex gap-2 mt-3">
                  <Button variant="success" onClick={handlePrint}>
                    🖨 Print
                  </Button>
                  <Button variant="primary" onClick={handleDownload}>
                    <FaDownload /> Download
                  </Button>
                </div>
              </Card>
            </div>

            {/* ✅ Upload Proof */}
            <div className="col-md-6">
              <Card className="p-3 shadow-lg border-0 rounded-3">
                <h5>📤 Upload Payment Proof</h5>
                <div
                  className="border p-4 text-center rounded"
                  style={{ borderStyle: "dashed" }}
                >
                  <Form.Control
                    type="file"
                    className="d-inline-block w-auto"
                    onChange={(e) => setSelectedFile(e.target.files[0])}
                  />
                  <Button
                    className="mt-2"
                    onClick={handleProofUpload}
                    disabled={!selectedFile}
                  >
                    Upload Proof
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* ✅ Payment History */}
        {paymentHistory.length > 0 && (
          <>
            <h5 className="mt-5 fw-bold text-primary">📜 Payment History</h5>
            {paymentHistory.map((payment) => (
              <Card key={payment.id} className="p-3 my-3 shadow-sm border-0">
                <div className="d-flex align-items-center justify-content-between">
                  <div
                    className="d-flex align-items-center gap-3"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setModalImage(payment.proof);
                      setShowModal(true);
                    }}
                  >
                    <Image
                      src={payment.proof}
                      width="60"
                      height="60"
                      className="rounded shadow-sm border"
                      alt="proof"
                    />
                    <div>
                      <p className="mb-1">
                        💰 <b>₹{payment.amount}</b> on{" "}
                        <span className="text-muted">{payment.date}</span>
                      </p>
                      {payment.status === "Approved" && (
                        <span className="badge bg-success">
                          <FaCheckCircle /> Approved
                        </span>
                      )}
                      {payment.status === "Rejected" && (
                        <span className="badge bg-danger">
                          <FaTimesCircle /> Rejected
                        </span>
                      )}
                      {payment.status === "Pending" && (
                        <span className="badge bg-warning text-dark">
                          <FaClock /> Pending
                        </span>
                      )}
                    </div>
                  </div>
                  <FaTrash
                    style={{ cursor: "pointer", color: "red" }}
                    title="Delete Proof"
                    onClick={() => handleDeleteProof(payment.id)}
                  />
                </div>
              </Card>
            ))}
          </>
        )}
      </div>

     {/* ✅ Modal for Proof Preview (Image or PDF) */}
<Modal show={showModal} onHide={() => setShowModal(false)} centered size="lg">
  <Modal.Body className="text-center">
    {modalImage && modalImage.endsWith(".pdf") ? (
      <iframe
        src={modalImage}
        title="PDF Preview"
        width="100%"
        height="500px"
        style={{ border: "none" }}
      ></iframe>
    ) : (
      <Image src={modalImage} fluid className="rounded shadow" />
    )}
  </Modal.Body>
</Modal>

    </div>
  );
};

export default StudentFees;
