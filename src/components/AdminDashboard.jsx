
import { useState } from "react";
import {
  LayoutDashboard, Users, BookOpen, CheckCircle, BarChart3,
  MessageSquare, ShieldCheck, Search, Plus, Pencil, Trash2,
  Ban, UserCheck, X, GraduationCap, ArrowLeft, AlertCircle
} from "lucide-react";
import "./AdminDashboard.css";

const initialUsers = [
  { id: 1, name: "Rahul Sharma", email: "rahul@example.com", role: "Student", status: "Active" },
  { id: 2, name: "Priya Patel", email: "priya@example.com", role: "Instructor", status: "Active" },
  { id: 3, name: "Arjun Kumar", email: "arjun@example.com", role: "Student", status: "Active" },
  { id: 4, name: "Meera Singh", email: "meera@example.com", role: "Instructor", status: "Suspended" },
  { id: 5, name: "Karan Das", email: "karan@example.com", role: "Student", status: "Active" },
];

const initialCourses = [
  { id: 1, title: "React.js Development", instructor: "Priya Patel", category: "Web Development", status: "Pending" },
  { id: 2, title: "Python Programming", instructor: "Meera Singh", category: "Programming", status: "Approved" },
  { id: 3, title: "UI/UX Design Fundamentals", instructor: "Priya Patel", category: "Design", status: "Pending" },
  { id: 4, title: "Data Science Essentials", instructor: "Karan Das", category: "Data Science", status: "Rejected" },
];

const initialDiscussions = [
  { id: 1, author: "Rahul Sharma", title: "How do I understand React hooks?", content: "I need help understanding useEffect and useState.", reports: 2, status: "Visible" },
  { id: 2, author: "Arjun Kumar", title: "Python learning resources", content: "Can someone share useful beginner resources?", reports: 0, status: "Visible" },
  { id: 3, author: "Karan Das", title: "Inappropriate promotional content", content: "This post has been reported by learners.", reports: 4, status: "Flagged" },
];

