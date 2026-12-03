package com.fitbackmama.dto;

import java.time.LocalDateTime;

public record WorkoutCompletedEvent(
    Long workoutLogId,
    Long userId,
    String userEmail,
    String userName,
    String planTitle,
    Integer durationMinutes,
    Integer newStreak,
    LocalDateTime completedAt
) {}
