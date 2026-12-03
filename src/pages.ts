export const pages = [
  { id: 'about', name: 'О нас', description: 'Институт красоты и бутик профессиональной косметики BABOR в Нижнекамске.', image: 'about-care' },
  { id: 'services', name: 'Услуги', description: 'Все направления BABOR: уход за лицом и телом, аппаратная косметология, волосы, ногтевой сервис и услуги для мужчин.', image: 'skin' },
  { id: 'certificate', name: 'Сертификаты', description: 'Подарочный сертификат BABOR на услуги салона и косметику. Выбор суммы и заказ у администратора.', image: 'certificate' },
  { id: 'contacts', name: 'Контакты', description: 'BABOR в Нижнекамске: улица Чишмале, 17. Ежедневно с 9:00 до 21:00. Телефон +7 (919) 631-99-88.', image: 'visit' },
] as const

export type PageId = typeof pages[number]['id']
