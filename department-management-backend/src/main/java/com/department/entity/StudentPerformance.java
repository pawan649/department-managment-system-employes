package com.department.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "student_performance")
public class StudentPerformance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "student_id", nullable = false)
    private Long studentId;

    @Column(nullable = false)
    private LocalDate date;

    private String subject;
    private Double score;
    private Double maxScore;
    private String grade; // A+, A, B, C, F
    
    @Column(columnDefinition = "TEXT")
    private String remarks; // Daily teacher assessment / progress note

    public StudentPerformance() {}

    public StudentPerformance(Long id, Long studentId, LocalDate date, String subject, Double score, Double maxScore, String grade, String remarks) {
        this.id = id;
        this.studentId = studentId;
        this.date = date;
        this.subject = subject;
        this.score = score;
        this.maxScore = maxScore;
        this.grade = grade;
        this.remarks = remarks;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }

    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public Double getScore() { return score; }
    public void setScore(Double score) { this.score = score; }

    public Double getMaxScore() { return maxScore; }
    public void setMaxScore(Double maxScore) { this.maxScore = maxScore; }

    public String getGrade() { return grade; }
    public void setGrade(String grade) { this.grade = grade; }

    public String getRemarks() { return remarks; }
    public void setRemarks(String remarks) { this.remarks = remarks; }
}
