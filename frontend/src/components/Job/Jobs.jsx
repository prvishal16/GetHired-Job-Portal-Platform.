import React, { useContext, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Context } from "../../main";

export const DUMMY_JOBS = [
  { _id: "job001", title: "Senior React Developer", category: "Frontend Web Development", country: "India", city: "Hyderabad", location: "HITEC City, Hyderabad", description: "Build scalable React applications with TypeScript and modern React patterns. 4+ years experience required. Strong knowledge of Redux, React Query and testing frameworks.", fixedSalary: 1800000, jobPostedOn: "2026-04-20T00:00:00.000Z", postedBy: "TechCorp HR" },
  { _id: "job002", title: "Full Stack MERN Developer", category: "MERN Stack Development", country: "India", city: "Bangalore", location: "Whitefield, Bangalore", description: "End-to-end development using MongoDB, Express, React, Node. REST API design, JWT auth, cloud deployment experience preferred. 3+ years required.", salaryFrom: 1200000, salaryTo: 1800000, jobPostedOn: "2026-04-18T00:00:00.000Z", postedBy: "Infosys Ltd" },
  { _id: "job003", title: "AI/ML Engineer", category: "Artificial Intelligence", country: "India", city: "Pune", location: "Hinjewadi IT Park, Pune", description: "Work on cutting-edge ML models and data pipelines. Python, TensorFlow, PyTorch required. Experience in NLP and computer vision a plus.", fixedSalary: 2200000, jobPostedOn: "2026-04-22T00:00:00.000Z", postedBy: "Microsoft India" },
  { _id: "job004", title: "UI/UX Designer", category: "Graphics & Design", country: "India", city: "Mumbai", location: "BKC, Mumbai", description: "Design beautiful user interfaces and experiences. Figma, Adobe XD required. User research and usability testing experience preferred. 2+ years.", salaryFrom: 800000, salaryTo: 1400000, jobPostedOn: "2026-04-19T00:00:00.000Z", postedBy: "Wipro Digital" },
  { _id: "job005", title: "Flutter Mobile Developer", category: "Mobile App Development", country: "India", city: "Chennai", location: "OMR Road, Chennai", description: "Develop cross-platform mobile apps using Flutter & Dart. State management with Bloc/Provider. iOS & Android deployment experience. 2+ yrs.", fixedSalary: 1400000, jobPostedOn: "2026-04-17T00:00:00.000Z", postedBy: "Zoho Corporation" },
  { _id: "job006", title: "Data Entry Specialist", category: "Data Entry Operator", country: "India", city: "Delhi", location: "Connaught Place, Delhi", description: "Manage large-scale data entry operations, maintain accuracy and speed. MS Office, Excel proficiency required. Freshers welcome, training provided.", salaryFrom: 300000, salaryTo: 500000, jobPostedOn: "2026-04-23T00:00:00.000Z", postedBy: "TCS BPO" },
  { _id: "job007", title: "Finance Analyst", category: "Account & Finance", country: "India", city: "Gurugram", location: "Cyber Hub, Gurugram", description: "Financial modelling, budgeting and forecasting. P&L management, variance analysis. CA/MBA Finance with 2+ years of corporate finance experience required.", fixedSalary: 1600000, jobPostedOn: "2026-04-16T00:00:00.000Z", postedBy: "Deloitte India" },
  { _id: "job008", title: "MEAN Stack Developer", category: "MEAN Stack Development", country: "India", city: "Hyderabad", location: "Gachibowli, Hyderabad", description: "Angular + Node.js + MongoDB full-stack development. REST APIs, microservices architecture experience preferred. 3+ years required.", salaryFrom: 1000000, salaryTo: 1500000, jobPostedOn: "2026-04-21T00:00:00.000Z", postedBy: "Accenture" },
  { _id: "job009", title: "Video Editor & Animator", category: "Video Animation", country: "India", city: "Bangalore", location: "Indiranagar, Bangalore", description: "Create engaging video content and 2D/3D animations. Adobe Premiere Pro, After Effects, Cinema 4D. Portfolio required. 2+ years experience.", salaryFrom: 600000, salaryTo: 1000000, jobPostedOn: "2026-04-15T00:00:00.000Z", postedBy: "Hotstar" },
  { _id: "job010", title: "Business Development Executive", category: "Business Development Executive", country: "India", city: "Mumbai", location: "Andheri East, Mumbai", description: "Drive business growth, manage client relationships, identify new revenue opportunities. B2B sales experience preferred. Strong communication skills essential.", fixedSalary: 900000, jobPostedOn: "2026-04-14T00:00:00.000Z", postedBy: "Amazon India" },
  { _id: "job011", title: "React Native Developer", category: "Mobile App Development", country: "India", city: "Hyderabad", location: "Madhapur, Hyderabad", description: "Build cross-platform mobile apps with React Native. Redux, REST API integration, push notifications. App store deployment experience. 2+ years.", salaryFrom: 1100000, salaryTo: 1600000, jobPostedOn: "2026-04-13T00:00:00.000Z", postedBy: "Swiggy" },
  { _id: "job012", title: "DevOps Engineer", category: "Frontend Web Development", country: "India", city: "Pune", location: "Magarpatta, Pune", description: "CI/CD pipelines, Kubernetes, Docker, AWS/GCP. Infrastructure as code with Terraform. Monitoring with Prometheus & Grafana. 3+ years DevOps exp required.", fixedSalary: 1900000, jobPostedOn: "2026-04-12T00:00:00.000Z", postedBy: "IBM India" },
  { _id: "job013", title: "Graphic Designer", category: "Graphics & Design", country: "India", city: "Delhi", location: "Saket, Delhi", description: "Brand identity, marketing materials, social media creatives. Photoshop, Illustrator expertise. Motion graphics experience a plus. 2+ years experience.", salaryFrom: 500000, salaryTo: 900000, jobPostedOn: "2026-04-11T00:00:00.000Z", postedBy: "Zomato" },
  { _id: "job014", title: "Backend Node.js Developer", category: "MERN Stack Development", country: "India", city: "Bangalore", location: "Koramangala, Bangalore", description: "Node.js, Express, REST APIs. PostgreSQL/MongoDB database design. Microservices, message queues (Kafka/RabbitMQ). 3+ years experience.", fixedSalary: 1700000, jobPostedOn: "2026-04-10T00:00:00.000Z", postedBy: "Flipkart" },
  { _id: "job015", title: "Data Scientist", category: "Artificial Intelligence", country: "India", city: "Gurugram", location: "DLF Cyber City, Gurugram", description: "Python, R, ML algorithms, statistical analysis. Build predictive models and data visualizations. Experience with big data tools (Spark, Hadoop). 2+ years.", salaryFrom: 1500000, salaryTo: 2500000, jobPostedOn: "2026-04-09T00:00:00.000Z", postedBy: "Google India" },
];

