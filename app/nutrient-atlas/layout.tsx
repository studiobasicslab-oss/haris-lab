import type { Metadata } from "next";
import React from "react";
import "./nutrient-atlas.css";

export const metadata: Metadata = {
  title: "The Nutrient Atlas | Hari's Lab",
  description:
    "A compact field guide to essential vitamins, minerals, and everyday Indian & global foods — filtered by diet with absorption tips and printable reference sheets.",
};

export default function NutrientAtlasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="atlas-shell">{children}</div>;
}
