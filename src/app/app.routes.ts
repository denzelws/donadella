import { Routes } from '@angular/router';
import { AssessmentPage } from './pages/assessment/assessment';
import { CompletionPage } from './pages/completion/completion';
import { ReviewPage } from './pages/review/review';

/** Paths stay in pt-BR as part of the frozen architecture (docs/02, docs/03). */
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'anamnese' },
  { path: 'anamnese', component: AssessmentPage, title: 'Anamnese capilar' },
  { path: 'revisao', component: ReviewPage, title: 'Revisão | Anamnese capilar' },
  { path: 'conclusao', component: CompletionPage, title: 'Conclusão | Anamnese capilar' },
  { path: '**', redirectTo: 'anamnese' },
];
