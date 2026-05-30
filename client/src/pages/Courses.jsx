import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Courses() {
  const [courses, setCourses] =
    useState([]);

  useEffect(() => {
    axios
      .get(
        "http://localhost:5000/api/courses"
      )
      .then((res) =>
        setCourses(res.data)
      )
      .catch((err) =>
        console.log(err)
      );
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Courses</h1>

      {courses.map((course) => (
        <div
          key={course._id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{course.title}</h3>

          <p>
            {course.category}
          </p>

          <Link
            to={`/courses/${course._id}`}
          >
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Courses;