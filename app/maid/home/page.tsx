"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { maids, Maid, maidHistory } from "@/lib/mockData";
import Link from "next/link";

export default function MaidHomePage() {
  const router = useRouter();
  const [maid, setMaid] = useState<Maid | null>(null);

  useEffect(() => {
    const role = localStorage.getItem("gs_role");
    const userId = localStorage.getItem("gs_userId");
    if (role !== "maid" || !userId) { router.push("/login"); return; }
    const found = maids.find((m) => m.id === userId);
    if (!found) { router.push("/login"); return; }
    setMaid(found);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("gs_role");
    localStorage.removeItem("gs_userId");
    router.push("/");
  };

  if (!maid) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const myHistory = maidHistory.filter((h) => h.maidId === maid.id);
  const todayDate = new Date().toISOString().split("T")[0];
  const todayScans = myHistory.filter((h) => h.date === "2024-11-20").length; // use mock date
  const positiveToday = myHistory.filter((h) => h.date === "2024-11-20" && h.points > 0).length;
  const negativeToday = myHistory.filter((h) => h.date === "2024-11-20" && h.points < 0).length;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-600 to-emerald-500 px-5 pt-10 pb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl">
              🥗
            </div>
            <div>
              <p className="text-green-100 text-xs">GreenSanook</p>
              <p className="text-white font-bold text-sm">ระบบแม่บ้าน</p>
            </div>
          </div>
          <button onClick={handleLogout} className="text-white/70 hover:text-white p-1">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
            </svg>
          </button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="px-5 -mt-10 relative z-10">
        <div className="bg-white rounded-3xl shadow-lg p-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center text-3xl flex-shrink-0 border-2 border-green-200">
              👩‍🍳
            </div>
            <div>
              <h2 className="font-bold text-gray-800 text-lg">{maid.name}</h2>
              <p className="text-gray-500 text-sm">แม่บ้านประจำโรงอาหาร</p>
              <div className="mt-2 flex items-center gap-1">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                <span className="text-xs text-green-600 font-medium">พร้อมสแกน</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Today Stats */}
      <div className="px-5 mt-4">
        <h3 className="font-semibold text-gray-700 mb-3 text-sm">📊 สถิติวันนี้</h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-100">
            <div className="text-xl font-bold text-blue-600">{todayScans}</div>
            <div className="text-xs text-gray-400 mt-0.5">สแกนทั้งหมด</div>
          </div>
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-100">
            <div className="text-xl font-bold text-green-600">{positiveToday}</div>
            <div className="text-xs text-gray-400 mt-0.5">กินหมด 🍱</div>
          </div>
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-100">
            <div className="text-xl font-bold text-red-500">{negativeToday}</div>
            <div className="text-xs text-gray-400 mt-0.5">เหลืออาหาร 🗑</div>
          </div>
        </div>
      </div>

      {/* Quick action */}
      <div className="px-5 mt-5">
        <Link
          href="/maid/scan"
          className="block w-full bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-3xl p-5 shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] active:scale-95"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">
              📷
            </div>
            <div>
              <h3 className="font-bold text-lg">สแกน QR Code</h3>
              <p className="text-green-100 text-sm">ให้/หักแต้มนักเรียน</p>
            </div>
            <svg className="w-6 h-6 ml-auto text-white/60" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </div>
        </Link>
      </div>

      {/* Recent History */}
      <div className="px-5 mt-5 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-700 text-sm">🕐 รายการล่าสุด</h3>
          <Link href="/maid/history" className="text-xs text-green-600 font-medium">ดูทั้งหมด →</Link>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {myHistory.slice(0, 3).map((item, i) => (
            <div key={item.id} className={`flex items-center gap-3 px-4 py-3 ${i > 0 ? "border-t border-gray-50" : ""}`}>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${item.points > 0 ? "bg-green-100" : "bg-red-100"}`}>
                {item.points > 0 ? "🍱" : "🗑️"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-700 truncate">{item.studentName}</p>
                <p className="text-xs text-gray-400">{item.date} · {item.time}</p>
              </div>
              <span className={`font-bold text-sm ${item.points > 0 ? "text-green-600" : "text-red-500"}`}>
                {item.points > 0 ? "+" : ""}{item.points}
              </span>
            </div>
          ))}
          {myHistory.length === 0 && (
            <div className="py-8 text-center text-gray-400 text-sm">ยังไม่มีรายการ</div>
          )}
        </div>
      </div>
    </div>
  );
}
