package com.fitbackmama.controller;

import com.fitbackmama.dto.WorkoutLogRequest;
import com.fitbackmama.dto.WorkoutLogResponse;
import com.fitbackmama.entity.RecoveryPlan;
import com.fitbackmama.service.WorkoutService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class WorkoutController {

    private final WorkoutService workoutService;

    @GetMapping("/plans")
    public ResponseEntity<List<RecoveryPlan>> getPlans() {
        return ResponseEntity.ok(workoutService.getAllPlans());
    }

    @PostMapping("/workouts/log")
    public ResponseEntity<WorkoutLogResponse> logWorkout(@Valid @RequestBody WorkoutLogRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(workoutService.logWorkout(request));
    }
}
