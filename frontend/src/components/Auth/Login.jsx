import React, { useContext, useState } from "react";
import { MdOutlineMailOutline } from "react-icons/md";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link, Navigate } from "react-router-dom";
import { FaRegUser } from "react-icons/fa";
import toast from "react-hot-toast";
import { Context } from "../../main";

// ─── DUMMY CREDENTIALS (backend లేకుండా testing కోసం) ───
const DUMMY_USERS = [
  { email: "jobseeker@test.com", password: "test123", role: "Job Seeker", name: "Ravi Kumar" },
  { email: "employer@test.com",  password: "test123", role: "Employer",   name: "TechCorp HR" },
  { email: "test@test.com",      password: "test123", role: "Job Seeker", name: "Test User"   },
];

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { isAuthorized, setIsAuthorized, setUser } = useContext(Context);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Dummy auth — backend అవసరం లేదు
    setTimeout(() => {
      if (!role) {
        toast.error("Please select a role!");
        setLoading(false);
        return;
      }
      const matched = DUMMY_USERS.find(
        (u) => u.email === email && u.password === password && u.role === role
      );
      if (matched) {
        setUser({ name: matched.name, email: matched.email, role: matched.role });
        setIsAuthorized(true);
        toast.success(`Welcome, ${matched.name}! 🎉`);
        setEmail(""); setPassword(""); setRole("");
      } else {
        toast.error("Invalid credentials! Check the hint below.");
      }
      setLoading(false);
    }, 600);
  };

  if(isAuthorized){
    return <Navigate to={'/'}/>
  }

  return (
    <>
      <section className="authPage">
        <div className="container">
          <div className="header">
            <img src="/careerconnect-black.png" alt="logo" />
            <h3>Login to your account</h3>
          </div>
          <form>
            <div className="inputTag">
              <label>Login As</label>
              <div>
                <select value={role} onChange={(e) => setRole(e.target.value)}>
                  <option value="">Select Role</option>
                  
                  <option value="Job Seeker">Job Seeker</option>
                  <option value="Employer">Employer</option>
                </select>
                <FaRegUser />
              </div>
            </div>
            <div className="inputTag">
              <label>Email Address</label>
              <div>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <MdOutlineMailOutline />
              </div>
            </div>
            <div className="inputTag">
              <label>Password</label>
              <div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="eye-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                </button>
              </div>
            </div>
            <button type="submit" onClick={handleLogin} disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
            <Link to={"/register"}>Register Now</Link>
          </form>
          {/* ── Dummy Credentials Hint ── */}
          <div style={{marginTop:'16px',padding:'12px 16px',background:'#fffbe6',border:'1px solid #ffe58f',borderRadius:'8px',fontSize:'13px',color:'#555',lineHeight:'1.7'}}>
            <strong>🧪 Testing Credentials:</strong><br/>
            <b>Job Seeker:</b> jobseeker@test.com / test123<br/>
            <b>Employer:</b> employer@test.com / test123<br/>
            <b>Generic:</b> test@test.com / test123 (Job Seeker)
          </div>
        </div>
        <div className="banner">
          <img src="/login.png" alt="login" />
        </div>
      </section>
    </>
  );
};

export default Login;
