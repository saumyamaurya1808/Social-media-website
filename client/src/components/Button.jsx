import { forwardRef } from 'react';

export const Button = forwardRef(({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}, ref) => {

  return (
    <>
      <button
        ref={ref}
        className={`btn ${variant} ${size} ${className}`}
        {...props}
      >
        <span className="btn-text">{children}</span>
      </button>

      {/* Internal CSS */}
      <style>{`
        .btn {
          position: relative;
          overflow: hidden;

          border: none;
          outline: none;
          border-radius: 14px;

          font-weight: 700;
          letter-spacing: 0.5px;

          cursor: pointer;

          transition: all 0.35s ease;

          backdrop-filter: blur(10px);

          display: inline-flex;
          align-items: center;
          justify-content: center;

          z-index: 1;
        }

        .btn::before {
          content: "";
          position: absolute;
          width: 250%;
          height: 250%;
          background: rgba(255,255,255,0.15);

          top: -80%;
          left: -80%;

          transform: rotate(25deg);

          transition: all 0.6s ease;
        }

        .btn:hover::before {
          left: 100%;
        }

        .btn-text {
          position: relative;
          z-index: 2;
        }

        /* =========================
           BUTTON SIZES
        ========================= */

        .sm {
          padding: 8px 16px;
          font-size: 13px;
        }

        .md {
          padding: 12px 22px;
          font-size: 15px;
        }

        .lg {
          padding: 16px 30px;
          font-size: 17px;
        }

        /* =========================
           PRIMARY
        ========================= */

        .primary {
          background: linear-gradient(135deg, #3b82f6, #6366f1);
          color: white;

          box-shadow:
            0 8px 20px rgba(59,130,246,0.35),
            0 0 15px rgba(99,102,241,0.3);
        }

        .primary:hover {
          transform: translateY(-4px) scale(1.04);

          box-shadow:
            0 12px 30px rgba(59,130,246,0.45),
            0 0 25px rgba(99,102,241,0.5);
        }

        /* =========================
           SECONDARY
        ========================= */

        .secondary {
          background: rgba(255,255,255,0.15);
          color: white;

          border: 1px solid rgba(255,255,255,0.25);

          box-shadow:
            0 8px 20px rgba(255,255,255,0.08);
        }

        .secondary:hover {
          transform: translateY(-3px);

          background: rgba(255,255,255,0.25);

          box-shadow:
            0 10px 25px rgba(255,255,255,0.15);
        }

        /* =========================
           DANGER
        ========================= */

        .danger {
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: white;

          box-shadow:
            0 8px 20px rgba(239,68,68,0.35);
        }

        .danger:hover {
          transform: translateY(-4px) scale(1.04);

          box-shadow:
            0 12px 28px rgba(239,68,68,0.45);
        }

        /* =========================
           OUTLINE
        ========================= */

        .outline {
          background: transparent;
          border: 2px solid rgba(255,255,255,0.3);
          color: white;
        }

        .outline:hover {
          background: rgba(255,255,255,0.12);

          transform: translateY(-3px);

          box-shadow:
            0 8px 20px rgba(255,255,255,0.15);
        }

        /* =========================
           GLOW
        ========================= */

        .glow {
          background: linear-gradient(
            135deg,
            #a855f7,
            #ec4899,
            #3b82f6
          );

          background-size: 300% 300%;

          animation: gradientMove 5s ease infinite;

          color: white;

          box-shadow:
            0 0 15px rgba(168,85,247,0.4),
            0 0 25px rgba(236,72,153,0.4);
        }

        .glow:hover {
          transform: scale(1.08);

          box-shadow:
            0 0 25px rgba(168,85,247,0.7),
            0 0 40px rgba(236,72,153,0.7);
        }

        /* =========================
           ACTIVE EFFECT
        ========================= */

        .btn:active {
          transform: scale(0.92);
        }

        /* =========================
           ANIMATIONS
        ========================= */

        @keyframes gradientMove {
          0% {
            background-position: 0% 50%;
          }

          50% {
            background-position: 100% 50%;
          }

          100% {
            background-position: 0% 50%;
          }
        }

        /* =========================
           RESPONSIVE
        ========================= */

        @media (max-width: 768px) {
          .lg {
            padding: 14px 24px;
            font-size: 15px;
          }

          .md {
            padding: 10px 18px;
            font-size: 14px;
          }
        }
      `}</style>
    </>
  );
});

Button.displayName = 'Button';

export default Button;