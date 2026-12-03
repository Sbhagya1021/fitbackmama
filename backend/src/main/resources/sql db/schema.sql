USE fitbackmama_db;

-- 1. Users (Moms, Coaches, Admins)
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('MOM', 'COACH', 'ADMIN') NOT NULL DEFAULT 'MOM',
    postpartum_stage ENUM('STAGE_1_0_6_WEEKS', 'STAGE_2_6_12_WEEKS', 'STAGE_3_12_PLUS_WEEKS') NULL,
    delivery_date DATE NULL,
    current_streak INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Recovery & Workout Plans
CREATE TABLE IF NOT EXISTS recovery_plans (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    target_stage ENUM('STAGE_1_0_6_WEEKS', 'STAGE_2_6_12_WEEKS', 'STAGE_3_12_PLUS_WEEKS') NOT NULL,
    duration_minutes INT NOT NULL,
    difficulty ENUM('GENTLE', 'MODERATE', 'STRENGTH') NOT NULL,
    created_by BIGINT NULL,
    CONSTRAINT fk_plan_creator FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- 3. Daily Workout Logs (Triggers Kafka event on insert)
CREATE TABLE IF NOT EXISTS workout_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    plan_id BIGINT NOT NULL,
    completed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    actual_duration_minutes INT NOT NULL,
    energy_level INT CHECK (energy_level BETWEEN 1 AND 5),
    notes VARCHAR(500),
    CONSTRAINT fk_log_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_log_plan FOREIGN KEY (plan_id) REFERENCES recovery_plans(id) ON DELETE CASCADE
);

-- 4. Weekly Recovery Check-Ins
CREATE TABLE IF NOT EXISTS weekly_checkins (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    week_number INT NOT NULL,
    core_strength_score INT CHECK (core_strength_score BETWEEN 1 AND 5),
    pelvic_floor_comfort INT CHECK (pelvic_floor_comfort BETWEEN 1 AND 5),
    fatigue_level INT CHECK (fatigue_level BETWEEN 1 AND 5),
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_checkin_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Sample Seed Data for Testing
INSERT INTO recovery_plans (title, description, target_stage, duration_minutes, difficulty)
VALUES 
('Gentle Diaphragmatic Breathing & Pelvic Tilts', 'Safe early postpartum core reconnection.', 'STAGE_1_0_6_WEEKS', 15, 'GENTLE'),
('Postpartum Core & Glute Bridge Rebuild', 'Low-impact stability and diastasis recti recovery.', 'STAGE_2_6_12_WEEKS', 25, 'MODERATE');
