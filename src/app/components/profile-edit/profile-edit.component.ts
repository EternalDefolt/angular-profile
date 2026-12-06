// форма редактирования: проверяем поля и сохраняем

import { NgClass } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProfileService } from '../../services/profile.service';
import { ThemeService } from '../../services/theme.service';
import { SkillListComponent } from '../skill-list/skill-list.component';

@Component({
  selector: 'app-profile-edit',
  imports: [FormsModule, NgClass, RouterLink, SkillListComponent],
  templateUrl: './profile-edit.component.html',
  styleUrl: './profile-edit.component.scss'
})
export class ProfileEditComponent {
  private readonly profileService = inject(ProfileService);
  private readonly router = inject(Router);

  readonly themeService = inject(ThemeService);
  readonly isDark = computed(() => this.themeService.theme() === 'dark');
  readonly current = this.profileService.profile();

  name = this.current.name;
  age: number | null = this.current.age;
  city = this.current.city;
  skills: string[] = [...this.current.skills];
  newSkill = '';
  skillError = '';
  submitted = false;

  addSkill(): void {
    const value = this.newSkill.trim();

    if (!value) {
      return;
    }

    if (this.skills.some((skill) => skill.toLowerCase() === value.toLowerCase())) {
      this.skillError = 'Такой навык уже есть в списке';
      return;
    }

    this.skills = [...this.skills, value];
    this.newSkill = '';
    this.skillError = '';
  }

  removeSkill(index: number): void {
    this.skills = this.skills.filter((_, skillIndex) => skillIndex !== index);
    this.skillError = '';
  }

  save(form: NgForm): void {
    this.submitted = true;
    form.control.markAllAsTouched();

    if (form.invalid || this.age === null) {
      return;
    }

    this.profileService.update({
      name: this.name.trim(),
      age: Number(this.age),
      city: this.city.trim(),
      avatar: this.current.avatar,
      skills: [...this.skills]
    });

    void this.router.navigate(['/profile']);
  }
}
