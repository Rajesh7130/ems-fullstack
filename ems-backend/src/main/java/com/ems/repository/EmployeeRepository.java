package com.ems.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ems.model.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    // Optional: filter by department
    List<Employee> findByDepartment(String department);
}

