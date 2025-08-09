import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PhoneDTO } from '../../models/Phone';
import { PhoneService } from '../../services/phoneService';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-wishlist',
  standalone: true, 
  imports: [CommonModule, MatCardModule, MatButtonModule],
  providers : [PhoneService],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css'
})
export class WishlistComponent implements OnInit{
  public wishlistedPhones: PhoneDTO[] = [];
  public emptyWishlistFlag: boolean = false;

  constructor(
    private phoneService: PhoneService,
    private cdr: ChangeDetectorRef,

  ){}

  ngOnInit(){
    console.log('In wishlist')
    this.getAllWishlistedPhones();
  }

  public getAllWishlistedPhones(){
    let imgurl = `phones/motorola/motorola_edge_30.png`;
    this.phoneService.getAllWishlistedPhones().subscribe((res: any) => {
      if(res.length == 0) this.emptyWishlistFlag = true;
      this.wishlistedPhones = res;
      this.wishlistedPhones.map((phone) => phone.imageSource = imgurl);
      //this.cdr.markForCheck();
    });
  }

  public deleteFromWishlist(selectedPhone: PhoneDTO){
    this.phoneService.deleteFromWishlist(selectedPhone).subscribe((res: any) =>{
      if(res){
        this.getAllWishlistedPhones();
        //this.cdr.detectChanges()
      }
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
              if(res){
                this.getAllWishlistedPhones();               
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
