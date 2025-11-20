import React from "react";
import {
  BusFront,
  MapPinned,
  Target,
  Users,
  Settings,
  UserCheck,
} from "lucide-react"; // Lucide icons

const About = () => {
  return (
    <div className="container my-5">
      {/* Title and Description */}
      <h2 className="text-center fw-bold" style={{ color: "#0d6efd" }}>
        About Our Transport System
      </h2>
      <p className="text-center text-muted mb-5">
        Ensuring safe, reliable, and efficient transportation for our students.
      </p>

      {/* Content Section */}
      <div className="row align-items-center">
        {/* Left Side - Image */}
        <div className="col-md-5 mb-4 mb-md-0">
          <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
            <img
              src="bus.jpg"
              className="card-img"
              alt="Transport Service"
              style={{ objectFit: "cover", height: "350px" }}
            />
            <div
              className="card-img-overlay d-flex align-items-end"
              style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }}
            >
              <h5 className="text-white fw-bold">Reliable School Transport</h5>
            </div>
          </div>
        </div>

        {/* Right Side - Information Boxes */}
        <div className="col-md-7">
          <div className="d-flex flex-column gap-4">
            {/* Our Journey */}
            <div className="card border-0 shadow p-4 rounded-4 colorful-card journey-card hover-effect">
              <BusFront className="fs-2 mb-2 text-white" />
              <h5 className="fw-bold text-white">Our Journey</h5>
              <p className="text-light">
                Since 2012, IMCG F-6/2 has been operating a dedicated transport
                system to serve hundreds of students daily. Our goal is to
                provide secure, punctual, and affordable bus service for every
                student.
              </p>
            </div>

            {/* Route Management */}
            <div className="card border-0 shadow p-4 rounded-4 colorful-card route-card hover-effect">
              <MapPinned className="fs-2 mb-2 text-white" />
              <h5 className="fw-bold text-white">Route & Bus Management</h5>
              <p className="text-light">
                We manage multiple bus routes to cover maximum areas and provide
                safe transport to students. Each bus is assigned to specific
                areas and schedules are maintained for timely pick-up and
                drop-off.
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="card border-0 shadow p-4 rounded-4 colorful-card mission-card hover-effect">
              <Target className="fs-2 mb-2 text-white" />
              <h5 className="fw-bold text-white">Mission & Vision</h5>
              <p className="text-light">
                <strong>Mission:</strong> To provide safe and dependable school
                transport that parents can trust.
              </p>
              <p className="text-light">
                <strong>Vision:</strong> To become a model school transport
                system that integrates safety, technology, and comfort for every
                student.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <h3 className="text-center fw-bold mt-5" style={{ color: "#0d6efd" }}>
        Meet Our Team
      </h3>
      <div className="row mt-4 g-4">
        {/* Transport Admin */}
        <div className="col-md-4">
          <div className="card text-center shadow-sm p-4 rounded-4 hover-effect team-card admin-card h-100">
            <Users className="fs-1 mb-2 text-white" />
            <h5 className="fw-bold text-white">Miss Zainab Riaz</h5>
            <p className="text-light">Transport Admin</p>
            <p className="small text-light">
              Manages student transport assignments, bus registrations, and
              overall admin operations.
            </p>
          </div>
        </div>

        {/* System Developer */}
        <div className="col-md-4">
          <div className="card text-center shadow-sm p-4 rounded-4 hover-effect team-card developer-card h-100">
            <Settings className="fs-1 mb-2 text-white" />
            <h5 className="fw-bold text-white">Aiman Safeer</h5>
            <p className="text-light">System Developer</p>
            <p className="small text-light">
              Built and maintains the digital platform to manage transport
              routes, fees, and real-time notifications.
            </p>
          </div>
        </div>

        {/* Student Coordinator */}
        <div className="col-md-4">
          <div className="card text-center shadow-sm p-4 rounded-4 hover-effect team-card coordinator-card h-100">
            <UserCheck className="fs-1 mb-2 text-white" />
            <h5 className="fw-bold text-white">Mohammad Ali</h5>
            <p className="text-light">Student Coordinator</p>
            <p className="small text-light">
              Coordinates with students and parents to resolve transport queries
              and provide updates.
            </p>
          </div>
        </div>
      </div>

      {/* Custom CSS for colorful look */}
      <style>{`
        .hover-effect {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .hover-effect:hover {
          transform: translateY(-6px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.2);
        }
        /* Gradient backgrounds */
        .journey-card {
          background: linear-gradient(135deg, #0d6efd, #6ea8fe);
        }
        .route-card {
          background: linear-gradient(135deg, #198754, #51d88a);
        }
        .mission-card {
          background: linear-gradient(135deg, #dc3545, #f87171);
        }
        /* Team cards */
        .admin-card {
          background: linear-gradient(135deg, #f59e0b, #fcd34d);
        }
        .developer-card {
          background: linear-gradient(135deg, #198754, #51d88a);
        }
        .coordinator-card {
          background: linear-gradient(135deg, #dc3545, #f87171);
        }
      `}</style>
    </div>
  );
};

export default About;
