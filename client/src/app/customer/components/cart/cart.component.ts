import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { PhoneService } from '../../services/phoneService';
import { PhoneDTO } from '../../models/Phone';
import { CheckoutComponent } from "../checkout/checkout.component";

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, CheckoutComponent],
  providers: [PhoneService],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})

export class CartComponent implements OnInit{
  public cartedPhones: PhoneDTO[] = [];
  public emptyCartFlag: boolean = false;

  constructor(
    private phoneService: PhoneService,
  ){}

  ngOnInit(): void {
    this.getAllCartItems();
  }

  public getAllCartItems(){
    let imgurl = `phones/motorola/motorola_edge_30.png`;
    this.phoneService.getAllCartItems().subscribe((res: PhoneDTO[]) =>{
      if(res.length == 0) this.emptyCartFlag = true;
      this.cartedPhones = res;
      this.cartedPhones.map((phone) => phone.imageSource = imgurl);
    });
  } 

  public deleteFromCart(selectedPhone: PhoneDTO){
    let inStock: number = 0;
    this.phoneService.getStockById(selectedPhone._id).subscribe((res) =>{
      if(res != null){
        inStock = res;
        this.phoneService.deleteFromCart(selectedPhone).subscribe((res: any) =>{
          this.phoneService.setStockById(selectedPhone._id, inStock+1).subscribe((res) =>{
            this.phoneService.deleteFromWishlist(selectedPhone).subscribe((res) =>{
              if(res){
                this.getAllCartItems();                   
              }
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
