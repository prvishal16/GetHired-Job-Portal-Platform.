import React, { useContext } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { Context } from "../../main";

// Import the shared dummy jobs array
const DUMMY_JOBS = [
  { _id: "job001", title: "Senior React Developer", category: "Frontend Web Development", country: "India", city: "Hyderabad", location: "HITEC City, Hyderabad", description: "Build scalable React applications with TypeScript and modern React patterns. 4+ years experience required. Strong knowledge of Redux, React Query and testing frameworks.", fixedSalary: 1800000, jobPostedOn: "2026-04-20T00:00:00.000Z" },
  { _id: "job002", title: "Full Stack MERN Developer", category: "MERN Stack Development", country: "India", city: "Bangalore", location: "Whitefield, Bangalore", description: "End-to-end development using MongoDB, Express, React, Node. REST API design, JWT auth, cloud deployment experience preferred. 3+ years required.", salaryFrom: 1200000, salaryTo: 1800000, jobPostedOn: "2026-04-18T00:00:00.000Z" },
  { _id: "job003", title: "AI/ML Engineer", category: "Artificial Intelligence", country: "India", city: "Pune", location: "Hinjewadi IT Park, Pune", description: "Work on cutting-edge ML models and data pipelines. Python, TensorFlow, PyTorch required. Experience in NLP and computer vision a plus.", fixedSalary: 2200000, jobPostedOn: "2026-04-22T00:00:00.000Z" },
  { _id: "job004", title: "UI/UX Designer", category: "Graphics & Design", country: "India", city: "Mumbai", location: "BKC, Mumbai", description: "Design beautiful user interfaces and experiences. Figma, Adobe XD required. User research and usability testing experience preferred. 2+ years.", salaryFrom: 800000, salaryTo: 1400000, jobPostedOn: "2026-04-19T00:00:00.000Z" },
  { _id: "job005", title: "Flutter Mobile Developer", category: "Mobile App Development", country: "India", city: "Chennai", location: "OMR Road, Chennai", description: "Develop cross-platform mobile apps using Flutter & Dart. State management with Bloc/Provider. iOS & Android deployment experience. 2+ yrs.", fixedSalary: 1400000, jobPostedOn: "2026-04-17T00:00:00.000Z" },
  { _id: "job006", title: "Data Entry Specialist", category: "Data Entry Operator", country: "India", city: "Delhi", location: "Connaught Place, Delhi", description: "Manage large-scale data entry operations, maintain accuracy and speed. MS Office, Excel proficiency required. Freshers welcome, training provided.", salaryFrom: 300000, salaryTo: 500000, jobPostedOn: "2026-04-23T00:00:00.000Z" },
  { _id: "job007", title: "Finance Analyst", category: "Account & Finance", country: "India", city: "Gurugram", location: "Cyber Hub, Gurugram", description: "Financial modelling, budgeting and forecasting. P&L management, variance analysis. CA/MBA Finance with 2+ years of corporate finance experience required.", fixedSalary: 1600000, jobPostedOn: "2026-04-16T00:00:00.000Z" },
  { _id: "job008", title: "MEAN Stack Developer", category: "MEAN Stack Development", country: "India", city: "Hyderabad", location: "Gachibowli, Hyderabad", description: "Angular + Node.js + MongoDB full-stack development. REST APIs, microservices architecture experience preferred. 3+ years required.", salaryFrom: 1000000, salaryTo: 1500000, jobPostedOn: "2026-04-21T00:00:00.000Z" },
  { _id: "job009", title: "Video Editor & Animator", category: "Video Animation", country: "India", city: "Bangalore", location: "Indiranagar, Bangalore", description: "Create engaging video content and 2D/3D animations. Adobe Premiere Pro, After Effects, Cinema 4D. Portfolio required. 2+ years experience.", salaryFrom: 600000, salaryTo: 1000000, jobPostedOn: "2026-04-15T00:00:00.000Z" },
  { _id: "job010", title: "Business Development Executive", category: "Business Development Executive", country: "India", city: "Mumbai", location: "Andheri East, Mumbai", description: "Drive business growth, manage client relationships, identify new revenue opportunities. B2B sales experience preferred. Strong communication skills essential.", fixedSalary: 900000, jobPostedOn: "2026-04-14T00:00:00.000Z" },
  { _id: "job011", title: "React Native Developer", category: "Mobile App Development", country: "India", city: "Hyderabad", location: "Madhapur, Hyderabad", description: "Build cross-platform mobile apps with React Native. Redux, REST API integration, push notifications. App store deployment experience. 2+ years.", salaryFrom: 1100000, salaryTo: 1600000, jobPostedOn: "2026-04-13T00:00:00.000Z" },
  { _id: "job012", title: "DevOps Engineer", category: "Frontend Web Development", country: "India", city: "Pune", location: "Magarpatta, Pune", description: "CI/CD pipelines, Kubernetes, Docker, AWS/GCP. Infrastructure as code with Terraform. Monitoring with Prometheus & Grafana. 3+ years DevOps exp required.", fixedSalary: 1900000, jobPostedOn: "2026-04-12T00:00:00.000Z" },
  { _id: "job013", title: "Graphic Designer", category: "Graphics & Design", country: "India", city: "Delhi", location: "Saket, Delhi", description: "Brand identity, marketing materials, social media creatives. Photoshop, Illustrator expertise. Motion graphics experience a plus. 2+ years experience.", salaryFrom: 500000, salaryTo: 900000, jobPostedOn: "2026-04-11T00:00:00.000Z" },
  { _id: "job014", title: "Backend Node.js Developer", category: "MERN Stack Development", country: "India", city: "Bangalore", location: "Koramangala, Bangalore", description: "Node.js, Express, REST APIs. PostgreSQL/MongoDB database design. Microservices, message queues (Kafka/RabbitMQ). 3+ years experience.", fixedSalary: 1700000, jobPostedOn: "2026-04-10T00:00:00.000Z" },
  { _id: "job015", title: "Data Scientist", category: "Artificial Intelligence", country: "India", city: "Gurugram", location: "DLF Cyber City, Gurugram", description: "Python, R, ML algorithms, statistical analysis. Build predictive models and data visualizations. Experience with big data tools (Spark, Hadoop). 2+ years.", salaryFrom: 1500000, salaryTo: 2500000, jobPostedOn: "2026-04-09T00:00:00.000Z" },
];

