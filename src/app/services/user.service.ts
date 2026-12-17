import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, finalize, tap } from 'rxjs/operators';
import { User } from '../interfaces/user.interface';
import { UserApiService } from './user-api.service';
import { LoaderService } from './loader.service';
import { MessageService } from './message.service';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly STORAGE_KEY = 'users';

  private usersSubject = new BehaviorSubject<User[]>([]);
  public users$: Observable<User[]> = this.usersSubject.asObservable();

  constructor(
    private userApiService: UserApiService,
    private loaderService: LoaderService,
    private messageService: MessageService,
    private storageService: StorageService
  ) {}

  // Устанавливает значение в поток и синхронизирует с LocalStorage
  public setUsers(users: User[]): void {
    this.usersSubject.next(users);
    this.storageService.setItem<User[]>(this.STORAGE_KEY, users);
  }

  // Возвращает поток пользователей
  public getUsers(): Observable<User[]> {
    return this.users$;
  }

  // Сначала проверяет LocalStorage; если там пусто — запрашивает с сервера
  public loadUsers(): Observable<User[]> {
    const savedUsers = this.storageService.getItem<User[]>(this.STORAGE_KEY);

    if (savedUsers && savedUsers.length > 0) {
      this.usersSubject.next(savedUsers);
      return of(savedUsers);
    }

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

  // Добавляет нового пользователя и обновляет поток + LocalStorage
  public addUser(user: User): void {
    const currentUsers = this.usersSubject.getValue();
    this.setUsers([user, ...currentUsers]);
  }

  // Удаляет пользователя по id и обновляет поток + LocalStorage
  public deleteUser(id: number): void {
    const currentUsers = this.usersSubject.getValue();
    const updatedUsers = currentUsers.filter((user) => user.id !== id);
    this.setUsers(updatedUsers);
  }
}
