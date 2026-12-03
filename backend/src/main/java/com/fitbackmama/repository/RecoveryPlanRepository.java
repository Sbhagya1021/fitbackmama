package com.fitbackmama.repository;

import com.fitbackmama.entity.PostpartumStage;
import com.fitbackmama.entity.RecoveryPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RecoveryPlanRepository extends JpaRepository<RecoveryPlan, Long> {
    List<RecoveryPlan> findByTargetStage(PostpartumStage targetStage);
}
