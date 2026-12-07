import { Routes } from '@angular/router';
import { AnamnesePage } from './paginas/anamnese/anamnese';
import { ConclusaoPage } from './paginas/conclusao/conclusao';
import { RevisaoPage } from './paginas/revisao/revisao';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'anamnese' },
  { path: 'anamnese', component: AnamnesePage, title: 'Anamnese capilar' },
  { path: 'revisao', component: RevisaoPage, title: 'Revisão | Anamnese capilar' },
  { path: 'conclusao', component: ConclusaoPage, title: 'Conclusão | Anamnese capilar' },
  { path: '**', redirectTo: 'anamnese' },
];
