import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Courses } from '../courses/courses';
import { StringsEnum } from '../../enum/strings.enum';
import { CourseService } from '../../services/course/course.service';
import { CourseInterface } from '../../interfaces/course.interface';

@Component({
  selector: 'app-admin',
  imports: [FormsModule, Courses],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin {
  // model: any = {};
  // image_file!: string;
  // image_url!: string;
  // showError = false;
  // courses: any[] = [];

  model = signal<any>({});
  image_file = signal<any>(null);
  image_url = signal<string | null>(null);
  showError = signal<boolean>(false);
  private courseService = inject(CourseService);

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

  onFileSubmit(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.image_file.set(file);
      const reader = new FileReader();
      reader.onload = () => {
        // this.image_url = reader.result!.toString();
        this.image_url.set(reader.result!.toString());
      };
      reader.readAsDataURL(file);
      // this.showError = false;
      this.showError.set(false);
    }
  }

  onSubmit(form: NgForm) {
    if (form.invalid || !this.image_url()) {
      console.log('form is invalid');
      form.control.markAllAsTouched();
      if (!this.image_url()) {
        // this.showError = true;
        this.showError.set(true);
      }
      return;
    }
    this.saveCourse(form.value);
    form.reset();
    // this.image_file = null;
    // this.image_url = null;

    this.image_file.set(null);
    this.image_url.set(null);
  }

  async saveCourse(formValue: any) {
    try {
      console.log(formValue);

      const data: CourseInterface = {
        ...formValue,
        image: this.image_url(),
        // id: this.courses.length + 1,
      };
      await this.courseService.addCourse(data);

      // this.courses = [...this.courses, data];
      // this.setItem(this.courses);
    } catch (error) {
      console.log(error);
    }
  }

  // deleteCourse(course: any) {
  //   this.courses = this.courses.filter((c) => c.id !== course.id);
  //   this.setItem(this.courses);
  // }
}
