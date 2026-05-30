function EnrolledCourses() {
  const enrolled = [
    "React Masterclass",
    "Node.js Bootcamp",
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-8">
        My Courses
      </h1>

      {enrolled.map((course, index) => (
        <div
          key={index}
          className="bg-white p-4 rounded shadow mb-4"
        >
          {course}
        </div>
      ))}
    </div>
  );
}

export default EnrolledCourses;