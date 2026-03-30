export default function Navbar() {
  return (
    <div className="flex justify-between items-center bg-indigo-600 text-white px-6 py-3">
      <h1 className="text-xl font-bold">Health Connect</h1>

      <div className="space-x-4">
        <button>Dashboard</button>
        <button>Records</button>
        <button>Connect</button>
      </div>
    </div>
  );
}