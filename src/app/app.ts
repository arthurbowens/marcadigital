import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly scrolled = signal(false);
  protected readonly year = new Date().getFullYear();

  protected readonly whatsappUrl =
    'https://wa.me/5548988281035?text=' +
    encodeURIComponent(
      'Olá! Quero saber mais sobre Landing Pages para arquitetos e corretores.',
    );

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 40);
  }
}
