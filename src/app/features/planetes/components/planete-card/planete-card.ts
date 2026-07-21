import { Component, input } from '@angular/core';
import { Planete} from '../../types/planete.type';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-planete-card',
  imports: [NgClass],
  templateUrl: './planetes-card.html',
  styleUrl: './planetes-card.css',
})
export class PlaneteCard {
  planete = input.required<Planete>();
}
