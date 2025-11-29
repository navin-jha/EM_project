package com.example.EM_PROJECT;

import java.util.List;

public interface EMPservice {
    String createEmployee(employees Employee);

    List<employeesEntity> getAllEmployees();

    boolean deleteEmployees(Long id);
    
    boolean updateEmployee(Long id, employees Employee);
}
