import { CommonModule } from '@angular/common';
import { Component, OnInit} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { PhoneService } from '../../services/phoneService';
import { PhoneDTO } from '../../models/Phone';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  providers: [PhoneService],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.css'
})
export class LandingPageComponent implements OnInit{
  public dataElements: any = [];
  public allPhones: PhoneDTO[] = [];

  constructor(
    private phoneService: PhoneService,
  )
  { }

  ngOnInit(): void {  
    this.getAllPhones();
  }

  //method to get all the phones
  public getAllPhones(){
    let imgurl = `phones/motorola/motorola_edge_30.png`;
    this.phoneService.getAllPhones().subscribe((res: PhoneDTO[]) => {
      this.allPhones = res;
      this.allPhones.map((phone) => phone.imageSource = imgurl);
    });
  }

  public addToWishlist(selectedPhone: PhoneDTO){
    this.phoneService.addToWishlist(selectedPhone).subscribe((res: any) =>{

    });
  }

  public addToCart(selectedPhone: PhoneDTO){
    let inStock: number = 0;
    this.phoneService.getStockById(selectedPhone._id).subscribe((res) =>{
      if(res != null){
        inStock = res;
        this.phoneService.addToCart(selectedPhone).subscribe((res: any) =>{
          this.phoneService.setStockById(selectedPhone._id, inStock-1).subscribe((res) =>{
            this.phoneService.deleteFromWishlist(selectedPhone).subscribe((res) =>{
              // if(res){
              //   this.getAllWishlistedPhones();               
              // }
            });
          });
        });
      }      
    });   
  }

  public enumerateBrandName(brandName: String): String{
    brandName = brandName.toLowerCase();
    switch(brandName){
      case 'motorola':
        return '/brands/motorola.jpg';   
      default:
        return 'Invalid!'       
    }
  }

}
