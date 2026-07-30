"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import JobCard from "@/components/JobCard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getVacancies } from "@/lib/api";

export default function Home() {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  const {
    data: vacancies = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["vacancies", search],
    queryFn: () => getVacancies(search),
  });

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setSearch(searchInput);
  }

  return (
    <>
      <SiteHeader />

      <main>
        {/* Keep this for the current Playwright test. */}
        <h1 className="sr-only">
          Find Your Next Job
        </h1>

        <section className="bg-[#18181b] text-white">
          <div className="mx-auto max-w-[1110px] px-6 py-12 sm:px-8 lg:py-14">
            <p className="text-[18px] font-semibold text-[#3b82f6]">
              Dicoding Jobs
            </p>

            <div className="mt-5 flex flex-wrap items-end gap-5">
              <h2 className="max-w-[430px] text-[38px] font-bold leading-[1.35] tracking-[-0.02em] sm:text-[42px]">
                Temukan lowongan yang
                <br />
                cocok untuk kamu
              </h2>

              <Image
                src="/hero-pill.png"
                alt=""
                width={241}
                height={78}
                className="mb-1 hidden h-[64px] w-auto sm:block"
                priority
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[760px] px-6 pt-12 sm:px-4">
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-zinc-900">
              {search
                ? "Hasil Pencarian"
                : "Daftar Pekerjaan Terbaru"}
            </h2>

            <form
              onSubmit={handleSubmit}
              className="relative w-full sm:w-[345px]"
            >
              <button
                type="submit"
                aria-label="Search"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="11"
                    cy="11"
                    r="7"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M16.5 16.5L21 21"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              <input
                type="text"
                value={searchInput}
                onChange={(event) =>
                  setSearchInput(event.target.value)
                }
                placeholder="Search job title..."
                className="h-[44px] w-full rounded-[4px] border border-zinc-300 bg-white py-2 pl-12 pr-4 text-[14px] text-zinc-900 outline-none transition placeholder:text-zinc-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </form>
          </div>

          {isLoading && (
            <div className="rounded border border-zinc-200 p-6 text-sm text-zinc-500">
              Loading vacancies...
            </div>
          )}

          {isError && (
            <div className="rounded border border-red-200 bg-red-50 p-6 text-sm text-red-600">
              Failed to load vacancies.
            </div>
          )}

          {!isLoading &&
            !isError &&
            vacancies.length === 0 && (
              <div className="rounded border border-zinc-200 p-6 text-sm text-zinc-500">
                No vacancies found.
              </div>
            )}

          {!isLoading && !isError && (
            <div className="space-y-5">
              {vacancies.map((vacancy) => (
                <JobCard
                  key={vacancy.id}
                  vacancy={vacancy}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <SiteFooter />
    </>
  );
}