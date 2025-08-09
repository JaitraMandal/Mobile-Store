import { Component } from '@angular/core';
import { NavBarComponent } from './framework/components/nav-bar/nav-bar.component';
import { FooterComponent } from './framework/components/footer/footer.component';

import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [NavBarComponent, FooterComponent, RouterModule],
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
}