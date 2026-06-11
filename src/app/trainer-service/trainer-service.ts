import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TrainerService {
  // Define 5 trainers with their respective teams and items
  private registry = signal([
    { 
      name: 'Ash Ketchum', 
      team: ['Pikachu', 'Charizard'], 
      items: ['Light Ball', 'Charizardite Y'] 
    },
    { 
      name: 'Misty', 
      team: ['Starmie', 'Psyduck', 'Gyarados'], 
      items: ['Mystic Water', 'None', 'Gyaradosite'] 
    },
    {
      name: 'Red',
      team: ['Pikachu','Lapras','Snorlax'],
      items: ['Light Ball','Never-Melt Ice','LeftOvers',]

    },
    {
      name: 'Lance',
      team: ['Dragonite','Aerodactyl','Charizard'],
      items: ['Dragon Fang','Sharp Beak','Heavy-Duty Boots',]

    },
    {
      name: 'Blue',
      team: ['Eevee','Alakazam','Arcanine'],
      items: ['Eviolite','Twisted Spoon','Charcoal',]

    },
    // TODO: Add 3 more trainers to complete the list of 5...
    
  ]);

  // Expose the signal as read-only
  trainers = this.registry.asReadonly();
}
