
import React, { useState } from "react";
import {
  Award,
  Trophy,
  Medal,
  Star,
  Flame,
  Target,
  Download,
  Eye,
  X,
  CheckCircle,
  BookOpen,
  Calendar,
  Sparkles,
} from "lucide-react";
import "./Certificates.css";

const initialCertificates = [
  {
    id: 1,
    course: "Complete React.js Development",
    instructor: "Alex Morgan",
    student: "Student Name",
    date: "November 15, 2026",
    duration: "8 Weeks",
    grade: "A+",
    certificateId: "VL-2026-001",
    color: "purple",
  },
  {
    id: 2,
    course: "JavaScript Fundamentals",
    instructor: "Sarah Johnson",
    student: "Student Name",
    date: "October 28, 2026",
    duration: "5 Weeks",
    grade: "A",
    certificateId: "VL-2026-002",
    color: "blue",
  },
];

const achievements = [
  {
    title: "First Steps",
    description: "Complete your first course",
    icon: BookOpen,
    earned: true,
    color: "purple",
  },
  {
    title: "Quiz Master",
    description: "Score 90% or higher in a quiz",
    icon: Target,
    earned: true,
    color: "blue",
  },
  {
    title: "7-Day Streak",
    description: "Learn for 7 consecutive days",
    icon: Flame,
    earned: true,
    color: "orange",
  },
  {
    title: "Knowledge Seeker",
    description: "Complete 5 courses",
    icon: Star,
    earned: false,
    color: "yellow",
  },
  {
    title: "Top Performer",
    description: "Earn 5 course certificates",
    icon: Trophy,
    earned: false,
    color: "green",
  },
  {
    title: "Learning Champion",
    description: "Complete 30 learning sessions",
    icon: Medal,
    earned: false,
    color: "pink",
  },
];

