import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Topics from "./pages/Topics";
import TopicDetail from "./pages/TopicDetail";
import Quiz from "./pages/Quiz";
import DoubtSolver from "./pages/DoubtSolver";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="topics" element={<Topics />} />
          <Route path="topics/:id" element={<TopicDetail />} />
          <Route path="quiz" element={<Quiz />} />
          <Route path="doubt-solver" element={<DoubtSolver />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
