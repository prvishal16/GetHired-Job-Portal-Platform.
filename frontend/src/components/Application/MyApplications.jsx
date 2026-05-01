import React, { useContext, useState } from "react";
import { Context } from "../../main";
import toast from "react-hot-toast";
import { Navigate } from "react-router-dom";
import ResumeModal from "./ResumeModal";

const DUMMY_SEEKER_APPLICATIONS = [
  {
    _id: "app001", name: "Ravi Kumar", email: "jobseeker@test.com", phone: "9876543210",
    address: "Flat 4B, Kondapur, Hyderabad - 500084",
    coverLetter: "I am highly interested in this role and believe my 3+ years of React experience makes me an excellent fit. I have worked extensively on large-scale web applications and am eager to contribute to your team.",
    resume: { url: "/CVs/cv1.jpg" }, jobTitle: "Senior React Developer", status: "Under Review"
  },
  {
    _id: "app002", name: "Ravi Kumar", email: "jobseeker@test.com", phone: "9876543210",
    address: "Flat 4B, Kondapur, Hyderabad - 500084",
    coverLetter: "Having worked with MERN stack for 4 years, I am confident in my ability to deliver high-quality full-stack solutions. I am passionate about clean code and scalable architecture.",
    resume: { url: "/CVs/cv2.jpg" }, jobTitle: "Full Stack MERN Developer", status: "Shortlisted"
  },
  {
    _id: "app003", name: "Ravi Kumar", email: "jobseeker@test.com", phone: "9876543210",
    address: "Flat 4B, Kondapur, Hyderabad - 500084",
    coverLetter: "My background in AI/ML with Python and TensorFlow aligns perfectly with this role. I have completed several end-to-end ML projects and am excited about this opportunity.",
    resume: { url: "/CVs/cv3.jpg" }, jobTitle: "AI/ML Engineer", status: "Interview Scheduled"
  },
];

const DUMMY_EMPLOYER_APPLICATIONS = [
  {
    _id: "emp_app001", name: "Priya Sharma", email: "priya.sharma@gmail.com", phone: "9811223344",
    address: "Block C, Sector 62, Noida - 201301",
    coverLetter: "With 3 years of frontend development experience using React and TypeScript, I am confident I can add immediate value to your team. I have a strong portfolio of production apps.",
    resume: { url: "/CVs/cv1.jpg" }, jobTitle: "Senior React Developer"
  },
  {
    _id: "emp_app002", name: "Arjun Mehta", email: "arjun.mehta@outlook.com", phone: "9922334455",
    address: "HSR Layout, Bangalore - 560102",
    coverLetter: "I am a full-stack developer with 4 years of MERN experience. I have built and deployed 10+ production applications and led teams of 5 developers. Excited about this opportunity!",
    resume: { url: "/CVs/cv2.jpg" }, jobTitle: "Full Stack MERN Developer"
  },
  {
    _id: "emp_app003", name: "Sneha Patel", email: "sneha.patel@gmail.com", phone: "9933445566",
    address: "Aundh, Pune - 411007",
    coverLetter: "As a data scientist with expertise in Python, scikit-learn, and TensorFlow, I have driven measurable business impact through ML solutions at my previous company.",
    resume: { url: "/CVs/cv3.jpg" }, jobTitle: "Data Scientist"
  },
  {
    _id: "emp_app004", name: "Kiran Rao", email: "kiran.rao@yahoo.com", phone: "9944556677",
    address: "Jubilee Hills, Hyderabad - 500033",
    coverLetter: "Mobile developer with 3 years in React Native. I have published apps with 50k+ downloads and am skilled in performance optimization and UI/UX best practices.",
    resume: { url: "/CVs/cv4.jpg" }, jobTitle: "React Native Developer"
  },
  {
    _id: "emp_app005", name: "Deepak Nair", email: "deepak.nair@gmail.com", phone: "9955667788",
    address: "Bandra West, Mumbai - 400050",
    coverLetter: "Experienced BDE with 5 years in B2B SaaS sales. I consistently exceed targets and have managed portfolios worth ₹2Cr+ annually. Looking to grow with a dynamic company.",
    resume: { url: "/CVs/cv5.jpg" }, jobTitle: "Business Development Executive"
  },
];

