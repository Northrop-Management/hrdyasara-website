import AdminDashboard from "@/components/admin/AdminDashboard";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Admin Portal",
  description: "HrdyaSara Foundation administration and events calendar management.",
  path: "/admin",
  noIndex: true,
});

export default function AdminPage() {
  return <AdminDashboard />;
}
