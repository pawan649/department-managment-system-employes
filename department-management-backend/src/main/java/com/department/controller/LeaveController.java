package com.department.controller;

import com.department.entity.LeaveRequest;
import com.department.repository.LeaveRequestRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
@CrossOrigin(origins = "*")
public class LeaveController {

    private final LeaveRequestRepository leaveRequestRepository;

    public LeaveController(LeaveRequestRepository leaveRequestRepository) {
        this.leaveRequestRepository = leaveRequestRepository;
    }

    @GetMapping
    public List<LeaveRequest> getAllLeaves() {
        return leaveRequestRepository.findAll();
    }

    @GetMapping("/employee/{employeeId}")
    public List<LeaveRequest> getLeavesByEmployee(@PathVariable Long employeeId) {
        return leaveRequestRepository.findByEmployeeId(employeeId);
    }

    @PostMapping
    public LeaveRequest applyLeave(@RequestBody LeaveRequest leaveRequest) {
        if (leaveRequest.getStatus() == null) {
            leaveRequest.setStatus("PENDING");
        }
        return leaveRequestRepository.save(leaveRequest);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<LeaveRequest> updateLeaveStatus(@PathVariable Long id, @RequestParam String status) {
        return leaveRequestRepository.findById(id).map(leave -> {
            leave.setStatus(status);
            return ResponseEntity.ok(leaveRequestRepository.save(leave));
        }).orElse(ResponseEntity.notFound().build());
    }
}
