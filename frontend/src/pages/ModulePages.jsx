
import { useMemo, useState } from "react";
import useSavedState from "../hooks/useSavedState";
import { useAuth } from "../context/useAuth";

import {
  CheckCircle2,
  Circle,
  CalendarDays,
  Wallet,
  Brain,
  Lightbulb,
  Bot,
  Plus,
  Send,
  Trash2,
  Sparkles,
  IndianRupee,
  Target,
  X,
} from "lucide-react";

// --------------------------------------------------
// SHARED COMPONENTS
// --------------------------------------------------

function ModuleHeader({ title, description, icon: Icon, action }) {
  return (
    <div className="module-heading-row">
      <div className="module-heading">
        <div className="module-icon">
          <Icon size={25} />
        </div>

        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>

      {action}
    </div>
  );
}

function ModulePanel({ children }) {
  return <div className="module-panel">{children}</div>;
}

function EmptyState({ message }) {
  return <div className="module-empty">{message}</div>;
}

function AddButton({ children = "Add New", onClick }) {
  return (
    <button className="primary-button" onClick={onClick}>
      <Plus size={17} />
      {children}
    </button>
  );
}

function DeleteButton({ onClick, label = "Delete" }) {
  return (
    <button
      className="module-delete"
      onClick={onClick}
      aria-label={label}
      title={label}
    >
      <Trash2 size={17} />
    </button>
  );
}

// --------------------------------------------------
// 1. TASK MANAGEMENT
// --------------------------------------------------

export function TasksPage() {
  const { user } = useAuth();
  const [tasks, setTasks] = useSavedState(
    `dayflow_tasks_${user?.id || "guest"}`,
    [
      {
        id: 1,
        title: "Complete project documentation",
        priority: "High",
        category: "Work",
        completed: false,
      },
      {
        id: 2,
        title: "Review weekly study schedule",
        priority: "Medium",
        category: "Personal",
        completed: true,
      },
    ]
  );

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Personal");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed") return task.completed;
    if (filter === "Pending") return !task.completed;
    return true;
  });

  function addTask(e) {
    e.preventDefault();

    if (!title.trim()) return;

    setTasks((old) => [
      {
        id: Date.now(),
        title: title.trim(),
        category,
        priority,
        completed: false,
      },
      ...old,
    ]);

    setTitle("");
    setShowForm(false);
  }

  function toggleTask(id) {
    setTasks((old) =>
      old.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((old) => old.filter((task) => task.id !== id));
  }

  return (
    <div className="module-page">

      <ModuleHeader
        title="My Tasks"
        description="Organize your work and accomplish your goals."
        icon={CheckCircle2}
        action={
          <AddButton onClick={() => setShowForm(!showForm)}>
            Add Task
          </AddButton>
        }
      />

      <div className="module-stats">
        <div className="module-stat">
          <span>Total Tasks</span>
          <strong>{tasks.length}</strong>
        </div>

        <div className="module-stat">
          <span>Completed</span>
          <strong>{tasks.filter((t) => t.completed).length}</strong>
        </div>

        <div className="module-stat">
          <span>Pending</span>
          <strong>{tasks.filter((t) => !t.completed).length}</strong>
        </div>
      </div>

      {showForm && (
        <ModulePanel>
          <div className="module-form-heading">
            <h3>Create a task</h3>
            <button className="icon-button" onClick={() => setShowForm(false)}>
              <X size={19} />
            </button>
          </div>

          <form className="module-form" onSubmit={addTask}>
            <input
              required
              placeholder="Enter task name..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Personal</option>
              <option>Work</option>
              <option>Study</option>
              <option>Finance</option>
            </select>

            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <button className="primary-button" type="submit">
              Save Task
            </button>
          </form>
        </ModulePanel>
      )}

      <ModulePanel>
        <div className="module-panel-heading">
          <h2>Your task list</h2>

          <select
            className="filter-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>Pending</option>
            <option>Completed</option>
          </select>
        </div>

        {filteredTasks.length === 0 ? (
          <EmptyState message="No tasks found. Add a new task to get started." />
        ) : (
          filteredTasks.map((task) => (
            <div className="module-item" key={task.id}>
              <button
                className="task-check"
                onClick={() => toggleTask(task.id)}
              >
                {task.completed ? (
                  <CheckCircle2 color="#34865a" />
                ) : (
                  <Circle />
                )}
              </button>

              <div className="module-item-content">
                <strong className={task.completed ? "completed-text" : ""}>
                  {task.title}
                </strong>

                <span>
                  {task.category} · {task.priority} Priority
                </span>
              </div>

              <DeleteButton onClick={() => deleteTask(task.id)} />
            </div>
          ))
        )}
      </ModulePanel>
    </div>
  );
}

// --------------------------------------------------
// 2. CALENDAR
// --------------------------------------------------

