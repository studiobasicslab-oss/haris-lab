import type { Metadata } from "next";
import React from "react";
import "./comics.css";

export const metadata: Metadata = {
  title: "Comic Books & Graphic Press | Hari's Lab",
  description:
    "Original comic books, graphic zines, and 4-panel strips written and illustrated at Hari's Lab — an expanding digital comics shelf.",
};

export default function ComicsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="comic-shell comic-halftone-bg selection:bg-[#FACC15] selection:text-[#141414]">
      {children}
    </div>
  );
}
