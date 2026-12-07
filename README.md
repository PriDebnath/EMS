# Employee Management System

Production grade Employee Management System (EMS) with 
- leave management, 
- employee management, 
- secure authentication, 
- organizational hierarchy, 
- role-based access control, 
- real time communication between user, 
- AI chat support, 
- and a responsive dashboard 


## 🔴 Demo

### 🔴 ↗️ Link
https://pridebnath.github.io/EMS



### 🔴 🖼️ Screenshot
#### 🔴 🖼️ Dashboard Screenshot
 <img src="frontend/public/images/dashboard.png"   style="height: 480px;"/>

#### 🔴 🖼️ Employees Screenshot
 <img src="frontend/public/images/employees.png"   style="height: 480px;"/>

<!-- #### 🔴 🖼️ Organization Screenshot
 <img src="frontend/public/images/organization-hierarchy.png"   style="height: 480px;"/> -->

#### 🔴 🖼️ Organization Hierarchy Screenshot
 <img src="frontend/public/images/organization-hierarchy.png"   style="height: 480px;"/>


#### 🔴 🖼️ Leave Management Screenshot
 <img src="frontend/public/images/leave-management.png"   style="height: 480px;"/>



#### 🔴 🖼️ Profile Screenshot
 <img src="frontend/public/images/profile.png"   style="height: 480px;"/>

#### 🔴 🖼️ AI chat Screenshot
 <img src="frontend/public/images/ai-chat.png"   style="height: 480px;"/>



### 🔴 🎥 Video

##### HR Login workflow
- HR sign up
- HR sign in
- created an employee
- get restricted by policy
  - unable to change manager of employee
  - unable to delete employee

⬇️ <a href="frontend/public/videos/hr-login.mp4" download="frontend/public/videos/hr-login.mp4">
  Download Demo Video(HR login)
</a>

https://github.com/user-attachments/assets/b22698d0-9d68-46f8-8161-c16ea4f238e3

---


---

##### Employee Login workflow
- Employee sign up
- Employee sign in
- sees only profile page
- updates profile picture
- toggle sidebar
- toggle theme  (dark/light)
- sees the webpage in tablet, desktop and modile view

⬇️ <a href="frontend/public/videos/employee-login.mp4" download="frontend/public/videos/employee-login.mp4">
  Download Demo Video(employee login)
</a>

https://github.com/user-attachments/assets/bd6e9b5d-6604-4b5f-bf3b-ce51d0bb192a
  



---
##### Admin Login workflow
- Admin sign up
- Admin sign in
- created a employee (employee 7)
- created a employee (employee 8)
- adds a manager(employee-4) to a employee(employee 8)
- sees 'Organizational Hierarchy' and verify the linking
- updates profile picture

⬇️ <a href="frontend/public/videos/admin-login.mp4" download="frontend/public/videos/admin-login.mp4">
  Download Demo Video(Admin login)
</a>

https://github.com/user-attachments/assets/5c5c3136-6833-4006-b1fe-0137e24d271a

---

## Features

- Authentication
  - Secure JWT authentication
  - Login & logout
  - Protected routes

- Authorization
  - Role-based access control 
  - Super Admin, Organization Admin, Manager & Employee roles

- Employee Management
  - Create, update, delete & view employees
  - Employee profile management
  - Soft delete support

- Leave Management
  - Create, update, approve & view leave

- Real time communication 
  - Communication between user 

- Organization
  - Department management
  - Designation management
  - Manager → Employee hierarchy

- Data Management
  - Search
  - Filtering
  - Server-side sorting
  - Server-side pagination

- UI/UX
  - Dark & light theme
  - Multi color theme
  - Mobile-friendly design
  - Form validation

- Backend
  - RESTful API
  - PostgreSQL
  - Drizzle ORM

---
# Project setup instructions.
## Steps to run the frontend.
```
cd ems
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
cd ems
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
https://ems-l5t4.onrender.com/docs/

## Environment variables.

#### create a `.env` file with the content of `.env.example` file
---

---