import Image from "next/image";
import Link from "next/link";

import type { Vacancy } from "@/lib/types";

type JobCardProps = {
  vacancy: Vacancy;
};

function formatLabel(value: string) {
  return value
    .split("_")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ")
    .replace("Full Time", "Full-time")
    .replace("Part Time", "Part-time");
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export default function JobCard({
  vacancy,
}: JobCardProps) {
  return (
    <article className="relative flex gap-4 rounded-[5px] border border-zinc-200 bg-white p-4 transition hover:border-zinc-300 hover:shadow-sm">
      <Image
        src="/dicoding-card-logo.png"
        alt=""
        width={94}
        height={94}
        className="h-[94px] w-[94px] shrink-0 rounded-[3px] object-cover"
      />

      <div className="min-w-0 flex-1 py-1">
        <h3 className="text-[16px] font-semibold text-zinc-900">
          {vacancy.title}
        </h3>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-zinc-700">
          <span>
            ▥ {vacancy.company_name}
          </span>

          <span>
            {formatLabel(vacancy.employment_type)}
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-zinc-700">
          <span>
            ◉ {vacancy.location}
          </span>

          <span>
            ▣ {formatLabel(vacancy.workplace_type)}
          </span>
        </div>
      </div>

      <div className="hidden shrink-0 py-1 text-right text-[12px] leading-6 text-zinc-500 sm:block">
        <p>
          Dibuat pada {formatDate(vacancy.created_at)}
        </p>

        {vacancy.application_deadline && (
          <p>
            Lamar sebelum{" "}
            {formatDate(vacancy.application_deadline)}
          </p>
        )}
      </div>

      <Link
        href={`/vacancies/${vacancy.id}`}
        aria-label="View details"
        className="absolute inset-0 rounded-[5px]"
      >
        <span className="sr-only">
          View details
        </span>
      </Link>
    </article>
  );
}