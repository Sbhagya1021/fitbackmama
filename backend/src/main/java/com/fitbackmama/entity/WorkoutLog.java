package com.fitbackmama.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "workout_logs")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class WorkoutLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "plan_id", nullable = false)
    private RecoveryPlan plan;

    @Column(name = "completed_at", nullable = false)
    @Builder.Default
    private LocalDateTime completedAt = LocalDateTime.now();

    @Column(name = "actual_duration_minutes", nullable = false)
    private Integer actualDurationMinutes;

    @Column(name = "energy_level")
    private Integer energyLevel;

    @Column(length = 500)
    private String notes;
}
