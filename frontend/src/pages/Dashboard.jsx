
import { useState } from "react";
import useSavedState from "../hooks/useSavedState";
import { useAuth } from "../context/useAuth";

import {
  CheckCircle2,
  Circle,
  CalendarDays,
  Wallet,
  TrendingUp,
  TrendingDown,
  Plus,
  ArrowRight,
  Sparkles,
  MoreHorizontal,
  Target,
  X,
} from "lucide-react";

const initialTasks = [
  {
    id: 1,
    title: "Complete project documentation",
    category: "Work",
    time: "10:00 AM",
    priority: "High",
    completed: false,
  },
  {
    id: 2,
    title: "Review weekly study schedule",
    category: "Personal",
    time: "12:30 PM",
    priority: "Medium",
    completed: false,
  },
  {
    id: 3,
    title: "Organize monthly expenses",
    category: "Finance",
    time: "02:00 PM",
    priority: "Low",
    completed: true,
  },
  {
    id: 4,
    title: "Prepare tomorrow's priorities",
    category: "Personal",
    time: "04:30 PM",
    priority: "Medium",
    completed: false,
  },
];

const weeklyData = [
  { day: "Mon", value: 45 },
  { day: "Tue", value: 72 },
  { day: "Wed", value: 55 },
  { day: "Thu", value: 88 },
  { day: "Fri", value: 65 },
  { day: "Sat", value: 95 },
  { day: "Sun", value: 40 },
];

const initialEvents = [
  {
    id: 1,
    title: "Project planning",
    time: "10:00 AM",
    type: "Work",
  },
  {
    id: 2,
    title: "Study session",
    time: "12:30 PM",
    type: "Personal",
  },
  {
    id: 3,
    title: "Weekly review",
    time: "04:00 PM",
    type: "Planning",
  },
];

