import { Injectable } from '@angular/core';
import { Animal } from '@ngrx-demo/models';

@Injectable({
  providedIn: 'root',
})
export class AnimalService {
  async getAll(): Promise<Animal[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(this.getMockAnimals()), 750);
    });
  }

  private getMockAnimals(): Animal[] {
    return [
      {
        name: 'Red Fox',
        description: 'A clever, quick hunter with bright fur and sharp ears.',
        habitat: 'Woodlands and grasslands',
        diet: 'Small mammals, birds, and fruit',
      },
      {
        name: 'Sea Otter',
        description: 'A playful swimmer that floats on its back while eating.',
        habitat: 'Coastal kelp forests',
        diet: 'Shellfish, crabs, and sea urchins',
      },
      {
        name: 'Snowy Owl',
        description:
          'A quiet Arctic bird with pale feathers and powerful vision.',
        habitat: 'Arctic tundra',
        diet: 'Lemmings and other small animals',
      },
      {
        name: 'Giraffe',
        description: 'A tall browser that uses its long neck to reach leaves.',
        habitat: 'Savannas and open woodlands',
        diet: 'Leaves, shoots, and flowers',
      },
    ];
  }
}
