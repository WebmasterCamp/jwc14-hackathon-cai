"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { students, Student, getLeaderboard, grades, classrooms } from "@/lib/mockData";

type TabType = "global" | "grade" | "class";

const levelEmojis = ["🌱","🌿","🌳","🍀","⭐","🌟","💫","🏅","🥈","🏆"];

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) return <span className="text-2xl">🥇</span>;
  if (rank === 2) return <span className="text-2xl">🥈</span>;
  if (rank === 3) return <span className="text-2xl">🥉</span>;
  return <span className="w-7 h-7 rounded-full bg-gray-100 text-gray-500 text-sm font-bold flex items-center justify-center">{rank}</span>;
}

function LeaderboardTable({ data, currentUserId }: { data: Student[]; currentUserId: string }) {
  if (data.length === 0) {
    return (
      <div className="py-12 text-center text-gray-400">
        <div className="text-4xl mb-2">🏆</div>
        <p className="text-sm">ยังไม่มีข้อมูล</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-50">
      {data.map((student, i) => {
        const rank = i + 1;
        const isMe = student.id === currentUserId;
        return (
          <div
            key={student.id}
            className={`flex items-center gap-3 px-4 py-3 transition-colors ${
              isMe ? "bg-green-50 border-l-4 border-green-400" : "bg-white"
            }`}
          >
            {/* Rank */}
            <div className="w-8 flex items-center justify-center flex-shrink-0">
              <RankBadge rank={rank} />
            </div>

            {/* Avatar */}
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${
              isMe ? "bg-green-100" : "bg-gray-100"
            }`}>
              🧑‍🎓
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className={`font-semibold text-sm truncate ${isMe ? "text-green-700" : "text-gray-800"}`}>
                {student.name}
                {isMe && <span className="text-xs text-green-500 ml-1">(คุณ)</span>}
              </p>
              <p className="text-xs text-gray-400">{student.classroom}</p>
            </div>

            {/* Stats */}
            <div className="text-right flex-shrink-0">
              <div className="flex items-center gap-1.5 justify-end">
                <span className="text-xs">{levelEmojis[(student.level - 1) % 10]}</span>
                <span className="text-xs font-medium text-gray-600">Lv.{student.level}</span>
              </div>
              <div className="text-sm font-bold text-yellow-500 mt-0.5">🪙 {student.coins}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function LeaderboardPage() {
  const router = useRouter();
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>("global");
  const [selectedGrade, setSelectedGrade] = useState("ม.1");
  const [selectedClass, setSelectedClass] = useState("ม.1/1");

  const globalData = getLeaderboard();
  const gradeData = getLeaderboard({ grade: selectedGrade });
  const classData = getLeaderboard({ classroom: selectedClass });

  useEffect(() => {
    const role = localStorage.getItem("gs_role");
    const userId = localStorage.getItem("gs_userId");
    if (role !== "student" || !userId) { router.push("/login"); return; }
    const found = students.find((s) => s.id === userId);
    if (!found) { router.push("/login"); return; }
    setCurrentStudent(found);
    setSelectedGrade(found.grade);
    setSelectedClass(found.classroom);
  }, [router]);

  if (!currentStudent) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const myGlobalRank = globalData.findIndex((s) => s.id === currentStudent.id) + 1;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-500 to-orange-400 px-5 pt-10 pb-6">
        <h1 className="text-white font-bold text-xl">🏆 ตารางอันดับ</h1>
        <p className="text-yellow-100 text-sm mt-0.5">อันดับที่ {myGlobalRank} ของทั้งโรงเรียน</p>
      </div>

      {/* My rank summary */}
      <div className="px-5 -mt-1 pt-4">
        <div className="bg-white rounded-2xl shadow-sm border border-yellow-100 p-3 mb-4 flex items-center gap-3">
          <div className="text-3xl">🧑‍🎓</div>
          <div className="flex-1">
            <p className="font-semibold text-gray-800 text-sm">{currentStudent.name}</p>
            <p className="text-xs text-gray-400">{currentStudent.classroom}</p>
          </div>
          <div className="text-right">
            <div className="font-bold text-yellow-500">🪙 {currentStudent.coins}</div>
            <div className="text-xs text-gray-400">อันดับ #{myGlobalRank}</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex bg-gray-100 rounded-2xl p-1 mb-4">
          {([["global", "🌍 ทั้งหมด"], ["grade", "📚 ระดับชั้น"], ["class", "🏫 ห้องเรียน"]] as [TabType, string][]).map(([tab, label]) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 px-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === tab
                  ? "bg-white text-green-700 shadow-sm"
                  : "text-gray-500"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Sub-filters */}
        {activeTab === "grade" && (
          <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
            {grades.map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGrade(g)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedGrade === g
                    ? "bg-green-600 text-white"
                    : "bg-white text-gray-600 border border-gray-200"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        )}

        {activeTab === "class" && (
          <div className="mb-4">
            {grades.map((g) => (
              <div key={g} className="mb-2">
                <p className="text-xs text-gray-400 mb-1 px-1">{g}</p>
                <div className="flex gap-2 flex-wrap">
                  {(classrooms[g] || []).map((cls) => (
                    <button
                      key={cls}
                      onClick={() => setSelectedClass(cls)}
                      className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                        selectedClass === cls
                          ? "bg-green-600 text-white"
                          : "bg-white text-gray-600 border border-gray-200"
                      }`}
                    >
                      {cls}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-4">
          {/* Column headers */}
          <div className="grid grid-cols-12 px-4 py-2 bg-gray-50 border-b border-gray-100 text-xs text-gray-400 font-medium">
            <div className="col-span-1">#</div>
            <div className="col-span-7">ชื่อ</div>
            <div className="col-span-2 text-center">Level</div>
            <div className="col-span-2 text-right">แต้ม</div>
          </div>

          {activeTab === "global" && (
            <LeaderboardTable data={globalData} currentUserId={currentStudent.id} />
          )}
          {activeTab === "grade" && (
            <LeaderboardTable data={gradeData} currentUserId={currentStudent.id} />
          )}
          {activeTab === "class" && (
            <LeaderboardTable data={classData} currentUserId={currentStudent.id} />
          )}
        </div>
      </div>
    </div>
  );
}
