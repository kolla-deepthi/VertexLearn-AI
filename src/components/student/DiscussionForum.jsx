
import { useState } from "react";
import {
  MessageCircle,
  Search,
  ThumbsUp,
  Send,
  Plus,
  X,
  MessageSquare,
} from "lucide-react";
import "./DiscussionForum.css";

const initialPosts = [
  {
    id: 1,
    author: "Rahul Sharma",
    initials: "RS",
    course: "React.js Development",
    time: "2 hours ago",
    title: "How does useEffect work in React?",
    content:
      "Can someone explain how useEffect works and when we should use it instead of other hooks?",
    likes: 12,
    replies: [
      {
        id: 1,
        author: "Priya",
        content:
          "useEffect is used to handle side effects such as API calls and subscriptions.",
      },
    ],
  },
  {
    id: 2,
    author: "Ananya Patel",
    initials: "AP",
    course: "Python Programming",
    time: "5 hours ago",
    title: "Best way to learn Python?",
    content:
      "I am a beginner in Python. Which topics should I focus on first?",
    likes: 8,
    replies: [],
  },
  {
    id: 3,
    author: "Arjun Kumar",
    initials: "AK",
    course: "UI/UX Design",
    time: "1 day ago",
    title: "Figma resources for beginners",
    content:
      "Please suggest some good resources to learn Figma and improve UI design skills.",
    likes: 15,
    replies: [
      {
        id: 2,
        author: "Meera",
        content:
          "Start with the official Figma tutorials and practice by recreating simple app screens.",
      },
    ],
  },
];

function DiscussionForum() {
  const [posts, setPosts] = useState(initialPosts);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newCourse, setNewCourse] = useState("General Discussion");
  const [replyText, setReplyText] = useState("");

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.content.toLowerCase().includes(search.toLowerCase()) ||
      post.course.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Popular" && post.likes >= 10) ||
      (filter === "Recent" && post.id === Math.max(...posts.map((p) => p.id)));

    return matchesSearch && matchesFilter;
  });

  const createPost = (e) => {
    e.preventDefault();

    if (!newTitle.trim() || !newContent.trim()) return;

    const post = {
      id: Date.now(),
      author: "You",
      initials: "YO",
      course: newCourse,
      time: "Just now",
      title: newTitle,
      content: newContent,
      likes: 0,
      replies: [],
    };

    setPosts((current) => [post, ...current]);
    setNewTitle("");
    setNewContent("");
    setShowForm(false);
    setFilter("All");
    setSearch("");
  };

  const likePost = (postId) => {
    setPosts((current) =>
      current.map((post) =>
        post.id === postId
          ? { ...post, likes: post.likes + 1 }
          : post
      )
    );
  };

  const addReply = (e) => {
    e.preventDefault();

    if (!replyText.trim() || !selectedPost) return;

    const reply = {
      id: Date.now(),
      author: "You",
      content: replyText,
    };

    setPosts((current) =>
      current.map((post) =>
        post.id === selectedPost.id
          ? { ...post, replies: [...post.replies, reply] }
          : post
      )
    );

    setSelectedPost((current) => ({
      ...current,
      replies: [...current.replies, reply],
    }));

    setReplyText("");
  };

  return (
    <div className="forum-page">
      <div className="forum-header">
        <div>
          <span className="forum-label">STUDENT COMMUNITY</span>
          <h1>Discussion Forum</h1>
          <p>
            Connect with learners, ask questions, and share your knowledge.
          </p>
        </div>

        <button
          className="forum-create-btn"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} /> Create Discussion
        </button>
      </div>

      <div className="forum-stats">
        <div className="forum-stat-card">
          <MessageCircle />
          <div>
            <h3>{posts.length}</h3>
            <p>Discussions</p>
          </div>
        </div>

        <div className="forum-stat-card">
          <MessageSquare />
          <div>
            <h3>
              {posts.reduce((total, post) => total + post.replies.length, 0)}
            </h3>
            <p>Total Replies</p>
          </div>
        </div>

        <div className="forum-stat-card">
          <ThumbsUp />
          <div>
            <h3>{posts.reduce((total, post) => total + post.likes, 0)}</h3>
            <p>Total Likes</p>
          </div>
        </div>
      </div>

      <div className="forum-toolbar">
        <div className="forum-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search discussions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="forum-filters">
          {["All", "Recent", "Popular"].map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="forum-post-list">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <article className="forum-post-card" key={post.id}>
              <div className="forum-post-top">
                <div className="forum-avatar">{post.initials}</div>

                <div className="forum-author">
                  <strong>{post.author}</strong>
                  <span>{post.time}</span>
                </div>

                <span className="forum-course-tag">{post.course}</span>
              </div>

              <h2>{post.title}</h2>
              <p className="forum-post-content">{post.content}</p>

              <div className="forum-post-actions">
                <button onClick={() => likePost(post.id)}>
                  <ThumbsUp size={17} /> {post.likes} Likes
                </button>

                <button onClick={() => setSelectedPost(post)}>
                  <MessageCircle size={17} /> {post.replies.length} Replies
                </button>

                <button
                  className="forum-reply-link"
                  onClick={() => setSelectedPost(post)}
                >
                  Join Discussion
                </button>
              </div>
            </article>
          ))
        ) : (
          <div className="forum-empty">
            <MessageCircle size={35} />
            <h3>No discussions found</h3>
            <p>Try another search or create a new discussion.</p>
          </div>
        )}
      </div>

      {showForm && (
        <div className="forum-modal-overlay">
          <div className="forum-modal">
            <div className="forum-modal-header">
              <h2>Create Discussion</h2>
              <button onClick={() => setShowForm(false)}>
                <X />
              </button>
            </div>

            <form onSubmit={createPost}>
              <label>Discussion Title</label>
              <input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Enter your discussion title"
                required
              />

              <label>Course / Category</label>
              <select
                value={newCourse}
                onChange={(e) => setNewCourse(e.target.value)}
              >
                <option>General Discussion</option>
                <option>React.js Development</option>
                <option>Python Programming</option>
                <option>UI/UX Design</option>
                <option>Data Science</option>
              </select>

              <label>Description</label>
              <textarea
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Write your question or discussion..."
                rows="5"
                required
              />

              <button type="submit" className="forum-submit-btn">
                Publish Discussion
              </button>
            </form>
          </div>
        </div>
      )}

      {selectedPost && (
        <div className="forum-modal-overlay">
          <div className="forum-modal forum-detail-modal">
            <div className="forum-modal-header">
              <h2>Discussion Details</h2>
              <button onClick={() => setSelectedPost(null)}>
                <X />
              </button>
            </div>

            <h3>{selectedPost.title}</h3>
            <p>{selectedPost.content}</p>

            <div className="forum-replies">
              <h4>Replies ({selectedPost.replies.length})</h4>

              {selectedPost.replies.length === 0 && (
                <p className="forum-no-replies">
                  No replies yet. Be the first to respond!
                </p>
              )}

              {selectedPost.replies.map((reply) => (
                <div className="forum-reply-card" key={reply.id}>
                  <strong>{reply.author}</strong>
                  <p>{reply.content}</p>
                </div>
              ))}
            </div>

            <form onSubmit={addReply} className="forum-reply-form">
              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Write your reply..."
                rows="3"
                required
              />

              <button type="submit" className="forum-submit-btn">
                <Send size={17} /> Send Reply
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default DiscussionForum;
