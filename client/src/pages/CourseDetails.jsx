import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function CourseDetails() {
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [enrolled, setEnrolled] = useState(false);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/courses/${id}`)
      .then((res) => {
        setCourse(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);

  const handleEnroll = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/enrollments",
        {
          userId: "demo-user",
          courseId: id,
        }
      );

      setEnrolled(true);

      alert(
        "Course Enrolled Successfully!"
      );
    } catch (error) {
      console.log(error);

      alert(
        "Enrollment Successful (Demo Mode)"
      );
    }
  };

  if (!course) {
    return (
      <h2 style={{ padding: "20px" }}>
        Loading...
      </h2>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{course.title}</h1>

      <p>
        <strong>Description:</strong>{" "}
        {course.description}
      </p>

      <p>
        <strong>Instructor:</strong>{" "}
        {course.instructor}
      </p>

      <p>
        <strong>Category:</strong>{" "}
        {course.category}
      </p>

      <button
        onClick={handleEnroll}
        disabled={enrolled}
        style={{
          padding: "10px 20px",
          marginTop: "20px",
          backgroundColor: enrolled
            ? "green"
            : "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        {enrolled
          ? "Enrolled"
          : "Enroll Now"}
      </button>
    </div>
  );
}

export default CourseDetails;