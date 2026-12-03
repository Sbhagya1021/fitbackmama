package com.fitbackmama.kafka;

import com.fitbackmama.dto.WorkoutCompletedEvent;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class WorkoutEventProducer {

    public static final String TOPIC = "workout-completed-events";
    private final KafkaTemplate<String, WorkoutCompletedEvent> kafkaTemplate;

    public void publishWorkoutCompleted(WorkoutCompletedEvent event) {
        log.info("Publishing WorkoutCompletedEvent to Kafka topic [{}]: {}", TOPIC, event);
        kafkaTemplate.send(TOPIC, String.valueOf(event.userId()), event);
    }
}