const JobDetails = () => {
  const { id } = useParams();
  const { isAuthorized, user } = useContext(Context);

  if (!isAuthorized) {
    return <Navigate to="/login" />;
  }

  const job = DUMMY_JOBS.find(j => j._id === id);

  if (!job) {
    return (
      <section className="jobDetail page">
        <div className="container">
          <h3>Job Not Found</h3>
          <p>This job listing does not exist.</p>
          <Link to="/job/getall">← Back to All Jobs</Link>
        </div>
      </section>
    );
  }

  const postedDate = new Date(job.jobPostedOn).toLocaleDateString("en-IN", {
    year: "numeric", month: "long", day: "numeric"
  });

  return (
    <section className="jobDetail page">
      <div className="container">
        <h3>Job Details</h3>
        <div className="banner">
          <p>Title: <span>{job.title}</span></p>
          <p>Category: <span>{job.category}</span></p>
          <p>Country: <span>{job.country}</span></p>
          <p>City: <span>{job.city}</span></p>
          <p>Location: <span>{job.location}</span></p>
          <p>Description: <span>{job.description}</span></p>
          <p>Job Posted On: <span>{postedDate}</span></p>
          <p>
            Salary:{" "}
            {job.fixedSalary ? (
              <span>₹{(job.fixedSalary / 100000).toFixed(1)} LPA (Fixed)</span>
            ) : (
              <span>₹{(job.salaryFrom / 100000).toFixed(1)}L – ₹{(job.salaryTo / 100000).toFixed(1)}L PA</span>
            )}
          </p>
          {user && user.role === "Employer" ? (
            <></>
          ) : (
            <Link to={`/application/${job._id}`}>Apply Now</Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default JobDetails;
