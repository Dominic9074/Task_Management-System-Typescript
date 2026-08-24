# Task Management API

A modular Task Management REST API built with TypeScript, Node.js, Express, and MySQL.

This project was developed to practice and demonstrate professional TypeScript concepts including OOP, SOLID principles, interfaces, generics, dependency injection, repository pattern, and layered architecture.

---

## Features

### User Management

- Create user
- Get user
- Get all users
- Update user
- Delete user
- User login

### Task Management

- Create task
- Get task
- Get all tasks
- Update task
- Delete task

---

## Tech Stack

- TypeScript
- Node.js
- Express.js
- MySQL
- mysql2
- REST API
- Git & GitHub

---

## Architecture

The project follows a layered architecture with a Repository Pattern and Service Layer.

```text
Client / Postman
       ↓
     Routes
       ↓
   Controller
       ↓
    Service
       ↓
   Repository
       ↓
     MySQL
