export default function Sidebar({ tab, setTab }) {
    const Item = ({ id, label }) => (
      <button
        onClick={() => setTab(id)}
        className={`w-full text-left px-4 py-3 rounded-xl transition ${
          tab === id ? "bg-blue-600 text-white" : "hover:bg-gray-100"
        }`}
      >
        {label}
      </button>
    );
  
    return (
      <aside className="card p-3 sm:p-4">
        <nav className="flex sm:block gap-2">
          <Item id="dashboard" label="Dashboard" />
          <Item id="students" label="Students" />
          <Item id="add" label="Add Student" />
        </nav>
      </aside>
    );
  }