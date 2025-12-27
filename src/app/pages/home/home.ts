import { Component } from '@angular/core';
import { Courses } from '../courses/courses';
import { About } from '../about/about';

@Component({
  selector: 'app-home',
  imports: [Courses, About],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  // courses: any[] = [];
  // ngOnInit() {
  //   this.getCourses();
  // }
  // getCourses() {
  //   const data = localStorage.getItem(StringsEnum.STORAGE_KEY);
  //   console.log(data);
  //   if (data) {
  //     this.courses = JSON.parse(data);
  //   }
  // }
}