export function CalendarPage() {
  const { user } = useAuth();
  const [events, setEvents] = useSavedState(
    `dayflow_events_${user?.id || "guest"}`,
    [
      {
        id: 1,
        title: "Project planning",
        date: new Date().toISOString().slice(0, 10),
        time: "10:00",
        category: "Work",
      },
    ]
  );

  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState("10:00");
  const [category, setCategory] = useState("Personal");

  function addEvent(e) {
    e.preventDefault();

    setEvents((old) => [
      ...old,
      { id: Date.now(), title: title.trim(), date, time, category },
    ]);

    setTitle("");
    setShowForm(false);
  }

  const sortedEvents = [...events].sort(
    (a, b) =>
      (a.date + a.time).localeCompare(b.date + b.time)
  );

  return (
    <div className="module-page">

      <ModuleHeader
        title="Calendar"
        description="Plan your schedule and never miss an important event."
        icon={CalendarDays}
        action={
          <AddButton onClick={() => setShowForm(!showForm)}>
            Add Event
          </AddButton>
        }
      />

      <div className="module-stats">
        <div className="module-stat">
          <span>Total Events</span>
          <strong>{events.length}</strong>
        </div>

        <div className="module-stat">
          <span>Today's Events</span>
          <strong>
            {events.filter((e) => e.date === new Date().toISOString().slice(0, 10)).length}
          </strong>
        </div>

        <div className="module-stat">
          <span>Upcoming</span>
          <strong>
            {events.filter((e) => e.date >= new Date().toISOString().slice(0, 10)).length}
          </strong>
        </div>
      </div>

      {showForm && (
        <ModulePanel>
          <div className="module-form-heading">
            <h3>Create an event</h3>
            <button className="icon-button" onClick={() => setShowForm(false)}>
              <X size={19} />
            </button>
          </div>

          <form className="module-form" onSubmit={addEvent}>
            <input
              required
              placeholder="Event title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <input
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Personal</option>
              <option>Work</option>
              <option>Study</option>
              <option>Other</option>
            </select>

            <button className="primary-button" type="submit">
              Save Event
            </button>
          </form>
        </ModulePanel>
      )}

      <ModulePanel>
        <div className="module-panel-heading">
          <h2>All scheduled events</h2>
          <CalendarDays color="#267b50" />
        </div>

        {sortedEvents.length === 0 ? (
          <EmptyState message="No events scheduled. Add your first event!" />
        ) : (
          sortedEvents.map((event) => (
            <div className="module-item" key={event.id}>
              <div className="event-date-icon">
                <CalendarDays size={20} />
              </div>

              <div className="module-item-content">
                <strong>{event.title}</strong>
                <span>
                  {event.date} · {event.time} · {event.category}
                </span>
              </div>

              <DeleteButton
                onClick={() =>
                  setEvents((old) => old.filter((e) => e.id !== event.id))
                }
              />
            </div>
          ))
        )}
      </ModulePanel>
    </div>
  );
}

// --------------------------------------------------
// 3. EXPENSE MANAGER
// --------------------------------------------------

