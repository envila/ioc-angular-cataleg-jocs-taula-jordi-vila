
import {
  Component,
  EventEmitter,
  Input,
  Output,
  ChangeDetectionStrategy
} from '@angular/core';

import { ScrollingModule } from '@angular/cdk/scrolling';
import { JocTaula } from '../../models/joc-taula.model';
import { TargetaJoc } from '../targeta-joc/targeta-joc.component';

@Component({
  selector: 'app-llista-jocs',
  imports: [TargetaJoc, ScrollingModule],
  templateUrl: './llista-jocs.component.html',
  styleUrl: './llista-jocs.component.scss',

  // Estratègia de detecció de canvis optimitzada.
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LlistaJocs {
  @Input({ required: true }) jocs: JocTaula[] = [];

  @Output() jocSeleccionat = new EventEmitter<JocTaula>();

  // Identifica cada joc durant la virtualització.
  identificarJoc(index: number, joc: JocTaula): string | number {
    return joc.id;
  }

  seleccionarJoc(joc: JocTaula): void {
    this.jocSeleccionat.emit(joc);
  }
}
