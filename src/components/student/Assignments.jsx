
import React, { useState } from "react";
import {
  ClipboardList,
  Clock,
  CheckCircle,
  AlertCircle,
  Upload,
  FileText,
  CalendarDays,
  X,
} from "lucide-react";
import "./Assignments.css";

const initialAssignments = [
  {
    id: 1,
    title: "React Components Assignment",
    course: "React Development",
    description:
      "Create a reusable React component using props and state. Include a short explanation of your implementation.",
    dueDate: "2026-12-05",
    totalMarks: 20,
    status: "Pending",
  },
  {
    id: 2,
    title: "JavaScript Fundamentals",
    course: "JavaScript Programming",
    description:
      "Solve the given JavaScript problems covering arrays, functions and objects.",
    dueDate: "2026-12-08",
    totalMarks: 25,
    status: "Pending",
  },
  {
    id: 3,
    title: "HTML and CSS Project",
    course: "Frontend Development",
    description:
      "Build a responsive landing page using HTML and CSS.",
    dueDate: "2026-11-10",
    totalMarks: 30,
    status: "Submitted",
    marks: 26,
    feedback: "Good work! Improve the mobile navigation layout.",
  },
  {
    id: 4,
    title: "Programming Basics Quiz",
    course: "Programming Fundamentals",
    description: "Complete the introductory programming assessment.",
    dueDate: "2026-11-08",
    totalMarks: 15,
    status: "Graded",
    marks: 13,
    feedback: "Well done! Review loops and conditional statements.",
  },
];

