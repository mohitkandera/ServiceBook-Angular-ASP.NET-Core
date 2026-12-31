# 🛠️ ServiceBook – Service Booking System

ServiceBook is a full-stack web application developed using Angular, ASP.NET Core Web API, and SQL Server. It allows customers to explore services, book services online, and manage their bookings. Admins can manage bookings and update their status through an admin dashboard.

## 🚀 Technologies Used

### Frontend
- Angular
- TypeScript
- HTML5
- CSS3
- Bootstrap

### Backend
- ASP.NET Core Web API
- C#
- Entity Framework Core
- SQL Server

## ✨ Features

### 👤 Customer Features
- User Registration and Login
- Browse Available Services
- View Service Details
- Book Services Online
- Enter Customer Address
- View My Bookings
- Track Booking Status

### 🔐 Admin Features
- Admin Dashboard
- View All Bookings
- Manage Customer Bookings
- Update Booking Status
- View Booking Statistics

## 📂 Project Structure




├── ServiceBookingUI/       # Angular Frontend

├── ServiceBookingAPI/      # ASP.NET Core Web API
│   ├── Controllers/
│   ├── Models/
│   ├── Data/
│   ├── Program.cs
│   └── appsettings.json
│
└── .gitignore


## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/mohitkandera/ServiceBook-Angular-ASP.NET-Core.git
```

### 2. Setup Backend

Open the `ServiceBookingAPI` folder.

Update your SQL Server connection string in `appsettings.json`.

Run migrations if required:

```powershell
Add-Migration InitialCreate
Update-Database
```

Run the backend:

```bash
dotnet restore
dotnet run
```

### 3. Setup Frontend

Open the `ServiceBookingUI` folder.

Install dependencies:

```bash
npm install
```

Run Angular:

```bash
ng serve
```

Open in browser:

```text
http://localhost:4200
```

## 🔄 Application Workflow

1. Customer registers or logs in.
2. Customer browses available services.
3. Customer selects a service.
4. Customer confirms booking with address details.
5. Booking information is saved in SQL Server.
6. Admin views and manages bookings.
7. Admin updates booking status.

## 👨‍💻 Developer

**Mohit Kumar**
- live : (https://servicebook-ui.onrender.com/)
- GitHub: [mohitkandera](https://github.com/mohitkandera)
- LinkedIn: [Mohit Kumar](https://www.linkedin.com/in/mohit-kumar-163606298/)

---

⭐ If you like this project, don't forget to give it a star!
