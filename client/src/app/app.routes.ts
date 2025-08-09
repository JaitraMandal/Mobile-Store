import { Routes } from '@angular/router';
import { LandingPageComponent } from './customer/components/landing-page/landing-page.component';
import { AboutUsComponent } from './framework/components/about-us/about-us.component';
import { ContactUsComponent } from './framework/components/contact-us/contact-us.component';
import { WishlistComponent } from './customer/components/wishlist/wishlist.component';
import { CartComponent } from './customer/components/cart/cart.component';
import { LoginComponent } from './framework/components/login/login.component';
import { NotFoundComponent } from './framework/components/not-found/not-found.component';
import { AppComponent } from './app.component';
import { AuthGuardService } from './framework/services/authGuardService';
import { AddEditItemsComponent } from './admin/components/add-edit-items/add-edit-items.component';
import { AdminAuthGuardService } from './framework/services/adminAuthGuardService';

export const routes: Routes = [
  {
    path: '',
    component: LoginComponent,
  },
  {
    path: 'Home',
    component: LandingPageComponent,
    title: 'Home Page',  
    canActivate: [AuthGuardService]
  },
  {
    path: 'About Us',
    component: AboutUsComponent,
    title: 'About Us',   
    canActivate: [AuthGuardService]
  },
  {
    path: 'Contact Us',
    component: ContactUsComponent,
    title: 'Contact Us',
    canActivate: [AuthGuardService]
  },
  {
    path: 'Wish List',
    component: WishlistComponent,
    title: 'Your List',
    canActivate: [AuthGuardService]
  },
  {
    path: 'Go To Cart',
    component: CartComponent,
    title: 'Your Cart',
    canActivate: [AuthGuardService]
  },
  {
    path: 'Login',
    component: LoginComponent,
    title: 'Login',
  },
  {
    path: 'Add/Edit Items',
    component: AddEditItemsComponent,
    title: 'Add or Edit Items',
    canActivate: [AdminAuthGuardService]
  },
  {
    path: '**',
    component: NotFoundComponent,
    title: 'Oops! Page Not Found!'
  }
];
