package com.fitbackmama.service;

import com.fitbackmama.dto.*;
import com.fitbackmama.entity.*;
import com.fitbackmama.kafka.WorkoutEventProducer;
import com.fitbackmama.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class WorkoutService {

    private final WorkoutLogRepository workoutLogRepository;
    private final UserRepository userRepository;
    private final RecoveryPlanRepository recoveryPlanRepository;
    private final WorkoutEventProducer workoutEventProducer;

    @Transactional
    public WorkoutLogResponse logWorkout(WorkoutLogRequest request) {
        User user = userRepository.findById(request.userId())
                .orElseThrow(() -> new RuntimeException("User not found with ID: " + request.userId()));

        RecoveryPlan plan = recoveryPlanRepository.findById(request.planId())
                .orElseThrow(() -> new RuntimeException("Recovery Plan not found with ID: " + request.planId()));

        // Update user streak
        int updatedStreak = user.getCurrentStreak() + 1;
        user.setCurrentStreak(updatedStreak);
        userRepository.save(user);

        // Save workout log to MySQL
        WorkoutLog savedLog = workoutLogRepository.save(WorkoutLog.builder()
                .user(user)
                .plan(plan)
                .actualDurationMinutes(request.actualDurationMinutes())
                .energyLevel(request.energyLevel())
                .notes(request.notes())
                .completedAt(LocalDateTime.now())
                .build());

        // Publish asynchronous event to Apache Kafka
        WorkoutCompletedEvent event = new WorkoutCompletedEvent(
                savedLog.getId(),
                user.getId(),
                user.getEmail(),
                user.getFullName(),
                plan.getTitle(),
                savedLog.getActualDurationMinutes(),
                updatedStreak,
                savedLog.getCompletedAt()
        );
        workoutEventProducer.publishWorkoutCompleted(event);

        return new WorkoutLogResponse(
                savedLog.getId(),
                plan.getTitle(),
                savedLog.getActualDurationMinutes(),
                savedLog.getEnergyLevel(),
                updatedStreak,
                savedLog.getCompletedAt(),
                "PUBLISHED_TO_KAFKA"
        );
    }

    public List<RecoveryPlan> getAllPlans() {
        return recoveryPlanRepository.findAll();
    }
}
