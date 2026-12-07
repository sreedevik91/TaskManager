import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  http=inject(HttpClient)

  isLoggedIn=signal(false)
  
  baseUrl=environment.apiUrl

  login(data:{username:string,password:string}){
    return this.http.post<{success:boolean,message:string,token:string}>(`${this.baseUrl}login`,data, {observe:'response',withCredentials:true})
  }

}
