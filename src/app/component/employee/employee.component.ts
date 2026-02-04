import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { EmployeeService } from '../../service/employee.service';
import { EmployeeFormRequest } from '../../model/class/employee-form-request';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.scss']
})
export class EmployeeComponent {
  employeeForm: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private dialogRef: MatDialogRef<EmployeeComponent>
  ) {
    this.employeeForm = this.fb.group({
      empId: ['', Validators.required],
      empName: ['', [Validators.required, Validators.pattern(/^[a-zA-Z\s]*$/)]],
      adhar: ['', [Validators.required, Validators.pattern(/^\d{12}$/)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      gender: ['', Validators.required],
      address: ['', Validators.required],
      state: ['', Validators.required],
      country: ['', Validators.required]
    });
  }

  submit(): void {
    this.submitted = true;
    if (this.employeeForm.invalid) return;

    const payload: EmployeeFormRequest = this.employeeForm.value;
    this.employeeService.createEmployee(payload).subscribe({
      next: () => this.dialogRef.close('SUCCESS'),
      error: (err) => console.error('Create employee failed', err)
    });
  }

  close(): void {
    this.dialogRef.close();
  }

  numbersOnly(event: Event) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
  }

  // Angular 18 safe getter for template
  get f() {
    return this.employeeForm.controls;
  }
}
