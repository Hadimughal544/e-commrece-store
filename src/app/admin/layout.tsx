import { AdminSidebar, AdminMobileNav } from "@/components/admin/admin-sidebar";

export const dynamic = "force-dynamic";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 p-6 lg:p-8">
        <AdminMobileNav />
        {children}
      </div>
    </div>
  );
}
