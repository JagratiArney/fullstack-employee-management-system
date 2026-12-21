# Employee Management System (EMS)

A full-stack Employee Management System built using **React.js, Django REST Framework, and SQLite**. The application provides role-based access for administrators and employees, with employee management, authentication, dashboards, and profile management.

## 🚀 Features

### Admin Dashboard
- Secure admin login using JWT authentication.
- View all employee records.
- Add, edit, and delete employees.
- Search and filter employee records.
- View employee statistics and dashboard charts.
- Manage employee information.

### Employee Dashboard
- Secure employee login.
- View personal employee information.
- View individual dashboard statistics.
- Update personal name and email.
- Access only their own employee record.

### Authentication & Security
- JWT-based authentication.
- Role-based access control.
- Protected frontend routes.
- Django REST Framework permissions.
- Environment-based Django secret key configuration.

## 🛠️ Technologies Used

| Category | Technology |
|---|---|
| Frontend | React.js, JavaScript, CSS |
| Backend | Python, Django |
| API | Django REST Framework |
| Database | SQLite |
| Authentication | JWT |
| HTTP Client | Axios |
| Routing | React Router DOM |
| Tools | VS Code, Git, GitHub |

## 📁 Project Structure

```text
fullstack_ems/
│
├── backend/
│   ├── config/
│   ├── employees/
│   ├── manage.py
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/JagratiArney/fullstack-employee-management-system.git

cd fullstack-employee-management-system
```

### 2. Backend Setup

Open a terminal:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv env
```

Activate it on Windows:

```powershell
.\env\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend folder:

```env
SECRET_KEY=your-own-generated-secret-key
DEBUG=True
```

Generate a secure Django secret key using:

```bash
python -c "import secrets; print(secrets.token_urlsafe(50))"
```

Paste the generated key into your local `.env` file.

**Never upload your actual `.env` file to GitHub.**

### 4. Database Setup

Run migrations:

```bash
python manage.py migrate
```

Create an admin account:

```bash
python manage.py createsuperuser
```

Start the Django server:

```bash
python manage.py runserver
```

Backend URL:

`http://127.0.0.1:8000/`

### 5. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

`http://localhost:5173/`

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/token/` | Obtain JWT token |
| POST | `/api/token/refresh/` | Refresh JWT token |
| GET | `/api/me/` | Get logged-in user details |
| GET | `/api/employees/` | Retrieve employee records |
| POST | `/api/employees/` | Add employee (Admin) |
| PUT/PATCH | `/api/employees/<id>/` | Update employee |
| DELETE | `/api/employees/<id>/` | Delete employee (Admin) |
| GET | `/api/dashboard-stats/` | Retrieve dashboard statistics |

## 🔐 User Roles

**Administrator**
- Can view and manage all employee records.
- Can add, update, and delete employees.
- Can access administrative dashboard statistics.

**Employee**
- Can view their own employee record.
- Can update permitted personal details.
- Cannot manage other employees.

## 📸 Screenshots

### Login Page

![EMS Login Page](screenshots/login.png)
### Admin Dashboard

![EMS Admin Dashboard](screenshots/admin-dashboard.png)

### Employee Dashboard

![EMS Employee Dashboard](screenshots/EmployeeDashboard.PNG)

## 👨‍💻 Developer

**Jagrati Arney**

GitHub: [JagratiArney](https://github.com/JagratiArney)

Project Repository: [Full Stack Employee Management System](https://github.com/JagratiArney/fullstack-employee-management-system)

---

*This project was developed as a full-stack development portfolio project to demonstrate frontend development, backend API development, database operations, authentication, and role-based access control.*