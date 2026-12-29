import { Component, OnInit} from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { Router, RouterModule } from '@angular/router';
import { FrameworkService } from '../../services/frameworkService';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/authService';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatCardModule, ReactiveFormsModule, RouterModule, CommonModule, MatButtonModule],
  providers: [FrameworkService, AuthService],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit{
  public loginInForm = new FormGroup({
    email: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required),
  });

  public signInFlag: boolean = true; 

  constructor(
    private authService: AuthService,
    private router: Router,    
  ) {}

  ngOnInit(): void {
    if(this.authService.isLoggedIn())
      this.router.navigate(['/Home'])
  }

  onClickSubmit() {
    if(this.loginInForm.value.email !== '' && this.loginInForm.value.password !== ''){
      if(this.signInFlag){
        this.authService.loginUser(this.loginInForm.value).subscribe((res: any) => {
         if (res){
            this.router.navigate(['/Home']);      
          }
        });
      }
      else{
        this.authService.registerUser(this.loginInForm.value).subscribe((res: any) => {
          if (res){
            this.router.navigate(['/Home']);      
          }
        });
      }   
    }
  }

  signIn(){
    this.signInFlag = true;
  }

  signUp(){
    this.signInFlag = false;
  }

  public checkDisable(): boolean {
    return this.loginInForm.value.email?.length == 0 || this.loginInForm.value.password?.length == 0;
  }
}
