import { useEffect } from 'react';

export const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md'
}) => {

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizes = {
    sm: '380px',
    md: '500px',
    lg: '700px',
    xl: '900px'
  };

  return (
    <>
      <div className="modal-overlay" onClick={onClose}>

        {/* Floating Bubbles */}
        <div className="bubble bubble1"></div>
        <div className="bubble bubble2"></div>
        <div className="bubble bubble3"></div>

        {/* Modal Box */}
        <div
          className="modal-container"
          style={{ maxWidth: sizes[size] }}
          onClick={(e) => e.stopPropagation()}
        >

          {/* Header */}
          <div className="modal-header">

            <h2>{title}</h2>

            <button
              className="close-btn"
              onClick={onClose}
            >
              ✕
            </button>

          </div>

          {/* Body */}
          <div className="modal-body">
            {children}
          </div>

        </div>
      </div>

      {/* Internal CSS */}
      <style>{`
        * {
          box-sizing: border-box;
        }

        .modal-overlay {
          position: fixed;
          inset: 0;

          background: rgba(0,0,0,0.55);

          display: flex;
          justify-content: center;
          align-items: center;

          overflow: hidden;

          z-index: 999;

          animation: fadeIn 0.4s ease;
        }

        /* =========================
           FLOATING BUBBLES
        ========================= */

        .bubble {
          position: absolute;
          border-radius: 50%;

          opacity: 0.35;

          animation: float 8s infinite ease-in-out;
        }

        .bubble1 {
          width: 250px;
          height: 250px;

          background: #3b82f6;

          top: -60px;
          left: -60px;

          filter: blur(60px);
        }

        .bubble2 {
          width: 320px;
          height: 320px;

          background: #8b5cf6;

          bottom: -100px;
          right: -100px;

          filter: blur(70px);

          animation-delay: 2s;
        }

        .bubble3 {
          width: 200px;
          height: 200px;

          background: #ec4899;

          top: 50%;
          left: 60%;

          filter: blur(55px);

          animation-delay: 4s;
        }

        /* =========================
           MODAL CONTAINER
        ========================= */

        .modal-container {
          position: relative;
          z-index: 2;

          width: 92%;

          border-radius: 24px;

          overflow: hidden;

          background: rgba(255,255,255,0.12);

          border: 1px solid rgba(255,255,255,0.18);

          box-shadow:
            0 10px 40px rgba(0,0,0,0.35);

          animation: popUp 0.45s ease;
        }

        /* =========================
           HEADER
        ========================= */

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;

          padding: 22px 25px;

          border-bottom: 1px solid rgba(255,255,255,0.12);

          background: rgba(255,255,255,0.08);
        }

        .modal-header h2 {
          margin: 0;

          color: white;

          font-size: 24px;
          font-weight: 700;
        }

        /* =========================
           CLOSE BUTTON
        ========================= */

        .close-btn {
          width: 42px;
          height: 42px;

          border: none;
          border-radius: 50%;

          background: rgba(255,255,255,0.15);

          color: white;

          font-size: 18px;
          font-weight: bold;

          cursor: pointer;

          transition: all 0.3s ease;
        }

        .close-btn:hover {
          transform: rotate(90deg) scale(1.08);

          background: rgba(255,255,255,0.25);

          box-shadow:
            0 0 15px rgba(255,255,255,0.2);
        }

        /* =========================
           BODY
        ========================= */

        .modal-body {
          padding: 30px 25px;

          color: white;

          max-height: 75vh;
          overflow-y: auto;
        }

        .modal-body::-webkit-scrollbar {
          width: 6px;
        }

        .modal-body::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.25);
          border-radius: 10px;
        }

        /* =========================
           ANIMATIONS
        ========================= */

        @keyframes fadeIn {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        @keyframes popUp {
          from {
            transform: scale(0.7) translateY(40px);
            opacity: 0;
          }

          to {
            transform: scale(1) translateY(0);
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

        /* =========================
           RESPONSIVE
        ========================= */

        @media (max-width: 768px) {

          .modal-header {
            padding: 18px 20px;
          }

          .modal-header h2 {
            font-size: 20px;
          }

          .modal-body {
            padding: 22px 18px;
          }

          .close-btn {
            width: 38px;
            height: 38px;
          }
        }
      `}</style>
    </>
  );
};

export default Modal;