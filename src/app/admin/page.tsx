import { AdminPanel } from "@/components/admin-panel";
import { meta } from "@/lib/meta";

export const metadata = meta("Review wishes", "Moderator access for HELLO, 2027.", { hidden: true });
export default function Page() { return <AdminPanel />; }
