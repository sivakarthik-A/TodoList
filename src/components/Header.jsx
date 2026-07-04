const Header = ({ taskCount, completedCount }) => {
  const today = new Date().toLocaleDateString('en', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <header className="hero-card">
      <div>
        <p className="eyebrow">Daily Focus Planner</p>
        <h1>Plan your day like a pro.</h1>
        <p className="hero-copy">
          Capture priorities, organize your tasks, and keep your day moving with
          clarity.
        </p>
      </div>
      <div className="hero-metrics" aria-label="Daily task summary">
        <div>
          <span className="metric-value">{taskCount}</span>
          <span className="metric-label">Tasks</span>
        </div>
        <div>
          <span className="metric-value">{completedCount}</span>
          <span className="metric-label">Done</span>
        </div>
      </div>
      <p className="date-pill">Today · {today}</p>
    </header>
  )
}

export default Header
