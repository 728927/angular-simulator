import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BehaviorSubject, combineLatest, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../../interfaces/user.interface';
import { UserService } from '../../services/user.service';
import { UserCardComponent } from './user-card/user-card.component';
import { UserCreateComponent } from './user-create/user-create.component';
import { UsersFilterComponent } from './users-filter/users-filter.component';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, UserCardComponent, UserCreateComponent, UsersFilterComponent],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss'],
})
export class UsersComponent implements OnInit {
  public users$: Observable<User[]>;
  public filteredUsers$: Observable<User[]>;
  private filterTerm$ = new BehaviorSubject<string>('');

  constructor(private userService: UserService) {
    this.users$ = this.userService.getUsers();

    this.filteredUsers$ = combineLatest([this.users$, this.filterTerm$]).pipe(
      map(([users, searchTerm]) => {
        const normalizedTerm = searchTerm.trim().toLowerCase();
        if (!normalizedTerm) {
          return users;
        }
        return users.filter((user) =>
          user.name.trim().toLowerCase().includes(normalizedTerm)
        );
      })
    );
  }

  public ngOnInit(): void {
    this.userService.loadUsers().subscribe();
  }

  public onFilterChange(searchTerm: string): void {
    this.filterTerm$.next(searchTerm);
  }

  public onCreateUser(user: User): void {
    this.userService.addUser(user);
  }

  public onDeleteUser(id: number): void {
    this.userService.deleteUser(id);
  }
}
