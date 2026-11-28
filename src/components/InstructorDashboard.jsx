
import { useState } from "react";
import {
  ArrowLeft,
  LayoutDashboard, BookOpen, Plus, Pencil, Trash2, Users,
  ClipboardList, Brain, BarChart3, Megaphone, Upload,
  GraduationCap, X, FileText, Video, TrendingUp, Search
} from "lucide-react";
import "./InstructorDashboard.css";

const initialCourses = [
  { id: 1, title: "React.js Development", category: "Web Development", level: "Intermediate", students: 125, lessons: 24, status: "Published" },
  { id: 2, title: "Python Programming", category: "Programming", level: "Beginner", students: 98, lessons: 18, status: "Published" },
  { id: 3, title: "UI/UX Design Fundamentals", category: "Design", level: "Beginner", students: 76, lessons: 15, status: "Draft" },
];

const initialAssignments = [
  { id: 1, title: "React Components Project", course: "React.js Development", due: "2026-12-05", submissions: 85, status: "Active" },
  { id: 2, title: "Python Functions Exercise", course: "Python Programming", due: "2026-12-10", submissions: 62, status: "Active" },
];

const initialQuizzes = [
  { id: 1, title: "React Basics Quiz", course: "React.js Development", questions: 10, status: "Published" },
  { id: 2, title: "Python Fundamentals", course: "Python Programming", questions: 15, status: "Published" },
];

const initialAnnouncements = [
  { id: 1, title: "Welcome to the new semester", message: "Welcome everyone! Please check the updated course materials.", date: "Today" },
  { id: 2, title: "Assignment reminder", message: "Remember to submit your pending assignments before the deadline.", date: "Yesterday" },
];

