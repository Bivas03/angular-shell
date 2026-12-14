import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <header class="topbar"><a class="brand" routerLink="/"><span class="brand-icon">◈</span> Framework Lab</a><span class="project-label">PERSONAL PROJECT / 01</span></header>
    <div class="layout">
      <aside><p class="nav-label">WORKSPACE</p><nav aria-label="Main navigation">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" ariaCurrentWhenActive="page">Overview <span>01</span></a>
        <a routerLink="/react" routerLinkActive="active" ariaCurrentWhenActive="page">React feature <span>02</span></a>
      </nav><div class="sidebar-note"><span class="status-dot"></span> Angular shell<br><small>React delivered as an npm package</small></div></aside>
      <main id="main-content"><router-outlet /></main>
    </div>
    <footer>Angular owns the shell. React owns the feature. <span>Built to work together.</span></footer>
  `,
})
export class AppComponent {}
