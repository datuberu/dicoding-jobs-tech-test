import Image from "next/image";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center gap-12 px-6 sm:px-10 lg:px-14">
        <Link href="/" aria-label="Dicoding Jobs">
          <Image
            src="/jobs-logo-crop.png"
            alt="Jobs"
            width={91}
            height={34}
            priority
          />
        </Link>

        <nav className="flex h-full items-center gap-12 text-[15px] font-medium text-zinc-800">
          <Link
            href="/"
            className="relative flex h-full items-center"
          >
            Lowongan Kerja

            <span className="absolute bottom-3 left-1/2 h-[3px] w-5 -translate-x-1/2 bg-zinc-900" />
          </Link>

          <Link
            href="/vacancies/new"
            className="flex h-full items-center"
          >
            Dashboard
          </Link>
        </nav>
      </div>
    </header>
  );
}