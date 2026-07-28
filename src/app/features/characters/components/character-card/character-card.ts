import { Component, input, signal } from '@angular/core';
import { Character } from '../../types/character.type';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-character-card',
  imports: [NgClass],
  templateUrl: './character-card.html',
  styleUrl: './character-card.css',
})
export class CharacterCard {
  character = input.required<Character>();
   currentPage = signal(1);
   searchTerm = signal('');
   onSearchChange(value: string): void {
    this.searchTerm.set(value);
    this.currentPage.set(1);
  }
}