export default function Dashboard() {
  const { user } = useAuth();
  const taskKey = `dayflow_tasks_${user?.id || "guest"}`;
  const [tasks, setTasks] = useSavedState(taskKey, initialTasks);
  const [events] = useState(initialEvents);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [newTask, setNewTask] = useState("");

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const completionRate = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  function toggleTask(id) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function addTask(e) {
    e.preventDefault();

    if (!newTask.trim()) return;

    setTasks((previous) => [
      ...previous,
      {
        id: Date.now(),
        title: newTask.trim(),
        category: "Personal",
        time: "Not scheduled",
        priority: "Medium",
        completed: false,
      },
    ]);

    setNewTask("");
    setShowTaskForm(false);
  }

  const stats = [
    {
      title: "Total Tasks",
      value: tasks.length,
      change: "Your task list",
      icon: CheckCircle2,
      color: "green",
    },
    {
      title: "Completed",
      value: completedTasks,
      change: `${completionRate}% completion`,
      icon: Target,
      color: "blue",
    },
    {
      title: "Upcoming Events",
      value: events.length,
      change: "Scheduled events",
      icon: CalendarDays,
      color: "purple",
    },
    {
      title: "Monthly Expenses",
      value: "₹8,450",
      change: "Sample spending data",
      icon: Wallet,
      color: "orange",
    },
  ];

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="dashboard">

      {/* Welcome section */}
      <section className="welcome-section">

        <div>
          <div className="eyebrow">
            <Sparkles size={15} />
            YOUR PERSONAL DASHBOARD
          </div>

          <h1>Good day! <span>Welcome back.</span></h1>

          <p>
            Here's your overview. Let's make today productive.
          </p>

          <div className="welcome-date">
            <CalendarDays size={15} />
            {today}
          </div>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowTaskForm(true)}
        >
          <Plus size={18} />
          Add new task
        </button>

      </section>

      {/* Add task form */}
      {showTaskForm && (
        <div className="task-form-card">
          <form onSubmit={addTask}>
            <div className="form-heading">
              <h3>Create a new task</h3>

              <button
                type="button"
                onClick={() => setShowTaskForm(false)}
                className="icon-button"
              >
                <X size={19} />
              </button>
            </div>

            <div className="form-row">
              <input
                autoFocus
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="What do you need to do?"
              />

              <button className="primary-button" type="submit">
                Add task
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Stats */}
      <section className="stats-grid">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-top">
                <span>{stat.title}</span>

                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={21} />
                </div>
              </div>

              <h2>{stat.value}</h2>

              <p>{stat.change}</p>
            </div>
          );
        })}

      </section>

      {/* Main grid */}
      <section className="dashboard-grid">

        {/* Tasks */}
        <div className="panel tasks-panel">

          <div className="panel-header">
            <div>
              <h2>Today's tasks</h2>
              <p>Stay focused on your priorities</p>
            </div>

            <button
              className="text-button"
              onClick={() => setShowTaskForm(true)}
            >
              <Plus size={16} />
              Add task
            </button>
          </div>

          <div className="task-progress">
            <div className="progress-label">
              <span>Daily progress</span>
              <strong>{completionRate}%</strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>

          <div className="task-list">

            {tasks.map((task) => (
              <div
                className={`task-item ${task.completed ? "task-done" : ""}`}
                key={task.id}
              >
                <button
                  className="task-check"
                  onClick={() => toggleTask(task.id)}
                  aria-label={`Toggle ${task.title}`}
                >
                  {task.completed ? (
                    <CheckCircle2 size={21} />
                  ) : (
                    <Circle size={21} />
                  )}
                </button>

                <div className="task-details">
                  <h3>{task.title}</h3>

                  <div className="task-meta">
                    <span>{task.category}</span>
                    <span className="meta-dot">•</span>
                    <span>{task.time}</span>
                  </div>
                </div>

                <span className={`priority priority-${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>
              </div>
            ))}

            {tasks.length === 0 && (
              <p className="empty-state">
                No tasks yet. Add your first task!
              </p>
            )}

          </div>

          <div className="panel-footer">
            <span>{completedTasks} of {tasks.length} tasks completed</span>
            <ArrowRight size={17} />
          </div>

        </div>

        {/* Weekly activity */}
        <div className="panel activity-panel">

          <div className="panel-header">
            <div>
              <h2>Weekly activity</h2>
              <p>Your productivity overview</p>
            </div>

            <button className="icon-button">
              <MoreHorizontal size={21} />
            </button>
          </div>

          <div className="activity-summary">
            <div>
              <h3>72%</h3>
              <span>Sample productivity score</span>
            </div>

            <div className="activity-change">
              <TrendingUp size={16} />
              This week
            </div>
          </div>

          <div className="chart">
            {weeklyData.map((item) => (
              <div className="chart-column" key={item.day}>
                <div className="chart-bar-wrap">
                  <div
                    className={`chart-bar ${item.day === "Sat" ? "chart-highlight" : ""}`}
                    style={{ height: `${item.value}%` }}
                    title={`${item.value}%`}
                  />
                </div>

                <span>{item.day}</span>
              </div>
            ))}
          </div>

          <div className="chart-caption">
            <span><span className="legend-dot" /> Activity level</span>
            <span>Illustrative data</span>
          </div>

        </div>

        {/* Upcoming schedule */}
        <div className="panel schedule-panel">

          <div className="panel-header">
            <div>
              <h2>Upcoming schedule</h2>
              <p>What's coming up next</p>
            </div>

            <CalendarDays className="panel-heading-icon" size={21} />
          </div>

          <div className="schedule-list">
            {events.map((event) => (
              <div className="schedule-item" key={event.id}>
                <div className="schedule-time">
                  {event.time}
                </div>

                <div className="schedule-indicator" />

                <div className="schedule-details">
                  <h3>{event.title}</h3>
                  <span>{event.type}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="panel-footer">
            <span>Sample schedule</span>
            <ArrowRight size={17} />
          </div>

        </div>

        {/* Expenses */}
        <div className="panel expenses-panel">

          <div className="panel-header">
            <div>
              <h2>Expense overview</h2>
              <p>Your monthly spending</p>
            </div>

            <div className="stat-icon orange">
              <Wallet size={20} />
            </div>
          </div>

          <div className="expense-total">
            ₹8,450
          </div>

          <div className="expense-description">
            <TrendingDown size={15} />
            Sample monthly expense figure
          </div>

          <div className="budget-track">
            <div className="budget-fill" />
          </div>

          <div className="budget-labels">
            <span>Illustrative budget</span>
            <strong>₹10,000</strong>
          </div>

          <div className="expense-note">
            Your real transactions and budgets will be connected in a later phase.
          </div>

        </div>

      </section>

      {/* AI banner */}
      <section className="ai-banner">

        <div className="ai-banner-content">
          <div className="ai-banner-label">
            <Sparkles size={17} />
            MEET YOUR AI COMPANION
          </div>

          <h2>A smarter way to organize your life.</h2>

          <p>
            Bring your tasks, schedules and goals together.
            DAYFLOW AI is being built to help you make every day count.
          </p>

          <div className="ai-coming">
            <span className="ai-status-dot" />
            AI integration coming in a later phase
          </div>
        </div>

        <div className="ai-art">
          <Sparkles size={62} strokeWidth={1.2} />
        </div>

      </section>

      <footer className="dashboard-footer">
        <span>DAYFLOW AI</span>
        <span>Designed to help you focus on what matters.</span>
      </footer>

    </div>
  );
}
