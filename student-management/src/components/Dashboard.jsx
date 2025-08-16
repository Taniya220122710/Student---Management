import StatCard from "./StatCard";

export default function Dashboard({ students }) {
  const total = students.length;
  const active = students.filter(s => s.status === "Active").length;
  const inactive = total - active;
  const last = students[students.length - 1];

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard title="Total Students" value={total} />
      <StatCard title="Active" value={active} />
      <StatCard title="Inactive" value={inactive} />
      <StatCard title="Last Added" value={last ? last.name : "—"} hint={last ? last.course : ""} />
    </div>
  );
}