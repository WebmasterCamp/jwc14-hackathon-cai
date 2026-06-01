# GreenSanook - Setup Guide

## วิธีรัน

```bash
cd greensanook
npm install
npm run dev
```

เปิด http://localhost:3000

## Demo Accounts

| Role | Username | Password |
|------|----------|----------|
| นักเรียน | 66001 | student1 |
| นักเรียน | 66002 | student2 |
| แม่บ้าน | maid1 | maid1 |
| ครู | teacher1 | teacher1 |

## โครงสร้างไฟล์

```
greensanook/
├── app/
│   ├── page.tsx               # Landing Page
│   ├── login/page.tsx         # Login Page
│   ├── student/
│   │   ├── home/page.tsx      # Student Home + QR Code
│   │   ├── game/page.tsx      # Snake & Ladder Game
│   │   ├── history/page.tsx   # Point History
│   │   └── leaderboard/page.tsx
│   ├── maid/
│   │   ├── home/page.tsx
│   │   ├── scan/page.tsx      # QR Scanner + Give Points
│   │   └── history/page.tsx
│   └── teacher/
│       ├── home/page.tsx
│       ├── history/page.tsx   # Student List + Point History Popup
│       └── leaderboard/page.tsx
├── components/
│   ├── StudentBottomNav.tsx
│   ├── MaidBottomNav.tsx
│   └── TeacherBottomNav.tsx
└── lib/
    └── mockData.ts            # All mock data & helper functions
```

## หมายเหตุสำหรับ Production

- แทนที่ `localStorage` ด้วย JWT / Session cookies
- เชื่อมต่อ PostgreSQL database แทน mockData.ts
- ใช้ NextAuth.js หรือ Clerk สำหรับ authentication
- เพิ่ม `qrcode.react` สำหรับ QR Code จริง
- เพิ่ม camera API สำหรับ QR Scanner จริง (เช่น `react-qr-reader`)
