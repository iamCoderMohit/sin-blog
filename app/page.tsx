"use client"

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter()
  return (
    <div className="flex flex-col gap-5">
      <i>the developer is lazy, but he's working on the landing page, till then explore feed</i>
      <button onClick={() => router.push("/feed")} className="border cursor-pointer">Feed</button>
    </div>
  );
}
