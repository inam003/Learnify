import {
  Component,
  computed,
  effect,
  inject,
  input,
  Input,
  SecurityContext,
  signal,
} from '@angular/core';
import { CourseService } from '../../services/course/course.service';
import { CourseInterface } from '../../interfaces/course.interface';
import { Subscription } from 'rxjs';
// import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-courses',
  imports: [],
  templateUrl: './courses.html',
  styleUrl: './courses.scss',
})
export class Courses {
  // @Input() courses: any;
  // courses: CourseInterface[] = [];
  // courses = signal<CourseInterface[]>([]);
  // courses = computed(() => this.courseService.coursesSignal());
  // @Input() isAdmin = false;
  isAdmin = input<boolean>(false);
  // coursesSub!: Subscription;
  public courseService = inject(CourseService);
  // private sanitizer = inject(DomSanitizer);
  // @Output() del = new EventEmitter();

  // Without Signals:
  // a = 5;
  // b = 10;
  // c = this.a + this.b;

  // With Signals:
  // x = signal(5);
  // y = signal(10);
  // z = computed(() => this.x() + this.y());

  // sanitizeURL(value: string) {
  //   return this.sanitizer.sanitize(SecurityContext.URL, value);
  // }

  constructor() {
    // effect(
    //   () => {
    //     console.log('Effect');
    //     const courses = this.courseService.coursesSignal();
    //     if (courses !== this.courses()) {
    //       this.courses.set(courses);
    //       console.log('Courses Component - Courses changed:', this.courses());
    //     }
    //   }
    //   // { allowSignalWrites: true } No longer required because signal writes are allowed by default.
    // );
  }

  deleteCourse(course: CourseInterface) {
    this.courseService.deleteCourse(course);
  }

  ngOnInit() {
    // this.understandSignalsWithExample();
    // this.courses = this.courseService.getCourses();
    // this.courses.set(this.courseService.getCourses());
    // this.courseService.courses.subscribe({
    //   next: (courses) => {
    //     // this.courses = courses;
    //     this.courses.set(courses);
    //     console.log('Courses', this.courses());
    //   },
    //   error: (err) => {
    //     console.log('Error occurred while fetching courses:', err);
    //   },
    // });
  }

  // understandSignalsWithExample() {
  //   // without signals
  //   console.log('Before', this.c);
  //   this.a = 10;
  //   console.log('After', this.c);

  //   // with signals
  //   console.log('Before', this.z());
  //   this.x.set(10);
  //   console.log('After', this.z());
  // }

  // ngOnDestroy() {
  //   console.log('Courses ngOnDestroy');
  //   if (this.coursesSub) {
  //     this.coursesSub.unsubscribe();
  //   }
  // }
}
