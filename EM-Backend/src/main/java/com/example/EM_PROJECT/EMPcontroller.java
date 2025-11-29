package com.example.EM_PROJECT;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
public class EMPcontroller {

  @Autowired
  private employeesService EmployeesService;

  @GetMapping("/employees")
  public List<employeesEntity> getEmpList() {
    return EmployeesService.getAllEmployees();
  }

  @PostMapping("/login")
  public String createEmp(@RequestBody employeesEntity emp) {
    return EmployeesService.createEmployee(emp);
  }

  @DeleteMapping("/delete/{id}")
  public String deleteEmployee(@PathVariable Long id) {
    return EmployeesService.deleteEmployees(id)
        ? "Employee deleted successfully"
        : "Employee deletion failed";
  }

  @PutMapping("/update/{id}")
  public String updateEmployee(@PathVariable Long id, @RequestBody employeesEntity emp) {
    return EmployeesService.updateEmployee(id, emp)
        ? "Employee updated successfully"
        : "Employee update failed";
  }
}
