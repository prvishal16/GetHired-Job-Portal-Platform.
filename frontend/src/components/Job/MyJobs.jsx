import React, { useContext, useState } from "react";
import { FaCheck } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";
import { Context } from "../../main";
import { Navigate } from "react-router-dom";
import toast from "react-hot-toast";

const INITIAL_MY_JOBS = [
  { _id: "myjob001", title: "Senior React Developer", category: "Frontend Web Development", country: "India", city: "Hyderabad", location: "HITEC City, Hyderabad", description: "Build scalable React applications with TypeScript and modern React patterns. 4+ years experience required. Strong knowledge of Redux, React Query and testing frameworks.", fixedSalary: 1800000, expired: false },
  { _id: "myjob002", title: "Full Stack MERN Developer", category: "MERN Stack Development", country: "India", city: "Bangalore", location: "Whitefield, Bangalore", description: "End-to-end development using MongoDB, Express, React, Node. REST API design, JWT auth, cloud deployment experience preferred. 3+ years required.", salaryFrom: 1200000, salaryTo: 1800000, expired: false },
  { _id: "myjob003", title: "AI/ML Engineer", category: "Artificial Intelligence", country: "India", city: "Pune", location: "Hinjewadi IT Park, Pune", description: "Work on cutting-edge ML models and data pipelines. Python, TensorFlow, PyTorch required. Experience in NLP and computer vision a plus.", fixedSalary: 2200000, expired: false },
  { _id: "myjob004", title: "UI/UX Designer", category: "Graphics & Design", country: "India", city: "Mumbai", location: "BKC, Mumbai", description: "Design beautiful user interfaces and experiences. Figma, Adobe XD required. User research and usability testing experience preferred. 2+ years.", salaryFrom: 800000, salaryTo: 1400000, expired: true },
  { _id: "myjob005", title: "Business Development Executive", category: "Business Development Executive", country: "India", city: "Mumbai", location: "Andheri East, Mumbai", description: "Drive business growth, manage client relationships, identify new revenue opportunities. B2B sales experience preferred.", fixedSalary: 900000, expired: false },
];

const MyJobs = () => {
  const [myJobs, setMyJobs] = useState(INITIAL_MY_JOBS);
  const [editingMode, setEditingMode] = useState(null);
  const { isAuthorized, user } = useContext(Context);

  if (!isAuthorized || (user && user.role !== "Employer")) {
    return <Navigate to="/login" />;
  }

  const handleEnableEdit = (jobId) => setEditingMode(jobId);
  const handleDisableEdit = () => setEditingMode(null);

  const handleUpdateJob = (jobId) => {
    toast.success("Job updated successfully!");
    setEditingMode(null);
  };

  const handleDeleteJob = (jobId) => {
    setMyJobs(prev => prev.filter(job => job._id !== jobId));
    toast.success("Job deleted successfully!");
  };

  const handleInputChange = (jobId, field, value) => {
    setMyJobs(prev =>
      prev.map(job => job._id === jobId ? { ...job, [field]: value } : job)
    );
  };

  return (
    <div className="myJobs page">
      <div className="container">
        <h1>Your Posted Jobs</h1>
        {myJobs.length > 0 ? (
          <div className="banner">
            {myJobs.map((element) => (
              <div className="card" key={element._id}>
                <div className="content">
                  <div className="short_fields">
                    <div>
                      <span>Title:</span>
                      <input type="text" disabled={editingMode !== element._id} value={element.title}
                        onChange={(e) => handleInputChange(element._id, "title", e.target.value)} />
                    </div>
                    <div>
                      <span>Country:</span>
                      <input type="text" disabled={editingMode !== element._id} value={element.country}
                        onChange={(e) => handleInputChange(element._id, "country", e.target.value)} />
                    </div>
                    <div>
                      <span>City:</span>
                      <input type="text" disabled={editingMode !== element._id} value={element.city}
                        onChange={(e) => handleInputChange(element._id, "city", e.target.value)} />
                    </div>
                    <div>
                      <span>Category:</span>
                      <select value={element.category} disabled={editingMode !== element._id}
                        onChange={(e) => handleInputChange(element._id, "category", e.target.value)}>
                        <option value="Graphics & Design">Graphics & Design</option>
                        <option value="Mobile App Development">Mobile App Development</option>
                        <option value="Frontend Web Development">Frontend Web Development</option>
                        <option value="MERN Stack Development">MERN STACK Development</option>
                        <option value="Account & Finance">Account & Finance</option>
                        <option value="Artificial Intelligence">Artificial Intelligence</option>
                        <option value="Video Animation">Video Animation</option>
                        <option value="MEAN Stack Development">MEAN STACK Development</option>
                        <option value="Business Development Executive">Business Development Executive</option>
                        <option value="Data Entry Operator">Data Entry Operator</option>
                      </select>
                    </div>
                    <div>
                      <span>Salary:{" "}
                        {element.fixedSalary ? (
                          <input type="number" disabled={editingMode !== element._id} value={element.fixedSalary}
                            onChange={(e) => handleInputChange(element._id, "fixedSalary", e.target.value)} />
                        ) : (
                          <div>
                            <input type="number" disabled={editingMode !== element._id} value={element.salaryFrom}
                              onChange={(e) => handleInputChange(element._id, "salaryFrom", e.target.value)} />
                            <input type="number" disabled={editingMode !== element._id} value={element.salaryTo}
                              onChange={(e) => handleInputChange(element._id, "salaryTo", e.target.value)} />
                          </div>
                        )}
                      </span>
                    </div>
                    <div>
                      <span>Expired:</span>
                      <select value={element.expired} disabled={editingMode !== element._id}
                        onChange={(e) => handleInputChange(element._id, "expired", e.target.value)}>
                        <option value={true}>TRUE</option>
                        <option value={false}>FALSE</option>
                      </select>
                    </div>
                  </div>
                  <div className="long_field">
                    <div>
                      <span>Description:</span>
                      <textarea rows={5} value={element.description} disabled={editingMode !== element._id}
                        onChange={(e) => handleInputChange(element._id, "description", e.target.value)} />
                    </div>
                    <div>
                      <span>Location:</span>
                      <textarea value={element.location} rows={5} disabled={editingMode !== element._id}
                        onChange={(e) => handleInputChange(element._id, "location", e.target.value)} />
                    </div>
                  </div>
                </div>
                <div className="button_wrapper">
                  <div className="edit_btn_wrapper">
                    {editingMode === element._id ? (
                      <>
                        <button onClick={() => handleUpdateJob(element._id)} className="check_btn"><FaCheck /></button>
                        <button onClick={() => handleDisableEdit()} className="cross_btn"><RxCross2 /></button>
                      </>
                    ) : (
                      <button onClick={() => handleEnableEdit(element._id)} className="edit_btn">Edit</button>
                    )}
                  </div>
                  <button onClick={() => handleDeleteJob(element._id)} className="delete_btn">Delete</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>You've not posted any job or may be you deleted all of your jobs!</p>
        )}
      </div>
    </div>
  );
};

export default MyJobs;
