import {
  getState,
  patchState,
  signalStore,
  signalStoreFeature,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { Animal } from '@ngrx-demo/models';
import { computed, effect, inject, PLATFORM_ID } from '@angular/core';
import { AnimalService } from '@ngrx-demo/services';
import { isPlatformBrowser } from '@angular/common';

export interface AnimalSearchState {
  animals: Animal[];
  selectedAnimal: Animal | null;
  isLoading: boolean;
  filter: { query: string; order: 'asc' | 'desc' };
}

const initialState: AnimalSearchState = {
  animals: [],
  selectedAnimal: null,
  isLoading: false,
  filter: { query: '', order: 'asc' },
};

const animalStoreSelectedKey = 'selectedAnimal';

export const AnimalSearchStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withLogger('AnimalSearchStore'),
  withComputed((store) => ({
    animalsCount: computed(() => store.animals().length),
    sortedAnimals: computed(() => {
      const { order, query } = store.filter();
      const direction = order === 'asc' ? 1 : -1;
      const normalizedQuery = query.trim().toLowerCase();

      return store
        .animals()
        .filter(
          (animal) =>
            animal.name.toLowerCase().includes(normalizedQuery) ||
            animal.description.toLowerCase().includes(normalizedQuery),
        )
        .slice()
        .sort((a, b) => {
          if (a.name < b.name) return -1 * direction;
          if (a.name > b.name) return 1 * direction;

          return 0;
        });
    }),
  })),
  withMethods(
    (
      store,
      platformId = inject(PLATFORM_ID),
      animalService = inject(AnimalService),
    ) => ({
      updateQuery(query: string): void {
        patchState(store, (state) => ({
          filter: { ...state.filter, query },
        }));
      },
      toggleSortDirection(): void {
        patchState(store, (state) => {
          const order: AnimalSearchState['filter']['order'] =
            state.filter.order === 'asc' ? 'desc' : 'asc';

          return {
            filter: {
              ...state.filter,
              order,
            },
          };
        });
      },
      setIsLoading(isLoading: boolean): void {
        patchState(store, { isLoading });
      },
      getIsLoading(): boolean {
        return getState(store).isLoading;
      },
      selectAnimal(animal: Animal): void {
        patchState(store, { selectedAnimal: animal });
        if (animal) {
          localStorage.setItem(animalStoreSelectedKey, JSON.stringify(animal));
        } else {
          localStorage.removeItem(animalStoreSelectedKey);
        }
      },
      getSelectedAnimal(): Animal | null {
        return getState(store).selectedAnimal;
      },
      async loadAll(): Promise<void> {
        patchState(store, { isLoading: true });

        const animals = await animalService.getAll();
        patchState(store, { animals, isLoading: false });

        const savedSelectedAnimal = isPlatformBrowser(platformId)
          ? localStorage.getItem(animalStoreSelectedKey)
          : null;
        if (savedSelectedAnimal) {
          try {
            const animal: Animal = JSON.parse(savedSelectedAnimal);
            patchState(store, { selectedAnimal: animal });
          } catch (error) {
            console.error('Failed to parse saved selected animal', error);
          }
        } else {
          patchState(store, { selectedAnimal: animals[0] });
        }
      },
    }),
  ),
);

export function withLogger(name: string) {
  return signalStoreFeature(
    withHooks({
      onInit(store) {
        effect(() => {
          const state = getState(store);
          console.log(`${name} state changed`, state);
        });
      },
    }),
  );
}
