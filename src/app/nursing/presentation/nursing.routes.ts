import {Routes}  from  '@angular/router';

const mentalStateExams = () =>
  import('./views/mental-state-exams/mental-state-exams').then((m) => m.MentalStateExams);

export const nursingRoutes: Routes = [
  { path: 'mental-state-exams', loadComponent: mentalStateExams }
]
