# Dicoding Jobs - Product Engineer Intern Technical Test

A full-stack job vacancy application built for the Dicoding Product Engineer Intern Technical Test.

The application supports the two main user stories:

- Recruiters can create new job vacancies.
- Job seekers can search vacancies by job title and view vacancy details.

## Tech Stack

### Backend

- Python
- Django
- Django REST Framework
- django-cors-headers
- python-dotenv
- SQLite

### Frontend

- Next.js
- TypeScript
- Tailwind CSS
- TanStack Query
- Playwright

## Features

### Recruiter

- Create a new vacancy
- Add company and job information
- Set employment type
- Set workplace type
- Set salary range
- Set application deadline
- Activate or deactivate a vacancy
- Validate salary ranges

### Job Seeker

- View available vacancies
- Search vacancies by job title
- View vacancy details

## Project Structure

```text
dicoding-jobs-tech-test/
├── backend/
│   ├── config/
│   ├── vacancies/
│   ├── .env.example
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── e2e/
│   ├── lib/
│   ├── public/
│   ├── package.json
│   └── playwright.config.ts
│
├── .gitignore
└── README.md
```

## Backend Setup

### 1. Open the backend directory

```bash
cd backend
```

### 2. Create a Python virtual environment

Windows:

```powershell
py -m venv .venv
```

macOS/Linux:

```bash
python3 -m venv .venv
```

### 3. Activate the virtual environment

Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Windows Command Prompt:

```cmd
.venv\Scripts\activate
```

macOS/Linux:

```bash
source .venv/bin/activate
```

### 4. Install backend dependencies

```bash
pip install -r requirements.txt
```

### 5. Create the environment file

Copy `.env.example` to `.env`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS/Linux:

```bash
cp .env.example .env
```

Then configure `.env`:

```env
DJANGO_SECRET_KEY=your-secret-key
DJANGO_DEBUG=True
```

You can generate a Django secret key with:

```bash
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

### 6. Run database migrations

Windows:

```powershell
py manage.py migrate
```

macOS/Linux:

```bash
python manage.py migrate
```

### 7. Start Django

Windows:

```powershell
py manage.py runserver
```

macOS/Linux:

```bash
python manage.py runserver
```

The backend will run at:

```text
http://127.0.0.1:8000
```

The vacancy API is available at:

```text
http://127.0.0.1:8000/api/v1/vacancies/
```

## Frontend Setup

Open another terminal from the repository root.

### 1. Enter the frontend directory

```bash
cd frontend
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

The frontend expects the Django API to be running at:

```text
http://127.0.0.1:8000
```

## Main Routes

### Vacancy List

```text
http://localhost:3000
```

Displays available job vacancies and provides title search.

### Vacancy Detail

```text
http://localhost:3000/vacancies/{id}
```

Example:

```text
http://localhost:3000/vacancies/1
```

### Create Vacancy

```text
http://localhost:3000/vacancies/new
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/v1/vacancies/` | List vacancies |
| GET | `/api/v1/vacancies/?search=engineer` | Search vacancies by title |
| GET | `/api/v1/vacancies/{id}/` | Get vacancy details |
| POST | `/api/v1/vacancies/` | Create vacancy |
| PUT | `/api/v1/vacancies/{id}/` | Update vacancy |
| PATCH | `/api/v1/vacancies/{id}/` | Partially update vacancy |
| DELETE | `/api/v1/vacancies/{id}/` | Delete vacancy |

## Running Tests

### Backend Tests

From the `backend` directory:

Windows:

```powershell
py manage.py test
```

macOS/Linux:

```bash
python manage.py test
```

The backend test suite covers:

- Vacancy model salary validation
- Vacancy list API
- Vacancy detail API
- Vacancy title search
- Vacancy creation
- Invalid salary API validation

Current backend test count: **6 tests**.

### Frontend End-to-End Tests

From the `frontend` directory, install the Playwright Chromium browser if needed:

```bash
npx playwright install chromium
```

Then run:

```bash
npx playwright test
```

The Playwright test suite covers:

1. User opens the vacancy list page.
2. User searches for a vacancy by title.
3. User views vacancy details.

Current Playwright test count: **3 tests**.

The Playwright tests mock vacancy API responses with deterministic fixture data, so the Django server does not need to be running while executing the E2E suite.

## Frontend Quality Checks

From the `frontend` directory:

### Lint

```bash
npm run lint
```

### Production Build

```bash
npm run build
```

### Playwright Tests

```bash
npx playwright test
```

## Backend Quality Checks

From the `backend` directory:

Windows:

```powershell
py manage.py check
py manage.py test
```

macOS/Linux:

```bash
python manage.py check
python manage.py test
```

## Validation

The backend validates vacancy salary ranges.

This is valid:

```text
salary_min = 5,000,000
salary_max = 10,000,000
```

This is invalid:

```text
salary_min = 10,000,000
salary_max = 5,000,000
```

When the salary range is invalid, the API returns HTTP `400 Bad Request`.

## Database

The project uses SQLite for local development.

SQLite is a SQL database and keeps the project simple to run locally without requiring an additional database server.

The local database file is excluded from Git.

A fresh local database can be created by running migrations:

Windows:

```powershell
py manage.py migrate
```

macOS/Linux:

```bash
python manage.py migrate
```

## UI

The interface is based on the Dicoding Jobs Figma reference provided with the technical test.

The application includes reusable UI components such as:

- `JobCard`
- `SiteHeader`
- `SiteFooter`

The following pages were styled to follow the supplied design reference:

- Vacancy list and search
- Vacancy detail
- Create vacancy

## State Management and API Fetching

TanStack Query is used to manage asynchronous API state.

It handles:

- Vacancy list fetching
- Vacancy detail fetching
- Vacancy creation
- Loading states
- Error states
- Query cache invalidation after vacancy creation

## Environment and Security

The real Django secret key is stored locally in:

```text
backend/.env
```

This file is excluded from Git.

Only the configuration template is committed:

```text
backend/.env.example
```

Example:

```env
DJANGO_SECRET_KEY=change-me
DJANGO_DEBUG=True
```

Other local or generated files are also excluded from Git, including:

```text
backend/.venv/
backend/db.sqlite3
frontend/node_modules/
frontend/.next/
frontend/playwright-report/
frontend/test-results/
```

## Final Verification Commands

### Back-end

Windows:

```powershell
cd backend
py manage.py check
py manage.py test
```

macOS/Linux:

```bash
cd backend
python manage.py check
python manage.py test
```

### Front-end

```bash
cd frontend
npm run lint
npm run build
npx playwright test
```

## Technical Test

This project was created for the Dicoding Product Engineer Intern technical assessment.
