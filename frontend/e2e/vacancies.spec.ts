import { expect, test, type Page } from "@playwright/test";

const vacancies = [
  {
    id: 1,
    title: "Frontend Engineer",
    company_name: "Dicoding",
    company_logo_url: "",
    location: "Jakarta",
    employment_type: "full_time",
    workplace_type: "hybrid",
    description: "Build frontend applications.",
    requirements: "Basic web development knowledge.",
    salary_min: 5_000_000,
    salary_max: 10_000_000,
    salary_currency: "IDR",
    application_deadline: null,
    is_active: true,
    created_at: "2026-07-30T00:00:00Z",
    updated_at: "2026-07-30T00:00:00Z",
  },
  {
    id: 2,
    title: "Product Designer",
    company_name: "Design Company",
    company_logo_url: "",
    location: "Bandung",
    employment_type: "full_time",
    workplace_type: "onsite",
    description: "Design digital products.",
    requirements: "Basic UI UX knowledge.",
    salary_min: null,
    salary_max: null,
    salary_currency: "IDR",
    application_deadline: null,
    is_active: true,
    created_at: "2026-07-30T00:00:00Z",
    updated_at: "2026-07-30T00:00:00Z",
  },
];

async function mockVacancyApi(page: Page) {
  await page.route(
    /\/api\/v1\/vacancies\//,
    async (route) => {
      const request = route.request();
      const url = new URL(request.url());

      if (request.method() !== "GET") {
        await route.fulfill({
          status: 405,
          contentType: "application/json",
          body: JSON.stringify({
            detail: "Method not allowed.",
          }),
        });

        return;
      }

      // GET /api/v1/vacancies/
      if (url.pathname === "/api/v1/vacancies/") {
        const search =
          url.searchParams.get("search")?.toLowerCase() ?? "";

        const results = search
          ? vacancies.filter((vacancy) =>
              vacancy.title.toLowerCase().includes(search)
            )
          : vacancies;

        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(results),
        });

        return;
      }

      // GET /api/v1/vacancies/:id/
      const detailMatch = url.pathname.match(
        /^\/api\/v1\/vacancies\/(\d+)\/$/
      );

      if (detailMatch) {
        const id = Number(detailMatch[1]);

        const vacancy = vacancies.find(
          (item) => item.id === id
        );

        if (!vacancy) {
          await route.fulfill({
            status: 404,
            contentType: "application/json",
            body: JSON.stringify({
              detail: "Not found.",
            }),
          });

          return;
        }

        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(vacancy),
        });

        return;
      }

      await route.fulfill({
        status: 404,
        contentType: "application/json",
        body: JSON.stringify({
          detail: "Not found.",
        }),
      });
    }
  );
}

test.beforeEach(async ({ page }) => {
  await mockVacancyApi(page);
});

test("user opens the vacancies list page", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      name: "Find Your Next Job",
    })
  ).toBeVisible();

  await expect(
    page.getByRole("heading", {
      name: "Frontend Engineer",
    })
  ).toBeVisible();

  await expect(
    page.getByRole("heading", {
      name: "Product Designer",
    })
  ).toBeVisible();
});

test("user searches a job by title", async ({
  page,
}) => {
  await page.goto("/");

  await page
    .getByPlaceholder("Search job title...")
    .fill("frontend");

  await page
    .getByRole("button", {
      name: "Search",
    })
    .click();

  await expect(
    page.getByRole("heading", {
      name: "Frontend Engineer",
    })
  ).toBeVisible();

  await expect(
    page.getByRole("heading", {
      name: "Product Designer",
    })
  ).toHaveCount(0);
});

test("user views vacancy details", async ({
  page,
}) => {
  await page.goto("/");

  const frontendCard = page
    .locator("article")
    .filter({
      hasText: "Frontend Engineer",
    });

  await frontendCard
    .getByRole("link", {
      name: "View details",
    })
    .click();

  await expect(page).toHaveURL(
    /\/vacancies\/1$/
  );

  await expect(
    page.getByRole("heading", {
      name: "Frontend Engineer",
    })
  ).toBeVisible();

  await expect(
    page.getByText("Build frontend applications.")
  ).toBeVisible();

  await expect(
    page.getByRole("heading", {
      name: "Requirements",
    })
  ).toBeVisible();
});