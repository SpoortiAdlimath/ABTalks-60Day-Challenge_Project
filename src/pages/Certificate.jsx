import { useNavigate } from "react-router-dom";
import { ArrowLeft, Download, Award } from "lucide-react";

function Certificate() {
  const navigate = useNavigate();

  // =========================================================
  // GET CERTIFICATE DATA
  // =========================================================

  const savedData = localStorage.getItem(
    "abtalksCertificateData"
  );

  let certificateData = null;

  try {
    certificateData = savedData
      ? JSON.parse(savedData)
      : null;
  } catch {
    certificateData = null;
  }

  // =========================================================
  // CERTIFICATE NOT AVAILABLE
  // =========================================================

  if (!certificateData) {
    return (
      <div className="min-h-screen bg-slate-100 px-5 py-10">
        <div className="mx-auto max-w-lg rounded-3xl bg-white p-8 text-center shadow-sm">
          <div className="text-5xl">🏆</div>

          <h1 className="mt-4 text-2xl font-black text-slate-950">
            Certificate Not Available
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            Complete all 60 days to generate your certificate.
          </p>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="mt-6 w-full rounded-2xl bg-slate-950 px-5 py-4 text-sm font-black text-white transition hover:bg-slate-800"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // =========================================================
  // CERTIFICATE INFORMATION
  // =========================================================

  const studentName =
    certificateData.studentName || "Student";

  const completedAt =
    certificateData.completedAt
      ? new Date(
          certificateData.completedAt
        ).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })
      : new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        });

  // =========================================================
  // PRINT / DOWNLOAD
  // =========================================================

  function printCertificate() {
    window.print();
  }

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="min-h-screen bg-slate-200">

      {/* =====================================================
          TOP NAVIGATION
      ===================================================== */}

      <header className="certificate-header sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-200"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>

          <button
            type="button"
            onClick={printCertificate}
            className="flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-800"
          >
            <Download size={18} />
            Download Certificate
          </button>

        </div>
      </header>

      {/* =====================================================
          CERTIFICATE
      ===================================================== */}

      <main className="certificate-page mx-auto px-4 py-10 md:px-8">

        <div className="certificate-wrapper">

          {/* OUTER BORDER */}

          <div className="certificate-outer">

            {/* DECORATIVE CORNERS */}

            <div className="corner corner-top-left"></div>
            <div className="corner corner-top-right"></div>
            <div className="corner corner-bottom-left"></div>
            <div className="corner corner-bottom-right"></div>

            {/* INNER CERTIFICATE */}

            <div className="certificate-inner">

              {/* TOP DECORATION */}

              <div className="certificate-decoration">
                <span className="blue-line"></span>
                <span className="gold-line"></span>
                <span className="blue-line"></span>
              </div>

              {/* =================================================
                  TITLE
              ================================================= */}

              <div className="certificate-title">

                <h1>
                  CERTIFICATE
                </h1>

                <h2>
                  OF ACHIEVEMENT
                </h2>

                <div className="diamond-row">
                  <span>◆</span>
                  <span>◆</span>
                  <span>◆</span>
                </div>

              </div>

              {/* =================================================
                  PRESENTED TO
              ================================================= */}

              <p className="presented-text">
                This certificate is proudly presented to
              </p>

              {/* =================================================
                  STUDENT NAME
              ================================================= */}

              <h3 className="student-name">
                {studentName}
              </h3>

              <div className="name-line"></div>

              {/* =================================================
                  DESCRIPTION
              ================================================= */}

              <p className="certificate-description">

                This certificate is awarded in recognition
                of successfully completing the

                <strong>
                  {" "}
                  ABTalks 60 Day Coding Challenge
                </strong>

                {" "}and demonstrating consistent dedication,
                practical coding skills, and commitment to
                continuous learning.

              </p>

              {/* =================================================
                  ACHIEVEMENT BADGE
              ================================================= */}

              <div className="achievement-badge">

                <div className="badge-circle">

                  <Award size={34} />

                  <span>
                    60
                  </span>

                  <small>
                    DAYS
                  </small>

                </div>

                <div className="ribbon-left"></div>
                <div className="ribbon-right"></div>

              </div>

              {/* =================================================
                  DATE
              ================================================= */}

              <div className="certificate-date">

                <span>
                  Completed on
                </span>

                <strong>
                  {completedAt}
                </strong>

              </div>

              {/* =================================================
                  SIGNATURE SECTION
              ================================================= */}

              <div className="signature-section">

                {/* =================================================
                    PROGRAM ORGANIZER
                ================================================= */}

                <div className="signature-box">

                  {/* FAKE DEFAULT SIGNATURE */}

                  <div className="fake-signature">
                    A.B.
                  </div>

                  <div className="signature-line"></div>

                  <p>
                    ABTalks
                  </p>

                  <span>
                    Program Organizer
                  </span>

                </div>

                {/* =================================================
                    CHALLENGE COORDINATOR
                ================================================= */}

                <div className="signature-box">

                  {/* FAKE DEFAULT SIGNATURE */}

                  <div className="fake-signature coordinator-signature">
                    R.K.
                  </div>

                  <div className="signature-line"></div>

                  <p>
                    60 Day Challenge
                  </p>

                  <span>
                    Challenge Coordinator
                  </span>

                </div>

              </div>

              {/* =================================================
                  BOTTOM DECORATION
              ================================================= */}

              <div className="bottom-decoration">
                <span className="blue-line"></span>
                <span className="gold-line"></span>
                <span className="blue-line"></span>
              </div>

            </div>
          </div>
        </div>
      </main>

      {/* =====================================================
          CSS
      ===================================================== */}

      <style>{`

        * {
          box-sizing: border-box;
        }

        /* =====================================================
           PAGE
        ===================================================== */

        .certificate-page {
          min-height: calc(100vh - 64px);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .certificate-wrapper {
          width: 100%;
          max-width: 1050px;
        }

        /* =====================================================
           OUTER CERTIFICATE
        ===================================================== */

        .certificate-outer {
          position: relative;
          background: white;
          padding: 28px;
          border: 8px solid #0b4f71;
          box-shadow:
            0 20px 60px rgba(15, 23, 42, 0.20);
          overflow: hidden;
        }

        /* =====================================================
           INNER CERTIFICATE
        ===================================================== */

        .certificate-inner {
          position: relative;
          min-height: 650px;
          border: 3px solid #d8dee4;
          padding: 55px 70px;
          text-align: center;

          background:
            linear-gradient(
              135deg,
              rgba(255,255,255,0.98),
              rgba(248,250,252,0.96)
            );

          overflow: hidden;
        }

        /* =====================================================
           BACKGROUND DECORATION
        ===================================================== */

        .certificate-inner::before {
          content: "";
          position: absolute;
          top: -80px;
          right: -80px;
          width: 280px;
          height: 280px;
          border-radius: 50%;
          border: 35px solid rgba(11,79,113,0.08);
        }

        .certificate-inner::after {
          content: "";
          position: absolute;
          bottom: -100px;
          left: -100px;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          border: 40px solid rgba(245,158,11,0.08);
        }

        /* =====================================================
           CORNERS
        ===================================================== */

        .corner {
          position: absolute;
          width: 170px;
          height: 170px;
          z-index: 2;
        }

        .corner-top-left {
          top: -70px;
          left: -70px;
          border-radius: 50%;
          border: 25px solid #0b4f71;
        }

        .corner-top-right {
          top: -90px;
          right: -70px;
          border-radius: 50%;
          border: 25px solid #f5b82e;
        }

        .corner-bottom-left {
          bottom: -90px;
          left: -70px;
          border-radius: 50%;
          border: 25px solid #f5b82e;
        }

        .corner-bottom-right {
          bottom: -70px;
          right: -70px;
          border-radius: 50%;
          border: 25px solid #0b4f71;
        }

        /* =====================================================
           DECORATION
        ===================================================== */

        .certificate-decoration,
        .bottom-decoration {
          position: relative;
          z-index: 5;

          display: flex;
          justify-content: center;
          align-items: center;

          gap: 8px;
        }

        .blue-line {
          display: block;
          width: 65px;
          height: 7px;
          background: #0b4f71;
        }

        .gold-line {
          display: block;
          width: 25px;
          height: 7px;
          background: #f5b82e;
        }

        /* =====================================================
           TITLE
        ===================================================== */

        .certificate-title {
          position: relative;
          z-index: 5;
          margin-top: 28px;
        }

        .certificate-title h1 {
          margin: 0;

          font-family: Georgia, serif;
          font-size: 52px;
          letter-spacing: 8px;

          color: #1e293b;
          font-weight: 500;
        }

        .certificate-title h2 {
          margin: 5px 0 0;

          font-family: Georgia, serif;
          font-size: 22px;
          letter-spacing: 5px;

          color: #64748b;
          font-weight: 500;
        }

        .diamond-row {
          margin-top: 18px;

          display: flex;
          justify-content: center;

          gap: 10px;

          color: #0b4f71;
          font-size: 13px;
        }

        .diamond-row span:nth-child(2) {
          color: #f5b82e;
        }

        /* =====================================================
           PRESENTED TEXT
        ===================================================== */

        .presented-text {
          position: relative;
          z-index: 5;

          margin-top: 35px;

          color: #64748b;
          font-size: 14px;
        }

        /* =====================================================
           STUDENT NAME
        ===================================================== */

        .student-name {
          position: relative;
          z-index: 5;

          margin: 12px 0 0;

          font-family:
            "Brush Script MT",
            "Segoe Script",
            cursive;

          font-size: 48px;
          font-weight: 500;

          color: #172033;
        }

        .name-line {
          position: relative;
          z-index: 5;

          width: 350px;
          max-width: 80%;

          height: 1px;

          margin: 8px auto 0;

          background: #64748b;
        }

        /* =====================================================
           DESCRIPTION
        ===================================================== */

        .certificate-description {
          position: relative;
          z-index: 5;

          max-width: 650px;

          margin: 22px auto 0;

          color: #475569;

          font-size: 14px;
          line-height: 1.7;
        }

        .certificate-description strong {
          color: #0b4f71;
        }

        /* =====================================================
           ACHIEVEMENT BADGE
        ===================================================== */

        .achievement-badge {
          position: relative;
          z-index: 5;

          display: flex;
          justify-content: center;

          margin: 24px auto 5px;
        }

        .badge-circle {
          position: relative;

          width: 82px;
          height: 82px;

          border-radius: 50%;

          background: #0b4f71;

          border: 5px solid #f5b82e;

          color: white;

          display: flex;
          flex-direction: column;

          align-items: center;
          justify-content: center;

          box-shadow:
            0 5px 15px rgba(0,0,0,0.12);
        }

        .badge-circle svg {
          position: absolute;
          top: 8px;
        }

        .badge-circle span {
          margin-top: 24px;

          font-size: 18px;
          font-weight: 900;
        }

        .badge-circle small {
          font-size: 7px;
          font-weight: 900;
          letter-spacing: 1px;
        }

        /* =====================================================
           RIBBONS
        ===================================================== */

        .ribbon-left,
        .ribbon-right {
          position: absolute;

          top: 67px;

          width: 20px;
          height: 35px;

          background: #f5b82e;

          z-index: -1;
        }

        .ribbon-left {
          margin-left: -48px;
          transform: rotate(25deg);
        }

        .ribbon-right {
          margin-left: 48px;
          transform: rotate(-25deg);
        }

        /* =====================================================
           DATE
        ===================================================== */

        .certificate-date {
          position: relative;
          z-index: 5;

          margin-top: 12px;

          display: flex;
          flex-direction: column;

          gap: 4px;
        }

        .certificate-date span {
          color: #94a3b8;

          font-size: 10px;

          text-transform: uppercase;

          letter-spacing: 2px;

          font-weight: 800;
        }

        .certificate-date strong {
          color: #334155;
          font-size: 12px;
        }

        /* =====================================================
           SIGNATURE SECTION
        ===================================================== */

        .signature-section {
          position: relative;
          z-index: 5;

          display: flex;
          justify-content: space-between;

          gap: 80px;

          max-width: 650px;

          margin: 30px auto 25px;
        }

        .signature-box {
          flex: 1;
          text-align: center;
        }

        /* =====================================================
           FAKE HANDWRITTEN SIGNATURE
        ===================================================== */

        .fake-signature {
          height: 38px;

          display: flex;
          align-items: flex-end;
          justify-content: center;

          margin-bottom: 2px;

          font-family:
            "Brush Script MT",
            "Segoe Script",
            "Lucida Handwriting",
            cursive;

          font-size: 30px;

          font-style: italic;

          font-weight: 600;

          color: #0b4f71;

          transform: rotate(-4deg);

          letter-spacing: 2px;

          user-select: none;
        }

        .coordinator-signature {
          transform: rotate(3deg);

          color: #172033;

          font-size: 29px;
        }

        /* =====================================================
           SIGNATURE LINE
        ===================================================== */

        .signature-line {
          height: 1px;

          background: #64748b;

          margin-bottom: 8px;
        }

        .signature-box p {
          margin: 0;

          color: #1e293b;

          font-family: Georgia, serif;

          font-size: 13px;

          font-weight: bold;
        }

        .signature-box span {
          color: #94a3b8;

          font-size: 9px;
        }

        /* =====================================================
           BOTTOM
        ===================================================== */

        .bottom-decoration {
          margin-top: 15px;
        }

        /* =====================================================
           MOBILE
        ===================================================== */

        @media (max-width: 700px) {

          .certificate-page {
            padding: 20px 5px;
          }

          .certificate-outer {
            padding: 12px;
            border-width: 5px;
          }

          .certificate-inner {
            min-height: 600px;
            padding: 35px 20px;
          }

          .certificate-title h1 {
            font-size: 32px;
            letter-spacing: 4px;
          }

          .certificate-title h2 {
            font-size: 15px;
            letter-spacing: 3px;
          }

          .student-name {
            font-size: 38px;
          }

          .certificate-description {
            font-size: 12px;
          }

          .signature-section {
            gap: 25px;
          }

          .fake-signature {
            font-size: 24px;
          }

          .coordinator-signature {
            font-size: 23px;
          }

          .certificate-header button {
            font-size: 11px;
            padding: 9px 10px;
          }
        }

        /* =====================================================
           PRINT / DOWNLOAD
        ===================================================== */

        @media print {

          @page {
            size: A4 landscape;
            margin: 0;
          }

          body {
            margin: 0;
            background: white !important;
          }

          .certificate-header {
            display: none !important;
          }

          .certificate-page {
            min-height: 100vh;

            padding: 0;

            display: flex;

            align-items: center;

            justify-content: center;
          }

          .certificate-wrapper {
            width: 100%;
            max-width: none;
          }

          .certificate-outer {
            width: 100%;

            box-shadow: none;

            border-width: 7px;
          }

          .certificate-inner {
            min-height: 650px;
          }

          .fake-signature {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

        }

      `}</style>

    </div>
  );
}

export default Certificate;