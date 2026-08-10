package com.department.repository;

import com.department.entity.StudentPerformance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentPerformanceRepository extends JpaRepository<StudentPerformance, Long> {
    List<StudentPerformance> findByStudentId(Long studentId);
}
