// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
// import { Shield, Bell, Moon, Sun, Camera, BarChart3, Settings, Home } from "lucide-react";
// import { Button } from "./components/ui/button";
// import { motion } from "framer-motion";
// import Dashboard from "./pages/Dashboard";
// import MultiCamera from "./pages/MultiCamera";
// import Analytics from "./pages/Analytics";
// import AdminSettings from "./pages/AdminSettings";

// function Navigation({ darkMode, setDarkMode }) {
//   const location = useLocation();

//   const navItems = [
//     { path: "/", label: "Dashboard", icon: Home },
//     { path: "/cameras", label: "Multi-Camera", icon: Camera },
//     { path: "/analytics", label: "Analytics", icon: BarChart3 },
//     { path: "/settings", label: "Settings", icon: Settings },
//   ];

//   return (
//     <header
//       className={`border-b shadow-sm ${
//         darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
//       } px-6 py-3 w-full`}
//     >
//       <div className="flex items-center justify-between w-full">
//         {/* Logo + Nav */}
//         <div className="flex items-center space-x-8">
//           {/* Logo */}
//           <div className="flex items-center space-x-2">
//             <div className="p-2 bg-red-500 rounded-xl shadow-sm">
//               <Shield className="w-5 h-5 text-white" />
//             </div>
//             <h1
//               className={`text-xl font-semibold tracking-tight ${
//                 darkMode ? "text-white" : "text-gray-900"
//               }`}
//             >
//               WeaponGuard
//             </h1>
//           </div>

//           {/* Navigation */}
//           <nav className="flex items-center space-x-1">
//             {navItems.map((item) => {
//               const Icon = item.icon;
//               const isActive = location.pathname === item.path;
//               return (
//                 <Link
//                   key={item.path}
//                   to={item.path}
//                   className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
//                     isActive
//                       ? "bg-red-500 text-white shadow-sm"
//                       : darkMode
//                       ? "text-gray-300 hover:bg-gray-800 hover:text-white"
//                       : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
//                   }`}
//                 >
//                   <Icon className="w-4 h-4" />
//                   <span>{item.label}</span>
//                 </Link>
//               );
//             })}
//           </nav>
//         </div>

//         {/* Actions */}
//         <div className="flex items-center space-x-3">
//           {/* Dark mode toggle */}
//           {/* ... keep same */}
//         </div>
//       </div>
//     </header>
//   );
// }

// function App() {
//   const [darkMode, setDarkMode] = useState(false);

//   return (
//     <div
//       className={
//         darkMode
//           ? "bg-gray-950 text-white min-h-screen"
//           : "bg-gray-50 text-gray-900 min-h-screen"
//       }
//     >
//       <Router>
//         <Navigation darkMode={darkMode} setDarkMode={setDarkMode} />
//         <main className="p-1 w-full">
//           <Routes>
//             <Route path="/" element={<Dashboard />} />
//             <Route path="/cameras" element={<MultiCamera />} />
//             <Route path="/analytics" element={<Analytics />} />
//             <Route path="/settings" element={<AdminSettings />} />
//           </Routes>
//         </main>
//       </Router>
//     </div>
//   );
// }

// export default App;

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import MultiCamera from './pages/MultiCamera';
import Analytics from './pages/Analytics';
import AdminSettings from './pages/AdminSettings';
import HistoryPage from './pages/HistoryPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="cameras" element={<MultiCamera />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="history" element={<HistoryPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

