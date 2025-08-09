import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/authService';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, MatButtonModule],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css',
})
export class NavBarComponent implements OnInit {
  public navList: any = [];
  public searchString: string = '';
  public isLoggedIn: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.checkUserLogin();
    if (this.authService.isAdmin())
      this.navList = ['Wish List', 'Home', 'Go To Cart', 'Add/Edit Items'];
    else this.navList = ['Wish List', 'Home', 'Go To Cart'];
    this.checkAdmin();
  }

  public logOutUser() {
    this.authService.logout();
    this.router.navigate(['/Login']);
  }

  private checkUserLogin(): void {
    setInterval(() => {
      this.isLoggedIn = this.authService.isLoggedIn();
    }, 100);
  }

  private checkAdmin(): void {
    setInterval(() => {
      if (this.authService.isAdmin())
        this.navList = ['Wish List', 'Home', 'Go To Cart', 'Add/Edit Items'];
      else this.navList = ['Wish List', 'Home', 'Go To Cart'];
    }, 100);
  }
}
