import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PhoneDTO } from '../models/Phone';

@Injectable({
  providedIn: 'root',
})
export class HostService {
  private apiUrl = 'http://localhost:3000/Api/Host';

  constructor(private http: HttpClient) {}

  //phones

  public getAllPhones(): Observable<PhoneDTO[]> {
    return this.http.get<PhoneDTO[]>(this.apiUrl.concat('/GetAllPhones'));
  }

  public addPhone(id: String, newPhone: PhoneDTO): Observable<PhoneDTO> {
    return this.http.post<PhoneDTO>(`${this.apiUrl}/AddPhone`, {
      newPhone,
    });
  }

  public editPhone(id: String, updatedPhone: PhoneDTO): Observable<PhoneDTO> {
    return this.http.post<PhoneDTO>(`${this.apiUrl}/EditPhone?id=${id}`, {
      updatedPhone,
    });
  }

  public deletePhone(id: String): Observable<PhoneDTO> {
    return this.http.post<PhoneDTO>(`${this.apiUrl}/DeletePhone?id=${id}`, {

    });
  }
}
