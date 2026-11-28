
import React, { useEffect, useRef, useState } from "react";
import {
  PlayCircle,
  CheckCircle,
  Circle,
  Clock,
  Bookmark,
  BookmarkCheck,
  StickyNote,
  ChevronDown,
  ChevronRight,
  ArrowLeft,
  BookOpen,
} from "lucide-react";
import "./CoursePlayer.css";

const lessons = [
  {
    id: 1,
    title: "Introduction to React",
    duration: "08:30",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: 2,
    title: "Understanding Components",
    duration: "12:45",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: 3,
    title: "JSX and Props",
    duration: "10:20",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: 4,
    title: "State and Events",
    duration: "15:10",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
];

function CoursePlayer() {
  const [selectedLesson, setSelectedLesson] = useState(lessons[0]);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [notes, setNotes] = useState({});
  const [speed, setSpeed] = useState("1");
  const [showNotes, setShowNotes] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = Number(speed);
    }
  }, [speed, selectedLesson]);

  const progress = Math.round(
    (completedLessons.length / lessons.length) * 100
  );

  const markCompleted = (lessonId) => {
    setCompletedLessons((current) =>
      current.includes(lessonId)
        ? current
        : [...current, lessonId]
    );
  };

  const toggleBookmark = () => {
    setBookmarks((current) =>
      current.includes(selectedLesson.id)
        ? current.filter((id) => id !== selectedLesson.id)
        : [...current, selectedLesson.id]
    );
  };

  const updateNote = (value) => {
    setNotes((current) => ({
      ...current,
      [selectedLesson.id]: value,
    }));
  };

  const selectLesson = (lesson) => {
    setSelectedLesson(lesson);
    setSpeed("1");
  };

  const currentIndex = lessons.findIndex(
    (lesson) => lesson.id === selectedLesson.id
  );

  const goToNextLesson = () => {
    if (currentIndex < lessons.length - 1) {
      selectLesson(lessons[currentIndex + 1]);
    }
  };

  return (
    <div className="course-player-page">
      <div className="player-topbar">
        <div>
          <span className="player-breadcrumb">My Courses</span>
          <ChevronRight size={15} />
          <span>Course Learning</span>
        </div>
        <span className="player-course-label">
          <BookOpen size={16} /> React Development
        </span>
      </div>

      <div className="player-heading">
        <div>
          <h1>React Development</h1>
          <p>Learn React from fundamentals to building real applications.</p>
        </div>
        <div className="player-progress-summary">
          <strong>{progress}%</strong>
          <span>Course completed</span>
        </div>
      </div>

      <div className="player-progress-track">
        <div style={{ width: `${progress}%` }} />
      </div>

      <div className="player-layout">
        <main className="player-main">
          <div className="video-container">
            <video
              key={selectedLesson.id}
              ref={videoRef}
              controls
              className="lesson-video"
              src={selectedLesson.video}
            >
              Your browser does not support video playback.
            </video>
          </div>

          <div className="lesson-heading">
            <div>
              <span className="lesson-number">
                LESSON {currentIndex + 1} OF {lessons.length}
              </span>
              <h2>{selectedLesson.title}</h2>
              <p>
                <Clock size={15} /> {selectedLesson.duration}
              </p>
            </div>

            <select
              className="speed-select"
              value={speed}
              onChange={(event) => setSpeed(event.target.value)}
              aria-label="Playback speed"
            >
              <option value="0.5">0.5x speed</option>
              <option value="0.75">0.75x speed</option>
              <option value="1">1x speed</option>
              <option value="1.25">1.25x speed</option>
              <option value="1.5">1.5x speed</option>
              <option value="2">2x speed</option>
            </select>
          </div>

          <div className="player-actions">
            <button
              className="complete-lesson-btn"
              onClick={() => markCompleted(selectedLesson.id)}
            >
              <CheckCircle size={17} />
              {completedLessons.includes(selectedLesson.id)
                ? "Lesson Completed"
                : "Mark as Completed"}
            </button>

            <button
              className={`bookmark-btn ${
                bookmarks.includes(selectedLesson.id) ? "saved" : ""
              }`}
              onClick={toggleBookmark}
            >
              {bookmarks.includes(selectedLesson.id) ? (
                <BookmarkCheck size={17} />
              ) : (
                <Bookmark size={17} />
              )}
              {bookmarks.includes(selectedLesson.id)
                ? "Bookmarked"
                : "Bookmark"}
            </button>

            <button
              className="next-lesson-btn"
              onClick={goToNextLesson}
              disabled={currentIndex === lessons.length - 1}
            >
              Next Lesson <ChevronRight size={17} />
            </button>
          </div>

          <section className="notes-section">
            <button
              className="notes-title"
              onClick={() => setShowNotes(!showNotes)}
            >
              <span>
                <StickyNote size={19} /> My Personal Notes
              </span>
              <ChevronDown
                size={18}
                className={showNotes ? "" : "notes-collapsed"}
              />
            </button>

            {showNotes && (
              <div className="notes-content">
                <textarea
                  value={notes[selectedLesson.id] || ""}
                  onChange={(event) => updateNote(event.target.value)}
                  placeholder="Write your notes for this lesson..."
                  rows={5}
                />
                <p>Your notes are kept while this page remains open.</p>
              </div>
            )}
          </section>
        </main>

        <aside className="lesson-sidebar">
          <div className="sidebar-course-heading">
            <h3>Course Content</h3>
            <span>{lessons.length} lessons</span>
          </div>

          <div className="chapter-heading">
            <div>
              <strong>Chapter 1: React Fundamentals</strong>
              <span>{completedLessons.length} of {lessons.length} completed</span>
            </div>
          </div>

          <div className="lesson-list">
            {lessons.map((lesson, index) => {
              const isCompleted = completedLessons.includes(lesson.id);
              const isSelected = selectedLesson.id === lesson.id;

              return (
                <button
                  key={lesson.id}
                  className={`lesson-item ${
                    isSelected ? "active" : ""
                  }`}
                  onClick={() => selectLesson(lesson)}
                >
                  <span className="lesson-status">
                    {isCompleted ? (
                      <CheckCircle size={19} className="completed-icon" />
                    ) : isSelected ? (
                      <PlayCircle size={19} />
                    ) : (
                      <Circle size={19} />
                    )}
                  </span>

                  <span className="lesson-item-details">
                    <strong>{index + 1}. {lesson.title}</strong>
                    <small>{lesson.duration}</small>
                  </span>

                  {isSelected && <span className="selected-dot" />}
                </button>
              );
            })}
          </div>

          <div className="player-sidebar-footer">
            <strong>Keep learning!</strong>
            <p>Complete each lesson to make progress through your course.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default CoursePlayer;
