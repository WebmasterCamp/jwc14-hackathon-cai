"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { maids, students, getStudentByStudentId, Student } from "@/lib/mockData";

type ScanState = "idle" | "scanning" | "found" | "success";

export default function MaidScanPage() {
  const router = useRouter();
  const [scanState, setScanState] = useState<ScanState>("idle");
  const [foundStudent, setFoundStudent] = useState<Student | null>(null);
  const [selectedPoints, setSelectedPoints] = useState<5 | -10 | null>(null);
  const [submitDone, setSubmitDone] = useState(false);
  const [manualId, setManualId] = useState("");
  const [scannerActive, setScannerActive] = useState(false);
  const [scanAnimation, setScanAnimation] = useState(0);

  useEffect(() => {
    const role = localStorage.getItem("gs_role");
    const userId = localStorage.getItem("gs_userId");
    if (role !== "maid" || !userId) { router.push("/login"); return; }
    const found = maids.find((m) => m.id === userId);
    if (!found) { router.push("/login"); return; }
  }, [router]);

  // Animate scanner bar
  useEffect(() => {
    if (!scannerActive) return;
    const interval = setInterval(() => {
      setScanAnimation((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 30);
    return () => clearInterval(interval);
  }, [scannerActive]);

  const startScanning = () => {
    setScannerActive(true);
    setScanState("scanning");
    // Simulate QR scan after 2.5s - pick a random student
    setTimeout(() => {
      const randomStudent = students[Math.floor(Math.random() * students.length)];
      setScannerActive(false);
      setScanState("found");
      setFoundStudent(randomStudent);
    }, 2500);
  };

  const handleManualSearch = () => {
    if (!manualId.trim()) return;
    const found = getStudentByStudentId(manualId.trim());
    if (found) {
      setScanState("found");
      setFoundStudent(found);
    } else {
      alert("ไม่พบนักเรียนรหัส: " + manualId);
    }
  };

  const handleSubmit = () => {
    if (!selectedPoints || !foundStudent) return;
    setSubmitDone(true);
    setTimeout(() => {
      // Reset
      setScanState("idle");
      setFoundStudent(null);
      setSelectedPoints(null);
      setSubmitDone(false);
      setManualId("");
    }, 2000);
  };

  const handleCancel = () => {
    setScanState("idle");
    setFoundStudent(null);
    setSelectedPoints(null);
    setScannerActive(false);
    setManualId("");
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-500 px-5 pt-10 pb-6">
        <h1 className="text-white font-bold text-xl">📷 สแกน QR Code</h1>
        <p className="text-green-100 text-sm mt-0.5">สแกน QR Code ของนักเรียนเพื่อให้/หักแต้ม</p>
      </div>

      <div className="px-5 pt-5">
        {/* ===== IDLE / SCANNING STATE ===== */}
        {(scanState === "idle" || scanState === "scanning") && (
          <div className="space-y-4">
            {/* Camera Scanner UI */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="relative bg-gray-900 aspect-square max-h-72 flex items-center justify-center overflow-hidden">
                {/* Corner markers */}
                {["top-4 left-4", "top-4 right-4", "bottom-4 left-4", "bottom-4 right-4"].map((pos, i) => (
                  <div
                    key={i}
                    className={`absolute ${pos} w-8 h-8 border-white border-2 ${
                      i === 0 ? "border-r-0 border-b-0 rounded-tl-sm" :
                      i === 1 ? "border-l-0 border-b-0 rounded-tr-sm" :
                      i === 2 ? "border-r-0 border-t-0 rounded-bl-sm" :
                      "border-l-0 border-t-0 rounded-br-sm"
                    } z-10`}
                  />
                ))}

                {scanState === "scanning" ? (
                  <>
                    {/* Scan area */}
                    <div className="w-48 h-48 border-2 border-green-400/60 rounded-lg relative">
                      {/* Animated scan line */}
                      <div
                        className="absolute left-0 right-0 h-0.5 bg-green-400 shadow-lg shadow-green-400/80 transition-none"
                        style={{ top: `${scanAnimation}%` }}
                      />
                    </div>
                    <div className="absolute bottom-6 left-0 right-0 text-center">
                      <p className="text-white text-sm animate-pulse">กำลังสแกน...</p>
                    </div>
                  </>
                ) : (
                  <div className="text-center">
                    <div className="text-6xl mb-3">📷</div>
                    <p className="text-gray-400 text-sm">กดปุ่มด้านล่างเพื่อสแกน</p>
                  </div>
                )}
              </div>

              <div className="p-4">
                <button
                  onClick={startScanning}
                  disabled={scanState === "scanning"}
                  className={`w-full py-3.5 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                    scanState === "scanning"
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-green-600 hover:bg-green-700 text-white shadow active:scale-95"
                  }`}
                >
                  {scanState === "scanning" ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      กำลังสแกน QR Code...
                    </>
                  ) : (
                    <>📷 เริ่มสแกน QR Code</>
                  )}
                </button>
              </div>
            </div>

            {/* Manual input */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-4">
              <p className="text-sm font-semibold text-gray-700 mb-3">🔢 หรือกรอกรหัสนักเรียนด้วยตนเอง</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={manualId}
                  onChange={(e) => setManualId(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleManualSearch()}
                  placeholder="เช่น 66001"
                  className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                <button
                  onClick={handleManualSearch}
                  className="bg-green-100 text-green-700 font-semibold px-4 py-2.5 rounded-xl text-sm hover:bg-green-200 transition"
                >
                  ค้นหา
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-2">รหัสทดสอบ: 66001, 66002, 66003, 66004</p>
            </div>
          </div>
        )}

        {/* ===== FOUND STUDENT STATE ===== */}
        {scanState === "found" && foundStudent && !submitDone && (
          <div className="space-y-4 animate-fadeInUp">
            {/* Student card */}
            <div className="bg-white rounded-3xl shadow-sm border border-green-200 p-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center text-3xl border-2 border-green-200 flex-shrink-0">
                  🧑‍🎓
                </div>
                <div>
                  <p className="text-xs text-green-600 font-medium mb-0.5">✅ พบนักเรียน</p>
                  <h2 className="font-bold text-gray-800 text-base">{foundStudent.name}</h2>
                  <p className="text-gray-500 text-sm">รหัส: {foundStudent.studentId} · {foundStudent.classroom}</p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="text-yellow-500 text-sm">🪙</span>
                    <span className="font-semibold text-sm text-gray-700">{foundStudent.coins} แต้ม</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Point selection */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-5">
              <p className="font-semibold text-gray-700 mb-4 text-sm">เลือกประเภทการให้แต้ม:</p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setSelectedPoints(5)}
                  className={`py-5 rounded-2xl border-2 font-bold text-center transition-all ${
                    selectedPoints === 5
                      ? "border-green-500 bg-green-50 text-green-700"
                      : "border-gray-200 text-gray-600 hover:border-green-300"
                  }`}
                >
                  <div className="text-3xl mb-1">🍱</div>
                  <div className="text-2xl text-green-600">+5</div>
                  <div className="text-xs text-gray-500 mt-0.5">กินหมด</div>
                </button>
                <button
                  onClick={() => setSelectedPoints(-10)}
                  className={`py-5 rounded-2xl border-2 font-bold text-center transition-all ${
                    selectedPoints === -10
                      ? "border-red-400 bg-red-50 text-red-600"
                      : "border-gray-200 text-gray-600 hover:border-red-300"
                  }`}
                >
                  <div className="text-3xl mb-1">🗑️</div>
                  <div className="text-2xl text-red-500">-10</div>
                  <div className="text-xs text-gray-500 mt-0.5">เหลืออาหาร</div>
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleCancel}
                className="flex-1 py-3.5 border border-gray-200 text-gray-600 font-semibold rounded-2xl hover:bg-gray-50 transition"
              >
                ยกเลิก
              </button>
              <button
                onClick={handleSubmit}
                disabled={!selectedPoints}
                className={`flex-1 py-3.5 font-bold rounded-2xl transition-all ${
                  selectedPoints
                    ? "bg-green-600 text-white hover:bg-green-700 shadow active:scale-95"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
              >
                ยืนยัน
              </button>
            </div>
          </div>
        )}

        {/* ===== SUCCESS STATE ===== */}
        {submitDone && foundStudent && (
          <div className="flex flex-col items-center justify-center py-16 animate-fadeInUp">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center text-5xl mb-4 ${
              selectedPoints === 5 ? "bg-green-100" : "bg-red-100"
            }`}>
              {selectedPoints === 5 ? "✅" : "❌"}
            </div>
            <h2 className="font-bold text-gray-800 text-xl mb-1">บันทึกสำเร็จ!</h2>
            <p className="text-gray-500 text-sm text-center">
              {foundStudent.name}
              <br />
              <span className={`font-bold text-lg ${selectedPoints === 5 ? "text-green-600" : "text-red-500"}`}>
                {selectedPoints === 5 ? "+5" : "-10"} แต้ม
              </span>
            </p>
            <div className="mt-4 text-sm text-gray-400 animate-pulse">กำลังรีเซ็ต...</div>
          </div>
        )}
      </div>
    </div>
  );
}
