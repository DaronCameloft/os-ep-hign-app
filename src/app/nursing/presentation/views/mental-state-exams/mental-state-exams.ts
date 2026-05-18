import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { TranslatePipe } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { NursingStore } from '../../../application/nursing.store';

@Component({
  selector: 'app-mental-state-exam.entity.ts',
  imports: [DatePipe, TranslatePipe, MatCardModule, MatButtonModule],
  templateUrl: './mental-state-exams.html',
  styleUrl: './mental-state-exams.css',
})
export class MentalStateExams {
  protected readonly nursingStore = inject(NursingStore);

  protected readonly fallbackPatientPhotoUrl =
    'https://cdn-icons-png.flaticon.com/512/149/149071.png';

  reload(): void {
    this.nursingStore.loadMentalStateExams()
  }

}


