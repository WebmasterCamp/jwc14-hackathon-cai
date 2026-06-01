// ==================== TYPES ====================

export type Role = "student" | "maid" | "teacher";

export interface Student {
  id: string;
  studentId: string;
  name: string;
  classroom: string; // e.g. "ม.1/1"
  grade: string;     // e.g. "ม.1"
  coins: number;
  level: number;
  boardPosition: number; // 1-100 on Snake & Ladder board
  diceCount: number;
  avatarUrl: string;
  password: string;
}

export interface Maid {
  id: string;
  name: string;
  avatarUrl: string;
  username: string;
  password: string;
}

export interface Teacher {
  id: string;
  name: string;
  avatarUrl: string;
  username: string;
  password: string;
}

export interface PointHistory {
  id: string;
  studentId: string;
  giverName: string;
  giverRole: "maid" | "teacher";
  points: number;
  totalAfter: number;
  date: string; // ISO date string
  time: string; // HH:MM
}

export interface MaidHistory {
  id: string;
  maidId: string;
  studentName: string;
  studentId: string;
  points: number;
  date: string;
  time: string;
}

// ==================== USERS ====================

export const students: Student[] = [
  {
    id: "s1",
    studentId: "66001",
    name: "นายกิตติภูมิ วงษ์ดี",
    classroom: "ม.1/1",
    grade: "ม.1",
    coins: 85,
    level: 4,
    boardPosition: 42,
    diceCount: 3,
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=kitty",
    password: "student1",
  },
  {
    id: "s2",
    studentId: "66002",
    name: "นางสาวปาณิสรา ทองคำ",
    classroom: "ม.1/1",
    grade: "ม.1",
    coins: 120,
    level: 6,
    boardPosition: 67,
    diceCount: 1,
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=panisara",
    password: "student2",
  },
  {
    id: "s3",
    studentId: "66003",
    name: "นายธนภัทร สุขสันต์",
    classroom: "ม.1/2",
    grade: "ม.1",
    coins: 60,
    level: 3,
    boardPosition: 25,
    diceCount: 5,
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=thanaphat",
    password: "student3",
  },
  {
    id: "s4",
    studentId: "66004",
    name: "นางสาวพิมพ์ชนก เรืองศรี",
    classroom: "ม.2/1",
    grade: "ม.2",
    coins: 200,
    level: 10,
    boardPosition: 98,
    diceCount: 2,
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=pimchanok",
    password: "student4",
  },
  {
    id: "s5",
    studentId: "66005",
    name: "นายวรัญญู นาคสม",
    classroom: "ม.2/1",
    grade: "ม.2",
    coins: 45,
    level: 2,
    boardPosition: 12,
    diceCount: 0,
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=waranyoo",
    password: "student5",
  },
  {
    id: "s6",
    studentId: "66006",
    name: "นางสาวอาทิตยา มีสุข",
    classroom: "ม.3/1",
    grade: "ม.3",
    coins: 155,
    level: 7,
    boardPosition: 78,
    diceCount: 4,
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=atittaya",
    password: "student6",
  },
];

export const maids: Maid[] = [
  {
    id: "m1",
    name: "นางสมหมาย ใจดี",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=sommai",
    username: "maid1",
    password: "maid1",
  },
  {
    id: "m2",
    name: "นางสาวประนอม แสงทอง",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=pranom",
    username: "maid2",
    password: "maid2",
  },
];

export const teachers: Teacher[] = [
  {
    id: "t1",
    name: "นายสมชาย ครูดี",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=somchai",
    username: "teacher1",
    password: "teacher1",
  },
  {
    id: "t2",
    name: "นางสาวมาลี ใฝ่รู้",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=malee",
    username: "teacher2",
    password: "teacher2",
  },
];

// ==================== POINT HISTORY ====================

