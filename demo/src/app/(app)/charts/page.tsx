import type { Metadata } from "next";
import { Charts } from "@/components/screens/charts";
export const metadata: Metadata = { title: "Charts" };
export default function Page() { return <Charts />; }
