import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  // id: any;
  // private route = inject(ActivatedRoute);
  // ngOnInit() {
  //   // this.id = this.route.snapshot.paramMap.get('id');
  //   const id = this.route.snapshot.paramMap.get('id');
  //   console.log('ID:', id);
  //   this.route.params.subscribe({
  //     next: (value) => {
  //       console.log('Query Params:', value['id']);
  //     },
  //     error: (err) => {
  //       console.error('Error fetching query params:', err);
  //     },
  //   });
  // }
}
