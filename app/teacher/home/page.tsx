"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { teachers, Teacher, students } from "@/lib/mockData";
import Link from "next/link";

export default function TeacherHomePage() {
  const router = useRouter();
  const [teacher, setTeacher] = useState<Teacher | null>(null);

  useEffect(() => {
    const role = localStorage.getItem("gs_role");
    const userId = localStorage.getItem("gs_userId");
    if (role !== "teacher" || !userId) { router.push("/login"); return; }
    const found = teachers.find((t) => t.id === userId);
    if (!found) { router.push("/login"); return; }
    setTeacher(found);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("gs_role");
    localStorage.removeItem("gs_userId");
    router.push("/");
  };

  if (!teacher) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const totalStudents = students.length;
  const avgCoins = Math.round(students.reduce((a, s) => a + s.coins, 0) / totalStudents);
  const topStudent = [...students].sort((a, b) => b.coins - a.coins)[0];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-500 px-5 pt-10 pb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl">
              🥗
            </div>
            <div>
              <p className="text-indigo-200 text-xs">GreenSanook</p>
              <p className="text-white font-bold text-sm">ระบบครู</p>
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
            <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center text-3xl flex-shrink-0 border-2 border-indigo-200">
              👨‍🏫
            </div>
            <div>
              <h2 className="font-bold text-gray-800 text-lg">{teacher.name}</h2>
              <p className="text-gray-500 text-sm">ครูผู้ดูแลโครงการ</p>
              <div className="mt-2 flex items-center gap-1">
                <div className="w-2 h-2 bg-indigo-400 rounded-full" />
                <span className="text-xs text-indigo-600 font-medium">ผู้ดูแลระบบ</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="px-5 mt-4">
        <h3 className="font-semibold text-gray-700 mb-3 text-sm">📊 ภาพรวมโรงเรียน</h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-100">
            <div className="text-xl font-bold text-indigo-600">{totalStudents}</div>
            <div className="text-xs text-gray-400 mt-0.5">นักเรียน</div>
          </div>
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-100">
            <div className="text-xl font-bold text-green-600">{avgCoins}</div>
            <div className="text-xs text-gray-400 mt-0.5">แต้มเฉลี่ย</div>
          </div>
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-100">
            <div className="text-xl font-bold text-yellow-500">🏆</div>
            <div className="text-xs text-gray-400 mt-0.5">แชมป์</div>
          </div>
        </div>
      </div>

      {/* Top Student */}
      <div className="px-5 mt-4">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl p-4 text-white">
          <p className="text-yellow-100 text-xs mb-1">🥇 นักเรียนอันดับ 1</p>
          <p className="font-bold">{topStudent.name}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm text-yellow-100">{topStudent.classroom}</span>
            <span className="text-yellow-200">·</span>
            <span className="font-bold">🪙 {topStudent.coins} แต้ม</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-5 mt-4 mb-4 grid grid-cols-2 gap-3">
        <Link href="/teacher/history"
          className="bg-white rounded-2xl p-4 shadow-sm border border-indigo-100 hover:border-indigo-300 transition flex flex-col items-center gap-2"
        >
          <span className="text-3xl">👥</span>
          <span className="font-semibold text-gray-700 text-sm">ประวัตินักเรียน</span>
        </Link>
        <Link href="/teacher/leaderboard"
          className="bg-white rounded-2xl p-4 shadow-sm border border-yellow-100 hover:border-yellow-300 transition flex flex-col items-center gap-2"
        >
          <span className="text-3xl">🏆</span>
          <span className="font-semibold text-gray-700 text-sm">ตารางอันดับ</span>
        </Link>
      </div>
    </div>
  );
}
