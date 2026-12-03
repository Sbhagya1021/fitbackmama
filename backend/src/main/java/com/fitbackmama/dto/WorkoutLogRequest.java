package com.fitbackmama.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record WorkoutLogRequest(
    @NotNull Long userId,
    @NotNull Long planId,
    @NotNull @Min(1) Integer actualDurationMinutes,
    @Min(1) @Max(5) Integer energyLevel,
    String notes
) {}
