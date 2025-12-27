import { Injectable, signal, WritableSignal } from '@angular/core';
import { StringsEnum } from '../../enum/strings.enum';
import { CourseInterface } from '../../interfaces/course.interface';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  // private courses$ = new BehaviorSubject<CourseInterface[]>([]);

  // get courses() {
  //   return this.courses$.asObservable();
  // }

  constructor() {
    this.loadCourses();
  }

  private courses: WritableSignal<CourseInterface[]> = signal<CourseInterface[]>([]);

  get coursesSignal() {
    return this.courses.asReadonly();
  }

  // getCourses(): CourseInterface[] {
  //   const data = localStorage.getItem(StringsEnum.STORAGE_KEY);
  //   if (data) {
  //     const courses = JSON.parse(data);
  //     this.updateCourse(courses);
  //     return courses;
  //   }
  //   return [];
  // }

  loadCourses() {
    const data = localStorage.getItem(StringsEnum.STORAGE_KEY);
    if (data) {
      const courses = JSON.parse(data);
      this.courses.set(courses);
    }
  }

  getCourses(): CourseInterface[] {
    return this.courses();
  }

  addCourse(data: CourseInterface) {
    // const courses = this.courses$.value;
    // const newCourses = [...courses, { ...data, id: courses.length + 1 }];
    // this.updateCourse(newCourses);

    // const courses = this.courses();
    // const newCourse = { ...data, id: courses.length + 1 };
    // const newCourses = [...courses, newCourse];
    // this.courses.update(() => newCourses);

    // // save data to local storage
    // this.setItem(newCourses);
    // return newCourses;

    let updatedCourses: CourseInterface[] = [];
    this.courses.update((courses) => {
      const newCourse = { ...data, id: courses.length + 1 };
      updatedCourses = [...courses, newCourse];
      this.setItem(updatedCourses);
      return updatedCourses;
    });
    return updatedCourses;
  }

  deleteCourse(course: CourseInterface) {
    // let courses = this.courses$.value;
    // courses = courses.filter((c) => c.id !== course.id);
    // this.updateCourse(courses);

    this.courses.update((courses) => {
      const updatedCourse = courses.filter((c) => c.id !== course.id);
      this.setItem(updatedCourse);
      return updatedCourse;
    });
  }

  // updateCourse(data: CourseInterface[]) {
  //   this.courses$.next(data);
  // }

  setItem(data: CourseInterface[]) {
    localStorage.setItem(StringsEnum.STORAGE_KEY, JSON.stringify(data));
  }
}
