"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import { AsciiLogo } from "../ascii-logo";
import { Button, buttonClass, cx, Field, Icon, PasswordField } from "../ui";

const TABS = [["login", "Log in"], ["signup", "Sign up"]] as const;
type Mode = (typeof TABS)[number][0];
type Errors = { name?: string; email?: string; password?: string };

const textLink = "rounded-sm font-medium text-foreground underline underline-offset-2 outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring/35";

export function SignIn() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [errors, setErrors] = useState<Errors>({});
  const [note, setNote] = useState("");
  const signup = mode === "signup";

  function go(next: Mode) { setMode(next); setErrors({}); setNote(""); }
  function arrows(e: KeyboardEvent) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = signup ? "login" : "signup";
    go(next);
    document.getElementById(`tab-${next}`)?.focus();
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, f = new FormData(form), password = String(f.get("password"));
    const err: Errors = {
      name: signup && !String(f.get("name")).trim() ? "Enter your name." : undefined,
      email: /^\S+@\S+\.\S+$/.test(String(f.get("email"))) ? undefined : "Enter a valid email address.",
      password: signup ? (password.length < 8 ? "Use at least 8 characters." : undefined) : password ? undefined : "Enter your password.",
    };
    setErrors(err);
    const first = (["name", "email", "password"] as const).find((k) => err[k]);
    if (first) form.querySelector<HTMLInputElement>(`[name=${first}]`)?.focus();
    else router.push("/");
  }
  /** These pages don't exist in the demo, so the link says so instead of leading nowhere. */
  const mention = (label: string, text = `${label} isn't part of this demo.`) => <button type="button" onClick={() => setNote(text)} className={textLink}>{label}</button>;

  return (
    <main className="grid min-h-dvh gap-tile bg-card p-tile lg:grid-cols-[0.94fr_1.06fr]">
      <section className="flex flex-col rounded-tile border border-border p-tile">
        <div className="flex items-center justify-between"><span className="flex items-center gap-2.5 text-lg font-semibold"><img src="/logo.svg" alt="" width={36} height={36} />Kakoi</span><Link href="/" className={buttonClass("outline")}><Icon icon={ArrowLeft01Icon} size={16} stroke={2} />Back</Link></div>
        <div className="m-auto flex w-full max-w-[24rem] flex-col gap-tile py-tile">
          <div role="tablist" aria-label="Log in or sign up" onKeyDown={arrows} className="grid grid-cols-2 gap-1 rounded-full border border-border bg-card p-1">
            {TABS.map(([id, label]) => (
              <button key={id} id={`tab-${id}`} type="button" role="tab" aria-selected={mode === id} aria-controls="auth-panel" tabIndex={mode === id ? 0 : -1} onClick={() => go(id)}
                className={cx("min-h-10 rounded-full text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring/35 max-lg:min-h-11", mode === id ? "bg-primary text-primary-foreground" : "text-foreground/75 hover:bg-muted")}>{label}</button>
            ))}
          </div>
          <form id="auth-panel" role="tabpanel" aria-labelledby={`tab-${mode}`} onSubmit={submit} noValidate className="flex flex-col gap-tile [&_input]:h-12 [&_input]:text-base">
            <div>
              <h1 className="m-0 text-[2.2rem] leading-tight font-bold tracking-title">{signup ? "Create your account" : "Welcome back"}</h1>
              <p className="mt-1 mb-0 text-muted-foreground">Demo only. Nothing is sent or saved.</p>
            </div>
            {signup && <Field label="Full name" name="name" autoComplete="name" placeholder="Alex Kim" error={errors.name} />}
            <Field label="Email" name="email" type="email" autoComplete="email" placeholder="alex@example.com" error={errors.email} />
            <PasswordField label="Password" name="password" autoComplete={signup ? "new-password" : "current-password"} hint={signup ? "At least 8 characters." : undefined} error={errors.password} />
            {!signup && <p className="m-0 text-right text-sm">{mention("Forgot password?", "Password reset isn't part of this demo.")}</p>}
            <Button type="submit" className="!h-12 text-base">{signup ? "Create account" : "Log in"}</Button>
            <p className="m-0 text-center text-sm text-muted-foreground">By continuing, you agree to our {mention("Terms and Conditions")} and {mention("Privacy Policy")}.</p>
            <p role="status" className="m-0 min-h-5 text-center text-sm text-muted-foreground">{note}</p>
          </form>
        </div>
      </section>
      <section className="relative hidden overflow-hidden rounded-tile bg-art lg:block"><AsciiLogo className="absolute inset-0 size-full font-mono" /></section>
    </main>
  );
}
