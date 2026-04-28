package com.upendra.service;

import com.upendra.dto.EmployeeDto;
import org.springframework.data.domain.*;

import java.util.List;

public interface EmployeeService {

    EmployeeDto create(EmployeeDto dto);

    EmployeeDto getById(Long id);

    List<EmployeeDto> getAll();

    Page<EmployeeDto> getAll(Pageable pageable);

    EmployeeDto update(Long id, EmployeeDto dto);

    void delete(Long id);

    List<EmployeeDto> search(String keyword);
}