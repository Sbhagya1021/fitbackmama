package com.fitbackmama.dto;

import java.time.LocalDateTime;

public record WorkoutLogResponse(
    Long id,
    String planTitle,
    Integer actualDurationMinutes,
    Integer energyLevel,
    Integer updatedStreak,
    LocalDateTime completedAt,
    String kafkaStatus
) {}
