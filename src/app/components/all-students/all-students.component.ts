import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import {MatCardModule} from '@angular/material/card';

@Component({
  selector: 'app-all-students',
  standalone: true,
  imports: [MatIconModule, RouterModule, CommonModule, MatCardModule, MatDividerModule],
  templateUrl: './all-students.component.html',
  styleUrl: './all-students.component.scss'
})
export class AllStudentsComponent implements OnInit {
 students: any = [{name:"a"}, {name: "b"}];
 constructor(){

 }
 ngOnInit(): void {
     
 }
}
