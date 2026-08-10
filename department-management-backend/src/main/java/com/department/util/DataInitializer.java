package com.department.util;

import com.department.entity.*;
import com.department.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final DepartmentRepository departmentRepository;
    private final EmployeeRepository employeeRepository;
    private final StudentRepository studentRepository;
    private final StudentPerformanceRepository studentPerformanceRepository;
    private final AttendanceRepository attendanceRepository;
    private final TaskRepository taskRepository;
    private final LeaveRequestRepository leaveRequestRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository,
                           RoleRepository roleRepository,
                           DepartmentRepository departmentRepository,
                           EmployeeRepository employeeRepository,
                           StudentRepository studentRepository,
                           StudentPerformanceRepository studentPerformanceRepository,
                           AttendanceRepository attendanceRepository,
                           TaskRepository taskRepository,
                           LeaveRequestRepository leaveRequestRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.departmentRepository = departmentRepository;
        this.employeeRepository = employeeRepository;
        this.studentRepository = studentRepository;
        this.studentPerformanceRepository = studentPerformanceRepository;
        this.attendanceRepository = attendanceRepository;
        this.taskRepository = taskRepository;
        this.leaveRequestRepository = leaveRequestRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        if (roleRepository.count() == 0) {
            roleRepository.save(new Role(null, "ROLE_ADMIN"));
            roleRepository.save(new Role(null, "ROLE_FACULTY"));
            roleRepository.save(new Role(null, "ROLE_STUDENT"));
            roleRepository.save(new Role(null, "ROLE_EMPLOYEE"));
        }

        if (userRepository.count() == 0) {
            userRepository.save(new User(null, "College Dean / Admin", "admin@department.com", passwordEncoder.encode("admin123"), "ROLE_ADMIN", "ACTIVE"));
            userRepository.save(new User(null, "Prof. Robert Lang", "faculty@department.com", passwordEncoder.encode("faculty123"), "ROLE_FACULTY", "ACTIVE"));
            userRepository.save(new User(null, "Alex Rivera (Student)", "student@department.com", passwordEncoder.encode("student123"), "ROLE_STUDENT", "ACTIVE"));
        }

        if (departmentRepository.count() == 0) {
            Department cs = departmentRepository.save(new Department(null, "Computer Science & Engineering", "CSE-01", "AI, Data Structures, Web Engineering & Algorithms.", 1L, "ACTIVE"));
            Department ece = departmentRepository.save(new Department(null, "Electronics & Communication", "ECE-02", "Embedded systems, Signal Processing & Circuits.", 2L, "ACTIVE"));
            Department mech = departmentRepository.save(new Department(null, "Mechanical Engineering", "MECH-03", "Robotics, Thermodynamics & CAD Design.", 1L, "ACTIVE"));
            departmentRepository.save(new Department(null, "Business Administration", "BBA-04", "Management, Finance & Digital Marketing.", 2L, "ACTIVE"));

            if (studentRepository.count() == 0) {
                Student st1 = studentRepository.save(new Student(null, "STU2026-01", "Alex", "Rivera", "student@department.com", "+1 555-0921", "Semester 6", "Year 3", 3.88, cs.getId()));
                Student st2 = studentRepository.save(new Student(null, "STU2026-02", "Emma", "Watson", "emma.w@department.com", "+1 555-0433", "Semester 6", "Year 3", 3.95, cs.getId()));
                Student st3 = studentRepository.save(new Student(null, "STU2026-03", "David", "Miller", "david.m@department.com", "+1 555-0812", "Semester 4", "Year 2", 3.65, ece.getId()));

                studentPerformanceRepository.save(new StudentPerformance(null, st1.getId(), LocalDate.now(), "Data Structures & Algorithms", 96.0, 100.0, "A+", "Excellent problem solving in Binary Trees. Completed daily lab task."));
                studentPerformanceRepository.save(new StudentPerformance(null, st1.getId(), LocalDate.now().minusDays(1), "Database Management Systems", 92.0, 100.0, "A", "High performance in SQL Indexing lab test."));
                studentPerformanceRepository.save(new StudentPerformance(null, st2.getId(), LocalDate.now(), "Artificial Intelligence & ML", 98.0, 100.0, "A+", "Top score in Neural Network Architecture quiz."));
            }

            if (employeeRepository.count() == 0) {
                Employee emp1 = employeeRepository.save(new Employee(null, "FAC101", "Robert", "Lang", "faculty@department.com", "+1 555-0192", "Associate Professor (CSE)", 105000.0, cs.getId()));
                Employee emp2 = employeeRepository.save(new Employee(null, "FAC102", "Sarah", "Connor", "sarah.c@department.com", "+1 555-0144", "Assistant Professor (ECE)", 98000.0, ece.getId()));
                
                attendanceRepository.save(new Attendance(null, emp1.getId(), LocalDate.now(), "PRESENT"));
                taskRepository.save(new Task(null, emp1.getId(), "Grade Semester 6 Algorithms Project", "Review student code repositories and submit grades.", LocalDate.now().plusDays(3), "IN_PROGRESS"));
            }
        }
    }
}
