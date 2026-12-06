// храним профиль в сигнале и обновляем его из формы

import { Injectable, signal } from '@angular/core';
import { MOCK_PROFILE } from '../data/mock-profile';
import { Profile } from '../models/profile.model';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly state = signal<Profile>({
    ...MOCK_PROFILE,
    skills: [...MOCK_PROFILE.skills]
  });

  readonly profile = this.state.asReadonly();

  update(profile: Profile): void {
    this.state.set({
      ...profile,
      skills: [...profile.skills]
    });
  }
}
