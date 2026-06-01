"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { maids, Maid, getMaidHistory, MaidHistory } from "@/lib/mockData";

export default function MaidHistoryPage() {
  const router = useRouter();
  const [maid, setMaid] = useState<Maid | null>(null);
  const [history, setHistory] = useState<MaidHistory[]>([]);

  useEffect(() => {
    const role = localStorage.getItem("gs_role");
    const userId = localStorage.getItem("gs_userId");
    if (role !== "maid" || !userId) { router.push("/login"); return; }
    const found = maids.find((m) => m.id === userId);
    if (!found) { router.push("/login"); return; }
    setMaid(found);
    setHistory(getMaidHistory(found.id));
  }, [router]);

  if (!maid) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const positiveCount = history.filter((h) => h.points > 0).length;
  const negativeCount = history.filter((h) => h.points < 0).length;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-5 pt-10 pb-6">
        <h1 className="text-white font-bold text-xl">⏱ ประวัติการสแกน</h1>
        <p className="text-blue-200 text-sm mt-0.5">{maid.name}</p>
      </div>

      <div className="px-5 pt-4">
        {/* Summary */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-100">
            <div className="text-xl font-bold text-blue-600">{history.length}</div>
            <div className="text-xs text-gray-400 mt-0.5">ทั้งหมด</div>
          </div>
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-100">
            <div className="text-xl font-bold text-green-600">{positiveCount}</div>
            <div className="text-xs text-gray-400 mt-0.5">+5 แต้ม</div>
          </div>
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-100">
            <div className="text-xl font-bold text-red-500">{negativeCount}</div>
            <div className="text-xs text-gray-400 mt-0.5">-10 แต้ม</div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Header row */}
          <div className="grid grid-cols-12 px-4 py-2 bg-gray-50 border-b border-gray-100 text-xs text-gray-400 font-medium">
            <div className="col-span-5">ชื่อนักเรียน</div>
            <div className="col-span-2 text-center">แต้ม</div>
            <div className="col-span-3 text-center">วันที่</div>
            <div className="col-span-2 text-right">เวลา</div>
          </div>

          {history.length === 0 ? (
            <div className="py-12 text-center text-gray-400">
              <div className="text-4xl mb-2">📭</div>
              <p className="text-sm">ยังไม่มีประวัติ</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {history.map((item) => (
                <div key={item.id} className="flex items-center gap-3 px-4 py-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    item.points > 0 ? "bg-green-100" : "bg-red-100"
                  }`}>
                    {item.points > 0 ? "🍱" : "🗑️"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-700 truncate">{item.studentName}</p>
                    <p className="text-xs text-gray-400">รหัส: {item.studentId}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className={`font-bold text-sm ${item.points > 0 ? "text-green-600" : "text-red-500"}`}>
                      {item.points > 0 ? "+" : ""}{item.points}
                    </div>
                    <div className="text-xs text-gray-400">{item.date}</div>
                    <div className="text-xs text-gray-400">{item.time}</div>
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