export const pointHistory: PointHistory[] = [
  {
    id: "h1", studentId: "s1", giverName: "นางสมหมาย ใจดี", giverRole: "maid",
    points: 5, totalAfter: 85, date: "2024-11-20", time: "12:10",
  },
  {
    id: "h2", studentId: "s1", giverName: "นางสมหมาย ใจดี", giverRole: "maid",
    points: -10, totalAfter: 80, date: "2024-11-19", time: "12:05",
  },
  {
    id: "h3", studentId: "s1", giverName: "นางสมหมาย ใจดี", giverRole: "maid",
    points: 5, totalAfter: 90, date: "2024-11-18", time: "12:08",
  },
  {
    id: "h4", studentId: "s1", giverName: "นางสาวประนอม แสงทอง", giverRole: "maid",
    points: 5, totalAfter: 85, date: "2024-11-17", time: "12:15",
  },
  {
    id: "h5", studentId: "s2", giverName: "นางสมหมาย ใจดี", giverRole: "maid",
    points: 5, totalAfter: 120, date: "2024-11-20", time: "12:12",
  },
  {
    id: "h6", studentId: "s2", giverName: "นางสมหมาย ใจดี", giverRole: "maid",
    points: 5, totalAfter: 115, date: "2024-11-19", time: "12:07",
  },
  {
    id: "h7", studentId: "s3", giverName: "นางสาวประนอม แสงทอง", giverRole: "maid",
    points: -10, totalAfter: 60, date: "2024-11-20", time: "12:20",
  },
];

export const maidHistory: MaidHistory[] = [
  { id: "mh1", maidId: "m1", studentName: "นายกิตติภูมิ วงษ์ดี", studentId: "66001", points: 5, date: "2024-11-20", time: "12:10" },
  { id: "mh2", maidId: "m1", studentName: "นางสาวปาณิสรา ทองคำ", studentId: "66002", points: 5, date: "2024-11-20", time: "12:12" },
  { id: "mh3", maidId: "m1", studentName: "นายกิตติภูมิ วงษ์ดี", studentId: "66001", points: -10, date: "2024-11-19", time: "12:05" },
  { id: "mh4", maidId: "m1", studentName: "นายธนภัทร สุขสันต์", studentId: "66003", points: 5, date: "2024-11-18", time: "12:08" },
  { id: "mh5", maidId: "m2", studentName: "นายธนภัทร สุขสันต์", studentId: "66003", points: -10, date: "2024-11-20", time: "12:20" },
  { id: "mh6", maidId: "m2", studentName: "นางสาวพิมพ์ชนก เรืองศรี", studentId: "66004", points: 5, date: "2024-11-20", time: "12:22" },
];

// ==================== SNAKE & LADDER CONFIG ====================

// key = cell number where snake/ladder HEAD is (you land here)
// value = cell number you move TO
export const snakes: Record<number, number> = {
  16: 6,
  47: 26,
  49: 11,
  56: 53,
  62: 19,
  64: 60,
  87: 24,
  93: 73,
  95: 75,
  99: 78,
};

export const ladders: Record<number, number> = {
  4: 14,
  9: 31,
  20: 38,
  28: 84,
  40: 59,
  51: 67,
  63: 81,
  71: 91,
};

// ==================== HELPERS ====================

export function getStudentById(id: string): Student | undefined {
  return students.find((s) => s.id === id);
}

export function getStudentByStudentId(studentId: string): Student | undefined {
  return students.find((s) => s.studentId === studentId);
}

export function getStudentHistory(studentId: string): PointHistory[] {
  return pointHistory
    .filter((h) => h.studentId === studentId)
    .sort((a, b) => b.date.localeCompare(a.date) || b.time.localeCompare(a.time));
}

export function getMaidHistory(maidId: string): MaidHistory[] {
  return maidHistory
    .filter((h) => h.maidId === maidId)
    .sort((a, b) => b.date.localeCompare(a.date) || b.time.localeCompare(a.time));
}

export function getLeaderboard(filter?: { grade?: string; classroom?: string }): Student[] {
  let list = [...students];
  if (filter?.grade) list = list.filter((s) => s.grade === filter.grade);
  if (filter?.classroom) list = list.filter((s) => s.classroom === filter.classroom);
  return list.sort((a, b) => {
    if (b.level !== a.level) return b.level - a.level;
    if (b.coins !== a.coins) return b.coins - a.coins;
    return b.boardPosition - a.boardPosition;
  });
}

export const grades = ["ม.1", "ม.2", "ม.3"];
export const classrooms: Record<string, string[]> = {
  "ม.1": ["ม.1/1", "ม.1/2"],
  "ม.2": ["ม.2/1", "ม.2/2"],
  "ม.3": ["ม.3/1", "ม.3/2"],
};
