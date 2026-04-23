# 🚀 Task Manager API

### 1. Run the server

```bash
# Development
npm run dev
nodemon src/server.js

# Production
npm start
```

✅ Server will be running on: `http://localhost:5000`

==========================================================

## 🔐 Authentication

## 👤 User Endpoints

### 1. Register — إنشاء حساب جديد

POST /register

**Body (JSON):**

```json
{
  "name": "Zeyad Hamdy",
  "email": "zeyad@example.com",
  "password": "123456"
}
```

**Response:**

```json
{ "message": "created Account!" }
```

==================================================================

### 2. Login — تسجيل الدخول

POST /login

**Body (JSON):**

```json
{
  "email": "zeyad@example.com",
  "password": "123456"
}
```

**Response:**

```json
{ "message": "login Successfully!" }
```

==================================================================

### 3. Get Profile — جلب بيانات المستخدم الحالي

GET /profile

# **Headers:** `Authorization: Bearer <token>`

### 4. Get All Users — جلب كل المستخدمين

GET /getUser

**Headers:** `Authorization: Bearer <token>`  
**Roles:** `admin`, `student`

==================================================================

### 5. Get One User — جلب مستخدم بالـ ID

GET /getOne/:id

**Headers:** `Authorization: Bearer <token>`  
**Roles:** `admin`, `student`

**Example:**

GET /getOne/664abc123def456789000001

==================================================================

### 6. Update User — تعديل بيانات مستخدم

PATCH /update/:id

**Headers:** `Authorization: Bearer <token>`  
**Roles:** `student`

**Body (JSON):**
json
{
"name": "New Name"
}

==================================================================

### 7. Delete User — حذف مستخدم

DELETE /deletOne/:id

**Headers:** `Authorization: Bearer <token>`

**Example:**

DELETE /deletOne/664abc123def456789000001

==================================================================

### 8. Upload Avatar — رفع صورة المستخدم

POST /avatar/:id

**Body:** `form-data` → key: `avatar`, value: `image file`  
**Max size:** 5MB

==================================================================

### 9. Get Avatar — جلب صورة المستخدم

GET /avatar/:id

Returns the image directly in the response.

==================================================================

### 10. Logout — تسجيل الخروج من الجهاز الحالي

DELETE /logout

**Headers:** `Authorization: Bearer <token>`

==================================================================

### 11. Logout All — تسجيل الخروج من كل الأجهزة

DELETE /logoutAll

**Headers:** `Authorization: Bearer <token>`

==================================================================

# ==================================================================

## ✅ Task Endpoints

### 1. Add Task — إضافة مهمة جديدة

POST /addTask

**Headers:** `Authorization: Bearer <token>`

**Body (JSON):**
json
{
"title": "مهمة جديدة",
"desc": "وصف المهمة"
}

**Response:**
json
{
"message": "تم إضافة المهمة بنجاح!",
"task": { ... }
}

==================================================================

### 2. Get All Tasks — جلب كل المهام

GET /getTask

No authentication required.

==================================================================

### 3. Get My Task by ID — جلب مهمة معينة للمستخدم الحالي

GET /myTasks/:id

**Headers:** `Authorization: Bearer <token>`

**Example:**

GET /myTasks/664abc123def456789000001

==================================================================

### 4. Update Task — تعديل مهمة

PATCH /updateTask/:id

**Headers:** `Authorization: Bearer <token>`

**Body (JSON):**
json
{
"title": "عنوان معدل",
"desc": "وصف معدل"
}

==================================================================

### 5. Delete Task — حذف مهمة

DELETE /deleteTask/:id

**Headers:** `Authorization: Bearer <token>`

**Example:**

DELETE /deleteTask/664abc123def456789000001
