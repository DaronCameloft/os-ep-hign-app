import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-home',
  imports: [TranslatePipe, MatCardModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  heroImageUrl =
    'https://hign.org/sites/default/files/carousel-images/2022-02/iStock-945439872.jpg';
}
