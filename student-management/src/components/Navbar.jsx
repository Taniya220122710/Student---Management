export default function Navbar() {
  return (
    <header className="bg-white shadow-soft">
      <div className="container-page flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-blue-600 text-white grid place-items-center font-bold">Q</div>
          <h1 className="text-lg sm:text-xl font-bold">Quorium Consulting • Student Management</h1>
        </div>
        <span className="hidden sm:inline text-sm text-gray-500">Frontend Assignment</span>
      </div>
    </header>
  );
}