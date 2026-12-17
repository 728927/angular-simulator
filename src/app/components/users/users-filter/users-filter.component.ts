import { Component, DestroyRef, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';

@Component({
  selector: 'app-users-filter',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './users-filter.component.html',
  styleUrl: './users-filter.component.scss',
})
export class UsersFilterComponent implements OnInit {
  @Output() filterChange = new EventEmitter<string>();

  public searchControl = new FormControl<string>('', { nonNullable: true });
  private destroyRef = inject(DestroyRef);

  public ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(200),
        map((value) => value.trim().toLowerCase()),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((searchTerm) => {
        this.filterChange.emit(searchTerm);
      });
  }
}
