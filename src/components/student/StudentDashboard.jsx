
import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  Award,
  Bot,
  MessageSquare,
  Settings,
  LogOut,
  Search,
  Brain,
  Bell,
  PlayCircle,
  Clock,
  TrendingUp,
  ShieldCheck,
  CalendarDays,
  Menu,
  X
} from "lucide-react";
import "./StudentDashboard.css";
import CourseCatalog from "./CourseCatalog";
import CoursePlayer from "./CoursePlayer";
import Assignments from "./Assignments";
import QuizEngine from "./QuizEngine";
import AITutor from "./AITutor";
import Certificates from "./Certificates";
import DiscussionForum from "./DiscussionForum";
import Notifications from "./Notifications";
import InstructorDashboard from "../InstructorDashboard";
import AdminDashboard from "../AdminDashboard";

const courses = [
  {
    id: 1,
    title: "React.js for Beginners",
    instructor: "John Smith",
    progress: 75,
    lessons: "18 / 24 lessons",
    color: "blue",
    icon: "⚛️"
  },
  {
    id: 2,
    title: "Python Programming",
    instructor: "Sarah Wilson",
    progress: 45,
    lessons: "9 / 20 lessons",
    color: "purple",
    icon: "🐍"
  },
  {
    id: 3,
    title: "UI/UX Design Fundamentals",
    instructor: "David Brown",
    progress: 30,
    lessons: "6 / 20 lessons",
    color: "orange",
    icon: "🎨"
  }
];

const assignments = [
  {
    title: "React Components Project",
    course: "React.js for Beginners",
    date: "Nov 12, 2026",
    status: "Pending"
  },
  {
    title: "Python Functions Quiz",
    course: "Python Programming",
    date: "Nov 14, 2026",
    status: "Pending"
  },
  {
    title: "Design Portfolio",
    course: "UI/UX Design Fundamentals",
    date: "Nov 16, 2026",
    status: "Upcoming"
  }
];

