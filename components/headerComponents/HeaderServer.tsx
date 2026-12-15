import { getCurrentUser } from "@/lib/supabase/getUser";
import Header from "./Header";

async function HeaderServer() {
  const user = await getCurrentUser();

  return <Header user={user} />;
}

export default HeaderServer;

