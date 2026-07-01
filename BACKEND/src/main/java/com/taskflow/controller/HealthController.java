package com.taskflow.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/health")
@Tag(name = "Health System", description = "Endpoints for checking application status")
public class HealthController {

    private final String env;

    public HealthController(@Value("${spring.profiles.active:default}") String env) {
        this.env = env;
    }

    @GetMapping
    @Operation(summary = "Check service health status", description = "Returns the status, version, profile environment, and current server time of the TaskFlow API.")
    @ApiResponse(responseCode = "200", description = "Service is active and healthy")
    public ResponseEntity<Map<String, Object>> getHealth() {
        Map<String, Object> health = new HashMap<>();
        health.put("status", "UP");
        health.put("application", "TaskFlow API");
        health.put("version", "1.0.0");
        health.put("environment", env);
        health.put("timestamp", LocalDateTime.now().toString());
        return ResponseEntity.ok(health);
    }
}
