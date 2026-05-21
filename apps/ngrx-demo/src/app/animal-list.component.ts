import { Component, DestroyRef, inject } from '@angular/core';
import { AnimalSearchStore } from '../stores/animal-search-store';
import { from } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-animal-list',
  imports: [],
  providers: [AnimalSearchStore],
  templateUrl: './animal-list.component.html',
  styleUrls: ['./animal-list.component.scss'],
})
export class AnimalListComponent {
  private destroyRef = inject(DestroyRef);

  animalStore = inject(AnimalSearchStore);

  constructor() {
    from(this.animalStore.loadAll())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }

  updateQuery(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.animalStore.updateQuery(input.value);
  }

  toggleSortDirection(): void {
    this.animalStore.toggleSortDirection();
  }
}
