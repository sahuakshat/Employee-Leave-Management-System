# 🏢 Employee Leave Management System

A web-based Employee Leave Management System developed to automate the leave application and approval process within an organization. The system provides separate dashboards for employees and administrators, enabling efficient leave management, real-time leave balance tracking, and automated leave record maintenance.

## 🚀 Features

### Employee Module
- Secure Login Authentication
- Employee Dashboard
- Profile Display (Photo, Employee ID, Name)
- View Leave Balances
- Apply for Leave Online
- Track Leave History
- Real-Time Leave Status Updates
- Logout Functionality

### Admin Module
- Secure Admin Login
- View Employee Leave Requests
- Approve or Reject Leave Applications
- Manage Employee Leave Records
- Add Compensatory Leave (COL)
- Monitor Leave Balances

### Leave Types Supported
- Medical Leave
- Casual Leave (CL)
- On-Duty Leave
- Compensatory Leave (COL)

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- PHP

### Database
- MySQL

### Development Tools
- XAMPP
- phpMyAdmin
- Visual Studio Code

### Automation
- Windows Task Scheduler (Monthly Leave Credit)

## 📂 Project Structure

```text
employee-leave-management-system/
│
├── frontend/
│   ├── index.html
│   ├── employee.html
│   ├── admin.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── db_connect.php
│   ├── login.php
│   ├── apply_leave.php
│   ├── fetch_leaves.php
│   ├── fetch_admin_leaves.php
│   ├── update_leave_status.php
│   ├── get_leave_balance.php
│   ├── update_monthly_leave.php
│   └── test_db.php
│
├── uploads/
│
└── database/
    └── employee_leave_management.sql
```

## ⚙️ Installation & Setup

### 1. Install XAMPP
Download and install XAMPP.

### 2. Start Services
Start:
- Apache
- MySQL

### 3. Create Database

Open phpMyAdmin and create:

```sql
CREATE DATABASE employee_leave_management;
```

Import the provided SQL file into the database.

### 4. Move Project Folder

Copy the project folder to:

```text
C:\xampp\htdocs\
```

### 5. Run the Project

Open your browser:

```text
http://localhost/employee-leave-management-system/frontend/index.html
```

## 🔄 Workflow

1. Employee logs into the system.
2. Employee applies for leave.
3. Leave request is stored in the database.
4. Admin reviews the request.
5. Admin approves or rejects the request.
6. Leave status is updated.
7. Leave balance is automatically maintained.
8. Employee can track leave history and approval status.

## 📈 Future Enhancements

- Email Notifications
- SMS Alerts
- Mobile Application
- Biometric Attendance Integration
- Payroll Management Integration
- Cloud Deployment
- AI-Based Leave Analytics

## 📄 License

This project was developed for educational and learning purposes. Feel free to use, modify, and enhance it for personal or academic projects.

⭐ If you found this project useful, consider giving the repository a star.
