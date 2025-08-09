import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { PhoneDTO } from "../models/Phone";

@Injectable({
  providedIn: 'root',
})
export class PhoneService {
  private apiUrl = 'http://localhost:3000/Api/Phones';
  private wishlistApiUrl = 'http://localhost:3000/Api/Wishlist';
  private cartApiUrl = 'http://localhost:3000/Api/Cart';

  constructor(
    private http: HttpClient,
  ) { }

  //phones

  public getAllPhones(): Observable<PhoneDTO[]>{
    return this.http.get<PhoneDTO[]>(this.apiUrl.concat('/GetAllPhones'));
  };

  public getStockById(id: String): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/GetStockById?id=${id}`);
  }  

  public setStockById(id: String, quantity: number): Observable<PhoneDTO>{
    return this.http.post<PhoneDTO>((`${this.apiUrl}/SetStockById?id=${id}`), {quantity} );
  };

  //wishlist

  public getAllWishlistedPhones(): Observable<PhoneDTO[]>{
    return this.http.get<PhoneDTO[]>(this.wishlistApiUrl.concat('/GetAllWishlistedItems'));
  }

  public addToWishlist(selectedPhone: PhoneDTO): Observable<PhoneDTO>{
    return this.http.post<PhoneDTO>(this.wishlistApiUrl.concat('/AddToWishlist'), selectedPhone);
  };

  public deleteFromWishlist(selectedPhone: PhoneDTO): Observable<PhoneDTO>{
    return this.http.post<PhoneDTO>(this.wishlistApiUrl.concat('/DeleteFromWishlist'), selectedPhone);
  };

  //cart

  public getAllCartItems(): Observable<PhoneDTO[]>{
    return this.http.get<PhoneDTO[]>(this.cartApiUrl.concat('/GetAllCartItems'));
  }

  public addToCart(selectedPhone: PhoneDTO): Observable<PhoneDTO>{
    return this.http.post<PhoneDTO>(this.cartApiUrl.concat('/AddToCart'), selectedPhone);
  };

  public deleteFromCart(selectedPhone: PhoneDTO): Observable<PhoneDTO>{
    return this.http.post<PhoneDTO>(this.cartApiUrl.concat('/DeleteFromCart'), selectedPhone);
  };

}