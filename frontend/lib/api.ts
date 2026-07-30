import type {
  CreateVacancyInput,
  Vacancy,
} from "./types";

const API_BASE_URL = "http://127.0.0.1:8000/api/v1";

export async function getVacancies(
  search = ""
): Promise<Vacancy[]> {
  const url = new URL(`${API_BASE_URL}/vacancies/`);

  if (search.trim()) {
    url.searchParams.set("search", search.trim());
  }

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error("Failed to fetch vacancies.");
  }

  return response.json();
}

export async function getVacancy(
  id: string
): Promise<Vacancy> {
  const response = await fetch(
    `${API_BASE_URL}/vacancies/${id}/`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch vacancy.");
  }

  return response.json();
}

export async function createVacancy(
  data: CreateVacancyInput
): Promise<Vacancy> {
  const response = await fetch(
    `${API_BASE_URL}/vacancies/`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();

    throw new Error(
      errorText || "Failed to create vacancy."
    );
  }

  return response.json();
}