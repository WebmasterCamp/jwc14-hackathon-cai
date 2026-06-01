"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { students, Student, getStudentHistory, PointHistory } from "@/lib/mockData";

export default function StudentHistoryPage() {
  const router = useRouter();
  const [student, setStudent] = useState<Student | null>(null);
  const [history, setHistory] = useState<PointHistory[]>([]);

  useEffect(() => {
    const role = localStorage.getItem("gs_role");
    const userId = localStorage.getItem("gs_userId");
    if (role !== "student" || !userId) { router.push("/login"); return; }
    const found = students.find((s) => s.id === userId);
    if (!found) { router.push("/login"); return; }
    setStudent(found);
    setHistory(getStudentHistory(found.id));
  }, [router]);

  if (!student) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const totalGained = history.filter((h) => h.points > 0).reduce((a, h) => a + h.points, 0);
  const totalLost = history.filter((h) => h.points < 0).reduce((a, h) => a + Math.abs(h.points), 0);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-5 pt-10 pb-6">
        <h1 className="text-white font-bold text-xl">⏱ ประวัติแต้ม</h1>
        <p className="text-blue-200 text-sm mt-0.5">{student.name}</p>
      </div>

      {/* Summary */}
      <div className="px-5 -mt-1 pt-4">
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-100">
            <div className="text-lg font-bold text-green-600">🪙 {student.coins}</div>
            <div className="text-xs text-gray-400 mt-0.5">แต้มทั้งหมด</div>
          </div>
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-100">
            <div className="text-lg font-bold text-green-500">+{totalGained}</div>
            <div className="text-xs text-gray-400 mt-0.5">รับทั้งหมด</div>
          </div>
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-100">
            <div className="text-lg font-bold text-red-500">-{totalLost}</div>
            <div className="text-xs text-gray-400 mt-0.5">ถูกหักทั้งหมด</div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
            <h2 className="font-semibold text-gray-700 text-sm">รายการทั้งหมด ({history.length} รายการ)</h2>
          </div>

          {history.length === 0 ? (
            <div className="py-12 text-center text-gray-400">
              <div className="text-4xl mb-2">📭</div>
              <p className="text-sm">ยังไม่มีประวัติ</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {history.map((item) => (
                <div key={item.id} className="px-4 py-3 flex items-center gap-3">
                  {/* Icon */}
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    item.points > 0 ? "bg-green-100" : "bg-red-100"
                  }`}>
                    <span className="text-lg">{item.points > 0 ? "🍱" : "🗑️"}</span>
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-700 truncate">{item.giverName}</p>
                    <p className="text-xs text-gray-400">{item.date} · {item.time}</p>
                  </div>

                  {/* Points */}
                  <div className="text-right flex-shrink-0">
                    <div className={`font-bold text-sm ${item.points > 0 ? "text-green-600" : "text-red-500"}`}>
                      {item.points > 0 ? "+" : ""}{item.points}
                    </div>
                    <div className="text-xs text-gray-400">รวม {item.totalAfter}🪙</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
