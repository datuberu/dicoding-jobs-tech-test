"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getVacancy } from "@/lib/api";

function formatLabel(value: string) {
  return value
    .split("_")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ")
    .replace("Full Time", "Full-Time")
    .replace("Part Time", "Part-Time");
}

function formatCurrency(
  value: number,
  currency: string
) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export default function VacancyDetailPage() {
  const params = useParams<{ id: string }>();

  const {
    data: vacancy,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["vacancy", params.id],
    queryFn: () => getVacancy(params.id),
  });

  if (isLoading) {
    return (
      <>
        <SiteHeader />

        <main className="mx-auto min-h-[60vh] max-w-[1050px] px-6 py-12">
          <p className="text-sm text-zinc-500">
            Loading vacancy...
          </p>
        </main>

        <SiteFooter />
      </>
    );
  }

  if (isError || !vacancy) {
    return (
      <>
        <SiteHeader />

        <main className="mx-auto min-h-[60vh] max-w-[1050px] px-6 py-12">
          <p className="text-red-600">
            Failed to load vacancy.
          </p>

          <Link
            href="/"
            className="mt-5 inline-block text-blue-600 underline"
          >
            Back to vacancies
          </Link>
        </main>

        <SiteFooter />
      </>
    );
  }

  return (
    <>
      <SiteHeader />

      <main>
        {/* Company / vacancy summary */}
        <section className="border-b border-zinc-200 bg-white">
          <div className="mx-auto flex max-w-[1050px] items-center gap-5 px-6 py-8">
            <div className="flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-[3px] bg-[#30455a] text-4xl font-medium text-white">
              g
            </div>

            <div>
              <h1 className="text-[28px] font-bold tracking-[-0.02em] text-zinc-900">
                {vacancy.title}
              </h1>

              <p className="mt-2 text-[14px] text-zinc-600">
                {vacancy.company_name}
              </p>

              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-zinc-700">
                <span>
                  ▥ {vacancy.company_name}
                </span>

                <span>
                  ◉ {vacancy.location}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Vacancy content */}
        <section className="mx-auto max-w-[760px] px-6 py-8">
          <span className="inline-flex rounded-full border border-blue-500 bg-blue-50 px-4 py-1 text-[13px] font-medium text-blue-600">
            {formatLabel(vacancy.employment_type)}
          </span>

        <section className="mt-8">
          <h2 className="text-[20px] font-semibold text-zinc-900">
            Job Description
          </h2>

            <p className="mt-3 whitespace-pre-line text-[15px] leading-7 text-zinc-800">
              {vacancy.description}
            </p>
          </section>

          <section className="mt-9">
            <h2 className="text-[20px] font-semibold text-zinc-900">
              Requirements
            </h2>

            <p className="mt-3 whitespace-pre-line text-[15px] leading-7 text-zinc-800">
              {vacancy.requirements}
            </p>
          </section>

          <section className="mt-9">
            <h2 className="text-[20px] font-semibold text-zinc-900">
              Informasi Tambahan
            </h2>

            <div className="mt-4 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-[14px] font-semibold text-zinc-900">
                  Tipe pekerjaan
                </h3>

                <p className="mt-2 text-[14px] text-zinc-700">
                  {formatLabel(vacancy.employment_type)}
                </p>
              </div>

              <div>
                <h3 className="text-[14px] font-semibold text-zinc-900">
                  Sistem kerja
                </h3>

                <p className="mt-2 text-[14px] text-zinc-700">
                  {formatLabel(vacancy.workplace_type)}
                </p>
              </div>

              {vacancy.salary_min !== null && (
                <div>
                  <h3 className="text-[14px] font-semibold text-zinc-900">
                    Gaji minimum
                  </h3>

                  <p className="mt-2 text-[14px] text-zinc-700">
                    {formatCurrency(
                      vacancy.salary_min,
                      vacancy.salary_currency
                    )}
                  </p>
                </div>
              )}

              {vacancy.salary_max !== null && (
                <div>
                  <h3 className="text-[14px] font-semibold text-zinc-900">
                    Gaji maksimum
                  </h3>

                  <p className="mt-2 text-[14px] text-zinc-700">
                    {formatCurrency(
                      vacancy.salary_max,
                      vacancy.salary_currency
                    )}
                  </p>
                </div>
              )}

              {vacancy.application_deadline && (
                <div>
                  <h3 className="text-[14px] font-semibold text-zinc-900">
                    Batas lamaran
                  </h3>

                  <p className="mt-2 text-[14px] text-zinc-700">
                    {new Intl.DateTimeFormat("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    }).format(
                      new Date(
                        vacancy.application_deadline
                      )
                    )}
                  </p>
                </div>
              )}
            </div>
          </section>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}