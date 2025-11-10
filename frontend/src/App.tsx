import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import RoutesPage from "./pages/Routes";
import ComparePage from "./pages/Compare";
import BankingPage from "./pages/Banking";
import PoolingPage from "./pages/Pooling";

export default function App() {
  return (
    <BrowserRouter>
      <div className="p-6">
        <nav className="flex gap-6 mb-6 text-lg font-semibold">
          {["Routes", "Compare", "Banking", "Pooling"].map(tab => (
            <NavLink
              key={tab}
              to={`/${tab.toLowerCase()}`}
              className={({ isActive }) =>
                isActive ? "text-blue-600 underline" : "text-gray-700"
              }
            >
              {tab}
            </NavLink>
          ))}
        </nav>

        <Routes>
          <Route path="/routes" element={<RoutesPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/banking" element={<BankingPage />} />
          <Route path="/pooling" element={<PoolingPage />} />
          <Route path="*" element={<RoutesPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