const STATUS_COLORS = {
  "Under Review": "#f0ad4e",
  "Shortlisted": "#5cb85c",
  "Interview Scheduled": "#337ab7",
  "Rejected": "#d9534f",
};

const MyApplications = () => {
  const { user, isAuthorized } = useContext(Context);
  const [applications, setApplications] = useState(
    user && user.role === "Employer" ? DUMMY_EMPLOYER_APPLICATIONS : DUMMY_SEEKER_APPLICATIONS
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [resumeImageUrl, setResumeImageUrl] = useState("");

  if (!isAuthorized) {
    return <Navigate to="/login" />;
  }

  const deleteApplication = (id) => {
    setApplications(prev => prev.filter(app => app._id !== id));
    toast.success("Application deleted successfully!");
  };

  const openModal = (imageUrl) => {
    setResumeImageUrl(imageUrl);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  return (
    <section className="my_applications page">
      {user && user.role === "Job Seeker" ? (
        <div className="container">
          <center><h1>My Applications</h1></center>
          {applications.length === 0 ? (
            <center><h4>No Applications Found</h4></center>
          ) : (
            applications.map((element) => (
              <JobSeekerCard
                element={element}
                key={element._id}
                deleteApplication={deleteApplication}
                openModal={openModal}
              />
            ))
          )}
        </div>
      ) : (
        <div className="container">
          <center><h1>Applications From Job Seekers</h1></center>
          {applications.length === 0 ? (
            <center><h4>No Applications Found</h4></center>
          ) : (
            applications.map((element) => (
              <EmployerCard element={element} key={element._id} openModal={openModal} />
            ))
          )}
        </div>
      )}
      {modalOpen && <ResumeModal imageUrl={resumeImageUrl} onClose={closeModal} />}
    </section>
  );
};

export default MyApplications;

const JobSeekerCard = ({ element, deleteApplication, openModal }) => {
  const statusColor = STATUS_COLORS[element.status] || "#777";
  return (
    <div className="job_seeker_card">
      <div className="detail">
        <p><span>Applied For:</span> {element.jobTitle}</p>
        <p>
          <span>Status:</span>{" "}
          <strong style={{ color: statusColor, background: statusColor + "22", padding: "2px 10px", borderRadius: "12px" }}>
            {element.status}
          </strong>
        </p>
        <p><span>Name:</span> {element.name}</p>
        <p><span>Email:</span> {element.email}</p>
        <p><span>Phone:</span> {element.phone}</p>
        <p><span>Address:</span> {element.address}</p>
        <p><span>Cover Letter:</span> {element.coverLetter}</p>
      </div>
      <div className="resume">
        <img src={element.resume.url} alt="resume" onClick={() => openModal(element.resume.url)} />
      </div>
      <div className="btn_area">
        <button onClick={() => deleteApplication(element._id)}>Delete Application</button>
      </div>
    </div>
  );
};

const EmployerCard = ({ element, openModal }) => (
  <div className="job_seeker_card">
    <div className="detail">
      <p><span>Applied For:</span> {element.jobTitle}</p>
      <p><span>Name:</span> {element.name}</p>
      <p><span>Email:</span> {element.email}</p>
      <p><span>Phone:</span> {element.phone}</p>
      <p><span>Address:</span> {element.address}</p>
      <p><span>Cover Letter:</span> {element.coverLetter}</p>
    </div>
    <div className="resume">
      <img src={element.resume.url} alt="resume" onClick={() => openModal(element.resume.url)} />
    </div>
  </div>
);
