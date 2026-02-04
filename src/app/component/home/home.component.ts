import { Component, ViewChild, OnInit, AfterViewInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

import { EmployeeService } from '../../service/employee.service';
import { EmployeeResponse } from '../../model/interface/employee-response';
import { EmployeeComponent } from '../employee/employee.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, AfterViewInit {

  displayedColumns: string[] = [
    'empId', 'empName', 'adhar', 'email', 'phone', 
    'address', 'gender', 'country', 'state'
  ];

  dataSource = new MatTableDataSource<EmployeeResponse>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private employeeService: EmployeeService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.getAllEmployees();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  getAllEmployees(): void {
    this.employeeService.getAllEmployees().subscribe({
      next: (res) => {
        this.dataSource.data = res;
        this.paginator?.firstPage();
      },
      error: (err) => {
        console.error('Error fetching employees', err);
        this.dataSource.data = [];
      }
    });
  }

  applyFilter(event: Event): void {
    const keyword = (event.target as HTMLInputElement).value.trim();

    if (!keyword) {
      this.getAllEmployees();
      return;
    }

    this.employeeService.searchEmployees(keyword).subscribe({
      next: (res) => {
        this.dataSource.data = res;
        this.paginator?.firstPage();
      },
      error: (err) => {
        console.error('Search error', err);
        this.dataSource.data = [];
      }
    });
  }

  openAddEmployee(): void {
    const dialogRef = this.dialog.open(EmployeeComponent, {
      width: '760px',
      height: '95vh',
      maxHeight: '95vh',
      panelClass: 'emp-dialog-container',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'SUCCESS') {
        this.getAllEmployees();
      }
    });
  }
}
