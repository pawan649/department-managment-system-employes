package com.department.dto;

import java.time.LocalDateTime;

public class AiAssistantResponse {
    private String response;
    private String category;
    private LocalDateTime timestamp;

    public AiAssistantResponse() {}

    public AiAssistantResponse(String response, String category) {
        this.response = response;
        this.category = category;
        this.timestamp = LocalDateTime.now();
    }

    public String getResponse() { return response; }
    public void setResponse(String response) { this.response = response; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}
