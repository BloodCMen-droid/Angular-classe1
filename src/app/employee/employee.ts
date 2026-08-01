import { Component, inject, signal } from '@angular/core';
import { ServiceEmployee } from '../services/service-employee';

@Component({
  selector: 'app-employee',
  imports: [],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class Employee {
  private employeeService = inject(ServiceEmployee);
  employee = signal<any[]>([]);
 
  

  ngOnInit(): void{
    this.employeeService.listarEmployees().subscribe({
      next:(empleados: any) => {
        console.log('Empleados recibidos:', empleados);
        this.employee.set(empleados);
      }
    });
  }
}
