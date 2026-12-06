// список навыков, умеет показывать и удалять

import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-skill-list',
  templateUrl: './skill-list.component.html',
  styleUrl: './skill-list.component.scss'
})
export class SkillListComponent {
  readonly skills = input.required<string[]>();
  readonly removable = input(false);
  readonly remove = output<number>();
}
