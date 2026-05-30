import RecommendedCourses from "../components/RecommendedCourses";

function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-8">
        Learner Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold">12</h2>
          <p>Available Courses</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold">3</h2>
          <p>Enrolled Courses</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold">65%</h2>
          <p>Average Progress</p>
        </div>
      </div>

      <RecommendedCourses />
    </div>
  );
}

export default Dashboard;