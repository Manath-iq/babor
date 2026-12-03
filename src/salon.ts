import catalog from './catalog.json' with { type: 'json' }

export const salon = {
  tel: 'tel:+79196319988',
  phone: '+7 (919) 631-99-88',
  address: 'Нижнекамск, ул. Чишмале, 17',
  hours: 'Ежедневно с 9:00 до 21:00',
  telegram: 'https://t.me/babor_nk',
  vk: 'https://vk.com/babor_nk',
  email: 'babor-nk@rambler.ru',
  map: 'https://yandex.ru/maps/org/institut_krasoty_babor/1033660507/',
  reviews: 'https://2gis.ru/nizhnekamsk/firm/4081915443487809/tab/reviews',
  privacy: 'https://babor-nk.ru/privacy',
} as const

export type DirectionId = keyof typeof catalog
export const procedures = catalog

export const directions = [
  { id: 'face', name: 'Лицо', image: 'skin', alt: 'Массаж лица', description: 'Фирменные уходы BABOR по типу кожи, массаж лица, чистки, пилинги и инъекционная косметология.' },
  { id: 'body', name: 'Тело', image: 'body', alt: 'Щётка для тела, соль для пилинга и мягкое полотенце', description: 'Массаж всего тела или стоп, масляно-солевой пилинг, кремовые обёртывания и SPA-программы.' },
  { id: 'equipment', name: 'Аппаратная косметология', image: 'equipment', alt: 'Осмотр кожи косметологом под увеличительной лампой', description: 'Фотоэпиляция и фотоомоложение на платформе Lumenis M22, компрессионный массаж лица и тела «Эндосфера».' },
  { id: 'hair', name: 'Волосы', image: 'hair', alt: 'Укладка на длинные волосы', description: 'Женские стрижки и укладки, окрашивание AirTouch и профессиональный уход за волосами Alfaparf.' },
  { id: 'nails', name: 'Руки и стопы', image: 'nails', alt: 'Маникюр с полупрозрачным молочным покрытием', description: 'Маникюр, педикюр и покрытие гель-лаком. Для кожи рук и стоп — пилинги, маски и парафинотерапия.' },
  { id: 'men', name: 'Для мужчин', image: 'men', alt: 'Мужская стрижка', description: 'Стрижка и тонирование, маникюр и педикюр, уход за лицом, массаж и SPA для тела.' },
] as const satisfies readonly { id: DirectionId, name: string, image: string, alt: string, description: string }[]

export const ritual = [
  ['Очищение', 'Сначала косметолог наносит гидрофильное масло, затем добавляет травяной экстракт, подобранный по типу кожи.'],
  ['Компрессы', 'После очищения мастер чередует тёплые и прохладные компрессы.'],
  ['Маска', 'Подготовительная маска — следующий этап перед нанесением концентрата.'],
  ['Ампульный концентрат', 'Косметолог подбирает ампулу по состоянию кожи и распределяет концентрат лёгкими массажными движениями.'],
  ['Массаж BABOR', 'В завершение мастер подбирает крем и выполняет фирменный массаж лица.'],
] as const
