
import { useState, useEffect } from "react";
import "./CourseFinder.css";

function CourseFinder() {
  const [category, setCategory] = useState("All");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = [
    "All",
    "Web",
    "Programming",
    "Data",
    "Design"
  ];

  useEffect(() => {
    setLoading(true);
    setError("");

    let apiUrl = "https://api.gutech.example/courses";

    if (category !== "All") {
      apiUrl = apiUrl + "?category=" + category;
    }

    fetch(apiUrl)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not load courses.");
        }

        return res.json();
      })
      .then((data) => {
        setCourses(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [category]);

  const totalHours = courses.reduce(
    (total, course) => total + course.hours,
    0
  );

  return (
    <div className="course-page">

      <header className="course-navbar">
        <div className="course-brand">
          <span className="brand-icon">C</span>
          <span>Course<span>Hub</span></span>
        </div>

        <div className="course-nav-label">
          LEARN SOMETHING NEW
        </div>
      </header>

      <section className="course-hero">
        <div className="hero-content">
          <span className="hero-tag">
            YOUR LEARNING JOURNEY STARTS HERE
          </span>

          <h1>
            Discover courses.
            <br />
            <span>Build your future.</span>
          </h1>

          <p>
            Explore useful courses, develop new skills
            and take the next step in your learning journey.
          </p>

          <div className="hero-stats">
            <div>
              <strong>{courses.length}</strong>
              <span>Courses available</span>
            </div>

            <div>
              <strong>{totalHours}h</strong>
              <span>Learning hours</span>
            </div>
          </div>
        </div>

        <div className="hero-decoration">
          <div className="decoration-circle">
            <span>LEARN</span>
            <strong>GROW</strong>
            <span>ACHIEVE</span>
          </div>
          <div className="decoration-dot dot-one"></div>
          <div className="decoration-dot dot-two"></div>
        </div>
      </section>

      <main className="course-main">

        <div className="course-heading">
          <div>
            <span className="section-label">EXPLORE & LEARN</span>
            <h2>Explore our courses</h2>
            <p>Find the right course for your interests.</p>
          </div>
        </div>

        <div className="category-area">
          <span className="filter-heading">
            Browse by category
          </span>

          <div className="course-chips">
            {categories.map((item) => (
              <button
                key={item}
                className={
                  category === item ? "chip on" : "chip"
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div className="course-message">
            Loading courses...
          </div>
        )}

        {error !== "" && (
          <div className="course-message course-error">
            {error}
          </div>
        )}

        {!loading && error === "" && (
          <>
            <div className="course-results">
              <span>
                Showing {courses.length} courses
              </span>
              <span>{category} category</span>
            </div>

            {courses.length === 0 ? (
              <div className="course-message">
                No courses found.
              </div>
            ) : (
              <div className="course-grid">
                {courses.map((course, index) => (
                  <div className="course-card" key={course.id}>

                    <div className={`course-card-top card-color-${index % 4}`}>
                      <span className="course-number">
                        COURSE 0{course.id}
                      </span>

                      <span className="course-symbol">
                        {course.category === "Web" && "</>"}
                        {course.category === "Programming" && "{ }"}
                        {course.category === "Data" && "▥"}
                        {course.category === "Design" && "✦"}
                      </span>
                    </div>

                    <div className="course-card-content">
                      <span className="course-category">
                        {course.category}
                      </span>

                      <h3>{course.title}</h3>

                      <div className="course-details">
                        <span>◷ {course.hours} Hours</span>

                        <span>
                          {course.price === 0
                            ? "Free"
                            : `Rs ${course.price}`}
                        </span>
                      </div>

                      <div className="course-card-bottom">
                        <span>
                          {course.price === 0
                            ? "FREE COURSE"
                            : "PAID COURSE"}
                        </span>

                        <span className="course-arrow">↗</span>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </>
        )}

      </main>

      <footer className="course-footer">
        <strong>CourseHub</strong>
        <span>Learn today. Grow tomorrow.</span>
      </footer>

    </div>
  );
}

export default CourseFinder;
