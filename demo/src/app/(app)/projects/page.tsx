import type { Metadata } from "next";
import { Projects } from "@/components/screens/projects";
export const metadata: Metadata = { title: "Projects" };
export default function Page() { return <Projects />; }
