import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { PhoneDTO } from '../../models/Phone';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent implements OnInit, OnChanges {
  @Input() cartedPhones!: PhoneDTO[]; 
    
  public total: number = 0; 

  constructor(){}

  ngOnInit(): void {
  
  }
  
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['cartedPhones']){
      if(changes['cartedPhones'].currentValue.length != 0 )
        this.calculateTotal();
      else
        this.total = 0;
    } 
  }


  calculateTotal(){
    this.total = 0;
    for(let phone of this.cartedPhones){
      this.total += phone.price;
    }
  }

  initiatePayment(){
    
  }
}
