// Наші роботи — справжні фото меблів від Сергія (29.11.2026, папка «оброблені фото меблів»:
// світло/колір підправлені, декор частково доданий ШІ, меблі — справжні).
// Файли: public/works/<id>/1.webp … N.webp (до 1600 px), обкладинка — cover.webp (800 px).
// title — опис з видимого на фото (для alt, на картках не показується); address — підпис на картці.
// Адреси дав Сергій 29.11.2026 списком (7 адрес), розставлено по роботах на його прохання («розстав сам»),
// тобто адреса не обов'язково точна для конкретної роботи. Ціни, розміри, матеріали — додати, коли дасть дані.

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
  { id: 'kitchen-3', type: 'kitchen', photos: 4, title: 'Біла кухня з верхніми фасадами під дерево та островом', address: 'м. Тернопіль, Тарнавського 5' },
  { id: 'kitchen-4', type: 'kitchen', photos: 4, title: 'Світла кухня з вітринами, відкритими полицями й підсвіткою', address: 'м. Тернопіль, Бандери 22' },
  { id: 'kitchen-2', type: 'kitchen', photos: 3, title: 'Кухня з зеленими верхніми фасадами й стільницею під дерево', address: 'м. Тернопіль, Торговиця 10' },
  { id: 'kitchen-1', type: 'kitchen', photos: 2, title: 'Світло-сіра кутова кухня з темною стільницею', address: 'м. Тернопіль, Морозенка 5' },
  { id: 'kids-5', type: 'kids', photos: 4, title: 'Шафа, полиці й письмовий стіл уздовж вікна', address: 'м. Тернопіль, Бандери 32' },
  { id: 'hallway-2', type: 'hallway', photos: 2, title: 'Передпокій: м’яка панель, лавка, тумба й шафа', address: 'м. Тернопіль, Руська 51' },
  { id: 'living-2', type: 'living', photos: 3, title: 'Підвісна ТВ-тумба з пеналом і підсвіткою', address: 'м. Тернопіль, Тарнавського 30' },
  { id: 'kids-3', type: 'kids', photos: 2, title: 'Стіл на двох біля вікна з шафами й шухлядами', address: 'м. Тернопіль, Тарнавського 5' },
  { id: 'hallway-1', type: 'hallway', photos: 4, title: 'Сіра шафа в передпокій з відкритим стелажем', address: 'м. Тернопіль, Бандери 22' },
  { id: 'kids-4', type: 'kids', photos: 3, title: 'Графітова шафа-стелаж і письмовий стіл', address: 'м. Тернопіль, Торговиця 10' },
  { id: 'living-1', type: 'living', photos: 3, title: 'ТВ-зона з полицями та тумбами', address: 'м. Тернопіль, Морозенка 5' },
  { id: 'kids-2', type: 'kids', photos: 2, title: 'Шафа з нішею для дивана й стіл біля вікна', address: 'м. Тернопіль, Бандери 32' },
  { id: 'kids-1', type: 'kids', photos: 2, title: 'Робоче місце біля вікна з полицями й підсвіткою', address: 'м. Тернопіль, Руська 51' },
  { id: 'hallway-3', type: 'hallway', photos: 1, title: 'Біла шафа в передпокій і підвісна тумба', address: 'м. Тернопіль, Тарнавського 30' },
];

export const workCover = (w) => `/works/${w.id}/cover.webp`;
export const workPhotos = (w) => Array.from({ length: w.photos }, (_, i) => `/works/${w.id}/${i + 1}.webp`);
