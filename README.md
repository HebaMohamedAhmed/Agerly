# Agerly – Car Rental System

## Project Information

**Project Name:** Agerly – Car Rental System

**Course Instructor:** Wael AbdElrahman Ismail

**Team Members:**
- Esraa Shepl
- Heba Mohamed

---

## 1. Project Overview

Agerly is a web-based Car Rental System developed as an academic team project.

The main goal of the project is to provide a web application where users can browse cars, explore car details, and access different pages related to the car rental process.

The application is designed to organize the main steps of the car rental experience through different pages and interfaces, including the home page, car details, booking, and payment.

The project also provides an opportunity to apply practical software development concepts, including frontend development, backend development, database management, version control, teamwork, and software project management.

The development process is organized using Git and GitHub to manage the source code, separate development work into features, and integrate the completed features into the project.

---

## 2. Project Features

The project is divided into several main features, each responsible for a specific part of the car rental application.

### 2.1 Home Page

The Home Page is the main entry point of the application.

It introduces the car rental website and provides users with access to the main sections of the application.

### 2.2 Car Details

The Car Details feature is responsible for displaying information about a selected car.

It allows users to view the details of a car before proceeding with the rental process.

### 2.3 User Authentication

The Authentication module is responsible for the user authentication section of the application.

It is included as part of the project to support the user account functionality.

### 2.4 Booking

The Booking feature provides the booking page interface.

It represents the booking section of the car rental process, where users can access the booking-related information and interface.

### 2.5 Payment

The Payment feature provides the payment page interface as part of the rental process.

**Note:** The Payment section is an interface and does not represent a confirmed integration with a real payment gateway.

---

## 3. Technologies Used

The project uses the following technologies and development tools:

### Frontend

- **HTML:** Used to structure the web pages and their content.
- **CSS:** Used to style the pages and control their visual appearance.
- **JavaScript:** Used to add functionality and interactivity to the frontend.

### Backend

- **Python:** Used as the main backend programming language.
- **Django:** Used as the backend web framework for the application.

### Version Control and Collaboration

- **Git:** Used to track code changes and manage different versions of the project.
- **GitHub:** Used to host the repository, manage branches, and collaborate through Pull Requests.

### Continuous Integration

- **GitHub Actions:** Used to automate Django system checks through a workflow.

### Deployment

- **Railway:** Used to host and deploy the web application so that it can be accessed online.

---

## 4. Project Structure

The repository contains the Django project, frontend resources, templates, and supporting configuration files.

The main folders currently visible in the `frontend` branch include:

- `CarDetails_/`: Contains resources related to the car details feature.
- `accounts/`: Contains the user authentication module.
- `agerly/`: Contains the main Django project configuration.
- `images/`: Contains image resources used in the application.
- `static/`: Contains static resources such as CSS files.
- `templates/`: Contains the HTML templates used by the Django application.

Other project files include:

- `manage.py`: Django command-line utility used to manage the project.
- `requirements.txt`: Contains the Python dependencies required by the project.
- `index.html`: Frontend home page file.
- `script.js`: JavaScript resources.
- `style.css`: Main stylesheet.
- `railway.json`: Railway deployment configuration.
- `django.yml`: GitHub Actions workflow configuration.

The repository structure may contain additional feature folders and files in other branches.

---

## 5. Local Setup Instructions

Follow the instructions below to download the project and run it on your local machine.

### 5.1 Prerequisites

Before starting, make sure the following tools are installed:

- Python 3.11
- Git
- A code editor such as Visual Studio Code
- A web browser

### 5.2 Clone the Repository

First, clone the project repository from GitHub:

```bash
git clone https://github.com/HebaMohamedAhmed/Agerly.git
```

### 5.3 Navigate to the Project Directory

Move into the project folder:

```bash
cd Agerly
```

### 5.4 Create a Virtual Environment

Create a virtual environment to keep the project's Python dependencies separate from other Python projects:

```bash
python -m venv venv
```

### 5.5 Activate the Virtual Environment

