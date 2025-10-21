import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-card-artista',
  standalone: true,
  imports: [MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './card-artista.html',
  styleUrls: ['./card-artista.css']
})
export class CardArtista {
  @Input() image = '';
  @Input() name = 'Artista';
  @Input() role = 'Artista';
}
