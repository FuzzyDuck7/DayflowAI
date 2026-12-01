import { Routes, Route } from "react-router-dom";
import DashboardLayout from "./components/DashboardLayout";
import Dashboard from "./pages/Dashboard";

import {
  TasksPage,
  CalendarPage,
  ExpensesPage,
  AssistantPage,
  MemoriesPage,
  InsightsPage,
} from "./pages/ModulePages";

function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/expenses" element={<ExpensesPage />} />
        <Route path="/assistant" element={<AssistantPage />} />
        <Route path="/memories" element={<MemoriesPage />} />
        <Route path="/insights" element={<InsightsPage />} />
      </Route>
    </Routes>
  );
}

export default App;