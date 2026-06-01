import TeacherBottomNav from "@/components/TeacherBottomNav";

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-green-50">
      <main className="max-w-lg mx-auto pb-24">
        {children}
      </main>
      <TeacherBottomNav />
    </div>
  );
}