function StudentDashboard({ onLogout }) {
  const [activePage, setActivePage] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [enrolledIds, setEnrolledIds] = useState([1, 2, 3]);

  const handleEnroll = (courseId) => {
    setEnrolledIds((currentIds) =>
      currentIds.includes(courseId)
        ? currentIds
        : [...currentIds, courseId]
    );
  };

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "My Courses", icon: BookOpen },
    { name: "Explore Courses", icon: Search },
    { name: "Course Player", icon: PlayCircle },
    { name: "Assignments", icon: ClipboardList },
    { name: "Quizzes", icon: Brain },
    { name: "Certificates", icon: Award },
    { name: "AI Tutor", icon: Bot },
    { name: "Discussion Forum", icon: MessageSquare },
    { name: "Notifications", icon: Bell },
    { name: "Instructor Workspace", icon: GraduationCap },
    { name: "Admin Workspace", icon: ShieldCheck },
    { name: "Settings", icon: Settings }
    
  ];

  if (activePage === "Instructor Workspace") {
  return (
    <InstructorDashboard
      onBack={() => setActivePage("Dashboard")}
    />
  );
  }

  if (activePage === "Admin Workspace") {
  return (
    <AdminDashboard
      onBack={() => setActivePage("Dashboard")}
    />
  );
  }
  const { theme, toggleTheme } = useTheme();
  return (
    <div className="student-layout">
      <aside className={`student-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <GraduationCap size={30} />
          <span>LMS-AI</span>
          <button
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <p className="sidebar-label">LEARNING MENU</p>

        <nav className="sidebar-navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActivePage(item.name);
                  setMenuOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <Bot size={24} />
            <h4>Need help learning?</h4>
            <p>Ask your AI Tutor anytime.</p>
            <button onClick={() => setActivePage("AI Tutor")}>
              Ask AI Tutor
            </button>
          </div>

          <button className="logout-button" onClick={onLogout}>
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="student-main">
        <header className="student-header">
          <div className="header-left">
            <button
              className="mobile-menu"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>
            
            <div>
              <h2>{activePage}</h2>
              <p>Student Workspace</p>
            </div>
          </div>

          <div className="header-actions">
            <button className="theme-toggle" onClick={toggleTheme}>
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
              {theme === "light" ? "Dark Mode" : "Light Mode"}
            </button>
            <div className="search-box">
              <Search size={18} />
              <input type="text" placeholder="Search courses..." />
            </div>

            <button className="notification-button" aria-label="Notifications">
              <Bell size={20} />
              <span></span>
            </button>

            <div className="student-profile">
              <div className="avatar">DS</div>
              <div>
                <strong>Demo Student</strong>
                <small>Student</small>
              </div>
            </div>
          </div>
        </header>

        {activePage === "Dashboard" ? (
          <div className="dashboard-content">
            <section className="welcome-banner">
              <div>
                <span className="welcome-tag">YOUR LEARNING SPACE</span>
                <h1>Welcome back, Student! 👋</h1>
                <p>
                  Keep learning, stay consistent and achieve your goals.
                  Your next milestone is waiting for you.
                </p>
                <button onClick={() => setActivePage("My Courses")}>
                  Explore My Courses <PlayCircle size={18} />
                </button>
              </div>
              <div className="welcome-art">🎓</div>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon blue-bg">
                  <BookOpen size={22} />
                </div>
                <p>Enrolled Courses</p>
                <h2>08</h2>
                <small>Courses you're learning</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon purple-bg">
                  <Clock size={22} />
                </div>
                <p>Learning Hours</p>
                <h2>42.5</h2>
                <small>Total study time</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon green-bg">
                  <TrendingUp size={22} />
                </div>
                <p>Overall Progress</p>
                <h2>68%</h2>
                <small>Across all courses</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon orange-bg">
                  <Award size={22} />
                </div>
                <p>Certificates</p>
                <h2>03</h2>
                <small>Achievements earned</small>
              </div>
            </section>

            <section className="dashboard-columns">
              <div className="content-panel courses-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Continue Learning</h3>
                    <p>Pick up where you left off.</p>
                  </div>
                  <button onClick={() => setActivePage("My Courses")}>
                    View All
                  </button>
                </div>

                <div className="course-list">
                  {courses.map((course) => (
                    <div className="course-card" key={course.id}>
                      <div className={`course-icon ${course.color}`}>
                        {course.icon}
                      </div>

                      <div className="course-info">
                        <h4>{course.title}</h4>
                        <p>By {course.instructor}</p>
                        <div className="progress-track">
                          <div
                            className={`progress-fill ${course.color}`}
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                        <div className="course-progress-text">
                          <span>{course.lessons}</span>
                          <strong>{course.progress}%</strong>
                        </div>
                      </div>

                      <button
                        className="course-play"
                        aria-label={`Continue ${course.title}`}
                        onClick={() => setActivePage("My Courses")}
                      >
                        <PlayCircle size={25} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="content-panel assignments-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Upcoming Assignments</h3>
                    <p>Stay on top of your deadlines.</p>
                  </div>
                  <CalendarDays size={21} />
                </div>

                <div className="assignment-list">
                  {assignments.map((assignment, index) => (
                    <div className="assignment-item" key={index}>
                      <div className="assignment-dot"></div>
                      <div className="assignment-info">
                        <h4>{assignment.title}</h4>
                        <p>{assignment.course}</p>
                        <small>
                          <Clock size={13} /> {assignment.date}
                        </small>
                      </div>
                      <span className="pending-badge">
                        {assignment.status}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  className="view-assignments"
                  onClick={() => setActivePage("Assignments")}
                >
                  View Assignments
                </button>
              </div>
            </section>

            <section className="ai-tutor-banner">
              <div className="ai-icon">
                <Bot size={31} />
              </div>
              <div>
                <h3>Meet Your AI Learning Assistant</h3>
                <p>
                  Get explanations, generate quizzes and create personalized
                  study plans with your AI Tutor.
                </p>
              </div>
              <button onClick={() => setActivePage("AI Tutor")}>
                Open AI Tutor
              </button>
            </section>
          </div>
                ) : activePage === "My Courses" ? (
          <CourseCatalog
            enrolledIds={enrolledIds}
            onEnroll={handleEnroll}
            showEnrolledOnly={true}
          />
        ) : activePage === "Explore Courses" ? (
          <CourseCatalog
            enrolledIds={enrolledIds}
            onEnroll={handleEnroll}
          />
        ) : activePage === "Course Player" ? (
        <CoursePlayer />
        ) : activePage === "Assignments" ? (
        <Assignments />
        ) : activePage === "Quizzes" ? (
        <QuizEngine />
        ) : activePage === "AI Tutor" ? (
        <AITutor />
        ) : activePage === "Certificates" ? (
        <Certificates />
        ) : activePage === "Discussion Forum" ? (
        <DiscussionForum />
        ) : activePage === "Notifications" ? (
        <Notifications />
        ) : (
          <div className="placeholder-panel">
            <div className="placeholder-icon">
              {activePage === "AI Tutor" ? <Bot size={38} /> : <BookOpen size={38} />}
            </div>
            <h2>{activePage}</h2>
            <p>
              The {activePage} module will be developed in the upcoming steps.
            </p>
            <button onClick={() => setActivePage("Dashboard")}>
              Back to Dashboard
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default StudentDashboard;
