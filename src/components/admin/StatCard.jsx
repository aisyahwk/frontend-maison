function StatCard({
  title,
  value,
  icon,
  change
}) {
  return (
    <div className="bg-white rounded-[28px] p-6 shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-400 text-sm">{title}</p>
            <h2 className="text-3xl font-semibold mt-2 text-slate-800">{value}</h2>
        </div>

        <div className="w-14 h-14 rounded-2xl bg-[#EEF3F7] flex items-center justify-center text-2xl">{icon}</div>
      </div>

      <p className="text-green-600 text-sm mt-4">{change}</p>
    </div>
  );
}

export default StatCard;