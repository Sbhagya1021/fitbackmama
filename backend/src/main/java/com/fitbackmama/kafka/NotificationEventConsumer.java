package com.fitbackmama.kafka;

import com.fitbackmama.dto.WorkoutCompletedEvent;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class NotificationEventConsumer {

    @KafkaListener(topics = WorkoutEventProducer.TOPIC, groupId = "fitbackmama-notification-group")
    public void handleWorkoutCompleted(WorkoutCompletedEvent event) {
        log.info("=================================================");
        log.info("KAFKA CONSUMER RECEIVED EVENT!");
        log.info("Sending congratulations email to: {} ({})", event.userName(), event.userEmail());
        log.info("Completed: '{}' ({} mins) | Current Streak: {} days!",
                event.planTitle(), event.durationMinutes(), event.newStreak());
        log.info("=================================================");
    }
}
