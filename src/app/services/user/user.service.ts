import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import IUserListResponse from '../../interfaces/user/user-list-response.interface';
import IUser from '../../interfaces/user/user.interface';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private httpClient: HttpClient) {}

  private apiUrl: string = `${environment.apiUrl}/collections/users/records`;

  private get headers(): HttpHeaders {
    return new HttpHeaders({
      'x-api-key': environment.apiKey
    });
  }

  public find(userId: string): Observable<IUserListResponse> {
    return this.httpClient.get<IUserListResponse>(
      `${this.apiUrl}/${userId}`,
      { headers: this.headers }
    );
  }

  public get(): Observable<IUserListResponse> {
    return this.httpClient.get<IUserListResponse>(
      `${this.apiUrl}`,
      { headers: this.headers }
    );
  }

  public create(user: IUser): Observable<IUserListResponse> {
    return this.httpClient.post<IUserListResponse>(
      `${this.apiUrl}`,
      user,
      { headers: this.headers }
    );
  }

  public update(userId: string, user: IUser): Observable<IUserListResponse> {
    return this.httpClient.put<IUserListResponse>(
      `${this.apiUrl}/${userId}`,
      user,
      { headers: this.headers }
    );
  }

  public delete(userId: string): Observable<IUserListResponse> {
    return this.httpClient.delete<IUserListResponse>(
      `${this.apiUrl}/${userId}`,
      { headers: this.headers }
    );
  }
}