import { Component } from '@angular/core';
import { TrainerDisplay } from './trainer-display/trainer-display';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TrainerDisplay],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'pokemon-registry';
}
