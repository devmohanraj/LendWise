# LendWise - Full-Stack Loan Management System

LendWise is a full-stack loan management application designed to manage customer onboarding, loan applications, EMI schedules, repayments, and guarantor details in a streamlined workflow.

The project combines a secure Spring Boot backend with a modern React + Vite frontend to deliver responsive, role-based dashboards for both administrators and customers.

## Features

- JWT-based authentication and role-based authorization
- Separate access control for `ADMIN` and `CUSTOMER`
- Customer profile management with credit score tracking
- Loan application, approval, rejection, and closure workflow
- EMI calculation and repayment schedule generation
- Payment tracking with balance updates and payment history
- Guarantor management linked to loan applications
- Admin and customer dashboards with loan insights
- Protected routes with authentication persistence
- Search, filtering, pagination, and toast notifications
- RESTful API architecture with modular backend structure
- Responsive and modern UI using Tailwind CSS

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, React Router, Axios, Framer Motion, React Hot Toast
- Backend: Spring Boot, Spring Security, Spring Data JPA, JWT
- Database: MySQL
- Language: Java 17

## Installation

### Prerequisites

- Java 17
- Maven
- Node.js
- MySQL

### Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend runs on:

```text
http://localhost:8080
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## Environment Configuration

Update the backend configuration in:

```text
backend/src/main/resources/application.properties
```

Example:

```properties
spring.datasource.url=${DB_URL:jdbc:mysql://localhost:3306/personal_loan_management}
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD:}

app.jwt.secret=${JWT_SECRET:change-this-local-dev-secret}
app.jwt.expiration-ms=${JWT_EXPIRATION_MS:86400000}
```

## API Endpoints

| Domain         | Endpoints                                                                                                      |
| -------------- | -------------------------------------------------------------------------------------------------------------- |
| Auth           | `POST /auth/register`<br>`POST /auth/login`                                                                    |
| Customers      | `GET /api/customers`<br>`GET /api/customers/me`<br>`PUT /api/customers/me`                                     |
| Loan Types     | `GET /api/loan-types`<br>`POST /api/loan-types`<br>`PUT /api/loan-types/{id}`<br>`DELETE /api/loan-types/{id}` |
| Loans          | `POST /api/loans`<br>`GET /api/loans`<br>`GET /api/loans/my`<br>`GET /api/loans/{id}`                          |
| Loan Decisions | `PUT /api/loans/{id}/decision`<br>`PUT /api/loans/{id}/close`                                                  |
| EMI            | `GET /api/emi/calculate`<br>`GET /api/emi/schedule/{loanId}`                                                   |
| Payments       | `POST /api/payments`<br>`GET /api/payments`<br>`GET /api/payments/my`<br>`GET /api/payments/loan/{loanId}`     |
| Guarantors     | `POST /api/guarantors`<br>`GET /api/guarantors/loan/{loanId}`                                                  |
| Dashboards     | `GET /api/dashboard/admin`<br>`GET /api/dashboard/customer`                                                    |

## Project Workflow

1. Customer registers and logs in
2. Customer submits a loan application
3. Admin reviews and approves/rejects the request
4. EMI schedule is generated automatically
5. Customer makes repayments
6. Loan balance and status update dynamically

## Folder Structure

```text
backend/
└── src/main/java/com/loanmanagement/springapp/
    ├── controller/
    ├── service/
    ├── repository/
    ├── model/
    ├── dto/
    ├── config/
    ├── security/
    ├── exception/
    └── util/

backend/src/main/resources/
└── application.properties

frontend/
└── src/
    ├── components/
    ├── context/
    ├── pages/
    ├── routes/
    ├── services/
    ├── styles/
    └── utils/

public/
index.html
```

## Screenshots

### Login

![LendWise login screen](frontend/src/assets/lendwise-login-screen.png)

### Customer Dashboard

![LendWise customer dashboard](frontend/src/assets/lendwise-customer-dashboard.png)

### Apply Loan

![LendWise apply loan form](frontend/src/assets/lendwise-apply-loan.png)

### Admin Dashboard

![LendWise admin dashboard](frontend/src/assets/lendwise-admin-dashboard.png)

### Payment History

![LendWise payment history](frontend/src/assets/lendwise-payment-history.png)

### Loan Types

![LendWise loan types catalog](frontend/src/assets/lendwise-loan-types.png)

## What I Learned

- Building secure role-based authentication using Spring Security and JWT
- Designing scalable REST APIs with layered architecture
- Managing loan workflows, EMI schedules, and payment tracking
- Integrating React frontend applications with Spring Boot APIs
- Creating reusable and responsive UI components using Tailwind CSS
- Structuring a full-stack project with maintainable service boundaries
