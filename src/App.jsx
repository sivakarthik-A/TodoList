import { useEffect, useMemo, useState } from 'react'
import './App.css'
import Header from './components/Header'
import StatsCard from './components/StatsCard'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import { initialTasks } from './data/initialTasks'

const STORAGE_KEY = 'daily-focus-tasks'

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : initialTasks
    } catch {
      return initialTasks
    }
  })
  const [draft, setDraft] = useState('')
  const [category, setCategory] = useState('Personal')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const stats = useMemo(() => {
    const completed = tasks.filter((task) => task.done).length

    return {
      total: tasks.length,
      completed,
      pending: tasks.length - completed,
    }
  }, [tasks])

  const filteredTasks = useMemo(() => {
    if (filter === 'done') return tasks.filter((task) => task.done)
    if (filter === 'pending') return tasks.filter((task) => !task.done)
    return tasks
  }, [filter, tasks])

  const addTask = (event) => {
    event.preventDefault()
    const title = draft.trim()

    if (!title) return

    setTasks((currentTasks) => [
      ...currentTasks,
      {
        id: Date.now(),
        title,
        category,
        done: false,
        createdAt: new Date().toISOString(),
      },
    ])

    setDraft('')
    setCategory('Personal')
  }

  const toggleTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    )
  }

  const deleteTask = (id) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }

  const clearCompleted = () => {
    setTasks((currentTasks) => currentTasks.filter((task) => !task.done))
  }

  return (
    <div className="app-shell">
      <Header taskCount={stats.total} completedCount={stats.completed} />

      <main className="dashboard">
        <section className="panel main-panel">
          <TaskForm
            draft={draft}
            setDraft={setDraft}
            category={category}
            setCategory={setCategory}
            onSubmit={addTask}
          />

          <div className="toolbar">
            <div className="filter-row" role="tablist" aria-label="Task filters">
              <button
                type="button"
                className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
                onClick={() => setFilter('all')}
              >
                All
              </button>
              <button
                type="button"
                className={filter === 'pending' ? 'filter-btn active' : 'filter-btn'}
                onClick={() => setFilter('pending')}
              >
                Pending
              </button>
              <button
                type="button"
                className={filter === 'done' ? 'filter-btn active' : 'filter-btn'}
                onClick={() => setFilter('done')}
              >
                Completed
              </button>
            </div>
            <button type="button" className="ghost-btn" onClick={clearCompleted}>
              Clear done
            </button>
          </div>

          <TaskList
            tasks={filteredTasks}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
          />
        </section>

        <aside className="panel sidebar">
          <div className="stats-grid">
            <StatsCard label="Total" value={stats.total} accent="accent-blue" />
            <StatsCard label="Pending" value={stats.pending} accent="accent-amber" />
            <StatsCard label="Completed" value={stats.completed} accent="accent-green" />
          </div>

          <div className="tips-card">
            <h2>Productivity tip</h2>
            <p>
              Start with your top three priorities, then break large tasks into
              smaller, finishable steps.
            </p>
          </div>
        </aside>
      </main>
    </div>
  )
}

export default App
