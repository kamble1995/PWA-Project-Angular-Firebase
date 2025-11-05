import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentsService } from '../Services/students.service';
import { UserComponent } from '../user/user.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, UserComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
 teachersProfile: any;
  constructor(private studentsService: StudentsService){

  }
  ngOnInit(): void {
     this.studentsService.getTeachersProfile().subscribe(
			(res: any) => {
				this.teachersProfile = res;
			}
		);  
  }
}
