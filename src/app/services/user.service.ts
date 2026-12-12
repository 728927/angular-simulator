import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, finalize, tap } from 'rxjs/operators';
import { User } from '../interfaces/user.interface';
import { UserApiService } from './user-api.service';
import { LoaderService } from './loader.service';
import { MessageService } from './message.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private usersSubject = new BehaviorSubject<User[]>([]);
  public users$: Observable<User[]> = this.usersSubject.asObservable();

  constructor(
    private userApiService: UserApiService,
    private loaderService: LoaderService,
    private messageService: MessageService
  ) {}

  // Устанавливает значение в поток
  public setUsers(users: User[]): void {
    this.usersSubject.next(users);
  }

  // Позволяет доставать значения из потока (текущий массив или поток — при необходимости)
  public getUsers(): Observable<User[]> {
    return this.users$;
  }

  // Делает запрос, управляет лоадером, обрабатывает ошибки и обновляет поток
  public loadUsers(): Observable<User[]> {
    this.loaderService.showLoader();

    return this.userApiService.getUsers().pipe(
      tap((users) => {
        this.setUsers(users);
      }),
      catchError((error) => {
        console.error('Ошибка загрузки пользователей:', error);
        this.messageService.showError('Не удалось загрузить список пользователей');
        this.setUsers([]);
        return of([]);
      }),
      finalize(() => {
        this.loaderService.hideLoader();
      })
    );
  }
}
