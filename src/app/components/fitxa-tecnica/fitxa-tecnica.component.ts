
import {
  Component,
  Input,
  ChangeDetectionStrategy
} from '@angular/core';

import { DatePipe } from '@angular/common';
import { JocTaula } from '../../models/joc-taula.model';

@Component({
  selector: 'app-fitxa-tecnica',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './fitxa-tecnica.component.html',
  styleUrl: './fitxa-tecnica.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FitxaTecnica {
  @Input({ required: true }) joc!: JocTaula;
}