const Jobs = () => {
  const { isAuthorized } = useContext(Context);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  if (!isAuthorized) {
    return <Navigate to="/login" />;
  }

  const categories = ["All", ...Array.from(new Set(DUMMY_JOBS.map(j => j.category)))];

  const filtered = DUMMY_JOBS.filter(job => {
    const matchSearch = job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.city.toLowerCase().includes(search.toLowerCase()) ||
      job.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === "All" || job.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <section className="jobs page">
      <div className="container">
        <h1>ALL AVAILABLE JOBS</h1>

        <div style={{ display: "flex", gap: "12px", marginBottom: "24px", flexWrap: "wrap" }}>
          <input
            type="text"
            placeholder="🔍 Search by title, city, keyword..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ flex: 1, minWidth: "200px", padding: "10px 14px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "14px" }}
          />
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            style={{ padding: "10px 14px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "14px" }}
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <p style={{ marginBottom: "16px", color: "#555", fontSize: "14px" }}>
          Showing <strong>{filtered.length}</strong> job{filtered.length !== 1 ? "s" : ""}
        </p>

        <div className="banner">
          {filtered.length > 0 ? filtered.map((element) => (
            <div className="card" key={element._id}>
              <p>{element.title}</p>
              <p>{element.category}</p>
              <p>📍 {element.city}, {element.country}</p>
              <p style={{ color: "#333", fontSize: "13px" }}>
                💰 {element.fixedSalary
                  ? `₹${(element.fixedSalary / 100000).toFixed(1)} LPA`
                  : `₹${(element.salaryFrom / 100000).toFixed(1)}L – ₹${(element.salaryTo / 100000).toFixed(1)}L PA`}
              </p>
              <Link to={`/job/${element._id}`}>Job Details</Link>
            </div>
          )) : (
            <p style={{ color: "#888", padding: "20px" }}>No jobs found matching your search.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Jobs;
