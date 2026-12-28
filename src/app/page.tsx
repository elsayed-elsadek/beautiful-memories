"use client";
import { MotionConfig } from "motion/react";
import FloatingHearts from "@/components/FloatingHearts";
import HeroSection from "@/components/HeroSection";
import LoveLetter from "@/components/LoveLetter";
import MemoriesGallery from "@/components/MemoriesGallery";
import RelationshipTimeline from "@/components/RelationshipTimeline";
import NewYearCountdown from "@/components/NewYearCountdown";
import FinalSurprise from "@/components/FinalSurprise";
import MusicPlayer from "@/components/MusicPlayer";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <FloatingHearts />
      <main className="relative">
        <HeroSection /><LoveLetter /><MemoriesGallery /><RelationshipTimeline /><NewYearCountdown /><FinalSurprise />
      </main>
      <MusicPlayer />
    </MotionConfig>
  );
}
