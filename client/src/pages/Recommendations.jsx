import { useEffect, useState } from "react";
import axios from "axios";

function Recommendations() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios
      .get(
        "http://localhost:5000/api/recommendations?category=Web Development"
      )
      .then((res) => setCourses(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Recommended Courses</h1>

      {courses.map((course) => (
        <div
          key={course._id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            margin: "10px 0",
          }}
        >
          <h3>{course.title}</h3>
          <p>{course.description}</p>
          <p>{course.category}</p>
        </div>
      ))}
    </div>
  );
}

export default Recommendations;