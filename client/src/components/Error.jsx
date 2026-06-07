export const Error = ({ 
  message = "Something went wrong!",
  onRetry 
}) => {
  return (
    <>
      <div className="error-page">

        {/* Animated Background */}
        <div className="glow glow1"></div>
        <div className="glow glow2"></div>
        <div className="glow glow3"></div>

        {/* Error Card */}
        <div className="error-card">

          <div className="icon">⚠️</div>

          <h1>Oops!</h1>

          <p>{message}</p>

          {onRetry && (
            <button onClick={onRetry}>
              Try Again
            </button>
          )}

        </div>
      </div>

      {/* Internal CSS */}
      <style>{`
        * {
          box-sizing: border-box;
        }

        .error-page {
          min-height: 100vh;

          display: flex;
          justify-content: center;
          align-items: center;

          position: relative;
          overflow: hidden;

          background: linear-gradient(
            135deg,
            #3b82f6,
            #6366f1,
            #8b5cf6
          );
        }

        /* =========================
           GLOW CIRCLES
        ========================= */

        .glow {
          position: absolute;
          border-radius: 50%;

          filter: blur(80px);

          opacity: 0.6;

          animation: float 10s infinite ease-in-out;
        }

        .glow1 {
          width: 300px;
          height: 300px;

          background: #60a5fa;

          top: -50px;
          left: -50px;
        }

        .glow2 {
          width: 350px;
          height: 350px;

          background: #a855f7;

          bottom: -100px;
          right: -100px;

          animation-delay: 2s;
        }

        .glow3 {
          width: 250px;
          height: 250px;

          background: #ec4899;

          top: 50%;
          left: 60%;

          animation-delay: 4s;
        }

        /* =========================
           CARD
        ========================= */

        .error-card {
          position: relative;
          z-index: 2;

          width: 90%;
          max-width: 420px;

          padding: 40px 30px;

          text-align: center;

          border-radius: 25px;

          background: rgba(255,255,255,0.12);

          border: 1px solid rgba(255,255,255,0.2);

          box-shadow:
            0 10px 40px rgba(0,0,0,0.25);

          animation: pop 0.8s ease;
        }

        /* =========================
           ICON
        ========================= */

        .icon {
          font-size: 80px;

          animation: bounce 2s infinite;
        }

        /* =========================
           TEXT
        ========================= */

        .error-card h1 {
          color: white;

          margin-top: 15px;
          margin-bottom: 10px;

          font-size: 38px;
          font-weight: 800;
        }

        .error-card p {
          color: rgba(255,255,255,0.85);

          font-size: 16px;
          line-height: 1.6;

          margin-bottom: 25px;
        }

        /* =========================
           BUTTON
        ========================= */

        .error-card button {
          border: none;
          outline: none;

          padding: 14px 28px;

          border-radius: 12px;

          background: linear-gradient(
            135deg,
            #ffffff,
            #dbeafe
          );

          color: #2563eb;

          font-size: 15px;
          font-weight: 700;

          cursor: pointer;

          transition: all 0.3s ease;
        }

        .error-card button:hover {
          transform: translateY(-4px) scale(1.05);

          box-shadow:
            0 10px 25px rgba(255,255,255,0.3);
        }

        .error-card button:active {
          transform: scale(0.95);
        }

        /* =========================
           ANIMATIONS
        ========================= */

        @keyframes float {
          0% {
            transform: translateY(0px) translateX(0px);
          }

          50% {
            transform: translateY(-20px) translateX(20px);
          }

          100% {
            transform: translateY(0px) translateX(0px);
          }
        }

        @keyframes pop {
          0% {
            transform: scale(0.7);
            opacity: 0;
          }

          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-10px);
          }
        }

        /* =========================
           RESPONSIVE
        ========================= */

        @media (max-width: 768px) {
          .error-card {
            padding: 30px 20px;
          }

          .icon {
            font-size: 60px;
          }

          .error-card h1 {
            font-size: 30px;
          }

          .error-card p {
            font-size: 14px;
          }
        }
      `}</style>
    </>
  );
};

export default Error;