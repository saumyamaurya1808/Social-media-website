import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { isValidEmail, isValidPassword } from '../utils/validators';

const Login = () => {
  const navigate = useNavigate();
  const { login, loading, user } = useAuth();
  const [form, setForm] = useState({
    email: '',
    password: ''
  });
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!isValidEmail(form.email)) {
      return setFormError('Please enter a valid email address.');
    }

    if (!isValidPassword(form.password)) {
      return setFormError('Password must be at least 6 characters.');
    }

    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setFormError(err?.error || err?.message || 'Login failed.');
    }
  };

  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <div className="auth-container">
        <div className="card">
          <h2>Welcome Back 👋</h2>
          <p className="subtitle">Login to continue</p>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            {formError && <p className="error-text">{formError}</p>}

            <button type="submit" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {/* 🔗 Register link */}
          <p className="switch-text">
            Don’t have an account?{" "}
            <Link to="/register">Register</Link>
          </p>
        </div>
      </div>

      {/* Internal CSS */}
      <style>{`
        .auth-container {
          min-height: 80vh;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .card {
          width: 350px;
          padding: 25px;
          border-radius: 15px;
          text-align: center;
          background: linear-gradient(135deg, #ffffff, #f3f4f6);
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
        }

        h2 {
          color: #2563eb;
        }

        .subtitle {
          font-size: 14px;
          color: gray;
          margin-bottom: 20px;
        }

        input {
          width: 100%;
          padding: 10px;
          margin: 10px 0;
          border-radius: 8px;
          border: 1px solid #ddd;
        }

        input:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 8px rgba(59,130,246,0.3);
          outline: none;
        }

        button {
          width: 100%;
          padding: 10px;
          border: none;
          border-radius: 8px;
          background: linear-gradient(45deg, #3b82f6, #6366f1);
          color: white;
          font-weight: bold;
          cursor: pointer;
        }

        .switch-text {
          margin-top: 15px;
          font-size: 14px;
        }

        .switch-text a {
          color: #2563eb;
          font-weight: bold;
          text-decoration: none;
        }

        .switch-text a:hover {
          text-decoration: underline;
        }

        .error-text {
          color: #dc2626;
          margin: 10px 0;
          font-size: 14px;
        }
      `}</style>
    </>
  );
};

export default Login;