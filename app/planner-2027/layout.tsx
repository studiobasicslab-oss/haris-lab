import type { Metadata } from "next";
import React from "react";
import "./planner.css";
import { Planner2027Provider } from "@/lib/planner2027/storage";
import PlannerNav from "@/components/planner-2027/PlannerNav";
import PlannerFooter from "@/components/planner-2027/PlannerFooter";

export const metadata: Metadata = {
  title: {
    template: "%s | 2027 Adventure Journal · Hari's Lab",
    default: "2027 – The Life Adventure Journal | Hari's Lab",
  },
  description:
    "An interactive, vintage-explorer 2027 digital planner on Hari's Lab with daily, weekly, and monthly spreads, adventure trackers, achievement passport stamps, a memory jar, random side quests, and a time-locked letter to December Me.",
};

export default function Planner2027Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Planner2027Provider>
      <div className="planner-shell planner-paper-texture flex flex-col min-h-screen selection:bg-[#CFA034]/35 selection:text-[#27221C]">
        <PlannerNav />
        <main className="flex-1">{children}</main>
        <PlannerFooter />
      </div>
    </Planner2027Provider>
  );
}
