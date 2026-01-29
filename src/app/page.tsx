import { auth } from "@/auth";
import { Chat } from "@/components/chat";

export default async function Home() {
  const session = await auth();

  return <Chat user={session?.user} />;
}
