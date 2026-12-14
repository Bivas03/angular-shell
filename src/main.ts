import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app';
import { HomeComponent } from './app/home';

bootstrapApplication(AppComponent, {
  providers: [provideRouter([
    { path: '', pathMatch: 'full', component: HomeComponent },
    { path: 'react', loadComponent: () => import('./app/react-page').then(m => m.ReactPageComponent) },
    { path: '**', redirectTo: '' },
  ])],
}).catch(console.error);