Activate the environment according to your operating system.

**Windows:**

```bash
venv\Scripts\activate
```

**macOS / Linux:**

```bash
source venv/bin/activate
```

### 5.6 Install Project Dependencies

Install the required packages listed in the `requirements.txt` file:

```bash
pip install -r requirements.txt
```

### 5.7 Apply Database Migrations

Run the following command to apply the Django database migrations:

```bash
python manage.py migrate
```

### 5.8 Run the Development Server

Start the Django development server:

```bash
python manage.py runserver
```

After the server starts successfully, open the local development address displayed in the terminal in your web browser.

**Additional Configuration:**

If the project requires environment variables or additional database settings, these must be configured before running the application.

---

## 6. Version Control and Development Workflow

Git and GitHub are used to organize the development process and manage collaboration between team members.

The project follows a feature-first development workflow. This means that development work is divided into separate features, and each feature is developed in its own dedicated branch.

### 6.1 Feature Branches

A separate branch is created for each feature instead of developing all features directly in the main project branch.

For example, the project uses feature branches such as:

- `Booking`
- `Payment`
- `CarDetails_`
- `accounts`

Each branch contains the changes and files related to its corresponding feature.

This approach helps keep the development work organized and allows team members to work on different features independently.

### 6.2 Commits and Push

During development, changes are saved using Git commits.

Each commit records a set of changes with a descriptive message.

After committing the changes, the branch is pushed to GitHub so that the work is available in the remote repository.

### 6.3 Pull Requests

When a feature is completed, a Pull Request (PR) is created on GitHub.

The Pull Request is used to propose merging the feature branch into the target branch.

It provides an opportunity to review the changes before integrating them into the project.

### 6.4 Merging Features

After the changes are reviewed and the feature is ready, the Pull Request can be merged into the target branch.

This allows the completed features to be integrated into the project while keeping the development process organized.

---

## 7. Continuous Integration (CI)

GitHub Actions is used to automate Django system checks.

A workflow is configured to install the project dependencies and execute the Django check command.

The main command executed by the workflow is:

```bash
python manage.py check
```

This command checks the Django project configuration and helps identify common configuration problems.

The workflow helps the team detect certain issues automatically when the configured GitHub events occur, such as pushes or Pull Requests.

**Note:** The configured Django system check is not a complete automated testing suite and does not guarantee that all application features work correctly.

---

## 8. Project Management Documentation

Project management documentation is maintained inside the GitHub repository to organize the development process and track the project's progress.

The documentation includes the following:

### 8.1 Project Backlog

The Project Backlog contains a list of the project's features, requirements, and development tasks.

It helps the team organize the work that needs to be completed and keep track of project requirements and priorities.

The backlog is maintained and updated as the project progresses.

### 8.2 Milestones

Milestones are used to divide the project into development stages.

Each milestone represents a specific stage or objective and helps the team track the progress of the project.

Milestones can include the planned tasks, expected deliverables, and completion status of each stage.

### 8.3 Scrum Meeting Notes

Scrum meeting notes are used to document the team's meetings and discussions during the project.

These notes record important information such as:

- Meeting discussions.
- Progress updates.
- Completed tasks.
- Problems or challenges faced by the team.
- Decisions made during meetings.
- Tasks assigned for the next stage.

Maintaining these records helps the team follow the development progress and keep track of decisions and responsibilities.

---

## 9. Deployment

The Agerly web application is deployed using Railway.

Railway provides hosting for the application and makes it accessible online through a public URL.

**Live Application:**

https://agerly-production.up.railway.app/

Users can access the deployed application directly through the link above without running the project locally.

---

## 10. GitHub Repository

The complete project repository is available on GitHub:

**Repository Link:**

https://github.com/HebaMohamedAhmed/Agerly

The repository contains the project source code and development-related files.

---

## 11. Team Members

This project was developed collaboratively as an academic team project.

**Team Members:**

- **Esraa Shepl**
- **Heba Mohamed**

**Course Instructor:**

Wael AbdElrahman Ismail

