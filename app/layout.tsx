import type { Metadata } from "next";
import "./globals.css";

const projectUrl = "https://qizishi.github.io/OphVLM-R1";

export const metadata: Metadata = {
  metadataBase: new URL(`${projectUrl}/`),
  title: "OphVLM-R1 — Efficient Ophthalmic Reasoning via Curriculum RL",
  description: "Official project page for OphVLM-R1, a 2B ophthalmic vision-language model trained with clinical-pathway curriculum reinforcement learning.",
  keywords: ["OphVLM-R1", "OphReason-Vision", "ophthalmology", "multimodal reasoning", "curriculum reinforcement learning", "WAICA 2026"],
  openGraph: {
    type: "website",
    title: "OphVLM-R1 — Efficient Ophthalmic Reasoning via Curriculum RL",
    description: "A 2B ophthalmic vision-language model trained with clinical-pathway curriculum reinforcement learning.",
    images: [{ url: `${projectUrl}/og.png`, width: 1728, height: 904, alt: "OphVLM-R1 project preview" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "OphVLM-R1 — Efficient Ophthalmic Reasoning via Curriculum RL",
    description: "A 2B ophthalmic vision-language model trained with clinical-pathway curriculum reinforcement learning.",
    images: [`${projectUrl}/og.png`],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