function InstructorDashboard({ onBack }) {
  const [activeTab, setActiveTab] = useState("Overview");
  const [courses, setCourses] = useState(initialCourses);
  const [assignments, setAssignments] = useState(initialAssignments);
  const [quizzes, setQuizzes] = useState(initialQuizzes);
  const [announcements, setAnnouncements] = useState(initialAnnouncements);
  const [materials, setMaterials] = useState([]);
  const [search, setSearch] = useState("");

  const [courseModal, setCourseModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [courseForm, setCourseForm] = useState({
    title: "", category: "Web Development", level: "Beginner", status: "Draft"
  });

  const [assignmentModal, setAssignmentModal] = useState(false);
  const [assignmentForm, setAssignmentForm] = useState({
    title: "", course: initialCourses[0].title, due: ""
  });

  const [quizModal, setQuizModal] = useState(false);
  const [quizForm, setQuizForm] = useState({
    title: "", course: initialCourses[0].title, questions: 10
  });

  const [announcementForm, setAnnouncementForm] = useState({
    title: "", message: ""
  });

  const navigation = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "My Courses", icon: BookOpen },
    { name: "Learning Materials", icon: Upload },
    { name: "Assignments", icon: ClipboardList },
    { name: "Quizzes", icon: Brain },
    { name: "Analytics", icon: BarChart3 },
    { name: "Announcements", icon: Megaphone },
  ];

  const totalStudents = courses.reduce((sum, course) => sum + course.students, 0);
  const publishedCourses = courses.filter(c => c.status === "Published").length;

  const openNewCourse = () => {
    setEditingCourse(null);
    setCourseForm({ title: "", category: "Web Development", level: "Beginner", status: "Draft" });
    setCourseModal(true);
  };

  const openEditCourse = (course) => {
    setEditingCourse(course);
    setCourseForm({
      title: course.title,
      category: course.category,
      level: course.level,
      status: course.status,
    });
    setCourseModal(true);
  };

  const saveCourse = (e) => {
    e.preventDefault();
    if (!courseForm.title.trim()) return;

    if (editingCourse) {
      setCourses(current => current.map(c =>
        c.id === editingCourse.id ? { ...c, ...courseForm } : c
      ));
    } else {
      setCourses(current => [{
        id: Date.now(),
        ...courseForm,
        students: 0,
        lessons: 0,
      }, ...current]);
    }
    setCourseModal(false);
  };

  const addAssignment = (e) => {
    e.preventDefault();
    if (!assignmentForm.title.trim() || !assignmentForm.due) return;

    setAssignments(current => [{
      id: Date.now(),
      ...assignmentForm,
      submissions: 0,
      status: "Active",
    }, ...current]);
    setAssignmentForm({ title: "", course: courses[0]?.title || "", due: "" });
    setAssignmentModal(false);
  };

  const addQuiz = (e) => {
    e.preventDefault();
    if (!quizForm.title.trim()) return;

    setQuizzes(current => [{
      id: Date.now(),
      ...quizForm,
      questions: Number(quizForm.questions),
      status: "Draft",
    }, ...current]);
    setQuizForm({ title: "", course: courses[0]?.title || "", questions: 10 });
    setQuizModal(false);
  };

  const addAnnouncement = (e) => {
    e.preventDefault();
    if (!announcementForm.title.trim() || !announcementForm.message.trim()) return;

    setAnnouncements(current => [{
      id: Date.now(),
      ...announcementForm,
      date: "Just now",
    }, ...current]);
    setAnnouncementForm({ title: "", message: "" });
  };

  const deleteItem = (setter, id) => {
    setter(current => current.filter(item => item.id !== id));
  };

  const addMaterials = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    const newFiles = selectedFiles.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2) + " MB",
      type: file.type.includes("video") ? "Video" :
        file.type.includes("pdf") ? "PDF" : "Document",
    }));
    setMaterials(current => [...newFiles, ...current]);
    e.target.value = "";
  };

  const visibleCourses = courses.filter(course =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  const renderOverview = () => (
    <>
      <div className="instructor-welcome">
        <div>
          <span>INSTRUCTOR WORKSPACE</span>
          <h2>Welcome back, Instructor!</h2>
          <p>Manage your courses and track your students' progress.</p>
        </div>
        <button onClick={openNewCourse}><Plus size={17} /> Create Course</button>
      </div>

      <div className="instructor-stats">
        <div className="instructor-stat">
          <BookOpen /><div><h3>{courses.length}</h3><p>Total Courses</p></div>
        </div>
        <div className="instructor-stat">
          <Users /><div><h3>{totalStudents}</h3><p>Total Students</p></div>
        </div>
        <div className="instructor-stat">
          <ClipboardList /><div><h3>{assignments.length}</h3><p>Assignments</p></div>
        </div>
        <div className="instructor-stat">
          <TrendingUp /><div><h3>86%</h3><p>Average Completion</p></div>
        </div>
      </div>

      <div className="instructor-panel">
        <div className="instructor-section-heading">
          <div><h3>Recent Courses</h3><p>Your course portfolio at a glance</p></div>
          <button className="instructor-text-btn" onClick={() => setActiveTab("My Courses")}>View all</button>
        </div>
        <div className="instructor-course-grid">
          {courses.slice(0, 3).map(course => (
            <div className="instructor-course-card" key={course.id}>
              <div className="instructor-course-icon"><GraduationCap /></div>
              <span className={`instructor-status ${course.status.toLowerCase()}`}>{course.status}</span>
              <h4>{course.title}</h4>
              <p>{course.category} · {course.level}</p>
              <div className="instructor-course-meta">
                <span><Users size={15} /> {course.students} students</span>
                <span>{course.lessons} lessons</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="instructor-panel">
        <div className="instructor-section-heading">
          <div><h3>Quick Actions</h3><p>Common instructor tasks</p></div>
        </div>
        <div className="instructor-quick-actions">
          <button onClick={openNewCourse}><Plus /> Create a course</button>
          <button onClick={() => setActiveTab("Assignments")}><ClipboardList /> Manage assignments</button>
          <button onClick={() => setActiveTab("Quizzes")}><Brain /> Manage quizzes</button>
          <button onClick={() => setActiveTab("Announcements")}><Megaphone /> Publish announcement</button>
        </div>
      </div>
    </>
  );

  const renderCourses = () => (
    <div className="instructor-panel">
      <div className="instructor-section-heading">
        <div><h2>My Courses</h2><p>Create, edit and manage your courses.</p></div>
        <button onClick={openNewCourse}><Plus size={17} /> Add Course</button>
      </div>
      <div className="instructor-search">
        <Search size={18} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses..." />
      </div>
      <div className="instructor-table-wrap">
        <table className="instructor-table">
          <thead><tr><th>Course</th><th>Level</th><th>Students</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {visibleCourses.map(course => (
              <tr key={course.id}>
                <td><strong>{course.title}</strong><small>{course.category}</small></td>
                <td>{course.level}</td><td>{course.students}</td>
                <td><span className={`instructor-status ${course.status.toLowerCase()}`}>{course.status}</span></td>
                <td className="instructor-row-actions">
                  <button aria-label="Edit course" onClick={() => openEditCourse(course)}><Pencil size={16} /></button>
                  <button aria-label="Delete course" onClick={() => deleteItem(setCourses, course.id)}><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visibleCourses.length === 0 && <p className="instructor-empty">No matching courses found.</p>}
      </div>
    </div>
  );

  const renderMaterials = () => (
    <div className="instructor-panel">
      <div className="instructor-section-heading">
        <div><h2>Learning Materials</h2><p>Select video, PDF or document files to add to your local demo library.</p></div>
      </div>
      <label className="instructor-upload-area">
        <Upload size={32} />
        <strong>Choose learning materials</strong>
        <span>Supported examples: video, PDF and documents</span>
        <input type="file" multiple accept="video/*,.pdf,.doc,.docx,.ppt,.pptx" onChange={addMaterials} />
      </label>
      <h3 className="instructor-subheading">Uploaded in this session ({materials.length})</h3>
      <div className="instructor-material-list">
        {materials.map(file => (
          <div className="instructor-material" key={file.id}>
            {file.type === "Video" ? <Video /> : <FileText />}
            <div><strong>{file.name}</strong><span>{file.type} · {file.size}</span></div>
            <button onClick={() => deleteItem(setMaterials, file.id)}><Trash2 size={17} /></button>
          </div>
        ))}
        {materials.length === 0 && <p className="instructor-empty">No materials selected yet.</p>}
      </div>
    </div>
  );

  const renderAssignments = () => (
    <div className="instructor-panel">
      <div className="instructor-section-heading">
        <div><h2>Assignment Management</h2><p>Create assignments and review submission counts.</p></div>
        <button onClick={() => setAssignmentModal(true)}><Plus size={17} /> Create Assignment</button>
      </div>
      <div className="instructor-table-wrap">
        <table className="instructor-table">
          <thead><tr><th>Assignment</th><th>Course</th><th>Due Date</th><th>Submissions</th><th>Actions</th></tr></thead>
          <tbody>
            {assignments.map(item => (
              <tr key={item.id}>
                <td><strong>{item.title}</strong></td><td>{item.course}</td><td>{item.due}</td><td>{item.submissions}</td>
                <td className="instructor-row-actions"><button onClick={() => deleteItem(setAssignments, item.id)}><Trash2 size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {assignments.length === 0 && <p className="instructor-empty">No assignments created yet.</p>}
      </div>
    </div>
  );

  const renderQuizzes = () => (
    <div className="instructor-panel">
      <div className="instructor-section-heading">
        <div><h2>Quiz Management</h2><p>Create and manage course quizzes.</p></div>
        <button onClick={() => setQuizModal(true)}><Plus size={17} /> Create Quiz</button>
      </div>
      <div className="instructor-quiz-grid">
        {quizzes.map(quiz => (
          <div className="instructor-quiz-card" key={quiz.id}>
            <Brain />
            <span className={`instructor-status ${quiz.status.toLowerCase()}`}>{quiz.status}</span>
            <h3>{quiz.title}</h3>
            <p>{quiz.course}</p>
            <span>{quiz.questions} questions</span>
            <button onClick={() => setQuizzes(current => current.map(q => q.id === quiz.id ? { ...q, status: q.status === "Published" ? "Draft" : "Published" } : q))}>
              {quiz.status === "Published" ? "Move to Draft" : "Publish"}
            </button>
            <button className="instructor-delete-quiz" onClick={() => deleteItem(setQuizzes, quiz.id)}><Trash2 size={15} /> Delete</button>
          </div>
        ))}
        {quizzes.length === 0 && <p className="instructor-empty">No quizzes created yet.</p>}
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="instructor-panel">
      <div className="instructor-section-heading">
        <div><h2>Student Analytics</h2><p>Sample course engagement and performance overview.</p></div>
      </div>
      <div className="instructor-analytics-summary">
        <div><span>Total Students</span><strong>{totalStudents}</strong><small>Across all courses</small></div>
        <div><span>Average Quiz Score</span><strong>82%</strong><small>Sample performance data</small></div>
        <div><span>Course Completion</span><strong>86%</strong><small>Sample completion data</small></div>
      </div>
      <h3 className="instructor-subheading">Enrollment by Course</h3>
      <div className="instructor-bars">
        {courses.map(course => (
          <div className="instructor-bar-row" key={course.id}>
            <div><span>{course.title}</span><strong>{course.students}</strong></div>
            <div className="instructor-bar-track"><div style={{ width: `${Math.min(100, course.students / Math.max(1, ...courses.map(c => c.students)) * 100)}%` }} /></div>
          </div>
        ))}
        {courses.length === 0 && <p className="instructor-empty">Add courses to see enrollment data.</p>}
      </div>
    </div>
  );

  const renderAnnouncements = () => (
    <div className="instructor-panel">
      <div className="instructor-section-heading">
        <div><h2>Announcements</h2><p>Share updates with your students.</p></div>
      </div>
      <form className="instructor-announcement-form" onSubmit={addAnnouncement}>
        <input placeholder="Announcement title" value={announcementForm.title} onChange={e => setAnnouncementForm({ ...announcementForm, title: e.target.value })} required />
        <textarea placeholder="Write your announcement..." rows="3" value={announcementForm.message} onChange={e => setAnnouncementForm({ ...announcementForm, message: e.target.value })} required />
        <button type="submit"><Megaphone size={17} /> Publish Announcement</button>
      </form>
      <div className="instructor-announcement-list">
        {announcements.map(item => (
          <article className="instructor-announcement" key={item.id}>
            <div><h3>{item.title}</h3><span>{item.date}</span></div>
            <p>{item.message}</p>
            <button onClick={() => deleteItem(setAnnouncements, item.id)}><Trash2 size={16} /> Delete</button>
          </article>
        ))}
        {announcements.length === 0 && <p className="instructor-empty">No announcements yet.</p>}
      </div>
    </div>
  );

  return (
    <div className="instructor-layout">
      <aside className="instructor-sidebar">
        <div className="instructor-brand"><GraduationCap size={28} /><span>VertexLearn <small>INSTRUCTOR</small></span></div>
        <p className="instructor-nav-label">WORKSPACE</p>
        {navigation.map(item => {
          const Icon = item.icon;
          return (
            <button key={item.name} className={activeTab === item.name ? "active" : ""} onClick={() => { setActiveTab(item.name); setSearch(""); }}>
              <Icon size={19} /> {item.name}
            </button>
          );
        })}
        {onBack && (
        <button onClick={onBack}>
            <ArrowLeft size={19} />
            Student Workspace
        </button>
        )}
        <div className="instructor-sidebar-footer">Instructor Portal<br /><span>Learning Management System</span></div>
      </aside>

      <main className="instructor-main">
        <header className="instructor-topbar">
          <div><span>Workspace /</span> {activeTab}</div>
          <div className="instructor-profile"><span>IN</span><strong>Instructor</strong></div>
        </header>

        <div className="instructor-content">
          {activeTab === "Overview" && renderOverview()}
          {activeTab === "My Courses" && renderCourses()}
          {activeTab === "Learning Materials" && renderMaterials()}
          {activeTab === "Assignments" && renderAssignments()}
          {activeTab === "Quizzes" && renderQuizzes()}
          {activeTab === "Analytics" && renderAnalytics()}
          {activeTab === "Announcements" && renderAnnouncements()}
        </div>
      </main>

      {courseModal && (
        <div className="instructor-modal-overlay">
          <form className="instructor-modal" onSubmit={saveCourse}>
            <div className="instructor-modal-heading"><h2>{editingCourse ? "Edit Course" : "Create Course"}</h2><button type="button" onClick={() => setCourseModal(false)}><X /></button></div>
            <label>Course Title</label>
            <input required value={courseForm.title} onChange={e => setCourseForm({ ...courseForm, title: e.target.value })} placeholder="Enter course title" />
            <label>Category</label>
            <select value={courseForm.category} onChange={e => setCourseForm({ ...courseForm, category: e.target.value })}>
              <option>Web Development</option><option>Programming</option><option>Design</option><option>Data Science</option><option>Business</option>
            </select>
            <label>Difficulty Level</label>
            <select value={courseForm.level} onChange={e => setCourseForm({ ...courseForm, level: e.target.value })}>
              <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
            </select>
            <label>Course Status</label>
            <select value={courseForm.status} onChange={e => setCourseForm({ ...courseForm, status: e.target.value })}>
              <option>Draft</option><option>Published</option>
            </select>
            <button className="instructor-primary-btn" type="submit">Save Course</button>
          </form>
        </div>
      )}

      {assignmentModal && (
        <div className="instructor-modal-overlay">
          <form className="instructor-modal" onSubmit={addAssignment}>
            <div className="instructor-modal-heading"><h2>Create Assignment</h2><button type="button" onClick={() => setAssignmentModal(false)}><X /></button></div>
            <label>Assignment Title</label>
            <input required value={assignmentForm.title} onChange={e => setAssignmentForm({ ...assignmentForm, title: e.target.value })} placeholder="Enter assignment title" />
            <label>Course</label>
            <select value={assignmentForm.course} onChange={e => setAssignmentForm({ ...assignmentForm, course: e.target.value })}>
              {courses.map(course => <option key={course.id}>{course.title}</option>)}
            </select>
            <label>Due Date</label>
            <input type="date" required value={assignmentForm.due} onChange={e => setAssignmentForm({ ...assignmentForm, due: e.target.value })} />
            <button className="instructor-primary-btn" type="submit">Create Assignment</button>
          </form>
        </div>
      )}

      {quizModal && (
        <div className="instructor-modal-overlay">
          <form className="instructor-modal" onSubmit={addQuiz}>
            <div className="instructor-modal-heading"><h2>Create Quiz</h2><button type="button" onClick={() => setQuizModal(false)}><X /></button></div>
            <label>Quiz Title</label>
            <input required value={quizForm.title} onChange={e => setQuizForm({ ...quizForm, title: e.target.value })} placeholder="Enter quiz title" />
            <label>Course</label>
            <select value={quizForm.course} onChange={e => setQuizForm({ ...quizForm, course: e.target.value })}>
              {courses.map(course => <option key={course.id}>{course.title}</option>)}
            </select>
            <label>Number of Questions</label>
            <input type="number" min="1" max="100" value={quizForm.questions} onChange={e => setQuizForm({ ...quizForm, questions: e.target.value })} />
            <button className="instructor-primary-btn" type="submit">Create Quiz</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default InstructorDashboard;
