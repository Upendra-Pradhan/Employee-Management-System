package com.upendra.service.impl;

import com.upendra.dto.EmployeeDto;
import com.upendra.entity.Employee;
import com.upendra.repository.EmployeeRepository;
import com.upendra.service.EmployeeService;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository repo;

    @Override
    public EmployeeDto create(EmployeeDto dto) {
        Employee e = new Employee(null, dto.getFirstName(), dto.getLastName(), dto.getEmail());
        return toDto(repo.save(e));
    }

    @Override
    public EmployeeDto getById(Long id) {
        return toDto(repo.findById(id).orElseThrow());
    }

    @Override
    public List<EmployeeDto> getAll() {
        return repo.findAllByOrderByIdAsc()
                .stream()
                .map(this::toDto)
                .toList();
    }

    @Override
    public EmployeeDto update(Long id, EmployeeDto dto) {
        Employee e = repo.findById(id).orElseThrow();
        e.setFirstName(dto.getFirstName());
        e.setLastName(dto.getLastName());
        e.setEmail(dto.getEmail());
        return toDto(repo.save(e));
    }

    @Override
    public void delete(Long id) {
        repo.deleteById(id);
    }

    @Override
    public List<EmployeeDto> search(String keyword) {
        return repo.findByFirstNameContainingIgnoreCase(keyword)
                .stream().map(this::toDto).collect(Collectors.toList());
    }



    private EmployeeDto toDto(Employee e) {
        return new EmployeeDto(e.getId(), e.getFirstName(), e.getLastName(), e.getEmail());
    }
    @Override
    public Page<EmployeeDto> getAll(Pageable pageable) {

        Pageable sortedPageable = PageRequest.of(
                pageable.getPageNumber(),
                pageable.getPageSize(),
                Sort.by(Sort.Direction.ASC, "id")
        );

        return repo.findAll(sortedPageable)
                .map(this::toDto);
    }
}