export function ExpensesPage() {
  const { user } = useAuth();
  const [expenses, setExpenses] = useSavedState(
    `dayflow_expenses_${user?.id || "guest"}`,
    [
      { id: 1, title: "Groceries", amount: 1500, category: "Food", date: new Date().toISOString().slice(0, 10) },
      { id: 2, title: "Transport", amount: 850, category: "Travel", date: new Date().toISOString().slice(0, 10) },
      { id: 3, title: "Books", amount: 2000, category: "Education", date: new Date().toISOString().slice(0, 10) },
    ]
  );

  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  const categoryTotals = useMemo(() => {
    return expenses.reduce((result, expense) => {
      result[expense.category] =
        (result[expense.category] || 0) + Number(expense.amount);
      return result;
    }, {});
  }, [expenses]);

  function addExpense(e) {
    e.preventDefault();

    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) return;

    setExpenses((old) => [
      {
        id: Date.now(),
        title: title.trim(),
        amount: Number(amount),
        category,
        date,
      },
      ...old,
    ]);

    setTitle("");
    setAmount("");
    setShowForm(false);
  }

  return (
    <div className="module-page">

      <ModuleHeader
        title="My Expenses"
        description="Track your spending and understand where your money goes."
        icon={Wallet}
        action={
          <AddButton onClick={() => setShowForm(!showForm)}>
            Add Expense
          </AddButton>
        }
      />

      <div className="expense-total-card">
        <span>Total recorded expenses</span>
        <strong>₹{total.toLocaleString("en-IN")}</strong>
        <small>Based on records currently saved in DAYFLOW AI</small>
      </div>

      <div className="module-stats">
        <div className="module-stat">
          <span>Transactions</span>
          <strong>{expenses.length}</strong>
        </div>

        <div className="module-stat">
          <span>Food spending</span>
          <strong>
            ₹{(categoryTotals.Food || 0).toLocaleString("en-IN")}
          </strong>
        </div>

        <div className="module-stat">
          <span>Education spending</span>
          <strong>
            ₹{(categoryTotals.Education || 0).toLocaleString("en-IN")}
          </strong>
        </div>
      </div>

      {showForm && (
        <ModulePanel>
          <div className="module-form-heading">
            <h3>Add a transaction</h3>
            <button className="icon-button" onClick={() => setShowForm(false)}>
              <X size={19} />
            </button>
          </div>

          <form className="module-form" onSubmit={addExpense}>
            <input
              required
              placeholder="Expense description"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="number"
              required
              min="0.01"
              step="0.01"
              placeholder="Amount in ₹"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Food</option>
              <option>Travel</option>
              <option>Education</option>
              <option>Shopping</option>
              <option>Health</option>
              <option>Other</option>
            </select>

            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <button className="primary-button" type="submit">
              Save Expense
            </button>
          </form>
        </ModulePanel>
      )}

      <ModulePanel>
        <div className="module-panel-heading">
          <h2>Recent transactions</h2>
          <IndianRupee color="#267b50" />
        </div>

        {expenses.length === 0 ? (
          <EmptyState message="No expenses recorded yet." />
        ) : (
          expenses.map((expense) => (
            <div className="module-item" key={expense.id}>
              <div className="event-date-icon">
                <Wallet size={19} />
              </div>

              <div className="module-item-content">
                <strong>{expense.title}</strong>
                <span>{expense.category} · {expense.date}</span>
              </div>

              <strong className="expense-amount">
                ₹{expense.amount.toLocaleString("en-IN")}
              </strong>

              <DeleteButton
                onClick={() =>
                  setExpenses((old) => old.filter((e) => e.id !== expense.id))
                }
              />
            </div>
          ))
        )}
      </ModulePanel>
    </div>
  );
}

// --------------------------------------------------
// 4. MEMORIES
// --------------------------------------------------

