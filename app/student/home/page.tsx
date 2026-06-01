"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { students, Student } from "@/lib/mockData";
import Link from "next/link";

// Simple QR code SVG representation (pattern only)
function QRPlaceholder({ value }: { value: string }) {
  return (
    <div className="bg-white p-3 rounded-2xl shadow-inner border border-gray-100">
      <div className="w-40 h-40 bg-white flex items-center justify-center rounded-xl border-2 border-gray-800 relative overflow-hidden">
        {/* QR pattern simulation */}
        <div className="absolute inset-0 grid grid-cols-7 grid-rows-7 gap-0.5 p-1">
          {Array.from({ length: 49 }).map((_, i) => {
            // Create a consistent pseudo-random pattern based on value + index
            const hash = (value.charCodeAt(i % value.length) * (i + 7)) % 3;
            const isEdge = i < 7 || i >= 42 || i % 7 === 0 || i % 7 === 6;
            const isCorner = (i < 3 && (i % 7 < 3)) || (i < 3 && (i % 7 > 3));
            return (
              <div
                key={i}
                className={`rounded-sm ${
                  isEdge || hash === 0 ? "bg-gray-900" : "bg-white"
                }`}
              />
            );
          })}
        </div>
        <div className="z-10 bg-white rounded px-1 py-0.5">
          <span className="text-xs font-bold text-gray-700">{value}</span>
        </div>
      </div>
    </div>
  );
}

function LevelBadge({ level }: { level: number }) {
  const levels = ["🌱", "🌿", "🌳", "🍀", "⭐", "🌟", "💫", "🏅", "🥈", "🏆"];
  return (
    <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-700 text-xs font-bold px-2.5 py-1 rounded-full border border-yellow-200">
      {levels[level - 1] || "🏆"} Level {level}
    </span>
  );
}

export default function StudentHomePage() {
  const router = useRouter();
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    const role = localStorage.getItem("gs_role");
    const userId = localStorage.getItem("gs_userId");
    if (role !== "student" || !userId) {
      router.push("/login");
      return;
    }
    const found = students.find((s) => s.id === userId);
    if (!found) { router.push("/login"); return; }
    setStudent(found);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("gs_role");
    localStorage.removeItem("gs_userId");
    router.push("/");
  };

  if (!student) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const progressToNextDice = student.coins % 10;
  const diceProgress = (progressToNextDice / 10) * 100;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-600 to-emerald-500 px-5 pt-10 pb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">
              🥗
            </div>
            <div>
              <p className="text-green-100 text-xs">GreenSanook</p>
              <p className="text-white font-bold">โปรไฟล์ของฉัน</p>
            </div>
          </div>

          {/* Coin display */}
          <div className="flex items-center gap-2">
            <div className="bg-yellow-400 text-yellow-900 font-bold px-3 py-1.5 rounded-full text-sm flex items-center gap-1 shadow">
              🪙 {student.coins}
            </div>
            <button onClick={handleLogout} className="text-white/70 hover:text-white p-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Profile Card (overlapping header) */}
      <div className="px-5 -mt-10 relative z-10">
        <div className="bg-white rounded-3xl shadow-lg p-5">
          <div className="flex gap-4 items-start">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-2xl bg-green-100 flex items-center justify-center text-4xl flex-shrink-0 border-2 border-green-200">
              🧑‍🎓
            </div>
            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-bold text-gray-800 text-base leading-tight">{student.name}</h2>
                  <p className="text-gray-500 text-sm mt-0.5">{student.classroom}</p>
                  <p className="text-gray-400 text-xs mt-0.5">รหัส: {student.studentId}</p>
                </div>
                <LevelBadge level={student.level} />
              </div>

              {/* Stats Row */}
              <div className="flex gap-3 mt-3">
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600">🪙 {student.coins}</div>
                  <div className="text-xs text-gray-400">คะแนน</div>
                </div>
                <div className="w-px bg-gray-100" />
                <div className="text-center">
                  <div className="text-lg font-bold text-yellow-500">🎲 {student.diceCount}</div>
                  <div className="text-xs text-gray-400">ลูกเต๋า</div>
                </div>
                <div className="w-px bg-gray-100" />
                <div className="text-center">
                  <div className="text-lg font-bold text-purple-500">📍 {student.boardPosition}</div>
                  <div className="text-xs text-gray-400">ช่องที่</div>
                </div>
              </div>
            </div>
          </div>

          {/* Progress to next dice */}
          <div className="mt-4 bg-gray-50 rounded-xl p-3">
            <div className="flex justify-between text-xs text-gray-500 mb-1.5">
              <span>แต้มไปยังลูกเต๋าต่อไป</span>
              <span className="font-semibold text-green-600">{progressToNextDice}/10</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full transition-all"
                style={{ width: `${diceProgress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* QR Code Section */}
      <div className="px-5 mt-5">
        <div className="bg-white rounded-3xl shadow-sm p-5 flex flex-col items-center border border-green-100">
          <h3 className="font-bold text-gray-700 mb-1">QR Code ประจำตัว</h3>
          <p className="text-xs text-gray-400 mb-4">ให้แม่บ้านสแกนเพื่อให้คะแนน</p>
          <QRPlaceholder value={student.studentId} />
          <p className="text-sm font-mono text-gray-500 mt-3">ID: {student.studentId}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-5 mt-5 pb-4">
        <div className="grid grid-cols-2 gap-3">
          <Link href="/student/game"
            className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition-all"
          >
            <span className="text-2xl">🎲</span>
            <div>
              <div className="font-bold text-sm">เล่นเกม</div>
              <div className="text-purple-200 text-xs">บันไดงู</div>
            </div>
          </Link>
          <Link href="/student/leaderboard"
            className="bg-gradient-to-br from-yellow-400 to-orange-400 text-white rounded-2xl p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition-all"
          >
            <span className="text-2xl">🏆</span>
            <div>
              <div className="font-bold text-sm">อันดับ</div>
              <div className="text-yellow-100 text-xs">ดูอันดับ</div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
