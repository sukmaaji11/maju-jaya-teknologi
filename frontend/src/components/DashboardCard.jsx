export default function DashboardCard({ title, value }) {
  return (
    <div className="bg-white rounded-xl border shadow-sm p-6">
      <p className="text-sm text-slate-500">{title}</p>
      <h2 className="text-3xl font-bold mt-2">{value}</h2>
    </div>
  );
}
