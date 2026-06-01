"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { teachers, students, Student, getStudentHistory, PointHistory } from "@/lib/mockData";

export default function TeacherHistoryPage() {
  const router = useRouter();
  const [loaded, setLoaded] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [studentHistory, setStudentHistory] = useState<PointHistory[]>([]);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem("gs_role");
    const userId = localStorage.getItem("gs_userId");
    if (role !== "teacher" || !userId) { router.push("/login"); return; }
    const found = teachers.find((t) => t.id === userId);
    if (!found) { router.push("/login"); return; }
    setLoaded(true);
  }, [router]);

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.studentId.includes(search) ||
      s.classroom.includes(search)
  );

  const handleViewDetail = (student: Student) => {
    setSelectedStudent(student);
    setStudentHistory(getStudentHistory(student.id));
    setShowPopup(true);
  };

  const levelEmojis = ["🌱","🌿","🌳","🍀","⭐","🌟","💫","🏅","🥈","🏆"];

  if (!loaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 px-5 pt-10 pb-6">
        <h1 className="text-white font-bold text-xl">👥 ประวัตินักเรียน</h1>
        <p className="text-indigo-200 text-sm mt-0.5">ดูแลและติดตามคะแนนนักเรียน</p>
      </div>

      <div className="px-5 pt-4">
        {/* Search */}
        <div className="relative mb-4">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ค้นหาชื่อ, รหัสนักเรียน, ห้อง..."
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm"
          />
        </div>

        {/* Student Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-4">
          <div className="px-4 py-2 bg-gray-50 border-b border-gray-100">
            <span className="text-xs text-gray-400 font-medium">{filteredStudents.length} คน</span>
          </div>

          {filteredStudents.length === 0 ? (
            <div className="py-12 text-center text-gray-400">
              <div className="text-4xl mb-2">🔍</div>
              <p className="text-sm">ไม่พบนักเรียน</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {filteredStudents.map((student) => (
                <div key={student.id} className="flex items-center gap-3 px-4 py-3">
                  <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center text-xl flex-shrink-0">
                    🧑‍🎓
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">{student.name}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-0.5">
                      <span>{student.studentId}</span>
                      <span>·</span>
                      <span>{student.classroom}</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-xs font-medium text-gray-600">
                      {levelEmojis[(student.level - 1) % 10]} Lv.{student.level}
                    </div>
                    <div className="text-sm font-bold text-yellow-500">🪙 {student.coins}</div>
                  </div>
                  <button
                    onClick={() => handleViewDetail(student)}
                    className="ml-2 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 text-xs font-semibold rounded-xl transition flex-shrink-0"
                  >
                    ดู
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ===== POPUP ===== */}
      {showPopup && selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowPopup(false)}
          />

          {/* Sheet */}
          <div className="relative bg-white w-full max-w-lg rounded-t-3xl max-h-[80vh] flex flex-col shadow-2xl animate-fadeInUp">
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 bg-gray-200 rounded-full" />
            </div>

            {/* Student info */}
            <div className="px-5 py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-2xl flex-shrink-0">
                  🧑‍🎓
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800">{selectedStudent.name}</h3>
                  <p className="text-sm text-gray-500">{selectedStudent.studentId} · {selectedStudent.classroom}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-yellow-500">🪙 {selectedStudent.coins}</div>
                  <div className="text-xs text-gray-400">Lv.{selectedStudent.level}</div>
                </div>
              </div>
            </div>

            {/* History */}
            <div className="flex-1 overflow-y-auto">
              <div className="px-5 py-3">
                <h4 className="font-semibold text-gray-700 text-sm mb-3">ประวัติแต้ม ({studentHistory.length} รายการ)</h4>

                {studentHistory.length === 0 ? (
                  <div className="py-8 text-center text-gray-400 text-sm">ยังไม่มีประวัติ</div>
                ) : (
                  <div className="space-y-2">
                    {studentHistory.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 bg-gray-50 rounded-xl px-3 py-2.5">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          item.points > 0 ? "bg-green-100" : "bg-red-100"
                        }`}>
                          {item.points > 0 ? "🍱" : "🗑️"}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-gray-700 truncate">{item.giverName}</p>
                          <p className="text-xs text-gray-400">{item.date} · {item.time}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className={`font-bold text-sm ${item.points > 0 ? "text-green-600" : "text-red-500"}`}>
                            {item.points > 0 ? "+" : ""}{item.points}
                          </div>
                          <div className="text-xs text-gray-400">รวม {item.totalAfter}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Close */}
            <div className="px-5 py-4 border-t border-gray-100">
              <button
                onClick={() => setShowPopup(false)}
                className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-2xl transition"
              >
                ปิด
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
