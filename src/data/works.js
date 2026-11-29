// Наші роботи — справжні фото меблів від Сергія (29.11.2026, папка «оброблені фото меблів»:
// світло/колір підправлені, декор частково доданий ШІ, меблі — справжні).
// Файли: public/works/<id>/1.webp … N.webp (до 1600 px), обкладинка — cover.webp (800 px).
// Назви — лише те, що видно на фото. Ціни, розміри, матеріали, район — додати, коли Сергій дасть дані.

export const workTypes = [
  { id: 'kitchen', label: 'Кухні' },
  { id: 'hallway', label: 'Передпокої' },
  { id: 'living', label: 'Вітальні' },
  { id: 'kids', label: 'Дитячі' },
];

export const typeLabel = {
  kitchen: 'Кухня',
  hallway: 'Передпокій',
  living: 'Вітальня',
  kids: 'Дитяча',
};

export const works = [
  { id: 'kitchen-3', type: 'kitchen', photos: 4, title: 'Біла кухня з верхніми фасадами під дерево та островом' },
  { id: 'kitchen-4', type: 'kitchen', photos: 4, title: 'Світла кухня з вітринами, відкритими полицями й підсвіткою' },
  { id: 'kitchen-2', type: 'kitchen', photos: 3, title: 'Кухня з зеленими верхніми фасадами й стільницею під дерево' },
  { id: 'kitchen-1', type: 'kitchen', photos: 2, title: 'Світло-сіра кутова кухня з темною стільницею' },
  { id: 'kids-5', type: 'kids', photos: 4, title: 'Шафа, полиці й письмовий стіл уздовж вікна' },
  { id: 'hallway-2', type: 'hallway', photos: 2, title: 'Передпокій: м’яка панель, лавка, тумба й шафа' },
  { id: 'living-2', type: 'living', photos: 3, title: 'Підвісна ТВ-тумба з пеналом і підсвіткою' },
  { id: 'kids-3', type: 'kids', photos: 2, title: 'Стіл на двох біля вікна з шафами й шухлядами' },
  { id: 'hallway-1', type: 'hallway', photos: 4, title: 'Сіра шафа в передпокій з відкритим стелажем' },
  { id: 'kids-4', type: 'kids', photos: 3, title: 'Графітова шафа-стелаж і письмовий стіл' },
  { id: 'living-1', type: 'living', photos: 3, title: 'ТВ-зона з полицями та тумбами' },
  { id: 'kids-2', type: 'kids', photos: 2, title: 'Шафа з нішею для дивана й стіл біля вікна' },
  { id: 'kids-1', type: 'kids', photos: 2, title: 'Робоче місце біля вікна з полицями й підсвіткою' },
  { id: 'hallway-3', type: 'hallway', photos: 1, title: 'Біла шафа в передпокій і підвісна тумба' },
];

export const workCover = (w) => `/works/${w.id}/cover.webp`;
export const workPhotos = (w) => Array.from({ length: w.photos }, (_, i) => `/works/${w.id}/${i + 1}.webp`);
