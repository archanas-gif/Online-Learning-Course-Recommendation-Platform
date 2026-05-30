const userInterests = ["Web Development", "AI"];

const allCourses = [
  {
    id: 1,
    title: "React Masterclass",
    category: "Web Development",
  },
  {
    id: 2,
    title: "Machine Learning Basics",
    category: "AI",
  },
  {
    id: 3,
    title: "Cyber Security Fundamentals",
    category: "Cybersecurity",
  },
  {
    id: 4,
    title: "Node.js Bootcamp",
    category: "Web Development",
  },
];

function RecommendedCourses() {
  const recommended = allCourses.filter((course) =>
    userInterests.includes(course.category)
  );

  return (
    <div className="mt-10">
      <h2 className="text-3xl font-bold mb-6">
        Recommended Courses
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        {recommended.map((course) => (
          <div
            key={course.id}
            className="bg-white p-5 rounded-lg shadow"
          >
            <h3 className="text-xl font-semibold">
              {course.title}
            </h3>

            <p className="text-blue-600 mt-2">
              {course.category}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecommendedCourses;