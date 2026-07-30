"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { createVacancy } from "@/lib/api";
import type { CreateVacancyInput } from "@/lib/types";

export default function CreateVacancyPage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createVacancy,

    onSuccess: async (vacancy) => {
      await queryClient.invalidateQueries({
        queryKey: ["vacancies"],
      });

      router.push(`/vacancies/${vacancy.id}`);
    },
  });

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const salaryMinValue = String(
      formData.get("salary_min") ?? ""
    ).trim();

    const salaryMaxValue = String(
      formData.get("salary_max") ?? ""
    ).trim();

    const deadlineValue = String(
      formData.get("application_deadline") ?? ""
    ).trim();

    const data: CreateVacancyInput = {
      title: String(
        formData.get("title") ?? ""
      ),

      company_name: String(
        formData.get("company_name") ?? ""
      ),

      company_logo_url: String(
        formData.get("company_logo_url") ?? ""
      ),

      location: String(
        formData.get("location") ?? ""
      ),

      employment_type: String(
        formData.get("employment_type") ?? ""
      ),

      workplace_type: String(
        formData.get("workplace_type") ?? ""
      ),

      description: String(
        formData.get("description") ?? ""
      ),

      requirements: String(
        formData.get("requirements") ?? ""
      ),

      salary_min: salaryMinValue
        ? Number(salaryMinValue)
        : null,

      salary_max: salaryMaxValue
        ? Number(salaryMaxValue)
        : null,

      salary_currency: String(
        formData.get("salary_currency") ?? "IDR"
      ),

      application_deadline:
        deadlineValue || null,

      is_active:
        formData.get("is_active") === "on",
    };

    mutation.mutate(data);
  }

  return (
    <>
      <SiteHeader />

      <main>
        {/* Figma-style hero */}
        <section className="bg-[#18181b] text-white">
          <div className="mx-auto max-w-[1110px] px-6 py-12 sm:px-8 lg:py-14">
            <div className="flex flex-wrap items-center gap-5">
              <h1 className="text-[32px] font-bold tracking-[-0.02em] sm:text-[36px]">
                Buat lowongan pekerjaan
              </h1>

              <Image
                src="/hero-pill.png"
                alt=""
                width={241}
                height={78}
                className="hidden h-[58px] w-auto sm:block"
                priority
              />
            </div>

            <p className="mt-4 max-w-[560px] text-[14px] leading-6 text-zinc-300">
              Dicoding Jobs menghubungkan industri dengan talenta
              yang tepat.
              <br />
              Mencari tim baru tidak harus melelahkan dan boros biaya.
            </p>
          </div>
        </section>

        {/* Form */}
        <section className="mx-auto max-w-[650px] px-6 py-10 sm:px-8 sm:py-12">
          <form
            onSubmit={handleSubmit}
            className="space-y-7"
          >
            {/* Title */}
            <div>
              <label
                htmlFor="title"
                className="mb-2 block text-[14px] font-medium text-zinc-800"
              >
                Judul lowongan{" "}
                <span className="text-red-500">*</span>
              </label>

              <input
                id="title"
                name="title"
                type="text"
                required
                placeholder="Masukkan judul lowongan"
                className="h-[44px] w-full border border-zinc-300 bg-white px-4 text-[14px] text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-blue-500"
              />

              <p className="mt-2 text-[12px] text-zinc-500">
                Contoh: Android Native Developer
              </p>
            </div>

            {/* Company */}
            <div>
              <label
                htmlFor="company_name"
                className="mb-2 block text-[14px] font-medium text-zinc-800"
              >
                Nama perusahaan{" "}
                <span className="text-red-500">*</span>
              </label>

              <input
                id="company_name"
                name="company_name"
                type="text"
                required
                placeholder="Masukkan nama perusahaan"
                className="h-[44px] w-full border border-zinc-300 bg-white px-4 text-[14px] text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-blue-500"
              />
            </div>

            {/* Company logo */}
            <div>
              <label
                htmlFor="company_logo_url"
                className="mb-2 block text-[14px] font-medium text-zinc-800"
              >
                URL logo perusahaan
              </label>

              <input
                id="company_logo_url"
                name="company_logo_url"
                type="url"
                placeholder="https://example.com/logo.png"
                className="h-[44px] w-full border border-zinc-300 bg-white px-4 text-[14px] text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-blue-500"
              />
            </div>

            {/* Employment type */}
            <fieldset>
              <legend className="mb-3 text-[14px] font-medium text-zinc-800">
                Tipe pekerjaan{" "}
                <span className="text-red-500">*</span>
              </legend>

              <div className="space-y-3 text-[14px] text-zinc-700">
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="radio"
                    name="employment_type"
                    value="full_time"
                    defaultChecked
                    className="h-4 w-4"
                  />

                  <span>Full-Time</span>
                </label>

                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="radio"
                    name="employment_type"
                    value="part_time"
                    className="h-4 w-4"
                  />

                  <span>Part-Time</span>
                </label>

                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="radio"
                    name="employment_type"
                    value="contract"
                    className="h-4 w-4"
                  />

                  <span>Kontrak</span>
                </label>

                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="radio"
                    name="employment_type"
                    value="internship"
                    className="h-4 w-4"
                  />

                  <span>Intern</span>
                </label>
              </div>
            </fieldset>

            {/* Deadline */}
            <div>
              <label
                htmlFor="application_deadline"
                className="mb-2 block text-[14px] font-medium text-zinc-800"
              >
                Aktif hingga
              </label>

              <input
                id="application_deadline"
                name="application_deadline"
                type="date"
                className="h-[44px] w-full border border-zinc-300 bg-white px-4 text-[14px] text-zinc-800 outline-none focus:border-blue-500"
              />
            </div>

            {/* Location */}
            <div>
              <label
                htmlFor="location"
                className="mb-2 block text-[14px] font-medium text-zinc-800"
              >
                Lokasi{" "}
                <span className="text-red-500">*</span>
              </label>

              <input
                id="location"
                name="location"
                type="text"
                required
                placeholder="Contoh: Bandung"
                className="h-[44px] w-full border border-zinc-300 bg-white px-4 text-[14px] text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-blue-500"
              />
            </div>

            {/* Workplace type */}
            <div>
              <label
                htmlFor="workplace_type"
                className="mb-2 block text-[14px] font-medium text-zinc-800"
              >
                Sistem kerja{" "}
                <span className="text-red-500">*</span>
              </label>

              <select
                id="workplace_type"
                name="workplace_type"
                defaultValue="hybrid"
                className="h-[44px] w-full border border-zinc-300 bg-white px-4 text-[14px] text-zinc-800 outline-none focus:border-blue-500"
              >
                <option value="onsite">
                  On-site
                </option>

                <option value="hybrid">
                  Hybrid
                </option>

                <option value="remote">
                  Remote
                </option>
              </select>
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="description"
                className="mb-2 block text-[14px] font-medium text-zinc-800"
              >
                Deskripsi{" "}
                <span className="text-red-500">*</span>
              </label>

              <textarea
                id="description"
                name="description"
                required
                rows={9}
                placeholder="Tuliskan deskripsi pekerjaan..."
                className="w-full resize-y border border-zinc-300 bg-white px-4 py-3 text-[14px] leading-6 text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-blue-500"
              />

              <p className="mt-2 text-[12px] text-zinc-500">
                Jelaskan tanggung jawab dan gambaran pekerjaan
                secara jelas.
              </p>
            </div>

            {/* Requirements */}
            <div>
              <label
                htmlFor="requirements"
                className="mb-2 block text-[14px] font-medium text-zinc-800"
              >
                Requirements{" "}
                <span className="text-red-500">*</span>
              </label>

              <textarea
                id="requirements"
                name="requirements"
                required
                rows={7}
                placeholder="Tuliskan persyaratan kandidat..."
                className="w-full resize-y border border-zinc-300 bg-white px-4 py-3 text-[14px] leading-6 text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-blue-500"
              />
            </div>

            {/* Salary */}
            <fieldset>
              <legend className="mb-2 text-[14px] font-medium text-zinc-800">
                Rentang gaji per bulan
              </legend>

              <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <div className="flex flex-1">
                  <span className="flex h-[44px] items-center border border-r-0 border-zinc-300 bg-zinc-50 px-4 text-[13px] text-zinc-700">
                    Rp
                  </span>

                  <input
                    id="salary_min"
                    name="salary_min"
                    type="number"
                    min="0"
                    placeholder="Minimum"
                    className="h-[44px] min-w-0 flex-1 border border-zinc-300 bg-white px-4 text-[14px] text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-blue-500"
                  />
                </div>

                <span className="text-center text-zinc-500">
                  -
                </span>

                <div className="flex flex-1">
                  <span className="flex h-[44px] items-center border border-r-0 border-zinc-300 bg-zinc-50 px-4 text-[13px] text-zinc-700">
                    Rp
                  </span>

                  <input
                    id="salary_max"
                    name="salary_max"
                    type="number"
                    min="0"
                    placeholder="Maximum (opsional)"
                    className="h-[44px] min-w-0 flex-1 border border-zinc-300 bg-white px-4 text-[14px] text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-blue-500"
                  />
                </div>
              </div>

              <input
                type="hidden"
                name="salary_currency"
                value="IDR"
              />

              <p className="mt-2 text-[12px] leading-5 text-zinc-500">
                Anda tidak perlu mengisi kolom maksimum jika
                yang dimasukkan adalah gaji pokok.
              </p>
            </fieldset>

            {/* Active */}
            <label className="flex cursor-pointer items-center gap-3 text-[14px] text-zinc-700">
              <input
                name="is_active"
                type="checkbox"
                defaultChecked
                className="h-4 w-4"
              />

              <span>Tampilkan lowongan sebagai aktif</span>
            </label>

            {/* Error */}
            {mutation.isError && (
              <div className="border border-red-300 bg-red-50 px-4 py-3 text-[13px] text-red-700">
                <p className="font-semibold">
                  Gagal membuat lowongan.
                </p>

                <p className="mt-1 break-words">
                  {mutation.error.message}
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={mutation.isPending}
                className="bg-[#30455a] px-5 py-3 text-[14px] font-medium text-white transition hover:bg-[#26394b] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {mutation.isPending
                  ? "Membuat..."
                  : "Buat lowongan"}
              </button>

              <Link
                href="/"
                className="border border-zinc-300 bg-white px-5 py-3 text-[14px] font-medium text-zinc-700 transition hover:bg-zinc-50"
              >
                Batal
              </Link>
            </div>
          </form>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}