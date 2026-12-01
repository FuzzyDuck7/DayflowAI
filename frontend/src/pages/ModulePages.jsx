
import { useState } from "react";
import {
  CheckCircle2,
  CalendarDays,
  Wallet,
  Brain,
  Lightbulb,
  Bot,
  Send,
  Plus,
  Sparkles,
} from "lucide-react";

function ModulePage({ title, description, icon: Icon, items, action }) {
  return (
    <div className="space-y-7">

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-emerald-50 p-4 text-emerald-700">
            <Icon size={28} />
          </div>

          <div>
            <h1 className="text-3xl font-bold">{title}</h1>
            <p className="mt-2 text-sm text-slate-500">
              {description}
            </p>
          </div>
        </div>

        {action && (
          <button className="flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800">
            <Plus size={18} />
            {action}
          </button>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="mb-5 font-bold">Your {title}</h2>

        <div className="space-y-3">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-xl bg-slate-50 p-4"
            >
              <CheckCircle2 className="shrink-0 text-emerald-600" size={20} />
              <span className="text-sm text-slate-700">{item}</span>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-slate-400">
          Sample information — real records will be connected in a later phase.
        </p>
      </div>

    </div>
  );
}

export function TasksPage() {
  return (
    <ModulePage
      title="My Tasks"
      description="Organize, prioritize and manage your daily tasks."
      icon={CheckCircle2}
      action="Add Task"
      items={[
        "Complete project documentation",
        "Review weekly study schedule",
        "Organize monthly expenses",
        "Prepare tomorrow's priorities",
      ]}
    />
  );
}

export function CalendarPage() {
  return (
    <ModulePage
      title="Calendar"
      description="Keep track of your events and important commitments."
      icon={CalendarDays}
      action="Add Event"
      items={[
        "10:00 AM — Project planning",
        "12:30 PM — Study session",
        "03:00 PM — Personal appointment",
        "06:00 PM — Weekly review",
      ]}
    />
  );
}

export function ExpensesPage() {
  return (
    <ModulePage
      title="My Expenses"
      description="Understand your income, spending and monthly budget."
      icon={Wallet}
      action="Add Transaction"
      items={[
        "Food — ₹1,500",
        "Transportation — ₹850",
        "Education — ₹2,000",
        "Other expenses — ₹1,100",
      ]}
    />
  );
}

export function MemoriesPage() {
  return (
    <ModulePage
      title="My Memories"
      description="Your preferences, goals and useful personal context."
      icon={Brain}
      action="Add Memory"
      items={[
        "Personal goals and priorities",
        "Preferred daily schedule",
        "Important recurring commitments",
        "Useful preferences",
      ]}
    />
  );
}

export function InsightsPage() {
  return (
    <ModulePage
      title="Insights"
      description="Understand your productivity and financial patterns."
      icon={Lightbulb}
      items={[
        "Task completion overview",
        "Weekly productivity summary",
        "Monthly spending overview",
        "Personal improvement suggestions",
      ]}
    />
  );
}

export function AssistantPage() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm your DAYFLOW AI assistant. What would you like to organize today?",
    },
  ]);

  function sendMessage(e) {
    e.preventDefault();

    if (!message.trim()) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", text: message.trim() },
    ]);

    setMessage("");
  }

  return (
    <div className="space-y-6">

      <div className="flex items-center gap-4">
        <div className="rounded-2xl bg-emerald-50 p-4 text-emerald-700">
          <Bot size={28} />
        </div>

        <div>
          <h1 className="text-3xl font-bold">AI Assistant</h1>
          <p className="mt-2 text-sm text-slate-500">
            Your personal life-management companion.
          </p>
        </div>
      </div>

      <div className="flex min-h-[520px] flex-col rounded-2xl border border-slate-200 bg-white">

        <div className="flex items-center gap-3 border-b border-slate-100 p-5">
          <div className="rounded-xl bg-emerald-100 p-2 text-emerald-700">
            <Sparkles size={20} />
          </div>

          <div>
            <p className="font-semibold">DAYFLOW Assistant</p>
            <p className="text-xs text-slate-400">
              Interface preview · AI integration coming later
            </p>
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.map((item, index) => (
            <div
              key={index}
              className={`flex ${
                item.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                  item.role === "user"
                    ? "bg-emerald-700 text-white"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                {item.text}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={sendMessage}
          className="flex gap-3 border-t border-slate-100 p-4"
        >
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask DAYFLOW anything..."
            className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-600"
          />

          <button
            type="submit"
            aria-label="Send message"
            className="rounded-xl bg-emerald-700 px-4 text-white hover:bg-emerald-800"
          >
            <Send size={19} />
          </button>
        </form>

      </div>
    </div>
  );
}
