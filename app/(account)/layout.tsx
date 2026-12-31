import Link from "next/link";
import { BottleMark } from "@/components/bottle-mark";

// Shared by /login, /register and /forget-password. The "(account)" folder
// groups them without adding "/account" to the URL.
// Phones: brand on top, form below. Large screens: brand left, form right.
export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto grid min-h-dvh max-w-6xl content-start gap-10 px-6 py-10 lg:grid-cols-[2fr_3fr] lg:content-center lg:items-center lg:gap-24 lg:px-10">
      <header>
        <Link href="/" className="inline-block">
          <BottleMark className="mb-6 hidden w-44 lg:block" />
          <span className="wordmark text-[52px] lg:text-7xl">ePerfuma</span>
        </Link>
        <p className="mt-4 text-muted">Discover your signature scent</p>
      </header>
      <main>{children}</main>
    </div>
  );
}
