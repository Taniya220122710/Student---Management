import { useMemo, useState } from "react";

export default function StudentList({ students }) {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = q
      ? students.filter((s) =>
          [s.name, s.email, s.course, s.status]
            .join(" ")
            .toLowerCase()
            .includes(q)
        )
      : students;

    const sorted = [...base].sort((a, b) => {
      const A = (a[sortBy] ?? "").toString().toLowerCase();
      const B = (b[sortBy] ?? "").toString().toLowerCase();
      if (A < B) return -1;
      if (A > B) return 1;
      return 0;
    });

    return sorted;
  }, [students, query, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const start = (page - 1) * pageSize;
  const slice = filtered.slice(start, start + pageSize);

  const go = (n) => setPage((p) => Math.min(Math.max(1, p + n), totalPages));

  return (
    <div className="card p-4">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-4">
        <h2 className="text-xl font-semibold">Students</h2>
        <div className="flex gap-2 w-full sm:w-auto">
          <input
            className="input"
            placeholder="Search name, email, course, status"
            value={query}
            onChange={(e) => { setPage(1); setQuery(e.target.value); }}
          />
          <select className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="name">Sort: Name</option>
            <option value="course">Sort: Course</option>
            <option value="status">Sort: Status</option>
            <option value="email">Sort: Email</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th className="th">ID</th>
              <th className="th">Name</th>
              <th className="th">Email</th>
              <th className="th">Course</th>
              <th className="th">Status</th>
            </tr>
          </thead>
          <tbody>
            {slice.map((s) => (
              <tr key={s.studentId} className="hover:bg-gray-50">
                <td className="td">{s.studentId}</td>
                <td className="td font-medium">{s.name}</td>
                <td className="td">{s.email}</td>
                <td className="td">{s.course}</td>
                <td className="td">
                  <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${
                    s.status === "Active" ? "bg-green-100 text-green-700" : "bg-rose-100 text-rose-700"
                  }`}>
                    {s.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Showing {slice.length} of {filtered.length}
        </p>
        <div className="flex gap-2">
          <button className="btn border" onClick={() => go(-1)} disabled={page === 1}>Prev</button>
          <span className="px-2 py-1">{page} / {totalPages}</span>
          <button className="btn border" onClick={() => go(1)} disabled={page === totalPages}>Next</button>
        </div>
      </div>
    </div>
  );
}