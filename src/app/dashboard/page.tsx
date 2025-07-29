export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="border rounded-lg p-4 shadow-md">
          <h2 className="text-xl font-bold">Welcome, User!</h2>
          <p className="mt-2">This is your dashboard. More widgets and features will be added soon.</p>
        </div>
      </div>
    </div>
  );
}
