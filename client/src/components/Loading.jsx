export const Loading = ({ text = "Loading..." }) => {
  return (
    <>
      <div className="loading-page">

        {/* Animated Background */}
        <div className="circle circle1"></div>
        <div className="circle circle2"></div>
        <div className="circle circle3"></div>

        {/* Loading Box */}
        <div className="loading-card">

          {/* Spinner */}
          <div className="spinner">
            <div></div>
            <div></div>
            <div></div>
          </div>

          {/* Text */}
          <h2>{text}</h2>

          <p>Please wait while Vibely loads your experience ✨</p>

        </div>
      </div>

      {/* Internal CSS */}
      <style>{`
        * {
          box-sizing: border-box;
        }

        .loading-page {
          min-height: 100vh;

          display: flex;
          justify-content: center;
          align-items: center;

          overflow: hidden;
          position: relative;

          background: linear-gradient(
            135deg,
            #3b82f6,
            #6366f1,
            #8b5cf6
          );
        }

        /* =========================
           FLOATING CIRCLES
        ========================= */

        .circle {
          position: absolute;
          border-radius: 50%;

          opacity: 0.35;

          animation: float 10s infinite ease-in-out;
        }

        .circle1 {
          width: 280px;
          height: 280px;

          background: #60a5fa;

          top: -80px;
          left: -80px;

          filter: blur(50px);
        }

        .circle2 {
          width: 350px;
          height: 350px;

          background: #a855f7;

          bottom: -100px;
          right: -100px;

          filter: blur(70px);

          animation-delay: 2s;
        }

        .circle3 {
          width: 220px;
          height: 220px;

          background: #ec4899;

          top: 50%;
          left: 60%;

          filter: blur(60px);

          animation-delay: 4s;
        }

        /* =========================
           CARD
        ========================= */

        .loading-card {
          position: relative;
          z-index: 2;

          width: 90%;
          max-width: 420px;

          padding: 40px 30px;

          text-align: center;

          border-radius: 24px;

          background: rgba(255,255,255,0.12);

          border: 1px solid rgba(255,255,255,0.2);

          box-shadow:
            0 10px 40px rgba(0,0,0,0.25);

          animation: pop 0.8s ease;
        }

        /* =========================
           SPINNER
        ========================= */

        .spinner {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;

          margin-bottom: 25px;
        }

        .spinner div {
          width: 18px;
          height: 18px;

          border-radius: 50%;

          background: white;

          animation: bounce 0.6s infinite alternate;
        }

        .spinner div:nth-child(2) {
          animation-delay: 0.2s;
        }

        .spinner div:nth-child(3) {
          animation-delay: 0.4s;
        }

        /* =========================
           TEXT
        ========================= */

        .loading-card h2 {
          color: white;

          font-size: 30px;
          font-weight: 800;

          margin-bottom: 10px;
        }

        .loading-card p {
          color: rgba(255,255,255,0.85);

          font-size: 15px;
          line-height: 1.6;
        }

        /* =========================
           ANIMATIONS
        ========================= */

        @keyframes bounce {
          from {
            transform: translateY(0px);
            opacity: 0.6;
          }

          to {
            transform: translateY(-12px);
            opacity: 1;
          }
        }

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

        /* =========================
           RESPONSIVE
        ========================= */

        @media (max-width: 768px) {
          .loading-card {
            padding: 30px 20px;
          }

          .loading-card h2 {
            font-size: 24px;
          }

          .loading-card p {
            font-size: 14px;
          }

          .spinner div {
            width: 15px;
            height: 15px;
          }
        }
      `}</style>
    </>
  );
};

export default Loading;