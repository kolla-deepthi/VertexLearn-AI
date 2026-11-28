
import { useMemo, useState } from "react";
import {
  Search,
  Star,
  BookOpen,
  Clock,
  Users,
  CheckCircle,
  Filter
} from "lucide-react";
import "./CourseCatalog.css";

const sampleCourses = [
  {
    id: 1,
    title: "React.js for Beginners",
    instructor: "John Smith",
    category: "Web Development",
    difficulty: "Beginner",
    rating: 4.8,
    students: 1250,
    duration: "12 hours",
    lessons: 24,
    price: "Free",
    color: "blue",
    description: "Learn React components, props, state and hooks from scratch."
  },
  {
    id: 2,
    title: "Python Programming",
    instructor: "Sarah Wilson",
    category: "Programming",
    difficulty: "Beginner",
    rating: 4.7,
    students: 980,
    duration: "15 hours",
    lessons: 20,
    price: "Free",
    color: "yellow",
    description: "Build a strong programming foundation with Python."
  },
  {
    id: 3,
    title: "UI/UX Design Fundamentals",
    instructor: "David Brown",
    category: "Design",
    difficulty: "Intermediate",
    rating: 4.6,
    students: 760,
    duration: "10 hours",
    lessons: 20,
    price: "Free",
    color: "pink",
    description: "Understand user research, wireframes and interface design."
  },
  {
    id: 4,
    title: "Java Programming Masterclass",
    instructor: "Michael Lee",
    category: "Programming",
    difficulty: "Intermediate",
    rating: 4.9,
    students: 1800,
    duration: "18 hours",
    lessons: 30,
    price: "Free",
    color: "orange",
    description: "Explore object-oriented programming and Java application development."
  },
  {
    id: 5,
    title: "HTML and CSS Essentials",
    instructor: "Emily Davis",
    category: "Web Development",
    difficulty: "Beginner",
    rating: 4.5,
    students: 2100,
    duration: "8 hours",
    lessons: 16,
    price: "Free",
    color: "green",
    description: "Create responsive websites using HTML and CSS."
  },
  {
    id: 6,
    title: "Data Structures and Algorithms",
    instructor: "Robert Wilson",
    category: "Computer Science",
    difficulty: "Advanced",
    rating: 4.9,
    students: 1450,
    duration: "22 hours",
    lessons: 35,
    price: "Free",
    color: "purple",
    description: "Master algorithms, problem solving and data structures."
  }
];

function CourseCatalog({
  enrolledIds = [],
  onEnroll,
  showEnrolledOnly = false
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [minimumRating, setMinimumRating] = useState("All");

  const categories = [
    "All",
    ...new Set(sampleCourses.map((course) => course.category))
  ];

  const filteredCourses = useMemo(() => {
    return sampleCourses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        category === "All" || course.category === category;

      const matchesDifficulty =
        difficulty === "All" || course.difficulty === difficulty;

      const matchesRating =
        minimumRating === "All" ||
        course.rating >= Number(minimumRating);

      const matchesEnrollment =
        !showEnrolledOnly || enrolledIds.includes(course.id);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesDifficulty &&
        matchesRating &&
        matchesEnrollment
      );
    });
  }, [
    searchTerm,
    category,
    difficulty,
    minimumRating,
    enrolledIds,
    showEnrolledOnly
  ]);

  return (
    <div className="catalog-content">
      <div className="catalog-heading">
        <div>
          <h1>{showEnrolledOnly ? "My Courses" : "Explore Courses"}</h1>
          <p>
            {showEnrolledOnly
              ? "Continue learning with your enrolled courses."
              : "Discover courses and build new skills."}
          </p>
        </div>

        <div className="catalog-count">
          <BookOpen size={18} />
          {filteredCourses.length} Courses
        </div>
      </div>

      <div className="catalog-filter-panel">
        <div className="catalog-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search by course or instructor..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <div className="filter-row">
          <div className="filter-label">
            <Filter size={17} />
            Filters
          </div>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Categories" : item}
              </option>
            ))}
          </select>

          <select
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value)}
          >
            <option value="All">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          <select
            value={minimumRating}
            onChange={(event) => setMinimumRating(event.target.value)}
          >
            <option value="All">All Ratings</option>
            <option value="4">4+ Stars</option>
            <option value="4.5">4.5+ Stars</option>
            <option value="4.8">4.8+ Stars</option>
          </select>

          <button
            className="reset-filter"
            onClick={() => {
              setSearchTerm("");
              setCategory("All");
              setDifficulty("All");
              setMinimumRating("All");
            }}
          >
            Reset
          </button>
        </div>
      </div>

      {filteredCourses.length > 0 ? (
        <div className="catalog-grid">
          {filteredCourses.map((course) => {
            const isEnrolled = enrolledIds.includes(course.id);

            return (
              <article className="catalog-card" key={course.id}>
                <div className={`catalog-card-art ${course.color}`}>
                  <span>{course.category}</span>
                  <div className="course-art-icon">
                    <BookOpen size={42} />
                  </div>
                  <strong>{course.title}</strong>
                </div>

                <div className="catalog-card-body">
                  <div className="course-rating">
                    <Star size={15} fill="#f5ae36" color="#f5ae36" />
                    <strong>{course.rating}</strong>
                    <span>({course.students.toLocaleString()} students)</span>
                  </div>

                  <h3>{course.title}</h3>
                  <p className="catalog-description">
                    {course.description}
                  </p>

                  <p className="course-instructor">
                    Instructor: {course.instructor}
                  </p>

                  <div className="course-meta">
                    <span><Clock size={14} /> {course.duration}</span>
                    <span><BookOpen size={14} /> {course.lessons} lessons</span>
                  </div>

                  <div className="course-level-row">
                    <span className="difficulty-tag">
                      {course.difficulty}
                    </span>
                    <strong>{course.price}</strong>
                  </div>

                  <button
                    className={`enroll-button ${isEnrolled ? "enrolled" : ""}`}
                    onClick={() => onEnroll(course.id)}
                    disabled={isEnrolled}
                  >
                    {isEnrolled ? (
                      <>
                        <CheckCircle size={17} /> Enrolled
                      </>
                    ) : (
                      "Enroll Now"
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="no-courses">
          <Users size={36} />
          <h3>No courses found</h3>
          <p>Try changing your search or filters.</p>
          <button
            onClick={() => {
              setSearchTerm("");
              setCategory("All");
              setDifficulty("All");
              setMinimumRating("All");
            }}
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}

export default CourseCatalog;
