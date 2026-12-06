// страница профиля: карточка и кнопка темы

import { NgClass } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProfileService } from '../../services/profile.service';
import { ThemeService } from '../../services/theme.service';
import { SkillListComponent } from '../skill-list/skill-list.component';

@Component({
  selector: 'app-profile-view',
  imports: [NgClass, RouterLink, SkillListComponent],
  templateUrl: './profile-view.component.html',
  styleUrl: './profile-view.component.scss'
})
export class ProfileViewComponent {
  private readonly profileService = inject(ProfileService);

  readonly themeService = inject(ThemeService);
  readonly profile = this.profileService.profile;
  readonly isDark = computed(() => this.themeService.theme() === 'dark');
}
