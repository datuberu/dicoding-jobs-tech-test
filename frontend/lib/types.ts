export type Vacancy = {
  id: number;
  title: string;
  company_name: string;
  company_logo_url: string;
  location: string;
  employment_type: string;
  workplace_type: string;
  description: string;
  requirements: string;
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string;
  application_deadline: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type CreateVacancyInput = {
  title: string;
  company_name: string;
  company_logo_url: string;
  location: string;
  employment_type: string;
  workplace_type: string;
  description: string;
  requirements: string;
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string;
  application_deadline: string | null;
  is_active: boolean;
};