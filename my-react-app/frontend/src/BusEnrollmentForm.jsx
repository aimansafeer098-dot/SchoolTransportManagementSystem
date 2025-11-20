import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

function BusEnrollmentForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    fatherName: "",
    classSemester: "",
    shift: "",
    Stop: "",
    reason: "",
  });

  const [student, setStudent] = useState(null);

  useEffect(() => {
  const loggedInStudent = JSON.parse(localStorage.getItem("student"));
  console.log("Logged-in student:", loggedInStudent);

  if (!loggedInStudent) {
    Swal.fire("⚠️ Please Login", "You must login to access this page.", "warning");
    navigate("/student-login");
  } else {
    setStudent(loggedInStudent);
    setFormData((prev) => ({
      ...prev,
      name: loggedInStudent.studentName || "",
    }));

    // ✅ Ensure new student starts fresh
    const statusKey = `studentStatus_${loggedInStudent._id}`;
    if (!localStorage.getItem(statusKey)) {
      localStorage.setItem(statusKey, "");
    }
  }
}, [navigate]);



  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
const handleSubmit = async (e) => {
  e.preventDefault();

  // ✅ Student-specific key
  const statusKey = `studentStatus_${student._id}`;
  const currentStatus = localStorage.getItem(statusKey);

  if (currentStatus && currentStatus !== "Rejected") {
    Swal.fire("⏳ Already Submitted", `Your request is ${currentStatus}`, "info");
    return;
  }

  const confirmSubmit = window.confirm("Do you want to submit your Bus Enrollment?");
  if (!confirmSubmit) return;

  try {
    await axios.post("http://localhost:5000/api/bus-requests/submit", {
      studentId: String(student._id),   // ✅ ensure string
      email: student.email,
      ...formData,
    });

    Swal.fire("✅ Request Submitted", "Wait for admin approval.", "success");

    // ✅ Save status with student-specific key
    localStorage.setItem(statusKey, "Pending");

  } catch (error) {
    console.error("Form submission failed:", error.response?.data || error.message);
    Swal.fire("Error", error.response?.data?.message || "Something went wrong", "error");
  }
};



  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "15px" }}>
          <img
            src="/logo.jpg"
            alt="Logo"
            style={{
              height: "70px",
              width: "auto",
              borderRadius: "50px"
            }}
            className="me-2"
          />
        </div>

        <h2 style={styles.heading}>Bus Enrollment Form</h2>
        <p style={styles.subheading}>Fill in your details below to enroll for transport</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            name="name"
            placeholder="Full Name *"
            value={formData.name}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            type="text"
            name="fatherName"
            placeholder="Father's Name *"
            value={formData.fatherName}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <select
            name="classSemester"
            value={formData.classSemester}
            onChange={handleChange}
            required
            style={styles.input}
          >
            <option value="">Select Class/Semester *</option>
            <option value="1st Semester">1st Semester</option>
            <option value="2nd Semester">2nd Semester</option>
            <option value="3rd Semester">3rd Semester</option>
            <option value="4th Semester">4th Semester</option>
          
          </select>

          <select
            name="shift"
            value={formData.shift}
            onChange={handleChange}
            required
            style={styles.input}
          >
            <option value="">Select Shift *</option>
            <option value="Morning">Morning</option>
            <option value="Evening">Evening</option>
          </select>

          <select
            name="Stop"
            value={formData.Stop}
            onChange={handleChange}
            required
            style={styles.input}
          >
            <option value="">Select Stop *</option>
            <option value="Alipur">Alipur</option>
            <option value="Tramri">Tramri</option>
            <option value="shahzadTown">shahzadTown</option>
            <option value="i-9">i-9</option>
            <option value="i-8">i-8</option>
          </select>

          <textarea
            name="reason"
            placeholder="Write your reason for bus request (Optional)"
            value={formData.reason}
            onChange={handleChange}
            rows={4}
            style={{ ...styles.input, resize: "none" }}
          />

          <button type="submit" style={styles.button}>Submit Request</button>
        </form>
      </div>
    </div>
  );
}

export default BusEnrollmentForm;

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
   background: "linear-gradient(to right, #83a4d4, #b6fbff)",
    padding: "20px",
  },
  card: {
    backgroundColor: "#ffffff0b",
    padding: "30px",
    borderRadius: "20px",
    width: "500px",
    color: "#fff",
    backdropFilter: "blur(10px)",
    boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
  },
  heading: {
    color: "#041f80ff",
    fontSize: "24px",
    textAlign: "center",
    marginBottom: "5px",
    fontWeight: "bold",
  },
  subheading: {
    color: "#190da2ff",
    fontSize: "14px",
    textAlign: "center",
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    fontSize: "14px",
  },
  button: {
    backgroundColor: "#ffffff",
    color: "#0a50abff",
    padding: "12px",
    fontWeight: "bold",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.3s",
  },
};
