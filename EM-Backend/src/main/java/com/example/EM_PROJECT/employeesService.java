package com.example.EM_PROJECT;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class employeesService {

    @Autowired
    private employeesRepositery EmployeesRepositery;

    public String createEmployee(employeesEntity emp) {
        EmployeesRepositery.save(emp);
        return "Employee added successfully";
    }

    public List<employeesEntity> getAllEmployees() {
        return EmployeesRepositery.findAll();
    }

    public boolean deleteEmployees(Long id) {
        if (EmployeesRepositery.existsById(id)) {
            EmployeesRepositery.deleteById(id);
            return true;
        }
        return false;
    }

    public boolean updateEmployee(Long id, employeesEntity emp) {
        if (EmployeesRepositery.existsById(id)) {
            employeesEntity entity = EmployeesRepositery.findById(id).get();

            entity.setName(emp.getName());
            entity.setEmail(emp.getEmail());
            entity.setPassword(emp.getPassword());

            EmployeesRepositery.save(entity);
            return true;
        }
        return false;
    }
}