export function MemoriesPage() {
  const { user } = useAuth();
  const [memories, setMemories] = useSavedState(
    `dayflow_memories_${user?.id || "guest"}`,
    [
      { id: 1, title: "My personal goals", content: "Work towards my long-term goals.", category: "Goals" },
      { id: 2, title: "Important preferences", content: "Keep my weekly schedule organized.", category: "Preferences" },
    ]
  );

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Notes");
  const [showForm, setShowForm] = useState(false);

  function addMemory(e) {
    e.preventDefault();

    if (!title.trim() || !content.trim()) return;

    setMemories((old) => [
      { id: Date.now(), title: title.trim(), content: content.trim(), category },
      ...old,
    ]);

    setTitle("");
    setContent("");
    setShowForm(false);
  }

  return (
    <div className="module-page">

      <ModuleHeader
        title="My Memories"
        description="Keep useful notes, personal goals and important reminders."
        icon={Brain}
        action={
          <AddButton onClick={() => setShowForm(!showForm)}>
            Add Memory
          </AddButton>
        }
      />

      <div className="module-stats">
        <div className="module-stat">
          <span>Saved memories</span>
          <strong>{memories.length}</strong>
        </div>

        <div className="module-stat">
          <span>Goals</span>
          <strong>{memories.filter((m) => m.category === "Goals").length}</strong>
        </div>

        <div className="module-stat">
          <span>Notes</span>
          <strong>{memories.filter((m) => m.category === "Notes").length}</strong>
        </div>
      </div>

      {showForm && (
        <ModulePanel>
          <div className="module-form-heading">
            <h3>Save a memory</h3>
            <button className="icon-button" onClick={() => setShowForm(false)}>
              <X size={19} />
            </button>
          </div>

          <form className="module-form" onSubmit={addMemory}>
            <input
              required
              placeholder="Memory title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              required
              placeholder="Write your note or reminder..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
            />

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Notes</option>
              <option>Goals</option>
              <option>Preferences</option>
              <option>Reminders</option>
            </select>

            <button className="primary-button" type="submit">
              Save Memory
            </button>
          </form>
        </ModulePanel>
      )}

      <div className="memory-grid">
        {memories.length === 0 ? (
          <ModulePanel>
            <EmptyState message="No memories saved yet." />
          </ModulePanel>
        ) : (
          memories.map((memory) => (
            <div className="memory-card" key={memory.id}>
              <div className="memory-card-top">
                <div className="event-date-icon">
                  <Brain size={19} />
                </div>

                <DeleteButton
                  onClick={() =>
                    setMemories((old) => old.filter((m) => m.id !== memory.id))
                  }
                />
              </div>

              <span className="memory-category">{memory.category}</span>
              <h3>{memory.title}</h3>
              <p>{memory.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// --------------------------------------------------
// 5. INSIGHTS
// --------------------------------------------------

export function InsightsPage() {
  const { user } = useAuth();
  const userScope = user?.id || "guest";
  const [tasks] = useSavedState(`dayflow_tasks_${userScope}`, []);
  const [expenses] = useSavedState(`dayflow_expenses_${userScope}`, []);

  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;

  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  const categories = expenses.reduce((result, expense) => {
    result[expense.category] =
      (result[expense.category] || 0) + Number(expense.amount);
    return result;
  }, {});

  const highestCategory = Object.entries(categories).sort(
    (a, b) => b[1] - a[1]
  )[0];

  const completion = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  return (
    <div className="module-page">

      <ModuleHeader
        title="Insights"
        description="Understand your activity and make informed decisions."
        icon={Lightbulb}
      />

      <div className="insight-highlight">
        <Sparkles size={24} />

        <div>
          <h2>Your personal progress report</h2>
          <p>
            These insights are calculated from your saved DAYFLOW AI records.
          </p>
        </div>
      </div>

      <div className="module-stats">
        <div className="module-stat">
          <span>Task completion</span>
          <strong>{completion}%</strong>
        </div>

        <div className="module-stat">
          <span>Completed tasks</span>
          <strong>{completed}</strong>
        </div>

        <div className="module-stat">
          <span>Pending tasks</span>
          <strong>{pending}</strong>
        </div>

        <div className="module-stat">
          <span>Recorded spending</span>
          <strong>₹{totalExpenses.toLocaleString("en-IN")}</strong>
        </div>
      </div>

      <ModulePanel>
        <div className="module-panel-heading">
          <h2>Productivity overview</h2>
          <Target color="#267b50" />
        </div>

        <div className="insight-progress">
          <div>
            <span>Completed tasks</span>
            <strong>{completed}/{tasks.length}</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${completion}%` }}
            />
          </div>
        </div>

        <div className="insight-row">
          <span>Pending tasks</span>
          <strong>{pending}</strong>
        </div>

        <div className="insight-row">
          <span>Completion rate</span>
          <strong>{completion}%</strong>
        </div>
      </ModulePanel>

      <ModulePanel>
        <div className="module-panel-heading">
          <h2>Spending overview</h2>
          <Wallet color="#267b50" />
        </div>

        <div className="insight-row">
          <span>Total recorded expenses</span>
          <strong>₹{totalExpenses.toLocaleString("en-IN")}</strong>
        </div>

        {highestCategory ? (
          <div className="insight-row">
            <span>Highest spending category</span>
            <strong>{highestCategory[0]}</strong>
          </div>
        ) : (
          <EmptyState message="Add transactions to generate spending insights." />
        )}

        {Object.entries(categories).map(([name, value]) => (
          <div className="category-insight" key={name}>
            <div>
              <span>{name}</span>
              <strong>₹{value.toLocaleString("en-IN")}</strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${totalExpenses ? (value / totalExpenses) * 100 : 0}%`,
                }}
              />
            </div>
          </div>
        ))}
      </ModulePanel>
    </div>
  );
}

// --------------------------------------------------
// 6. AI ASSISTANT
// --------------------------------------------------

export function AssistantPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useSavedState(
    `dayflow_chat_${user?.id || "guest"}`,
    [
      {
        id: 1,
        role: "assistant",
        text: "Hello! Welcome to DAYFLOW AI. I can help you organize your day. Real AI responses will be connected in a later phase.",
      },
    ]
  );

  const [message, setMessage] = useState("");

  function sendMessage(e) {
    e.preventDefault();

    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      text: message.trim(),
    };

    setMessages((old) => [...old, userMessage]);
    setMessage("");
  }

  return (
    <div className="module-page">

      <ModuleHeader
        title="AI Assistant"
        description="Your personal productivity companion."
        icon={Bot}
      />

      <div className="chat-panel">

        <div className="chat-header">
          <div className="chat-avatar">
            <Sparkles size={21} />
          </div>

          <div>
            <strong>DAYFLOW Assistant</strong>
            <span>Interface preview · AI connection coming later</span>
          </div>

          <span className="chat-status">Preview</span>
        </div>

        <div className="chat-messages">
          {messages.map((item) => (
            <div
              key={item.id}
              className={`chat-message ${item.role === "user" ? "chat-user" : "chat-assistant"}`}
            >
              {item.text}
            </div>
          ))}
        </div>

        <form className="chat-input-area" onSubmit={sendMessage}>
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a message..."
          />

          <button
            className="primary-button"
            type="submit"
            aria-label="Send message"
          >
            <Send size={18} />
          </button>
        </form>

      </div>

      <p className="chat-disclaimer">
        This version stores messages locally but does not generate AI answers.
        We'll connect a real AI API through the backend later.
      </p>

    </div>
  );
}
