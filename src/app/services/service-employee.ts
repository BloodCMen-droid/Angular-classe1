import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})
export class ServiceEmployee {

  private http = inject(HttpClient);

  listarEmployees() {
    return this.http.get('http://localhost:8090/api/employee/listAllEmpl');
  }

}