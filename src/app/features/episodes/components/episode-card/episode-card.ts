import { Component, input } from '@angular/core';
import { Episode } from '../../types/episode.type';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-episode-card',
 // imports: [NgClass],
  templateUrl: './episodes-card.html',
  styleUrl: './episodes-card.css',
})
export class EpisodeCard {
  episode = input.required<Episode>();
}
