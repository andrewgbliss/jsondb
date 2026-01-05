import { JSONDBSidebar } from "./jsondb/_components/Sidebar";
import { DatabaseProvider } from "./jsondb/_components/DatabaseProvider";

export default function Page() {
  return (
    <DatabaseProvider>
      <div className="h-screen">
        <JSONDBSidebar />
      </div>
    </DatabaseProvider>
  );
}
