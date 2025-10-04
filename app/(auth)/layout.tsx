import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-white via-[#f3fbf7] to-[#e7f1ff] px-6 py-16">
      <div className="absolute inset-x-0 top-0 mx-auto h-72 max-w-4xl rounded-3xl bg-gradient-to-b from-primary/15 to-transparent blur-3xl" />
      <div className="relative z-10 w-full max-w-4xl">{children}</div>
    </div>
  );
}
