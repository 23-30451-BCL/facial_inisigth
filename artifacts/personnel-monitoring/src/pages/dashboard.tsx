import React, { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { Users, GraduationCap, Laptop, Building2, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useDepartment, DEPARTMENTS, type Department } from "@/contexts/department-context";

interface DeptStat { department: string; total: number; }

const DEPT_CONFIG: Record<string, { icon: React.ElementType; gradient: string; accent: string }> = {
  "CET Faculty": { icon: GraduationCap, gradient: "from-red-500 to-red-700",     accent: "bg-red-50 border-red-200 text-red-700" },
  "ICT":         { icon: Laptop,        gradient: "from-blue-500 to-blue-700",    accent: "bg-blue-50 border-blue-200 text-blue-700" },
  "ADMIN":       { icon: Building2,     gradient: "from-slate-600 to-slate-800",  accent: "bg-slate-50 border-slate-200 text-slate-700" },
  "HR":          { icon: Users,         gradient: "from-emerald-500 to-emerald-700", accent: "bg-emerald-50 border-emerald-200 text-emerald-700" },
};

export default function Dashboard() {
  const { setSelectedDept } = useDepartment();
  const [, setLocation] = useLocation();
  const [stats, setStats] = useState<DeptStat[]>([]);

  useEffect(() => {
    fetch("/api/stats", { credentials: "include" })
      .then(r => r.json())
      .then(data => setStats(data))
      .catch(() => {});
  }, []);

  const getTotal = (dept: string) => stats.find(s => s.department === dept)?.total ?? null;

  const handleSelect = (dept: Department) => {
    setSelectedDept(dept);
    setLocation("/staff-monitoring");
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Select a Department</h1>
          <p className="text-gray-500 mt-2">Choose a department to view its personnel and attendance data.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {DEPARTMENTS.map((dept, index) => {
            const cfg = DEPT_CONFIG[dept];
            const Icon = cfg.icon;
            const total = getTotal(dept);

            return (
              <motion.button
                key={dept}
                onClick={() => handleSelect(dept)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.08 }}
                className="group text-left w-full bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 hover:border-gray-200 transition-all duration-300 overflow-hidden cursor-pointer"
              >
                {/* Gradient top bar */}
                <div className={`bg-gradient-to-r ${cfg.gradient} h-2 w-full`} />

                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cfg.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                        {dept}
                      </h3>
                      <p className="text-sm text-gray-500 mt-0.5">
                        {total !== null ? (
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${cfg.accent}`}>
                            {total} {total === 1 ? "personnel" : "personnel"}
                          </span>
                        ) : (
                          <span className="text-gray-300 text-xs">Loading...</span>
                        )}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-primary group-hover:translate-x-1 transition-all duration-200" />
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-8 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Admin Actions</h3>
          <div className="flex flex-wrap gap-3">
            <motion.a
              href="/register"
              onClick={(e) => { e.preventDefault(); setLocation("/register"); }}
              whileHover={{ scale: 1.02 }}
              className="px-5 py-2.5 bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-xl font-semibold transition-colors text-sm"
            >
              + Register New Personnel
            </motion.a>
            <motion.a
              href="/accounts"
              onClick={(e) => { e.preventDefault(); setLocation("/accounts"); }}
              whileHover={{ scale: 1.02 }}
              className="px-5 py-2.5 bg-secondary/10 text-secondary hover:bg-secondary hover:text-white rounded-xl font-semibold transition-colors text-sm"
            >
              Manage User Accounts
            </motion.a>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
