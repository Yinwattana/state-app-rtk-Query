
import Card from "@/components/card";
import TextCard from "@/components/text-card";
import { useAppSelector } from "@/lib/hooks";
import Image from "next/image";

export default function Home() {
  
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="w-1/4">
        <Card />
      </div>
      <div className="w-1/4">
        <TextCard/>
      </div>

    </div>
  );
}
