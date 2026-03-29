import { Link, Outlet, useLocation } from "react-router-dom";
import { LayoutDashboard, BookOpen, PenTool, BrainCircuit } from "lucide-react";

export default function Layout() {
  const location = useLocation();

  const navItems = [
    { name: "डॅशबोर्ड (Dashboard)", path: "/", icon: LayoutDashboard },
    { name: "विषय (Topics)", path: "/topics", icon: BookOpen },
    { name: "सराव परीक्षा (Mock Tests)", path: "/quiz", icon: PenTool },
    { name: "AI मार्गदर्शक (Doubt Solver)", path: "/doubt-solver", icon: BrainCircuit },
  ];

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col">
        <div className="p-6 border-b border-slate-200">
          <h1 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
            <BrainCircuit className="w-8 h-8" />
            MPSC Math Pro
          </h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-700 font-medium"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
            <BrainCircuit className="w-6 h-6" />
            MPSC Math Pro
          </h1>
        </header>
        
        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </div>
        
        {/* Mobile Navigation */}
        <nav className="md:hidden bg-white border-t border-slate-200 flex justify-around p-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center p-2 rounded-lg ${
                  isActive ? "text-blue-600" : "text-slate-500"
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-[10px] mt-1">{item.name.split(" ")[0]}</span>
              </Link>
            );
          })}
        </nav>
      </main>
    </div>
  );
}
