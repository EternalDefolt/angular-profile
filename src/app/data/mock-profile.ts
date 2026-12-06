// стартовый профиль, с ним и работаем

import { Profile } from '../models/profile.model';

export const MOCK_PROFILE: Profile = {
  name: 'Алексей Смирнов',
  age: 27,
  city: 'Санкт-Петербург',
  avatar: 'avatar.svg',
  skills: ['Angular', 'TypeScript', 'RxJS', 'SCSS', 'Git', 'Node.js']
};
