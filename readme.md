# Task Management GraphQL Backend

A **GraphQL backend system** for managing tasks/jobs using **Node.js, Apollo Server, MongoDB, and Mongoose**.
Supports **CRUD operations** and **custom business logic**.

---

## 🚀 Features

* **CRUD operations** for tasks/jobs
* **Custom fields & business logic** for tasks
* **GraphQL schema auto-generated** from Mongoose models using `graphql-compose-mongoose`
* **Flexible queries and mutations**
* **Apollo Sandbox ready** for testing

---

## 🗂 Project Structure

```
src/
├─ databases/            # MongoDB setup
├─ task/
│  ├─ schema.ts          # Mongoose schema 
│  ├─ types.ts           # GraphQL TypeComposers and custom types
│  ├─ queries.ts         # GraphQL queries (read operations)
│  ├─ mutations.ts       # GraphQL mutations (write operations)
│  └─ index.ts           # Exports queries and mutations
├─ server.ts             # Apollo Server setup
```

---

## ⚙️ Technologies Used

* **Node.js** – JavaScript runtime
* **Apollo Server** – GraphQL server
* **MongoDB** – Database for tasks/jobs
* **Mongoose** – MongoDB object modeling
* **GraphQL Compose** – Auto-generates types and resolvers from Mongoose models
---

## 💻 Setup & Installation

1. **Clone the repository**

```bash
git clone https://github.com/MuhammadAmmarAtique/GraphQL-Compose.git
cd GraphQL-Compose
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure environment variables** (`.env`)

```env
MONGO_URI=mongodb://localhost:27017/taskdb
PORT=4000
```

4. **Start the server**

```bash
npm run dev
```

* Apollo Server will start at `http://localhost:4000/`
* Open **Apollo Sandbox** to test queries and mutations.

---
## 📄 License

This project is licensed under the **MIT License**.

