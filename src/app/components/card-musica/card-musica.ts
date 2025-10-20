import {Input, Component} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';

@Component({
  selector: 'app-card-musica',
  imports: [MatButtonModule, MatCardModule],
  templateUrl: './card-musica.html',
  styleUrl: './card-musica.css'
})
export class CardMusica {
  @Input() image = '';
  @Input() title = '';
  @Input() artists = '';
}
