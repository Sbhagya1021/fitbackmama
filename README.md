# FitBackMama — Event-Driven Postpartum Fitness Backend

A microservices-ready backend built with **Java 21**, **Spring Boot**, **MySQL**, **Docker**, and **Apache Kafka** to help postpartum mothers track recovery workouts and receive real-time milestone notifications.

## 🛠 Tech Stack
* **Backend:** Java 21, Spring Boot 3.4, Spring Web, Spring Data JPA / Hibernate, Spring Security
* **Messaging & Event-Driven:** Apache Kafka (KRaft mode), Spring Kafka
* **Database:** MySQL 8.4
* **Containerization:** Docker, Docker Compose, Kafka UI

## 🚀 Quick Start
1. Start MySQL, Kafka, and Kafka UI:
   ```bash
   cd backend
   docker compose up -d
   ```
2. Run the Spring Boot application:
   ```bash
   ./mvnw spring-boot:run
   ```
3. Access **Kafka UI** at `http://localhost:8085`.
