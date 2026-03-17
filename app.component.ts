import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <div style="text-align: center; margin-top: 50px;">

      <h1>Contador</h1>

      <h2>{{ contador }}</h2>

      <div style="margin-top: 20px;">
        <button (click)="decrementar()">-</button>

        <button (click)="incrementar()" style="margin-left: 10px;">+</button>
      </div>

    </div>
  `
})
export class AppComponent {

  contador = 0;

  incrementar() {
    this.contador++;
  }

  decrementar() {
    this.contador--;
  }

}