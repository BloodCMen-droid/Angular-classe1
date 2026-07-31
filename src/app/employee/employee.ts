import { Component, inject } from '@angular/core';
import { ServiceEmployee } from '../services/service-employee';

@Component({
  selector: 'app-employee',
  imports: [],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class Employee {

  private employeeService = inject(ServiceEmployee);

  ngOnInit() {
    this.employeeService.listarEmployees().subscribe((empleados) => {
      console.log(empleados);
    });
  }
}
