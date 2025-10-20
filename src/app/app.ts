import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./components/header/header";
import { CardMusica } from './components/card-musica/card-musica';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, CardMusica],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Rythm');
}
