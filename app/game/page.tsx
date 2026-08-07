import type { Metadata } from "next";
import Link from "next/link";
import { ShootingGame } from "@/components/ShootingGame";

export const metadata: Metadata = {
  title: "打小飞机 | 小游戏",
  description: "一款简单好玩的射击小游戏：操控战机躲避并击落一波波来袭的小飞机，挑战最高分！"
};

export default function GamePage() {
  return (
    <main className="game-page">
      <div className="game-page-inner">
        <Link href="/" className="game-back">
          ← 返回首页
        </Link>
        <h1 className="game-title">打小飞机</h1>
        <ShootingGame />
      </div>
    </main>
  );
}
