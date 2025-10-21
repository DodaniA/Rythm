import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./components/header/header";
import { CardMusica } from './components/card-musica/card-musica';
import { CardArtista } from './components/card-artista/card-artista';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, CardMusica, CardArtista],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Rythm');
}