function Certificates() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const earnedCount = achievements.filter((item) => item.earned).length;

  const downloadCertificate = (certificate) => {
    const content = `
      <html>
      <head>
        <title>${certificate.course} Certificate</title>
        <style>
          body {
            font-family: Georgia, serif;
            background: #f8fafc;
            padding: 35px;
            text-align: center;
          }
          .certificate {
            border: 12px double #6366f1;
            padding: 55px 35px;
            background: white;
            max-width: 850px;
            margin: auto;
          }
          h1 { color: #4338ca; font-size: 38px; }
          h2 { font-size: 28px; margin: 25px; }
          .name { font-size: 32px; color: #4338ca; }
          p { font-size: 17px; line-height: 1.7; }
          .footer {
            display: flex;
            justify-content: space-between;
            margin-top: 55px;
            font-size: 13px;
          }
        </style>
      </head>
      <body>
        <div class="certificate">
          <h1>VERTEXLEARN AI</h1>
          <h2>Certificate of Completion</h2>
          <p>This certificate is proudly presented to</p>
          <div class="name">${certificate.student}</div>
          <p>for successfully completing the course</p>
          <h2>${certificate.course}</h2>
          <p>Grade: ${certificate.grade}</p>
          <p>Duration: ${certificate.duration}</p>
          <div class="footer">
            <div>
              <strong>${certificate.date}</strong><br/>Date of Completion
            </div>
            <div>
              <strong>${certificate.certificateId}</strong><br/>Certificate ID
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to download your certificate.");
      return;
    }

    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.onload = () => printWindow.print();
  };

  return (
    <div className="certificates-page">
      <div className="certificates-header">
        <div>
          <span className="certificates-eyebrow">
            <Sparkles size={14} /> YOUR LEARNING JOURNEY
          </span>
          <h2>Certificates & Achievements</h2>
          <p>Celebrate your progress and showcase your accomplishments.</p>
        </div>
      </div>

      <div className="certificate-stats">
        <div className="certificate-stat-card">
          <div className="certificate-stat-icon purple">
            <Award size={23} />
          </div>
          <div>
            <strong>{initialCertificates.length}</strong>
            <span>Certificates Earned</span>
          </div>
        </div>

        <div className="certificate-stat-card">
          <div className="certificate-stat-icon orange">
            <Trophy size={23} />
          </div>
          <div>
            <strong>{earnedCount}</strong>
            <span>Badges Unlocked</span>
          </div>
        </div>

        <div className="certificate-stat-card">
          <div className="certificate-stat-icon blue">
            <Flame size={23} />
          </div>
          <div>
            <strong>7 Days</strong>
            <span>Current Learning Streak</span>
          </div>
        </div>

        <div className="certificate-stat-card">
          <div className="certificate-stat-icon green">
            <Target size={23} />
          </div>
          <div>
            <strong>85%</strong>
            <span>Average Quiz Score</span>
          </div>
        </div>
      </div>

      <section className="certificate-section">
        <div className="certificate-section-heading">
          <div>
            <h3>My Certificates</h3>
            <p>Your successfully completed courses.</p>
          </div>
          <span>{initialCertificates.length} Certificates</span>
        </div>

        <div className="certificate-grid">
          {initialCertificates.map((certificate) => (
            <div className="certificate-card" key={certificate.id}>
              <div className={`certificate-card-preview ${certificate.color}`}>
                <Award size={42} />
                <span>VERTEXLEARN AI</span>
                <h3>Certificate of Completion</h3>
                <div className="certificate-preview-line" />
                <p>{certificate.course}</p>
              </div>

              <div className="certificate-card-details">
                <h4>{certificate.course}</h4>
                <div className="certificate-meta">
                  <span>
                    <Calendar size={14} />
                    {certificate.date}
                  </span>
                  <span>
                    <CheckCircle size={14} />
                    Grade {certificate.grade}
                  </span>
                </div>

                <div className="certificate-actions">
                  <button
                    className="certificate-view-btn"
                    onClick={() => setSelectedCertificate(certificate)}
                  >
                    <Eye size={16} />
                    View
                  </button>
                  <button
                    className="certificate-download-btn"
                    onClick={() => downloadCertificate(certificate)}
                  >
                    <Download size={16} />
                    Download PDF
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="achievement-section">
        <div className="certificate-section-heading">
          <div>
            <h3>Achievements & Badges</h3>
            <p>Unlock badges as you continue learning.</p>
          </div>
          <span>{earnedCount}/{achievements.length} Unlocked</span>
        </div>

        <div className="achievement-grid">
          {achievements.map((achievement) => {
            const Icon = achievement.icon;

            return (
              <div
                className={`achievement-card ${
                  achievement.earned ? "earned" : "locked"
                }`}
                key={achievement.title}
              >
                <div className={`achievement-icon ${achievement.color}`}>
                  <Icon size={29} />
                </div>

                <div>
                  <h4>{achievement.title}</h4>
                  <p>{achievement.description}</p>
                  <span className={achievement.earned ? "badge-earned" : "badge-locked"}>
                    {achievement.earned ? "✓ Unlocked" : "🔒 Locked"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="learning-streak-section">
        <div className="streak-icon">
          <Flame size={32} />
        </div>
        <div className="streak-content">
          <h3>You're on a 7-day learning streak!</h3>
          <p>Keep showing up every day to build your learning habit.</p>
          <div className="streak-days">
            {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
              <div className="streak-day completed" key={index}>
                <span>{day}</span>
                <CheckCircle size={17} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedCertificate && (
        <div
          className="certificate-modal-overlay"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="certificate-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="certificate-modal-close"
              onClick={() => setSelectedCertificate(null)}
              aria-label="Close certificate preview"
            >
              <X size={20} />
            </button>

            <div className="certificate-modal-content">
              <Award size={48} />
              <h2>VERTEXLEARN AI</h2>
              <span>CERTIFICATE OF COMPLETION</span>
              <p>This certificate is proudly presented to</p>
              <h3>{selectedCertificate.student}</h3>
              <p>for successfully completing</p>
              <h4>{selectedCertificate.course}</h4>
              <div className="certificate-modal-footer">
                <div>
                  <strong>{selectedCertificate.date}</strong>
                  <span>Date</span>
                </div>
                <div>
                  <strong>{selectedCertificate.certificateId}</strong>
                  <span>Certificate ID</span>
                </div>
              </div>
            </div>

            <button
              className="certificate-modal-download"
              onClick={() => downloadCertificate(selectedCertificate)}
            >
              <Download size={17} />
              Download Certificate
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Certificates;
