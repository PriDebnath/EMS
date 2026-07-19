# Employee Management System

Employee Management System (EMS) with secure authentication, role-based access control, employee management, organizational hierarchy, and a responsive dashboard created by Pritam Debnath.

## Features

- Authentication
  - Secure JWT authentication
  - Login & logout
  - Protected routes

- Authorization
  - Role-based access control
  - Admin, Manager & Employee roles

- Employee Management
  - Create, update, delete & view employees
  - Employee profile management
  - Soft delete support

- Organization
  - Department management
  - Designation management
  - Manager → Employee hierarchy

- Data Management
  - Search
  - Filtering
  - Server-side sorting
  - Server-side pagination

- Dashboard
  - Responsive layout
  - Loading & error states

- UI/UX
  - Dark & light theme
  - Mobile-friendly design
  - Form validation

- Backend
  - RESTful API
  - PostgreSQL
  - Drizzle ORM

---

## 🔴 Demo

### 🔴 ↗️ Link
https://pridebnath.github.io/playstack-assessment-2


### 🔴 🖼️ Screenshot
#### 🔴 🖼️ Dashboard Screenshot
 <img src="frontend/public/images/dashboard.png"   style="height: 480px;"/>

#### 🔴 🖼️ Employees Screenshot
 <img src="frontend/public/images/employees.png"   style="height: 480px;"/>

#### 🔴 🖼️ Organization Screenshot
 <img src="frontend/public/images/organization.png"   style="height: 480px;"/>

#### 🔴 🖼️ Profile Screenshot
 <img src="frontend/public/images/profile.png"   style="height: 480px;"/>



### 🔴 🎥 Video

##### .
..
⬇️ <a href="frontend/public/videos/playstack-assessment.mp4" download="frontend/public/videos/playstack-assessment.mp4">
  Download Demo Video
</a>


---


---
# Project setup instructions.
## Steps to run the frontend.
```
cd playstack-assessment
``` 
```
pnpm install
``` 
```
npm run corepack:enable
``` 
```
cd frontend
``` 
```
npm run dev
``` 
```
http://localhost:5173/
```

## Steps to run the backend.
```
cd playstack-assessment
``` 
```
pnpm install
``` 
```
npm run corepack:enable
``` 
```
cd backend
``` 
```
docker compose up
```
--
```
cd backend
``` 
```
npm run dev
```
#### Backend docs
https://playstack-assessment-backend.onrender.com/docs/

## Environment variables.

#### create a `.env` file with the content of `.env.example` file
---
