import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  template: `
    <p class="eyebrow">THE STARTING POINT</p>
    <h1>Two frameworks.<br><span>One workspace.</span></h1>
    <p class="intro">A small playground for an Angular shell and a React feature, developed in separate repositories and connected through an npm package.</p>
    <a class="primary-link" routerLink="/react">Explore the React feature <span aria-hidden="true">↗</span></a>
    <section class="facts" aria-label="Project architecture">
      <article><span class="fact-number">01 / HOST</span><h2>Angular shell</h2><p>Navigation, page layout, and the application lifecycle live here.</p><code>angular-shell</code></article>
      <article><span class="fact-number">02 / FEATURE</span><h2>React library</h2><p>A self-contained UI, built with Vite and installed as a versioned package.</p><code>&#64;bivas03/react-ui</code></article>
    </section>
    <div class="architecture-note"><strong>A simple connection.</strong> Angular passes props in. React sends events back. Scoped styles keep each UI independent.</div>
  `,
})
export class HomeComponent {}