function AdminDashboard({ onBack }) {
  const [activeTab, setActiveTab] = useState("Overview");
  const [users, setUsers] = useState(initialUsers);
  const [courses, setCourses] = useState(initialCourses);
  const [discussions, setDiscussions] = useState(initialDiscussions);
  const [search, setSearch] = useState("");
  const [userFilter, setUserFilter] = useState("All");
  const [courseFilter, setCourseFilter] = useState("All");
  const [editingUser, setEditingUser] = useState(null);
  const [userForm, setUserForm] = useState({ name: "", email: "", role: "Student" });
  const [showUserModal, setShowUserModal] = useState(false);
  const [newCourse, setNewCourse] = useState({ title: "", instructor: "", category: "Web Development" });
  const [showCourseModal, setShowCourseModal] = useState(false);

  const navigation = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "User Management", icon: Users },
    { name: "Course Approvals", icon: CheckCircle },
    { name: "Course Management", icon: BookOpen },
    { name: "Analytics", icon: BarChart3 },
    { name: "Forum Moderation", icon: MessageSquare },
  ];

  const studentCount = users.filter(u => u.role === "Student").length;
  const instructorCount = users.filter(u => u.role === "Instructor").length;
  const pendingCourses = courses.filter(c => c.status === "Pending").length;
  const approvedCourses = courses.filter(c => c.status === "Approved").length;

  const filteredUsers = users.filter(user => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = userFilter === "All" || user.role === userFilter;
    return matchesSearch && matchesFilter;
  });

  const filteredCourses = courses.filter(course => {
    const matchesSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.instructor.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = courseFilter === "All" || course.status === courseFilter;
    return matchesSearch && matchesFilter;
  });

  const changeUserStatus = (id) => {
    setUsers(current => current.map(user =>
      user.id === id
        ? { ...user, status: user.status === "Active" ? "Suspended" : "Active" }
        : user
    ));
  };

  const openEditUser = (user) => {
    setEditingUser(user);
    setUserForm({ name: user.name, email: user.email, role: user.role });
    setShowUserModal(true);
  };

  const openAddUser = () => {
    setEditingUser(null);
    setUserForm({ name: "", email: "", role: "Student" });
    setShowUserModal(true);
  };

  const saveUser = (e) => {
    e.preventDefault();
    if (editingUser) {
      setUsers(current => current.map(user =>
        user.id === editingUser.id ? { ...user, ...userForm } : user
      ));
    } else {
      setUsers(current => [{
        id: Date.now(),
        ...userForm,
        status: "Active",
      }, ...current]);
    }
    setShowUserModal(false);
  };

  const updateCourseStatus = (id, status) => {
    setCourses(current => current.map(course =>
      course.id === id ? { ...course, status } : course
    ));
  };

  const addCourse = (e) => {
    e.preventDefault();
    if (!newCourse.title.trim() || !newCourse.instructor.trim()) return;
    setCourses(current => [{
      id: Date.now(),
      ...newCourse,
      status: "Approved",
    }, ...current]);
    setNewCourse({ title: "", instructor: "", category: "Web Development" });
    setShowCourseModal(false);
  };

  const updateDiscussion = (id, status) => {
    setDiscussions(current => current.map(post =>
      post.id === id ? { ...post, status } : post
    ));
  };

  const deleteDiscussion = (id) => {
    setDiscussions(current => current.filter(post => post.id !== id));
  };

  const renderOverview = () => (
    <>
      <div className="admin-welcome">
        <div>
          <span>PLATFORM ADMINISTRATION</span>
          <h2>Welcome, Administrator!</h2>
          <p>Monitor users, courses and learning platform activity.</p>
        </div>
        <ShieldCheck size={45} />
      </div>

      <div className="admin-stats">
        <div className="admin-stat"><Users /><div><h3>{users.length}</h3><p>Total Users</p></div></div>
        <div className="admin-stat"><GraduationCap /><div><h3>{studentCount}</h3><p>Students</p></div></div>
        <div className="admin-stat"><BookOpen /><div><h3>{approvedCourses}</h3><p>Approved Courses</p></div></div>
        <div className="admin-stat"><AlertCircle /><div><h3>{pendingCourses}</h3><p>Pending Approvals</p></div></div>
      </div>

      <div className="admin-panel">
        <div className="admin-section-heading">
          <div><h3>Platform Overview</h3><p>Current demo platform statistics</p></div>
          <button onClick={() => setActiveTab("Analytics")}>View Analytics</button>
        </div>
        <div className="admin-overview-grid">
          <div><span>Instructors</span><strong>{instructorCount}</strong></div>
          <div><span>Suspended Users</span><strong>{users.filter(u => u.status === "Suspended").length}</strong></div>
          <div><span>Rejected Courses</span><strong>{courses.filter(c => c.status === "Rejected").length}</strong></div>
          <div><span>Discussion Posts</span><strong>{discussions.length}</strong></div>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-section-heading">
          <div><h3>Pending Course Approvals</h3><p>Courses waiting for administrator review</p></div>
          <button onClick={() => setActiveTab("Course Approvals")}>Review Courses</button>
        </div>
        {courses.filter(c => c.status === "Pending").length === 0
          ? <p className="admin-empty">No courses are waiting for approval.</p>
          : courses.filter(c => c.status === "Pending").map(course => (
            <div className="admin-pending-item" key={course.id}>
              <div><strong>{course.title}</strong><span>{course.instructor} · {course.category}</span></div>
              <button onClick={() => updateCourseStatus(course.id, "Approved")}>Approve</button>
            </div>
          ))}
      </div>
    </>
  );

  const renderUsers = () => (
    <div className="admin-panel">
      <div className="admin-section-heading">
        <div><h2>User Management</h2><p>Manage platform accounts, roles and access.</p></div>
        <button onClick={openAddUser}><Plus size={17} /> Add User</button>
      </div>
      <div className="admin-toolbar">
        <div className="admin-search"><Search size={18} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..." /></div>
        <select value={userFilter} onChange={e => setUserFilter(e.target.value)}>
          <option>All</option><option>Student</option><option>Instructor</option><option>Admin</option>
        </select>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>User</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user.id}>
                <td><strong>{user.name}</strong></td>
                <td>{user.email}</td>
                <td><span className="admin-role">{user.role}</span></td>
                <td><span className={`admin-status ${user.status.toLowerCase()}`}>{user.status}</span></td>
                <td className="admin-row-actions">
                  <button title="Edit user" onClick={() => openEditUser(user)}><Pencil size={16} /></button>
                  <button title={user.status === "Active" ? "Suspend user" : "Activate user"} onClick={() => changeUserStatus(user.id)}>
                    {user.status === "Active" ? <Ban size={16} /> : <UserCheck size={16} />}
                  </button>
                  <button title="Delete user" onClick={() => setUsers(current => current.filter(u => u.id !== user.id))}><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredUsers.length === 0 && <p className="admin-empty">No users found.</p>}
      </div>
    </div>
  );

  const renderApprovals = () => (
    <div className="admin-panel">
      <div className="admin-section-heading">
        <div><h2>Course Approvals</h2><p>Review instructor-submitted courses before publishing.</p></div>
        <span className="admin-pending-count">{pendingCourses} Pending</span>
      </div>
      <div className="admin-toolbar">
        <div className="admin-search"><Search size={18} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses or instructors..." /></div>
        <select value={courseFilter} onChange={e => setCourseFilter(e.target.value)}>
          <option>All</option><option>Pending</option><option>Approved</option><option>Rejected</option>
        </select>
      </div>
      <div className="admin-approval-list">
        {filteredCourses.map(course => (
          <article className="admin-approval-card" key={course.id}>
            <div className="admin-approval-icon"><BookOpen /></div>
            <div className="admin-approval-info">
              <h3>{course.title}</h3>
              <p>{course.category} · Submitted by {course.instructor}</p>
              <span className={`admin-status ${course.status.toLowerCase()}`}>{course.status}</span>
            </div>
            {course.status === "Pending" && (
              <div className="admin-approval-actions">
                <button onClick={() => updateCourseStatus(course.id, "Approved")}>Approve</button>
                <button className="reject" onClick={() => updateCourseStatus(course.id, "Rejected")}>Reject</button>
              </div>
            )}
            {course.status !== "Pending" && (
              <button className="admin-reset-btn" onClick={() => updateCourseStatus(course.id, "Pending")}>Reset</button>
            )}
          </article>
        ))}
        {filteredCourses.length === 0 && <p className="admin-empty">No courses found.</p>}
      </div>
    </div>
  );

  const renderCourseManagement = () => (
    <div className="admin-panel">
      <div className="admin-section-heading">
        <div><h2>Course Management</h2><p>Manage all courses listed on the platform.</p></div>
        <button onClick={() => setShowCourseModal(true)}><Plus size={17} /> Add Course</button>
      </div>
      <div className="admin-toolbar">
        <div className="admin-search"><Search size={18} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses..." /></div>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Course</th><th>Instructor</th><th>Category</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {filteredCourses.map(course => (
              <tr key={course.id}>
                <td><strong>{course.title}</strong></td><td>{course.instructor}</td><td>{course.category}</td>
                <td><span className={`admin-status ${course.status.toLowerCase()}`}>{course.status}</span></td>
                <td className="admin-row-actions">
                  <button title="Delete course" onClick={() => setCourses(current => current.filter(c => c.id !== course.id))}><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredCourses.length === 0 && <p className="admin-empty">No courses found.</p>}
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="admin-panel">
      <div className="admin-section-heading">
        <div><h2>Platform Analytics</h2><p>Overview of user and course activity. Values are sample data.</p></div>
      </div>
      <div className="admin-analytics-cards">
        <div><span>Total Users</span><strong>{users.length}</strong><small>All registered demo accounts</small></div>
        <div><span>Students</span><strong>{studentCount}</strong><small>Student accounts</small></div>
        <div><span>Instructors</span><strong>{instructorCount}</strong><small>Instructor accounts</small></div>
        <div><span>Courses Approved</span><strong>{approvedCourses}</strong><small>Approved course records</small></div>
      </div>
      <h3 className="admin-chart-title">User Distribution</h3>
      {[{ label: "Students", value: studentCount }, { label: "Instructors", value: instructorCount }, { label: "Admins", value: users.filter(u => u.role === "Admin").length }].map(item => (
        <div className="admin-chart-row" key={item.label}>
          <div><span>{item.label}</span><strong>{item.value}</strong></div>
          <div className="admin-chart-track"><div style={{ width: `${users.length ? item.value / users.length * 100 : 0}%` }} /></div>
        </div>
      ))}
      <h3 className="admin-chart-title">Course Status</h3>
      {[{ label: "Approved", value: approvedCourses }, { label: "Pending", value: pendingCourses }, { label: "Rejected", value: courses.filter(c => c.status === "Rejected").length }].map(item => (
        <div className="admin-chart-row" key={item.label}>
          <div><span>{item.label}</span><strong>{item.value}</strong></div>
          <div className="admin-chart-track"><div style={{ width: `${courses.length ? item.value / courses.length * 100 : 0}%` }} /></div>
        </div>
      ))}
    </div>
  );

  const renderModeration = () => (
    <div className="admin-panel">
      <div className="admin-section-heading">
        <div><h2>Forum Moderation</h2><p>Review reported discussions and moderate community content.</p></div>
      </div>
      {discussions.map(post => (
        <article className="admin-moderation-card" key={post.id}>
          <div className="admin-moderation-heading">
            <div><h3>{post.title}</h3><span>Posted by {post.author}</span></div>
            <span className={`admin-status ${post.status.toLowerCase()}`}>{post.status}</span>
          </div>
          <p>{post.content}</p>
          <div className="admin-moderation-footer">
            <span>{post.reports} reports</span>
            <div>
              <button onClick={() => updateDiscussion(post.id, post.status === "Hidden" ? "Visible" : "Hidden")}>
                {post.status === "Hidden" ? "Restore Post" : "Hide Post"}
              </button>
              <button className="admin-delete-btn" onClick={() => deleteDiscussion(post.id)}><Trash2 size={15} /> Delete</button>
            </div>
          </div>
        </article>
      ))}
      {discussions.length === 0 && <p className="admin-empty">No discussions to moderate.</p>}
    </div>
  );

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand"><GraduationCap size={29} /><span>VertexLearn<small>ADMIN PORTAL</small></span></div>
        <p className="admin-nav-label">ADMINISTRATION</p>
        {navigation.map(item => {
          const Icon = item.icon;
          return (
            <button key={item.name} className={activeTab === item.name ? "active" : ""} onClick={() => { setActiveTab(item.name); setSearch(""); }}>
              <Icon size={19} />{item.name}
            </button>
          );
        })}
        {onBack && <button className="admin-back-btn" onClick={onBack}><ArrowLeft size={18} /> Student Workspace</button>}
        <div className="admin-sidebar-footer">Administrator Portal<br /><span>VertexLearn LMS-AI</span></div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div><span>Admin /</span> {activeTab}</div>
          <div className="admin-profile"><span>AD</span><strong>Administrator</strong></div>
        </header>
        <div className="admin-content">
          {activeTab === "Overview" && renderOverview()}
          {activeTab === "User Management" && renderUsers()}
          {activeTab === "Course Approvals" && renderApprovals()}
          {activeTab === "Course Management" && renderCourseManagement()}
          {activeTab === "Analytics" && renderAnalytics()}
          {activeTab === "Forum Moderation" && renderModeration()}
        </div>
      </main>

      {showUserModal && (
        <div className="admin-modal-overlay">
          <form className="admin-modal" onSubmit={saveUser}>
            <div className="admin-modal-heading"><h2>{editingUser ? "Edit User" : "Add User"}</h2><button type="button" onClick={() => setShowUserModal(false)}><X /></button></div>
            <label>Full Name</label>
            <input required value={userForm.name} onChange={e => setUserForm({ ...userForm, name: e.target.value })} placeholder="Enter full name" />
            <label>Email Address</label>
            <input type="email" required value={userForm.email} onChange={e => setUserForm({ ...userForm, email: e.target.value })} placeholder="Enter email address" />
            <label>Role</label>
            <select value={userForm.role} onChange={e => setUserForm({ ...userForm, role: e.target.value })}>
              <option>Student</option><option>Instructor</option><option>Admin</option>
            </select>
            <button className="admin-primary-btn" type="submit">Save User</button>
          </form>
        </div>
      )}

      {showCourseModal && (
        <div className="admin-modal-overlay">
          <form className="admin-modal" onSubmit={addCourse}>
            <div className="admin-modal-heading"><h2>Add Course</h2><button type="button" onClick={() => setShowCourseModal(false)}><X /></button></div>
            <label>Course Title</label>
            <input required value={newCourse.title} onChange={e => setNewCourse({ ...newCourse, title: e.target.value })} placeholder="Enter course title" />
            <label>Instructor Name</label>
            <input required value={newCourse.instructor} onChange={e => setNewCourse({ ...newCourse, instructor: e.target.value })} placeholder="Enter instructor name" />
            <label>Category</label>
            <select value={newCourse.category} onChange={e => setNewCourse({ ...newCourse, category: e.target.value })}>
              <option>Web Development</option><option>Programming</option><option>Design</option><option>Data Science</option><option>Business</option>
            </select>
            <button className="admin-primary-btn" type="submit">Add Course</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
