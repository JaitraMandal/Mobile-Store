import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import moment from 'moment';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {  
  private authApiUrl = 'http://localhost:3000/Api/Auth';

  constructor(private http: HttpClient) {}

  //Authentication and Authorization

  public loginUser(submittedInfo: any): Observable<any> {
    return this.http
      .post<any>(this.authApiUrl.concat('/LoginUser'), submittedInfo)
      .pipe(tap((res) => this.setSession(res)));
  }

  private setSession(authResult: any) {
    const expiresAt = moment().add(authResult.expiresIn, 'second');    
    localStorage.setItem('isAdminFlag', authResult.isAdminFlag);
    localStorage.setItem('id_token', authResult.idToken);
    localStorage.setItem('expires_at', JSON.stringify(expiresAt.valueOf()));
  }

  logout() {
    localStorage.removeItem('isAdminFlag');
    localStorage.removeItem('id_token');
    localStorage.removeItem('expires_at');
  }

  public isLoggedIn() {
    return moment().isBefore(this.getExpiration());
  }

  isLoggedOut() {
    return !this.isLoggedIn();
  }

  isAdmin(){
    if(localStorage.getItem('isAdminFlag') === "true" || localStorage.getItem('isAdminFlag') === 'true')
      return true;
    else
      return false;
  }

  getExpiration() {
    const expiration = localStorage.getItem('expires_at');
    let expiresAt: any = '';
    if(expiration !== null) 
      expiresAt = JSON.parse(expiration);
    return moment(expiresAt);
  }

  public registerUser(submittedInfo: any): Observable<any> {
    return this.http.post<any>(
      this.authApiUrl.concat('/RegisterUser'),
      submittedInfo
    ).pipe(tap((res) => this.setSession(res)));;
  }
}