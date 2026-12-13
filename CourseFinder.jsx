
import { useState, useEffect } from "react";

function CourseFinder() {
  const [category, setCategory] = useState("All");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    let url = "https://api.gutech.example/courses";

    if (category !== "All") {
      url = url + "?category=" + category;
    }

    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Server error");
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
    <div>
      <h1>Course Finder</h1>

      <div>
        {["All", "Web", "Programming", "Data", "Design"].map((item) => (
          <button
            key={item}
            className={category === item ? "chip on" : "chip"}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {loading && <p>Loading courses...</p>}

      {error && <p>Error: {error}</p>}

      {!loading && !error && (
        <>
          <p>
            {courses.length} courses, {totalHours} hours in total
          </p>

          {courses.map((course) => (
            <div className="card" key={course.id}>
              <h3>{course.title}</h3>
              <p>Category: {course.category}</p>
              <p>Hours: {course.hours}</p>
              <p>
                {course.price === 0
                  ? "Free"
                  : "Rs " + course.price}
              </p>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default CourseFinder;
