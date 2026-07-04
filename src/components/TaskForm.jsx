const TaskForm = ({ draft, setDraft, category, setCategory, onSubmit }) => {
  return (
    <form className="task-form" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="task-title">
        Add a task
      </label>
      <input
        id="task-title"
        className="task-input"
        type="text"
        placeholder="Add a task for today"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
      />
      <select
        className="task-select"
        value={category}
        onChange={(event) => setCategory(event.target.value)}
      >
        <option value="Personal">Personal</option>
        <option value="Work">Work</option>
        <option value="Study">Study</option>
        <option value="Wellness">Wellness</option>
      </select>
      <button className="primary-btn" type="submit">
        Add Task
      </button>
    </form>
  )
}

export default TaskForm
