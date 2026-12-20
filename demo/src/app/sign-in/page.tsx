import type { Metadata } from "next";
import { SignIn } from "@/components/screens/sign-in";
export const metadata: Metadata = { title: "Log in" };
export default function Page() { return <SignIn />; }
