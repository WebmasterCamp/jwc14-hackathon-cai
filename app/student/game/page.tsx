"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { students, Student, snakes, ladders } from "@/lib/mockData";

// Board layout: 10x10, numbered 1-100
// Row 0 (bottom): 1-10 left→right
// Row 1: 11-20 right→left
// Row 2: 21-30 left→right ... etc.
function getCellNumber(row: number, col: number): number {
  const rowFromBottom = 9 - row;
  if (rowFromBottom % 2 === 0) {
    return rowFromBottom * 10 + col + 1;
  } else {
    return rowFromBottom * 10 + (9 - col) + 1;
  }
}

function DiceIcon({ value }: { value: number }) {
  const dots: Record<number, number[][]> = {
    1: [[1, 1]],
    2: [[0, 0], [2, 2]],
    3: [[0, 0], [1, 1], [2, 2]],
    4: [[0, 0], [0, 2], [2, 0], [2, 2]],
    5: [[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]],
    6: [[0, 0], [0, 2], [1, 0], [1, 2], [2, 0], [2, 2]],
  };
  const positions = dots[value] || dots[1];

  return (
    <div className="w-16 h-16 bg-white rounded-2xl shadow-lg border-2 border-gray-200 relative p-2.5 flex-shrink-0">
      <div className="w-full h-full relative">
        {positions.map(([r, c], i) => (
          <div
            key={i}
            className="w-2.5 h-2.5 bg-gray-800 rounded-full absolute"
            style={{
              top: r === 0 ? "4%" : r === 1 ? "37%" : "70%",
              left: c === 0 ? "4%" : c === 1 ? "37%" : "70%",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function GamePage() {
  const router = useRouter();
  const [student, setStudent] = useState<Student | null>(null);
  const [position, setPosition] = useState(1);
  const [diceCount, setDiceCount] = useState(0);
  const [coins, setCoins] = useState(0);
  const [lastRoll, setLastRoll] = useState<number | null>(null);
  const [rolling, setRolling] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"snake" | "ladder" | "normal" | "">("");
  const [animatingRoll, setAnimatingRoll] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem("gs_role");
    const userId = localStorage.getItem("gs_userId");
    if (role !== "student" || !userId) { router.push("/login"); return; }
    const found = students.find((s) => s.id === userId);
    if (!found) { router.push("/login"); return; }
    setStudent(found);
    setPosition(found.boardPosition);
    setDiceCount(found.diceCount);
    setCoins(found.coins);
  }, [router]);

  const rollDice = async () => {
    if (diceCount <= 0 || rolling) return;
    setRolling(true);
    setMessage("");
    setMessageType("");

    // Animate rolling
    setAnimatingRoll(true);
    let tempRoll = 1;
    for (let i = 0; i < 8; i++) {
      tempRoll = Math.floor(Math.random() * 6) + 1;
      setLastRoll(tempRoll);
      await new Promise((r) => setTimeout(r, 100));
    }
    setAnimatingRoll(false);

    const roll = Math.floor(Math.random() * 6) + 1;
    setLastRoll(roll);
    setDiceCount((d) => d - 1);

    let newPos = Math.min(position + roll, 100);
    let msg = `ทอยได้ ${roll}! ขยับไปช่อง ${newPos}`;
    let type: "snake" | "ladder" | "normal" = "normal";

    await new Promise((r) => setTimeout(r, 400));

    // Check snakes
    if (snakes[newPos]) {
      const fallTo = snakes[newPos];
      msg = `🐍 โดนงู! ตกจากช่อง ${newPos} ลงมาช่อง ${fallTo}`;
      type = "snake";
      newPos = fallTo;
    }
    // Check ladders
    else if (ladders[newPos]) {
      const climbTo = ladders[newPos];
      msg = `🪜 ขึ้นบันได! จากช่อง ${newPos} ไปยังช่อง ${climbTo}`;
      type = "ladder";
      newPos = climbTo;
    }

    if (newPos >= 100) {
      msg = "🎉 ยินดีด้วย! คุณถึงช่องสุดท้ายแล้ว! เริ่มเกมใหม่...";
      newPos = 1;
    }

    setPosition(newPos);
    setMessage(msg);
    setMessageType(type);
    setRolling(false);
  };

  const buyDice = () => {
    if (coins < 10) return;
    setCoins((c) => c - 10);
    setDiceCount((d) => d + 1);
    setMessage("ซื้อลูกเต๋าสำเร็จ! +1 🎲");
    setMessageType("normal");
  };

  if (!student) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-500 px-5 pt-10 pb-6">
        <h1 className="text-white font-bold text-xl">🐍🪜 เกมบันไดงู</h1>
        <p className="text-purple-200 text-sm mt-0.5">ขยับไปช่อง 100 ให้ได้!</p>
      </div>

      {/* Status Bar */}
      <div className="bg-white border-b border-gray-100 px-5 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-base font-bold text-purple-600">📍 {position}</div>
              <div className="text-xs text-gray-400">ช่องปัจจุบัน</div>
            </div>
            <div className="w-px h-8 bg-gray-100" />
            <div className="text-center">
              <div className="text-base font-bold text-yellow-500">🎲 {diceCount}</div>
              <div className="text-xs text-gray-400">ลูกเต๋า</div>
            </div>
            <div className="w-px h-8 bg-gray-100" />
            <div className="text-center">
              <div className="text-base font-bold text-green-600">🪙 {coins}</div>
              <div className="text-xs text-gray-400">คะแนน</div>
            </div>
          </div>
          {lastRoll && (
            <DiceIcon value={lastRoll} />
          )}
        </div>
      </div>

      {/* Message */}
      {message && (
        <div className={`mx-5 mt-3 px-4 py-3 rounded-xl text-sm font-medium ${
          messageType === "snake"
            ? "bg-red-50 text-red-600 border border-red-200"
            : messageType === "ladder"
            ? "bg-yellow-50 text-yellow-700 border border-yellow-200"
            : "bg-green-50 text-green-700 border border-green-200"
        }`}>
          {message}
        </div>
      )}

      {/* Board */}
      <div className="px-3 mt-4">
        <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-2 overflow-hidden">
          <div className="grid grid-cols-10 gap-0.5">
            {Array.from({ length: 10 }, (_, row) =>
              Array.from({ length: 10 }, (_, col) => {
                const cell = getCellNumber(row, col);
                const isPlayer = cell === position;
                const isSnakeHead = cell in snakes;
                const isLadderBase = cell in ladders;
                const isSnakeTail = Object.values(snakes).includes(cell);
                const isLadderTop = Object.values(ladders).includes(cell);

                return (
                  <div
                    key={cell}
                    className={`aspect-square flex items-center justify-center text-xs font-semibold rounded-sm relative
                      ${isPlayer ? "bg-purple-500 text-white ring-2 ring-purple-300 z-10" : ""}
                      ${isSnakeHead && !isPlayer ? "bg-red-100 text-red-700" : ""}
                      ${isLadderBase && !isPlayer ? "bg-yellow-100 text-yellow-700" : ""}
                      ${isSnakeTail && !isPlayer && !isSnakeHead ? "bg-red-50 text-red-400" : ""}
                      ${isLadderTop && !isPlayer && !isLadderBase ? "bg-yellow-50 text-yellow-500" : ""}
                      ${!isPlayer && !isSnakeHead && !isLadderBase && !isSnakeTail && !isLadderTop ? "bg-green-50 text-gray-500 border border-green-100" : ""}
                    `}
                    style={{ fontSize: "clamp(7px, 1.5vw, 11px)" }}
                  >
                    {isPlayer ? "🧑" : isSnakeHead ? "🐍" : isLadderBase ? "🪜" : cell}
                  </div>
                );
              })
            )}
          </div>

          {/* Legend */}
          <div className="flex justify-center gap-4 mt-2 text-xs text-gray-500">
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-purple-500 rounded-sm inline-block" />คุณ</span>
            <span className="flex items-center gap-1">🐍 งู</span>
            <span className="flex items-center gap-1">🪜 บันได</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="px-5 mt-5 space-y-3">
        <button
          onClick={rollDice}
          disabled={diceCount <= 0 || rolling}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3
            ${diceCount > 0 && !rolling
              ? "bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl active:scale-95"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
        >
          <span className={animatingRoll ? "animate-spin inline-block" : ""}>🎲</span>
          {rolling ? "กำลังทอย..." : diceCount > 0 ? `ทอยเต๋า (เหลือ ${diceCount} ลูก)` : "ไม่มีลูกเต๋า"}
        </button>

        <button
          onClick={buyDice}
          disabled={coins < 10}
          className={`w-full py-3 rounded-2xl font-semibold text-sm transition-all flex items-center justify-center gap-2
            ${coins >= 10
              ? "bg-yellow-400 hover:bg-yellow-300 text-yellow-900 shadow active:scale-95"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
        >
          🪙 ซื้อลูกเต๋า (10 คะแนน)
          {coins < 10 && <span className="text-xs">(คะแนนไม่พอ)</span>}
        </button>
      </div>

      {/* Rules */}
      <div className="mx-5 mt-5 mb-4 bg-blue-50 rounded-2xl p-4 border border-blue-100">
        <p className="text-sm font-semibold text-blue-700 mb-2">📋 กฎการเล่น</p>
        <ul className="text-xs text-blue-600 space-y-1">
          <li>• ทอยเต๋าได้ 1-6 ช่อง</li>
          <li>• ขึ้นบันได = ได้ขยับเพิ่ม 🪜</li>
          <li>• ลงงู = ถูกส่งกลับ 🐍</li>
          <li>• 10 คะแนน = 1 ลูกเต๋า 🎲</li>
          <li>• ถึงช่อง 100 = ชนะ! 🏆</li>
        </ul>
      </div>
    </div>
  );
}
