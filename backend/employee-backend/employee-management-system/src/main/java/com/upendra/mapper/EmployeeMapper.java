package com.upendra.mapper;

import com.upendra.dto.EmployeeDto;
import com.upendra.entity.Employee;

public class EmployeeMapper {

    //  Entity → DTO
    public static EmployeeDto mapToEmployeeDto(Employee employee) {

        if (employee == null) {
            return null;
        }

        return new EmployeeDto(
                employee.getId(),
                employee.getFirstName(),
                employee.getLastName(),
                employee.getEmail() //  must match @Column(name="email_id")
        );
    }

    //  DTO → Entity
    public static Employee mapToEmployee(EmployeeDto employeeDto) {

        if (employeeDto == null) {
            return null;
        }

        return new Employee(
                employeeDto.getId(),
                employeeDto.getFirstName(),
                employeeDto.getLastName(),
                employeeDto.getEmail()
        );
    }
}