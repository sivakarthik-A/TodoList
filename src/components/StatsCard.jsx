const StatsCard = ({ label, value, accent }) => {
  return (
    <div className={`stats-card ${accent}`}>
      <p>{label}</p>
      <strong>{value}</strong>
    </div>
  )
}

export default StatsCard
