import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PickUser } from "./component/pick-user/pick-user";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PickUser],
  templateUrl: './app.html',
  styleUrl: './app.sass'
})
export class App {
  protected readonly title = signal('projet-taniere');
}
