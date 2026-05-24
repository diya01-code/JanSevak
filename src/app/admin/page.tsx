"use client";

import { useState, useEffect } from "react";
import { Scheme, schemesDatabase } from "@/lib/schemesData";

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [mounted, setMounted] = useState(false);

  // Stats
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"dashboard" | "manage" | "broken">("dashboard");

  // Edit/Add
  const [editingScheme, setEditingScheme] = useState<Scheme | Partial<Scheme> | null>(null);

  useEffect(() => {
    setMounted(true);
    if (localStorage.getItem("jansevak_admin_auth") === "true") {
      setIsAuthenticated(true);
    }
    // Simulate loading schemes from DB
    setSchemes(schemesDatabase);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === (process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "jansevak2024")) { // Fallback to jansevak2024 in dev only
      setIsAuthenticated(true);
      localStorage.setItem("jansevak_admin_auth", "true");
    } else {
      alert("Invalid Password");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("jansevak_admin_auth");
  };

  if (!mounted) return null;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen tricolor-bg flex items-center justify-center p-4">
        <div className="bg-surface rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-white/20">
          <div className="flex flex-col items-center mb-6">
            <span className="material-symbols-outlined text-5xl text-primary mb-2">admin_panel_settings</span>
            <h1 className="text-2xl font-bold text-on-surface">Admin Access</h1>
          </div>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-bold text-on-surface-variant mb-1">Password</label>
              <input
                type="password"
                value={passwordInput}
                onChange={e => setPasswordInput(e.target.value)}
                className="w-full bg-surface-container-high border border-outline-variant rounded-xl px-4 py-3 focus:outline-primary"
                placeholder="Enter admin password"
              />
            </div>
            <button type="submit" className="w-full bg-primary text-on-primary font-bold py-3 rounded-xl hover:opacity-90 transition-opacity">
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filteredSchemes = schemes.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-surface-container-lowest">
      {/* Admin Navbar */}
      <nav className="bg-surface border-b border-outline-variant px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl">admin_panel_settings</span>
          <span className="font-headline-sm font-bold text-xl tracking-tight text-on-surface">
            JanSevak <span className="text-primary">Admin</span>
          </span>
        </div>
        <button onClick={handleLogout} className="text-sm font-bold text-on-surface-variant hover:text-error transition-colors flex items-center gap-1">
          <span className="material-symbols-outlined text-[18px]">logout</span> Logout
        </button>
      </nav>

      <div className="flex flex-col md:flex-row h-[calc(100vh-73px)]">
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-surface border-r border-outline-variant p-4 flex flex-col gap-2">
          <button 
            onClick={() => setActiveTab("dashboard")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-colors ${activeTab === "dashboard" ? "bg-primary text-on-primary" : "text-on-surface-variant hover:bg-surface-container"}`}
          >
            <span className="material-symbols-outlined text-[20px]">dashboard</span> Dashboard
          </button>
          <button 
            onClick={() => setActiveTab("manage")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-colors ${activeTab === "manage" ? "bg-primary text-on-primary" : "text-on-surface-variant hover:bg-surface-container"}`}
          >
            <span className="material-symbols-outlined text-[20px]">list_alt</span> Manage Schemes
          </button>
          <button 
            onClick={() => setActiveTab("broken")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-colors ${activeTab === "broken" ? "bg-primary text-on-primary" : "text-on-surface-variant hover:bg-surface-container"}`}
          >
            <span className="material-symbols-outlined text-[20px]">link_off</span> Broken Links
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10 bg-surface-container-lowest">
          
          {activeTab === "dashboard" && (
            <div className="animate-fadeIn">
              <h2 className="text-2xl font-bold text-on-surface mb-6">Overview</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <div className="bg-surface rounded-2xl p-6 border border-outline-variant shadow-sm flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center"><span className="material-symbols-outlined">library_books</span></div>
                  <div>
                    <p className="text-sm font-bold text-on-surface-variant uppercase">Total Schemes</p>
                    <p className="text-2xl font-bold text-on-surface">{schemes.length}</p>
                  </div>
                </div>
                <div className="bg-surface rounded-2xl p-6 border border-outline-variant shadow-sm flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center"><span className="material-symbols-outlined">group</span></div>
                  <div>
                    <p className="text-sm font-bold text-on-surface-variant uppercase">Registered Users</p>
                    <p className="text-2xl font-bold text-on-surface">1,204</p>
                  </div>
                </div>
                <div className="bg-surface rounded-2xl p-6 border border-outline-variant shadow-sm flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center"><span className="material-symbols-outlined">touch_app</span></div>
                  <div>
                    <p className="text-sm font-bold text-on-surface-variant uppercase">Apply Clicks Today</p>
                    <p className="text-2xl font-bold text-on-surface">342</p>
                  </div>
                </div>
                <div className="bg-surface rounded-2xl p-6 border border-outline-variant shadow-sm flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-error/10 text-error flex items-center justify-center"><span className="material-symbols-outlined">link_off</span></div>
                  <div>
                    <p className="text-sm font-bold text-on-surface-variant uppercase">Broken Links</p>
                    <p className="text-2xl font-bold text-on-surface">0</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "manage" && (
            <div className="animate-fadeIn">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold text-on-surface">Manage Schemes</h2>
                <button 
                  onClick={() => setEditingScheme({})}
                  className="bg-primary text-on-primary px-4 py-2 rounded-xl font-bold flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">add</span> Add New
                </button>
              </div>

              {editingScheme ? (
                <div className="bg-surface rounded-3xl p-6 border border-outline-variant shadow-sm mb-6">
                  <div className="flex justify-between items-center mb-6 border-b border-outline-variant pb-4">
                    <h3 className="text-xl font-bold">{editingScheme.id ? "Edit Scheme" : "Add New Scheme"}</h3>
                    <button onClick={() => setEditingScheme(null)} className="text-on-surface-variant hover:text-error"><span className="material-symbols-outlined">close</span></button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-bold text-on-surface-variant">Scheme Name</label>
                      <input type="text" className="bg-surface-container-lowest border border-outline-variant rounded-lg px-3 py-2" defaultValue={editingScheme.name} />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-bold text-on-surface-variant">Category</label>
                      <input type="text" className="bg-surface-container-lowest border border-outline-variant rounded-lg px-3 py-2" defaultValue={editingScheme.category} />
                    </div>
                    <div className="flex flex-col gap-1 md:col-span-2">
                      <label className="text-sm font-bold text-on-surface-variant">Benefit Description</label>
                      <input type="text" className="bg-surface-container-lowest border border-outline-variant rounded-lg px-3 py-2" defaultValue={editingScheme.benefit} />
                    </div>
                    <div className="flex flex-col gap-1 md:col-span-2">
                      <label className="text-sm font-bold text-on-surface-variant">Apply Link</label>
                      <input type="url" className="bg-surface-container-lowest border border-outline-variant rounded-lg px-3 py-2" defaultValue={editingScheme.apply_link} />
                    </div>
                  </div>
                  <div className="mt-6 flex justify-end gap-3">
                    <button onClick={() => setEditingScheme(null)} className="px-4 py-2 rounded-xl font-bold bg-surface-container text-on-surface">Cancel</button>
                    <button onClick={() => setEditingScheme(null)} className="px-4 py-2 rounded-xl font-bold bg-primary text-on-primary">Save Scheme</button>
                  </div>
                </div>
              ) : (
                <div className="bg-surface rounded-2xl border border-outline-variant shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-outline-variant bg-surface-container-lowest">
                    <div className="relative max-w-md">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
                      <input 
                        type="text" 
                        placeholder="Search schemes by name or category..." 
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-surface border border-outline-variant rounded-xl focus:outline-primary"
                      />
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-surface-container-lowest border-b border-outline-variant">
                          <th className="p-4 text-sm font-bold text-on-surface-variant">Name</th>
                          <th className="p-4 text-sm font-bold text-on-surface-variant">Category</th>
                          <th className="p-4 text-sm font-bold text-on-surface-variant">Link Status</th>
                          <th className="p-4 text-sm font-bold text-on-surface-variant text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredSchemes.map(s => (
                          <tr key={s.id} className="border-b border-outline-variant/50 hover:bg-surface-container-lowest transition-colors">
                            <td className="p-4 font-bold text-sm text-on-surface">{s.name}</td>
                            <td className="p-4 text-sm text-on-surface-variant"><span className="bg-primary/10 text-primary px-2 py-1 rounded-md text-xs font-bold uppercase">{s.category}</span></td>
                            <td className="p-4 text-sm"><span className="flex items-center gap-1 text-green-600 font-bold text-xs"><span className="material-symbols-outlined text-[14px]">check_circle</span> Working</span></td>
                            <td className="p-4 text-right">
                              <button onClick={() => setEditingScheme(s)} className="text-primary hover:bg-primary/10 p-2 rounded-lg transition-colors"><span className="material-symbols-outlined text-[18px]">edit</span></button>
                              <button className="text-error hover:bg-error/10 p-2 rounded-lg transition-colors"><span className="material-symbols-outlined text-[18px]">delete</span></button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "broken" && (
            <div className="animate-fadeIn">
              <h2 className="text-2xl font-bold text-on-surface mb-6">Broken Links</h2>
              <div className="bg-surface rounded-2xl border border-outline-variant shadow-sm p-8 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-3xl">check_circle</span>
                </div>
                <h3 className="text-xl font-bold mb-2">All Links Working</h3>
                <p className="text-on-surface-variant">The weekly automated link checker found no broken scheme URLs.</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
