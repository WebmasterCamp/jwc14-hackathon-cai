import MaidBottomNav from "@/components/MaidBottomNav";

export default function MaidLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-green-50">
      <main className="max-w-lg mx-auto pb-24">
        {children}
      </main>
      <MaidBottomNav />
    </div>
  );
}
