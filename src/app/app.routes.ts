import { Routes } from '@angular/router';
import {Employee} from './employee/employee';

export const routes: Routes = [
     {path: 'employee', component: Employee},
     {path: '', redirectTo: '/employee', pathMatch: 'full'}

];
