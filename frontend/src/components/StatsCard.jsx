const StatsCard = ({ title, value, icon, color }) => {
  return (
    <div className="bg-f1-dark rounded-lg p-4 border border-f1-gray">
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl">{icon}</span>
        <span className={`text-xs font-f1 ${color}`}>LIVE</span>
      </div>
      <h3 className="text-gray-400 text-sm mb-1">{title}</h3>
      <p className={`text-2xl font-f1 font-bold ${color}`}>{value}</p>
    </div>
  )
}

export default StatsCard

