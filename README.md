# FitBackMama — Full-Stack Event-Driven Postpartum Fitness Platform

A full-stack postpartum recovery and fitness application powered by a **Java 21 / Spring Boot** event-driven backend, **Apache Kafka**, **MySQL**, and a **React 19 + Vite** single-page frontend.

---

## 🛠 Tech Stack

### Backend (`backend/`)
* **Language & Framework:** Java 21, Spring Boot 3.4, Spring Web, Spring Data JPA / Hibernate, Spring Security
* **Messaging & Event-Driven Architecture:** Apache Kafka (KRaft mode), Spring Kafka
* **Database:** MySQL 8.4
* **Containerization:** Docker, Docker Compose, Kafka UI

### Frontend (`frontend/`)
* **Framework & Build Tool:** React 19, Vite 8
* **Styling & Assets:** Modular CSS (`App.css`, `index.css`) with custom postpartum wellness imagery (`fitbackmama-logo.jpg`, `hero.png`, `hero-meditation.jpg`, `yoga-mat.jpg`, `quote-banner.jpg`)
* **Code Quality:** Oxlint

---

## 🚀 Quick Start

### 1. Start MySQL, Kafka, and Kafka UI
```bash
cd backend
docker compose up -d
```
* **MySQL:** `localhost:3307` (`fitbackmama_db`)
* **Kafka Broker:** `localhost:9092`
* **Kafka UI:** `http://localhost:8085`

### 2. Run the Spring Boot Backend
```bash
cd backend
./mvnw spring-boot:run
```
Backend API runs on `http://localhost:8081`.

### 3. Run the React Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`.
