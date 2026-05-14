import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  standalone: true,
  templateUrl: './profile.html'
})
export class ProfileComponent {

  user:any = {};

  ngOnInit(){

    const data:any = localStorage.getItem('user');

    this.user = JSON.parse(data);

  }

}