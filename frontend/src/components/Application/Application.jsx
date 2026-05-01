import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams, Navigate } from "react-router-dom";
import { Context } from "../../main";

const DUMMY_JOBS = [
  { _id: "job001", title: "Senior React Developer" },
  { _id: "job002", title: "Full Stack MERN Developer" },
  { _id: "job003", title: "AI/ML Engineer" },
  { _id: "job004", title: "UI/UX Designer" },
  { _id: "job005", title: "Flutter Mobile Developer" },
  { _id: "job006", title: "Data Entry Specialist" },
  { _id: "job007", title: "Finance Analyst" },
  { _id: "job008", title: "MEAN Stack Developer" },
  { _id: "job009", title: "Video Editor & Animator" },
  { _id: "job010", title: "Business Development Executive" },
  { _id: "job011", title: "React Native Developer" },
  { _id: "job012", title: "DevOps Engineer" },
  { _id: "job013", title: "Graphic Designer" },
  { _id: "job014", title: "Backend Node.js Developer" },
  { _id: "job015", title: "Data Scientist" },
];

const Application = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fileError, setFileError] = useState("");

  const { isAuthorized, user } = useContext(Context);
  const navigateTo = useNavigate();
  const { id } = useParams();

  const jobTitle = DUMMY_JOBS.find(j => j._id === id)?.title || "this position";

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setFileError("");
    if (!file) { setResume(null); return; }
    const allowedTypes = ["image/png", "image/jpeg", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      setFileError("Please select a valid image file (PNG, JPEG, or WEBP)");
      setResume(null); return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setFileError("File size should be less than 2MB");
      setResume(null); return;
    }
    setResume(file);
  };

  const handleApplication = (e) => {
    e.preventDefault();
    if (!name || !email || !phone || !address || !coverLetter) {
      toast.error("Please fill in all fields"); return;
    }
    if (!resume) {
      setFileError("Please upload your resume"); return;
    }
    setLoading(true);
    // Dummy submit — no backend
    setTimeout(() => {
      toast.success("Application submitted successfully! 🎉");
      setName(""); setEmail(""); setCoverLetter(""); setPhone(""); setAddress(""); setResume(null);
      setLoading(false);
      navigateTo("/job/getall");
    }, 1000);
  };

  if (!isAuthorized || (user && user.role === "Employer")) {
    return <Navigate to="/login" />;
  }

  return (
    <section className="application">
      <div className="container">
        <h3>Application Form</h3>
        <p style={{ marginBottom: "16px", color: "#555", fontSize: "14px" }}>
          Applying for: <strong>{jobTitle}</strong>
        </p>
        <form onSubmit={handleApplication}>
          <input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input type="email" placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="number" placeholder="Your Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          <input type="text" placeholder="Your Address" value={address} onChange={(e) => setAddress(e.target.value)} required />
          <textarea placeholder="Cover Letter..." value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} required />
          <div>
            <label style={{ textAlign: "start", display: "block", fontSize: "20px" }}>
              Upload Resume
              <p style={{ color: "red", fontSize: "12px", margin: "5px 0 0 0" }}>
                (Supported formats: PNG, JPEG, WEBP. Max size: 2MB)
              </p>
            </label>
            <input type="file" accept=".png,.jpg,.jpeg,.webp" onChange={handleFileChange} style={{ width: "100%" }} />
            {fileError && <p style={{ color: "red", fontSize: "14px", marginTop: "5px" }}>{fileError}</p>}
          </div>
          <button type="submit" disabled={loading} style={{ opacity: loading ? 0.7 : 1, cursor: loading ? "not-allowed" : "pointer" }}>
            {loading ? "Submitting..." : "Send Application"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Application;
