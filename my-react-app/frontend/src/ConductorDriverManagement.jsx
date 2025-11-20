import React, { useState, useEffect } from "react";
import { Card, Table, Button, Modal, Form } from "react-bootstrap";
import { motion } from "framer-motion";
import axios from "axios";
import {
  FaUserTie,
  FaIdCard,
  FaPhone,
  FaEnvelope,
  FaUserCog,
  FaTrash,
  FaEdit,
  FaUsers,
} from "react-icons/fa";

const ConductorDriverManagement = () => {
  const [data, setData] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [showFormModal, setShowFormModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    role: "driver",
    fullName: "",
    email: "",
    phone: "",
    cnic: "",
  });

  // ✅ Fetch data from backend
  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/drivers");
      setData(res.data);
    } catch (err) {
      console.error("❌ Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ Delete
  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/drivers/${deleteId}`);
      fetchData();
      setShowDeleteModal(false);
    } catch (err) {
      console.error("❌ Delete error:", err);
    }
  };

  // ✅ Add/Edit Save
  const handleSave = async () => {
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/drivers/${editingId}`, form);
      } else {
        await axios.post("http://localhost:5000/api/drivers/register", {
          ...form,
          password: "123456",
        });
      }
      fetchData();
      setForm({ role: "driver", fullName: "", email: "", phone: "", cnic: "" });
      setEditingId(null);
      setShowFormModal(false);
    } catch (err) {
      console.error("❌ Save error:", err);
    }
  };

  const handleEdit = (person) => {
    setForm({
      role: person.role,
      fullName: person.fullName,
      email: person.email,
      phone: person.phone,
      cnic: person.cnic,
    });
    setEditingId(person._id);
    setShowFormModal(true);
  };

  // ✅ Stats
  const totalDrivers = data.filter((p) => p.role === "driver").length;
  const totalConductors = data.filter((p) => p.role === "conductor").length;

  return (
    <div
      className="py-4 px-3"
      style={{
        background: "linear-gradient(to right, #83a4d4, #b6fbff)",
        minHeight: "100vh",
      }}
    >
      <Card className="shadow-lg border-0 mb-4" style={{ borderRadius: "20px" }}>
        <Card.Body className="text-center">
          <h3 className="text-success fw-bold mb-3">
            <FaUsers className="me-2 text-primary" /> Conductor/Driver Management
          </h3>
          <div className="d-flex justify-content-around flex-wrap">
            <div className="fw-semibold">
              <FaUserTie className="me-2 text-success" /> Drivers: {totalDrivers}
            </div>
            <div className="fw-semibold">
              <FaUserCog className="me-2 text-danger" /> Conductors: {totalConductors}
            </div>
          </div>
        </Card.Body>
      </Card>

      <div className="text-end mb-3">
        <Button
          variant="success"
          className="fw-bold rounded-pill"
          onClick={() => setShowFormModal(true)}
        >
          ➕ Add New
        </Button>
      </div>

      <Card className="shadow-sm border-0" style={{ borderRadius: "20px" }}>
        <Card.Body>
          <Table striped bordered hover responsive className="text-center align-middle">
            <thead className="table-primary">
              <tr>
                <th>Role</th>
                <th><FaUserTie className="text-success" /> Name</th>
                <th><FaEnvelope className="text-primary" /> Email</th>
                <th><FaPhone className="text-warning" /> Phone</th>
                <th><FaIdCard className="text-danger" /> CNIC</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((person, index) => (
                <motion.tr
                  key={person._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <td>{person.role}</td>
                  <td>{person.fullName}</td>
                  <td>{person.email}</td>
                  <td>{person.phone}</td>
                  <td>{person.cnic}</td>
                  <td>
                    <Button
                      variant="warning"
                      size="sm"
                      className="me-2 rounded-pill"
                      onClick={() => handleEdit(person)}
                    >
                      <FaEdit className="text-dark" /> Edit
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      className="rounded-pill"
                      onClick={() => {
                        setDeleteId(person._id);
                        setShowDeleteModal(true);
                      }}
                    >
                      <FaTrash className="text-light" /> Delete
                    </Button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* Delete Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this entry?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Add/Edit Modal */}
      <Modal show={showFormModal} onHide={() => setShowFormModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editingId ? "Edit Entry" : "Add New Entry"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Role</Form.Label>
              <Form.Select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                <option value="driver">Driver</option>
                <option value="conductor">Conductor</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>CNIC</Form.Label>
              <Form.Control
                type="text"
                value={form.cnic}
                onChange={(e) => setForm({ ...form, cnic: e.target.value })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowFormModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleSave}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ConductorDriverManagement;
