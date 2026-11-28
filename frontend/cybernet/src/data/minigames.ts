export interface FindThreatsData {
    type: 'find'
    items: { id: number; text: string; threat: boolean }[]
}

export interface ClassifyData {
    type: 'classify'
    labelDanger: string
    labelSafe: string
    items: { id: number; text: string; dangerous: boolean }[]
}

export interface BlanksData {
    type: 'blanks'
    sentences: { id: number; before: string; after: string; options: string[]; correct: number }[]
}

export type MinigameData = FindThreatsData | ClassifyData | BlanksData

export interface Minigame {
    id: number
    title: string
    data: MinigameData
}

export const minigames: Minigame[] = [
    {
        id: 1,
        title: 'Поиск угроз на скриншоте',
        data: {
            type: 'find',
            items: [
                { id: 1, text: 'Антивирус включён', threat: false },
                { id: 2, text: 'Окно «Вы выиграли миллион!»', threat: true },
                { id: 3, text: 'Файл invoice.exe от неизвестного', threat: true },
                { id: 4, text: 'Сайт с https и замком', threat: false },
                { id: 5, text: 'Письмо «Срочно введи пароль»', threat: true },
                { id: 6, text: 'Резервная копия создана', threat: false },
                { id: 7, text: 'Обновление системы из всплывающего окна', threat: true },
                { id: 8, text: 'Знакомый контакт в мессенджере', threat: false },
            ],
        },
    },
    {
        id: 2,
        title: 'Сортировка писем',
        data: {
            type: 'classify',
            labelDanger: 'Фишинг',
            labelSafe: 'Безопасно',
            items: [
                { id: 1, text: 'От: bank-security@paypal.com — «Ваш счёт заблокирован, введите данные»', dangerous: true },
                { id: 2, text: 'От: university@edu.ru — «Расписание сессии опубликовано»', dangerous: false },
                { id: 3, text: 'От: support@go0gle.com — «Подтвердите пароль сейчас»', dangerous: true },
                { id: 4, text: 'От: shop@ozon.ru — «Ваш заказ доставлен»', dangerous: false },
                { id: 5, text: 'От: admin@lottery-win.xyz — «Вы получили приз, оплатите комиссию»', dangerous: true },
            ],
        },
    },
    {
        id: 3,
        title: 'Заполнение пропусков в правилах',
        data: {
            type: 'blanks',
            sentences: [
                {
                    id: 1,
                    before: 'Никому не сообщайте свой',
                    after: 'даже «сотруднику банка».',
                    options: ['код из СМС', 'номер школы', 'цвет обоев'],
                    correct: 0,
                },
                {
                    id: 2,
                    before: 'Перед вводом данных проверяйте адрес сайта на',
                    after: '.',
                    options: ['красивый дизайн', 'наличие опечаток и подмену домена', 'скорость загрузки'],
                    correct: 1,
                },
                {
                    id: 3,
                    before: 'Для разных сервисов нужно использовать',
                    after: 'пароли.',
                    options: ['одинаковые', 'разные', 'записанные на мониторе'],
                    correct: 1,
                },
            ],
        },
    },
    {
        id: 4,
        title: 'Анализ фишинговых ссылок',
        data: {
            type: 'classify',
            labelDanger: 'Фишинг',
            labelSafe: 'Безопасно',
            items: [
                { id: 1, text: 'https://gosuslugi.ru/services', dangerous: false },
                { id: 2, text: 'http://gosuslugi-bonus.win/login', dangerous: true },
                { id: 3, text: 'https://sberbank.ru/personal', dangerous: false },
                { id: 4, text: 'https://sberbank.ru.secure-check.top/id', dangerous: true },
                { id: 5, text: 'http://192.168.0.1/update.exe', dangerous: true },
            ],
        },
    },
]