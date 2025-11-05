import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { StudentsService } from '../Services/students.service';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-subjects',
  standalone: true,
  imports: [MatListModule, MatIconModule, CommonModule, RouterModule],
  templateUrl: './subjects.component.html',
  styleUrl: './subjects.component.scss',
})
export class SubjectsComponent implements OnInit {
  studentsData: any;
  topper: any = {
    name: '',
    marks: Number.MIN_SAFE_INTEGER,
  };

  constructor(
    private route: ActivatedRoute,
    private studentService: StudentsService
  ) {
    this.route.params
      .pipe(
        switchMap((res: any) => {
          console.log(res);
          return this.studentService.getSubjectData(res?.subjectName);
        })
      )
      .subscribe((data: any) => {
        this.studentsData = data;
				this.updateTopper();
        console.log(data);
      });
    }
  ngOnInit(): void {}
  updateTopper() {
		for (let i = 0 ; i< this.studentsData.length; i++) {
			if (this.topper.marks < this.studentsData[i].marks) {
				this.topper = this.studentsData[i];
			}
		}
	}
}
