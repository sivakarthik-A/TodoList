const TaskList = ({ tasks, toggleTask, deleteTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>No tasks in this view yet.</p>
        <span>Create a new task to get started.</span>
      </div>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li className={`task-item ${task.done ? 'done' : ''}`} key={task.id}>
          <label className="task-main">
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
            />
            <span className="task-text">{task.title}</span>
          </label>
          <div className="task-meta">
            <span className="category-badge">{task.category}</span>
            <button className="ghost-btn" type="button" onClick={() => deleteTask(task.id)}>
              Remove
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default TaskList
