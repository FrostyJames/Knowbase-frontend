export default function Dashboard({ user }) {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-gray-800">Welcome, {user.username}</h1>
        <p className="text-gray-600">Here’s what you can do in this app:</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Feature cards */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold">📝 Create Articles</h3>
            <p className="text-gray-600 mt-2">Write and publish content with categories.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold">📚 Manage Articles</h3>
            <p className="text-gray-600 mt-2">View, edit, and delete articles in the Articles section.</p>
          </div>
        </div>
      </div>
    </div>
  );
}