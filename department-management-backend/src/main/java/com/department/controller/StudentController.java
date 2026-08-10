package com.department.controller;

import com.department.entity.Student;
import com.department.entity.StudentPerformance;
import com.department.repository.StudentRepository;
import com.department.repository.StudentPerformanceRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*")
public class StudentController {

    private final StudentRepository studentRepository;
    private final StudentPerformanceRepository performanceRepository;

    public StudentController(StudentRepository studentRepository, StudentPerformanceRepository performanceRepository) {
        this.studentRepository = studentRepository;
        this.performanceRepository = performanceRepository;
    }

    @GetMapping
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable Long id) {
        return studentRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Student createStudent(@RequestBody Student student) {
        return studentRepository.save(student);
    }

    @GetMapping("/{id}/performance")
    public List<StudentPerformance> getStudentPerformance(@PathVariable Long id) {
        return performanceRepository.findByStudentId(id);
    }

    @PostMapping("/{id}/performance")
    public StudentPerformance recordPerformance(@PathVariable Long id, @RequestBody StudentPerformance perf) {
        perf.setStudentId(id);
        if (perf.getDate() == null) perf.setDate(LocalDate.now());
        return performanceRepository.save(perf);
    }
}
