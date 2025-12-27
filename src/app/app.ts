import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Header } from './main-app/header/header';
import { Footer } from './main-app/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  title = 'My First Angular App';
  // private router = inject(Router);

  // constructor() {
  //   console.log('Constructor called');
  // }

  constructor(private router: Router) {}

  navigate() {
    this.router.navigate(['/about']);
  }

  // ngOnInit() {
  //   console.log('ngOnInit called');
  //   this.changeTitle();
  // }

  changeTitle() {
    this.title = 'Title Changed!';
  }
}
