package com.fitbackmama.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "recovery_plans")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class RecoveryPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(name = "target_stage", nullable = false)
    private PostpartumStage targetStage;

    @Column(name = "duration_minutes", nullable = false)
    private Integer durationMinutes;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Difficulty difficulty;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "created_by")
    private User createdBy;
}
