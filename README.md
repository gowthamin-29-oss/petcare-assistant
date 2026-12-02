# 🐾 Pet Care Assistant

### Smart Pet Care Management & AI-Powered Assistance Platform

\<p align="center">
&#x20; \<strong>A complete full-stack web application designed to help pet owners manage their pets' daily care, health records, reminders and pet-care information.\</strong>
\</p>

---

## 📌 Project Overview

**Pet Care Assistant** is a full-stack web application developed to make pet care easier, smarter and more organized.

The platform allows pet owners to create personal accounts, manage multiple pets, maintain health records, schedule important reminders and receive AI-powered general pet-care guidance.

The application uses **HTML, CSS, JavaScript, Node.js, Express.js, Supabase and the Groq API** to provide an integrated pet-care management experience.

## 🌐 Website Screenshots

Add your actual website screenshots inside the `screenshots` folder.

### 1. Homepage

The homepage introduces Pet Care Assistant and provides navigation to the main services.



### 2. User Registration

Users can create their own accounts using their name, email and password.



### 3. User Login

Registered users can securely log in to access their personal pet-care information.



### 4. Dashboard

The dashboard provides an overview of the user's pet-care activities.



### 5. Pet Management

Users can add and manage their pets' information, including pet names, breeds and photos.



### 6. Health Records

Users can maintain health-related records for their pets.



### 7. Reminders

Users can organize important pet-care activities, such as feeding schedules and vaccination reminders.



### 8. AI Pet Care Assistant

Users can ask pet-care questions and receive general educational guidance through the AI integration.



---

## ✨ Key Features

### 👤 User Authentication

- User registration and login.
- Email and password authentication.
- Individual user accounts.
- Personal data access.

### 🐶 Pet Management

- Add multiple pets.
- Maintain pet details.
- Upload pet photos.
- Manage individual pet information.

### 🩺 Health Management

- Maintain pet health records.
- Organize health information.
- Keep important pet-care details accessible.

### ⏰ Smart Reminders

- Create pet-care reminders.
- Organize feeding and vaccination schedules.
- Manage important activities.

### 🤖 AI Pet Care Assistant

- Ask general pet-care questions.
- Receive AI-generated educational guidance.
- Backend integration with the Groq API.
- Protected API endpoint.

### ☁️ Cloud Database

- Supabase PostgreSQL database.
- User-specific data storage.
- Row Level Security (RLS).
- Supabase Storage for pet photos.

---

## 🛠️ Technologies Used

| Technology       | Purpose                       |
| ---------------- | ----------------------------- |
| HTML5            | Website structure             |
| CSS3             | Styling and responsive design |
| JavaScript       | Frontend functionality        |
| Node.js          | Backend runtime               |
| Express.js       | Backend API                   |
| Supabase         | Database and authentication   |
| PostgreSQL       | Relational database           |
| Supabase Storage | Pet photo storage             |
| Groq API         | AI-powered pet-care guidance  |
| Git & GitHub     | Version control               |

---

## 🏗️ System Architecture

```text
                 USER
                   |
                   v
          PET CARE ASSISTANT
             FRONTEND
          HTML, CSS, JavaScript
                   |
                   v
             APPLICATION
               BACKEND
            Node.js + Express
              /         \
             /           \
            v             v
        SUPABASE        GROQ API
            |               |
            v               v
       PostgreSQL       AI-Generated
        Database        Guidance
            |
            v
      Supabase Storage
        Pet Photos
```

---

## 🗄️ Database Structure

The application uses Supabase as its cloud database.

The following tables are configured:

| Table            | Description                           |
| ---------------- | ------------------------------------- |
| `profiles`       | Stores user profile information       |
| `pets`           | Stores pet details                    |
| `health_records` | Stores pet health records             |
| `reminders`      | Stores pet-care reminders             |
| `saved_advice`   | Stores saved AI advice                |
| `user_data`      | Stores user-specific application data |

### Database Security

- Row Level Security enabled.
- User-specific database access.
- Authentication-based access control.
- Protected pet photo upload policies.

---

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

Install the following:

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

Open the folder in Visual Studio Code.

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the project root.

Use the following configuration:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=llama-3.3-70b-versatile
PORT=3000
CLIENT_ORIGIN=http://localhost:5500,http://127.0.0.1:5500
```

Replace the example values with your own credentials.

**Security:** Never upload `.env` or your private API keys to GitHub.

### Step 5: Start the Backend

```bash
npm start
```

The backend runs on:

`http://localhost:3000`

### Step 6: Start the Frontend

Open `index.html` using the VS Code Live Server extension.

The frontend normally runs on:

`http://127.0.0.1:5500`

---

## 🔐 Security

The application includes:

- Supabase authentication.
- PostgreSQL Row Level Security.
- Protected backend AI endpoint.
- Environment-based API key configuration.
- User-specific data access.
- Secure handling of private API credentials.

The Supabase publishable key may be used in frontend configuration. Never expose a Supabase secret or service-role key in browser code.

---

## 🧪 Testing

The following test scenarios can be used to evaluate the application:

1. Create a new user account.
2. Log in using registered credentials.
3. Add a pet profile.
4. Upload a pet photo.
5. Create a health record.
6. Schedule a reminder.
7. Ask a question in the AI assistant.
8. Log out and log in again.
9. Verify that personal data remains available.
10. Verify that one user's private records are not accessible to another user.

---

## 🚀 Future Enhancements

- Mobile application support.
- Veterinary appointment booking.
- Pet vaccination tracking.
- Advanced health analytics.
- Pet activity tracking.
- Push notifications.
- Multiple language support.
- More personalized pet-care recommendations.

---

## ⚠️ Important Disclaimer

Pet Care Assistant provides general educational pet-care information. It is not a substitute for professional veterinary diagnosis, treatment or medical advice. Always consult a qualified veterinarian for medical concerns.

---

## 👩‍💻 Project Information

**Project Name:** Pet Care Assistant
**Project Type:** Full-Stack Web Application
**Frontend:** HTML, CSS, JavaScript
**Backend:** Node.js, Express.js
**Database:** Supabase PostgreSQL
**AI Integration:** Groq API
**Version Control:** GitHub

---

## ❤️ Conclusion

Pet Care Assistant brings essential pet-care management features together in one platform. By combining user authentication, cloud database management, pet health records, reminders and AI-powered educational assistance, the application aims to make everyday pet care more convenient and organized.

\<p align="center">   \<strong>Made with ❤️ for Pet Lovers 🐾\</strong> \</p>
