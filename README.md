# Agerly – Car Rental System

## 1. Project Overview

Agerly is a car rental web application developed as an academic team project.

The project aims to provide a web interface for browsing cars, viewing car details, and accessing car rental-related pages.

It was developed to practice frontend and backend web development, version control, teamwork, and software project management.

## 2. Main Features

The project includes the following pages and interfaces:

- **Home Page:** Displays the car rental application and available cars.
- **Car Details:** Displays information about selected cars.
- **User Authentication:** Authentication module.
- **Booking:** Booking page interface.
- **Payment:** Payment interface.
- **Cancellation:** Booking cancellation page interface.

*Note: The Payment section is an interface and does not represent a confirmed integration with a real payment gateway.*

## 3. Technologies Used

- **Frontend:** HTML, CSS, JavaScript.
- **Backend:** Python, Django.
- **Version Control:** Git and GitHub.
- **Continuous Integration:** GitHub Actions.
- **Deployment:** Railway (deployment link to be added after successful deployment).

## 4. Project Structure

The repository contains the Django project, frontend resources, templates, and supporting configuration files.

Main folders currently visible in the `frontend` branch include:

- `CarDetails_/`
- `accounts/`
- `agerly/`
- `images/`
- `static/`
- `templates/`

## 5. Local Setup Instructions

### Prerequisites

- Python 3.11
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/HebaMohamedAhmed/Agerly.git
```

### Step 2: Navigate to the project folder

```bash
cd Agerly
```

### Step 3: Create a virtual environment

```bash
python -m venv venv
```

### Step 4: Activate the virtual environment

**Windows:**

```bash
venv\Scripts\activate
```

**macOS / Linux:**

```bash
source venv/bin/activate
```

### Step 5: Install dependencies

```bash
pip install -r requirements.txt
```

### Step 6: Apply database migrations

```bash
python manage.py migrate
```

### Step 7: Start the development server

```bash
python manage.py runserver
```

Open the local development address displayed in the terminal in your browser.

*Note: These are the basic Django setup steps. Any additional environment variables or database configuration required by the project must also be provided.*

## 6. Version Control Workflow

Git and GitHub are used to manage source code and track development changes.

The project uses feature branches to organize work. Pull Requests are used to propose and review changes before merging them into the target branch.

## 7. Continuous Integration

GitHub Actions is used to automate Django system checks.

The workflow runs:

```bash
python manage.py check
```

This checks the Django project configuration for common issues. It does not represent a complete automated test suite.

## 8. Project Management Documentation

The project documentation should include:

- **Project Backlog:** A prioritized list of project features and tasks.
- **Milestones:** Project stages, objectives, deliverables, and progress.
- **Scrum Meeting Notes:** Records of team meetings, discussions, decisions, and action items.

These documents should be maintained inside the GitHub repository.

## 9. Deployment

The application deployment is being prepared using Railway.

**Live Application:** [Add the deployed application URL here]

## 10. Repository

[ Agerly – GitHub Repository ](https://github.com/HebaMohamedAhmed/Agerly)

## 11. Team

Developed collaboratively as an academic team project.