function Assignments() {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [submissionText, setSubmissionText] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState("");

  const filters = ["All", "Pending", "Submitted", "Graded"];

  const filteredAssignments =
    activeFilter === "All"
      ? assignments
      : assignments.filter(
          (assignment) => assignment.status === activeFilter
        );

  const pendingCount = assignments.filter(
    (item) => item.status === "Pending"
  ).length;

  const submittedCount = assignments.filter(
    (item) => item.status === "Submitted"
  ).length;

  const gradedCount = assignments.filter(
    (item) => item.status === "Graded"
  ).length;

  const submitAssignment = () => {
    if (!submissionText.trim() && !selectedFile) {
      setMessage("Please write your submission or select a file.");
      return;
    }

    setAssignments((current) =>
      current.map((item) =>
        item.id === selectedAssignment.id
          ? { ...item, status: "Submitted" }
          : item
      )
    );

    setMessage("Assignment submitted successfully!");

    setSelectedAssignment(null);
    setSubmissionText("");
    setSelectedFile(null);
  };

  const openAssignment = (assignment) => {
    setSelectedAssignment(assignment);
    setSubmissionText("");
    setSelectedFile(null);
    setMessage("");
  };

  const getStatusClass = (status) => status.toLowerCase();

  return (
    <div className="assignments-page">
      <div className="assignments-header">
        <div>
          <span className="assignments-eyebrow">LEARNING ACTIVITIES</span>
          <h1>Assignments</h1>
          <p>Track your tasks, submit your work and review your results.</p>
        </div>

        <div className="assignments-header-icon">
          <ClipboardList size={30} />
        </div>
      </div>

      <div className="assignment-stats">
        <div className="assignment-stat-card">
          <div className="assignment-stat-icon purple">
            <ClipboardList size={21} />
          </div>
          <div>
            <span>Total Assignments</span>
            <strong>{assignments.length}</strong>
          </div>
        </div>

        <div className="assignment-stat-card">
          <div className="assignment-stat-icon orange">
            <Clock size={21} />
          </div>
          <div>
            <span>Pending</span>
            <strong>{pendingCount}</strong>
          </div>
        </div>

        <div className="assignment-stat-card">
          <div className="assignment-stat-icon blue">
            <Upload size={21} />
          </div>
          <div>
            <span>Submitted</span>
            <strong>{submittedCount}</strong>
          </div>
        </div>

        <div className="assignment-stat-card">
          <div className="assignment-stat-icon green">
            <CheckCircle size={21} />
          </div>
          <div>
            <span>Graded</span>
            <strong>{gradedCount}</strong>
          </div>
        </div>
      </div>

      <div className="assignment-list-header">
        <div>
          <h2>My Assignments</h2>
          <p>View and manage your course assignments.</p>
        </div>
      </div>

      <div className="assignment-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={activeFilter === filter ? "active" : ""}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="assignment-cards">
        {filteredAssignments.map((assignment) => (
          <div className="assignment-card" key={assignment.id}>
            <div className="assignment-card-top">
              <div className="assignment-file-icon">
                <FileText size={23} />
              </div>

              <span
                className={`assignment-status ${getStatusClass(
                  assignment.status
                )}`}
              >
                {assignment.status}
              </span>
            </div>

            <h3>{assignment.title}</h3>
            <span className="assignment-course">{assignment.course}</span>

            <p className="assignment-description">
              {assignment.description}
            </p>

            <div className="assignment-meta">
              <span>
                <CalendarDays size={15} />
                Due: {new Date(assignment.dueDate + "T00:00:00").toLocaleDateString("en-IN")}
              </span>
              <span>{assignment.totalMarks} marks</span>
            </div>

            {assignment.status === "Graded" && (
              <div className="assignment-result">
                <strong>
                  Score: {assignment.marks}/{assignment.totalMarks}
                </strong>
                <p>{assignment.feedback}</p>
              </div>
            )}

            <button
              className="assignment-action-btn"
              onClick={() => openAssignment(assignment)}
            >
              {assignment.status === "Pending"
                ? "View & Submit"
                : "View Details"}
            </button>
          </div>
        ))}
      </div>

      {filteredAssignments.length === 0 && (
        <div className="assignment-empty">
          <AlertCircle size={30} />
          <h3>No assignments found</h3>
          <p>There are no assignments in this category.</p>
        </div>
      )}

      {selectedAssignment && (
        <div
          className="assignment-modal-overlay"
          onClick={() => setSelectedAssignment(null)}
        >
          <div
            className="assignment-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="assignment-modal-header">
              <div>
                <span>ASSIGNMENT DETAILS</span>
                <h2>{selectedAssignment.title}</h2>
              </div>

              <button
                className="assignment-close-btn"
                onClick={() => setSelectedAssignment(null)}
              >
                <X size={21} />
              </button>
            </div>

            <div className="assignment-modal-body">
              <p>
                <strong>Course:</strong> {selectedAssignment.course}
              </p>
              <p>
                <strong>Instructions:</strong>
              </p>
              <p>{selectedAssignment.description}</p>
              <p>
                <strong>Due date:</strong>{" "}
                {new Date(selectedAssignment.dueDate + "T00:00:00").toLocaleDateString("en-IN")}
              </p>
              <p>
                <strong>Total marks:</strong>{" "}
                {selectedAssignment.totalMarks}
              </p>

              {selectedAssignment.status === "Pending" ? (
                <>
                  <label className="assignment-input-label">
                    Your submission
                  </label>

                  <textarea
                    value={submissionText}
                    onChange={(event) =>
                      setSubmissionText(event.target.value)
                    }
                    placeholder="Write your answer or paste your project link..."
                    rows={5}
                  />

                  <label className="assignment-input-label">
                    Upload your file (optional)
                  </label>

                  <input
                    type="file"
                    onChange={(event) =>
                      setSelectedFile(event.target.files[0] || null)
                    }
                  />

                  {selectedFile && (
                    <p className="selected-file-name">
                      Selected: {selectedFile.name}
                    </p>
                  )}

                  {message && (
                    <p className="assignment-message">{message}</p>
                  )}

                  <button
                    className="assignment-submit-btn"
                    onClick={submitAssignment}
                  >
                    <Upload size={17} /> Submit Assignment
                  </button>
                </>
              ) : (
                <div className="assignment-submitted-info">
                  <CheckCircle size={20} />
                  <span>
                    Status: {selectedAssignment.status}
                  </span>
                  {selectedAssignment.status === "Graded" && (
                    <p>
                      Score: {selectedAssignment.marks}/
                      {selectedAssignment.totalMarks}
                      <br />
                      Feedback: {selectedAssignment.feedback}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Assignments;
