import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { FrameworkService } from '../../services/frameworkService';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [MatCardModule, ReactiveFormsModule, RouterModule, MatButtonModule],
  providers: [FrameworkService],
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.css'
})
export class ContactUsComponent {
  public contactForm = new FormGroup({
    firstName : new FormControl(''),
    lastName : new FormControl(''),
    email : new FormControl(''),
    description : new FormControl(''),
  });

  constructor(
    private frameworkService: FrameworkService,
  ){}

  onClickSubmit(){
    this.frameworkService.sendMail(this.contactForm.value).subscribe((res: any) => {});
  }
}
