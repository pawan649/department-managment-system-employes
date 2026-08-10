package com.department.dto;

public class AiAssistantRequest {
    private String prompt;
    private String context; // department, employee, summary, workload

    public AiAssistantRequest() {}

    public AiAssistantRequest(String prompt, String context) {
        this.prompt = prompt;
        this.context = context;
    }

    public String getPrompt() { return prompt; }
    public void setPrompt(String prompt) { this.prompt = prompt; }

    public String getContext() { return context; }
    public void setContext(String context) { this.context = context; }
}
