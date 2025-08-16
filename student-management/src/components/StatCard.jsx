export default function StatCard({ title, value, hint }) {
    return (
      <div className="card p-5">
        <p className="text-sm text-gray-500">{title}</p>
        <p className="mt-2 text-3xl font-semibold">{value}</p>
        {hint ? <p className="mt-1 text-xs text-gray-400">{hint}</p> : null}
      </div>
    );
  }