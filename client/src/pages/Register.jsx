import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { isValidEmail, isValidPassword, isValidUsername } from '../utils/validators';

const Register = () => {
  const navigate = useNavigate();
  const { register, loading, user } = useAuth();
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!isValidUsername(form.username)) {
      return setFormError('Username must be 3-20 letters, numbers, - or _.');
    }
    if (!isValidEmail(form.email)) {
      return setFormError('Please use a valid email address.');
    }
    if (!isValidPassword(form.password)) {
      return setFormError('Password must be at least 6 characters.');
    }
    if (form.password !== form.confirmPassword) {
      return setFormError('Passwords do not match.');
    }

    try {
      await register(form.username, form.email, form.password);
      navigate('/');
    } catch (err) {
      setFormError(err?.error || err?.message || 'Registration failed.');
    }
  };

  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <div className="auth-container">
        <div className="card">
          <h2>Create Account ✨</h2>
          <p className="subtitle">Sign up to get started</p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Username"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />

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

            <input
              type="password"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            />

            {formError && <p className="error-text">{formError}</p>}

            <button type="submit" disabled={loading}>
              {loading ? 'Creating account...' : 'Register'}
            </button>
          </form>

          {/* 🔗 Back to Login */}
          <p className="switch-text">
            Already have an account?{" "}
            <Link to="/login">Login</Link>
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

          animation: fadeIn 0.7s ease;
        }

        h2 {
          color: #2563eb;
          margin-bottom: 5px;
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
          outline: none;
          transition: 0.3s;
        }

        input:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 8px rgba(59,130,246,0.3);
        }

        button {
          width: 100%;
          padding: 10px;
          margin-top: 10px;
          border: none;
          border-radius: 8px;
          background: linear-gradient(45deg, #3b82f6, #6366f1);
          color: white;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
        }

        button:hover {
          transform: scale(1.05);
          box-shadow: 0 5px 15px rgba(0,0,0,0.2);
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

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
};

export default Register;