"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface UserMessageProps {
  text: string;
  userImage?: string | null;
  userName?: string | null;
}

export function UserMessage({ text, userImage, userName }: UserMessageProps) {
  return (
    <div className="flex justify-end gap-3 p-4">
      <div className="flex max-w-[80%] flex-col items-end gap-1">
        <div className="rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-primary-foreground">
          <p className="text-sm whitespace-pre-wrap">{text}</p>
        </div>
      </div>
      <Avatar className="h-8 w-8 shrink-0">
        <AvatarImage src={userImage || undefined} alt={userName || "User"} />
        <AvatarFallback className="bg-primary text-primary-foreground text-xs">
          {userName?.charAt(0).toUpperCase() || "U"}
        </AvatarFallback>
      </Avatar>
    </div>
  );
}
