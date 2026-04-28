package com.upendra.controller;

import com.upendra.dto.EmployeeDto;
import com.upendra.entity.Employee;
import com.upendra.repository.EmployeeRepository;
import com.upendra.service.EmployeeService;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Objects;

@RestController
@RequestMapping("/api/employees")
@AllArgsConstructor
public class EmployeeController {

    private final EmployeeService service;

    private final EmployeeRepository repo;



    @PostMapping
    public EmployeeDto create(@RequestBody EmployeeDto dto) {
        return service.create(dto);
    }

    @GetMapping("/{id}")
    public EmployeeDto get(@PathVariable Long id) {
        return service.getById(id);
    }

    @GetMapping
    public List<EmployeeDto> getAll() {
        return service.getAll();
    }

    @PutMapping("/{id}")
    public EmployeeDto update(@PathVariable Long id, @RequestBody EmployeeDto dto) {
        return service.update(id, dto);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        service.delete(id);
        return "Deleted";
    }

    @GetMapping("/search")
    public List<EmployeeDto> search(@RequestParam String keyword) {
        return service.search(keyword);
    }
    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        long totalEmployees = repo.count();

        long uniqueEmails = repo.findAll().stream()
                .map(Employee::getEmail)
                .filter(Objects::nonNull)
                .distinct()
                .count();

        return Map.of(
                "totalEmployees", totalEmployees,
                "uniqueEmails", uniqueEmails
        );

    }

    @GetMapping("/page")
    public Page<EmployeeDto> getEmployeesPage(
            @RequestParam int page,
            @RequestParam int size
    ) {
        return service.getAll(
                PageRequest.of(page, size, Sort.by("id").ascending())
        );
    }
}