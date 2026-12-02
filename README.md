# 🐾 Pet Care Assistant
### Smart Pet Care Management Platform

<p align="center">
  A full-stack web application that helps pet owners organize their pets' daily care, health records, profiles and important reminders.
</p>

---

## 📌 About the Project

**Pet Care Assistant** is a web-based pet-care management platform designed to make everyday pet care easier and more organized.

Users can create personal accounts, manage multiple pets, maintain health records, upload pet photos and schedule important care reminders.

The application uses a cloud database to store user information securely and provides an easy-to-use interface for managing pet-care activities.

---

## 🌐 Website Screenshots

The following screenshots demonstrate the main pages and functionality of the application.

### 1. Homepage

The homepage introduces the Pet Care Assistant platform and provides navigation to its main features.

<img width="938" height="497" alt="image" src="https://github.com/user-attachments/assets/a437e2f0-92ae-4e48-84a4-64d0b282a9d6" />


### 2. Sign Up Page

New users can create personal accounts using their name, email address and password.

<img width="374" height="387" alt="image" src="https://github.com/user-attachments/assets/29e3dadc-b16c-43ec-95a6-806256fae226" />


### 3. Login Page

Registered users can securely log in and access their personal pet-care information.


### 4. Dashboard

The dashboard provides an overview of the user's pet-care activities and information.

<img width="925" height="459" alt="image" src="https://github.com/user-attachments/assets/f6a742d8-e4c1-4255-82cb-920ed8a575f3" />


### 5. Pet Management

Users can add and manage their pets, including their names, breeds and photos.

![Pet Management](screenshots/pets.png)

### 6. Health Records

Users can maintain and organize important health information for their pets.

<img width="948" height="493" alt="image" src="https://github.com/user-attachments/assets/85898680-15c5-4635-af21-ea2eefe7037e" />


### 7. Reminders

Users can organize important activities, including feeding schedules and vaccination reminders.

![Reminders](screenshots/reminders.png)

### 8. Pet Care Guide

The guide provides general educational information to help pet owners understand everyday pet-care needs.

![Pet Care Guide]<img width="929" height="490" alt="image" src="https://github.com/user-attachments/assets/3a402d6e-1a5e-401c-b2da-525fe90c7fc6" />


### 9. Services

The services page presents the pet-care features available through the platform.

<img width="930" height="496" alt="image" src="https://github.com/user-attachments/assets/b5c24587-4604-4661-bc8e-2de8c52fe49c" />


---

## ✨ Main Features

### 👤 User Authentication
- New user registration.
- Secure email and password login.
- Individual user accounts.
- Personal account access.

### 🐶 Pet Management
- Add multiple pets.
- Store pet names and breed information.
- Upload pet photos.
- Manage pet profiles.

### 🩺 Health Management
- Maintain pet health records.
- Organize important health information.
- Keep pet-care details accessible.

### ⏰ Reminder Management
- Create pet-care reminders.
- Organize feeding schedules.
- Track vaccination reminders.
- Manage important activities.

### 📚 Pet Care Guide
- General educational pet-care information.
- Helpful care guidance.
- Information for responsible pet ownership.

### ☁️ Cloud Database
- Supabase PostgreSQL database.
- Cloud-based data storage.
- User-specific data access.
- Supabase Storage for pet photos.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend API |
| Supabase | Authentication and database |
| PostgreSQL | Relational database |
| Supabase Storage | Pet photo storage |
| Git | Version control |
| GitHub | Source code hosting |

---

## 🏗️ System Architecture

```text
                    USER
                      |
                      v
              PET CARE ASSISTANT
                   WEBSITE
                      |
                      v
                  FRONTEND
             HTML + CSS + JavaScript
                      |
                      v
                   BACKEND
                Node.js + Express
                      |
                      v
                  SUPABASE
                 /        \
                /          \
               v            v
          PostgreSQL     Supabase
           Database       Storage
               |          Pet Photos
               |
               v
        User Information
        Pet Details
        Health Records
        Reminders
```

---

## 🗄️ Database Structure

The application uses **Supabase PostgreSQL** for cloud database management.

The configured database tables include:

| Table | Description |
|---|---|
| `profiles` | Stores user profile information |
| `pets` | Stores pet details |
| `health_records` | Stores pet health information |
| `reminders` | Stores pet-care reminders |
| `saved_advice` | Reserved table for saved advice |
| `user_data` | Stores user-specific application data |

### Database Security

- Row Level Security (RLS) enabled.
- User-specific database access.
- Authentication-based access control.
- Pet photo storage policies.

---

## 🔐 Authentication and Data Security

Supabase Authentication is used for user registration and login.

The application is designed to provide:

- Individual user accounts.
- Email and password authentication.
- Protected access to personal information.
- User-specific database records.
- Secure storage of application credentials.

---

## ⚙️ Installation and Setup

Follow these instructions to run the project locally.

### Prerequisites

Install:

- Node.js
- npm
- Visual Studio Code
- Git
- Supabase account

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open the Project

```bash
cd Pet-Care-Assistant
```

Open the project folder in Visual Studio Code.

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the project root.

Add the Supabase project configuration required by your backend:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
PORT=3000
CLIENT_ORIGIN=http://localhost:5500,http://127.0.0.1:5500
```

Use your own Supabase project credentials.

Never upload your private `.env` file or secret keys to GitHub.

### Step 5: Start the Backend

```bash
npm start
```

The backend runs on port 3000.

### Step 6: Start the Frontend

Open `index.html` using the Visual Studio Code Live Server extension.

The frontend normally runs at:

`http://127.0.0.1:5500`

---

## 🧪 Testing

The following test scenarios can be used to evaluate the application:

1. Register a new user account.
2. Log in using registered credentials.
3. Add a new pet profile.
4. Upload a pet photo.
5. Add a health record.
6. Create a pet-care reminder.
7. Open the Pet Care Guide.
8. Log out and log in again.
9. Verify that saved information remains available.
10. Check that users cannot access another user's private records.

---

## 🚀 Future Enhancements

- Veterinary appointment management.
- Advanced vaccination tracking.
- Pet activity tracking.
- Push notifications.
- Improved health-record organization.
- Mobile application support.
- Multiple language support.

---

## ⚠️ Disclaimer

Pet Care Assistant provides general educational pet-care information. It does not replace professional veterinary diagnosis, treatment or medical advice. Consult a qualified veterinarian for medical concerns.

---

## 👩‍💻 Project Information

**Project Name:** Pet Care Assistant

**Project Type:** Full-Stack Web Application

**Frontend:** HTML, CSS, JavaScript

**Backend:** Node.js, Express.js

**Database:** Supabase PostgreSQL

**Authentication:** Supabase Auth

**Storage:** Supabase Storage

**Version Control:** GitHub

---

## ❤️ Conclusion

Pet Care Assistant brings important pet-care management features together in one platform. It helps pet owners manage pet profiles, organize health information, schedule reminders and access general pet-care educational resources.

The project demonstrates the integration of frontend development, backend technologies, cloud database management and user authentication in a practical full-stack web application.

<p align="center">
  <strong>Made with ❤️ for Pet Lovers 🐾</strong>
</p>
