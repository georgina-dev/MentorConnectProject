
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface LoginResponse {
  access: string;
  refresh: string;
  role: string;
  is_staff: boolean;
}

interface RefreshResponse {
  access: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://127.0.0.1:8000/api/accounts/';

  constructor(private http: HttpClient) {}

  register(userData: any): Observable<any> {
    return this.http.post(
      `${this.apiUrl}register/`,
      userData
    );
  }


  login(credentials: { email: string; password: string }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${this.apiUrl}login/`,
      credentials
    );
  }

  refreshToken(refresh: string): Observable<RefreshResponse> {
    return this.http.post<RefreshResponse>(
      `${this.apiUrl}token/refresh/`,
      { refresh }
    );
  }

  getCurrentUser(): Observable<any> {
    return this.http.get(
      `${this.apiUrl}me/`
    );
  }

  updateProfile(profileData: any): Observable<any> {
    return this.http.patch(
      `${this.apiUrl}me/update/`,
      profileData
    );
  }
}
