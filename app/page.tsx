"use client";

import Link from "next/link";

const sponsors = ["บริษัท GreenLife จำกัด", "มูลนิธิอาหารไทย", "ธนาคารเพื่อการเกษตร", "บริษัท EcoFood Co., Ltd."];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ===== SECTION 1: HERO ===== */}
      <section className="relative bg-gradient-to-br from-green-600 via-green-500 to-emerald-400 text-white overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-white" />
          <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-white" />
          <div className="absolute top-1/2 left-1/2 w-20 h-20 rounded-full bg-yellow-300" />
        </div>

        <div className="relative max-w-2xl mx-auto px-6 py-16 text-center">
          {/* Logo + Title */}
          <div className="flex flex-col items-center gap-4 mb-8">
            <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-xl">
              <span className="text-5xl">🥗</span>
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight">GreenSanook</h1>
              <p className="text-green-100 text-lg mt-1">กินหมด สนุกได้ แต้มเพิ่ม!</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-green-50 text-base leading-relaxed max-w-md mx-auto mb-8">
            แพลตฟอร์มลดปัญหา Food Waste ในโรงเรียน ด้วยระบบสะสมแต้มและเกมบันไดงูสุดสนุก
            ที่จูงใจให้นักเรียนรับประทานอาหารให้หมดทุกวัน 🌱
          </p>

          {/* Sponsors */}
          <div className="mb-10">
            <p className="text-green-200 text-sm mb-3 font-medium">ผู้สนับสนุนโครงการ</p>
            <div className="flex flex-wrap justify-center gap-2">
              {sponsors.map((s) => (
                <span key={s} className="bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full border border-white/30">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Login Button */}
          <Link
            href="/login"
            className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-yellow-900 font-bold px-10 py-4 rounded-2xl text-lg shadow-xl transition-all hover:scale-105 active:scale-95"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
            </svg>
            เข้าสู่ระบบ
          </Link>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" className="w-full" preserveAspectRatio="none">
            <path d="M0,40 C360,0 1080,80 1440,40 L1440,60 L0,60 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ===== SECTION 2: CAMPAIGN POSTER ===== */}
      <section className="max-w-2xl mx-auto px-6 py-12">
        {/* Campaign Poster */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-3xl p-8 text-center mb-8">
          <div className="text-6xl mb-4">🌍</div>
          <h2 className="text-2xl font-bold text-green-700 mb-2">โครงการกินหมดจานสะอาด</h2>
          <p className="text-gray-600 mb-4">ร่วมลดขยะอาหาร สร้างสังคมที่ยั่งยืน<br />ด้วยพลังของนักเรียนทุกคน</p>
          <div className="flex justify-center gap-6 text-center">
            <div className="bg-white rounded-2xl px-5 py-3 shadow-sm">
              <div className="text-2xl font-bold text-green-600">+5</div>
              <div className="text-xs text-gray-500">แต้มกินหมด</div>
            </div>
            <div className="bg-white rounded-2xl px-5 py-3 shadow-sm">
              <div className="text-2xl font-bold text-red-500">-10</div>
              <div className="text-xs text-gray-500">แต้มเหลืออาหาร</div>
            </div>
            <div className="bg-white rounded-2xl px-5 py-3 shadow-sm">
              <div className="text-2xl font-bold text-yellow-500">10🪙</div>
              <div className="text-xs text-gray-500">= 1 ลูกเต๋า</div>
            </div>
          </div>
        </div>

        {/* Activity Images (placeholders) */}
        <h3 className="text-lg font-bold text-gray-700 mb-4">ภาพกิจกรรม</h3>
        <div className="grid grid-cols-3 gap-3 mb-8">
          {["🍱", "🏆", "🎲"].map((emoji, i) => (
            <div
              key={i}
              className="aspect-square bg-green-100 rounded-2xl flex flex-col items-center justify-center gap-2 text-4xl border border-green-200"
            >
              {emoji}
              <span className="text-xs text-green-600 font-medium">
                {["อาหารกลางวัน", "การแข่งขัน", "เกมสนุก"][i]}
              </span>
            </div>
          ))}
        </div>

        {/* Sponsor Banner */}
        <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200">
          <p className="text-center text-gray-500 text-sm font-medium mb-3">Supported by</p>
          <div className="grid grid-cols-2 gap-3">
            {sponsors.map((s) => (
              <div key={s} className="bg-white rounded-xl px-3 py-2 text-center text-xs text-gray-600 border border-gray-100 font-medium">
                {s}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-700 text-white text-center py-6 text-sm">
        <p className="font-medium">GreenSanook © 2024</p>
        <p className="text-green-200 text-xs mt-1">ลดขยะอาหาร สร้างอนาคตที่ดีกว่า 🌱</p>
      </footer>
    </div>
  );
}
