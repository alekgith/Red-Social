import { Component, signal, inject, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `<h1>Respuesta del back: {{ mensaje }}</h1>`,
})
export class AppComponent implements OnInit {
  private http = inject(HttpClient);
  mensaje = 'cargando...';

  ngOnInit() {
    this.http.get('http://localhost:3000', { responseType: 'text' })
      .subscribe(res => (this.mensaje = res));
  }
}

export class App {
  protected readonly title = signal('red-social-front');
}

