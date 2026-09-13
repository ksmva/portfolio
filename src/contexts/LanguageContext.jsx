import { createContext, useContext, useEffect, useState } from 'react'

const LanguageContext = createContext(undefined)

export const LANGUAGES = [
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'uz', label: "UZ" },
]

const translations = {
  en: {
    nav: { home: 'Home', about: 'About', skills: 'Skills', projects: 'Projects', contact: 'Contact' },
    hero: {
      greeting: '',
      name1: 'Kasimova',
      name2: 'Muslima',
      role: 'Front-End Developer',
      desc: 'I build modern, responsive and user-friendly web applications with clean code and great user experience.',
      cta: 'Explore My Work',
    },
    about: {
      eyebrow: 'About Me',
      title1: 'I turn ideas into',
      title2: 'beautiful web experiences.',
      desc: "I've been learning and building for more than 1 year. I know HTML, CSS, Tailwind CSS, JavaScript and several React libraries. I am currently learning React and improving my skills every day.",
      card1t: 'Clean Code', card1d: 'Writing simple, readable and maintainable code.',
      card2t: 'Responsive', card2d: 'Fully responsive design for all devices.',
      card3t: 'Performance', card3d: 'Optimized performance and best practices.',
      card4t: 'User First', card4d: 'Building with great user experience.',
      card5t: 'My Certificates', card5d: 'Mars Hackathon & HackerRank React.',
      certTab1: 'Mars Hackathon 2026', certTab2: 'HackerRank React',
      techEyebrow: 'Technologies & Tools',
      techLabel: 'Technologies',
      aiLabel: 'AI Tools I Use',
      libLabel: 'Libraries & Frameworks',
    },
    projects: {
      eyebrow: 'My Projects',
      title: 'Things I have built',
      weatherT: 'Weather App', weatherD: 'Weather application with location search.',
      courseT: 'Online Course', courseD: 'A platform to learn online with courses.',
      islamicT: 'Islamic App', islamicD: 'Islamic application with prayer times, Quran and Islamic guide.',
      zumrutT: 'ZUMRUT IT School', zumrutD: 'Premium modern programming school platform.',
      soonT: 'Coming Soon', soonD: 'Something awesome is on the way.',
      more: 'View More Projects',
    },
    skills: {
      eyebrow: 'Skills',
      title: 'What I work with',
    },
    contact: {
      eyebrow: 'Contact',
      title1: "Let's create",
      title2: 'something',
      title3: 'amazing',
      title4: 'together!',
      location: 'Tashkent, Uzbekistan',
      name: 'Your Name', email: 'Your Email', phone: 'Your Phone', message: 'Enter Message',
      send: 'Send Message',
      sending: 'Sending...',
      sent: 'Message sent!',
    },
    footer: {
      rights: 'All rights reserved.',
    },
  },
  ru: {
    nav: { home: 'Главная', about: 'Обо мне', skills: 'Навыки', projects: 'Проекты', contact: 'Контакты' },
    hero: {
      greeting: '',
      name1: 'Касимова',
      name2: 'Муслима',
      role: 'Front-End разработчик',
      desc: 'Я создаю современные, адаптивные и удобные веб-приложения с чистым кодом и отличным пользовательским опытом.',
      cta: 'Смотреть работы',
    },
    about: {
      eyebrow: 'Обо мне',
      title1: 'Я превращаю идеи в',
      title2: 'красивый веб-опыт.',
      desc: 'Я учусь и разрабатываю уже более 1 года. Знаю HTML, CSS, Tailwind CSS, JavaScript и несколько React-библиотек. Сейчас изучаю React и совершенствуюсь каждый день.',
      card1t: 'Чистый код', card1d: 'Простой, читаемый и поддерживаемый код.',
      card2t: 'Адаптивность', card2d: 'Полностью адаптивный дизайн для всех устройств.',
      card3t: 'Производительность', card3d: 'Оптимизация и лучшие практики.',
      card4t: 'Пользователь важнее всего', card4d: 'Отличный пользовательский опыт.',
      card5t: 'Мои сертификаты', card5d: 'Mars Hackathon и HackerRank React.',
      certTab1: 'Mars Hackathon 2026', certTab2: 'HackerRank React',
      techEyebrow: 'Технологии и инструменты',
      techLabel: 'Технологии',
      aiLabel: 'ИИ-инструменты',
      libLabel: 'Библиотеки и фреймворки',
    },
    projects: {
      eyebrow: 'Мои проекты',
      title: 'Что я создала',
      weatherT: 'Погодное приложение', weatherD: 'Приложение погоды с поиском по местоположению.',
      courseT: 'Онлайн-курс', courseD: 'Платформа для онлайн-обучения с курсами.',
      islamicT: 'Исламское приложение', islamicD: 'Исламское приложение с временем намаза и Кораном.',
      zumrutT: 'ZUMRUT IT School', zumrutD: 'Платформа современной премиум-школы программирования.',
      soonT: 'Ислам', soonD: 'Что-то классное уже в пути.',
      more: 'Смотреть все проекты',
    },
    skills: {
      eyebrow: 'Навыки',
      title: 'С чем я работаю',
    },
    contact: {
      eyebrow: 'Контакты',
      title1: 'Давайте создадим',
      title2: 'что-то',
      title3: 'удивительное',
      title4: 'вместе!',
      location: 'Ташкент, Узбекистан',
      name: 'Ваше имя', email: 'Ваш Email', phone: 'Ваш телефон', message: 'Введите сообщение',
      send: 'Отправить',
      sending: 'Отправка...',
      sent: 'Сообщение отправлено!',
    },
    footer: {
      rights: 'Все права защищены.',
    },
  },
  uz: {
    nav: { home: 'Bosh sahifa', about: 'Men haqimda', skills: "Ko'nikmalar", projects: 'Loyihalar', contact: 'Aloqa' },
    hero: {
      greeting: '',
      name1: 'Kasimova',
      name2: 'Muslima',
      role: 'Front-End dasturchi',
      desc: "Men zamonaviy, moslashuvchan va foydalanuvchiga qulay veb-ilovalarni toza kod va ajoyib foydalanuvchi tajribasi bilan yarataman.",
      cta: 'Ishlarimni ko\'rish',
    },
    about: {
      eyebrow: 'Men haqimda',
      title1: "G'oyalarni",
      title2: "chiroyli veb-tajribaga aylantiraman.",
      desc: "Men 1 yildan ortiq vaqt davomida o'rganib, loyihalar qurib kelyapman. HTML, CSS, Tailwind CSS, JavaScript va bir nechta React kutubxonalarini bilaman. Hozirda React'ni o'rganib, ko'nikmalarimni har kuni oshirib boryapman.",
      card1t: 'Toza kod', card1d: 'Sodda, o\'qilishi oson va qo\'llab-quvvatlanadigan kod.',
      card2t: 'Moslashuvchan', card2d: 'Barcha qurilmalar uchun to\'liq moslashuvchan dizayn.',
      card3t: 'Unumdorlik', card3d: 'Optimallashtirilgan tezlik va eng yaxshi amaliyotlar.',
      card4t: 'Foydalanuvchi birinchi', card4d: 'Ajoyib foydalanuvchi tajribasi bilan qurish.',
      card5t: 'Sertifikatlarim', card5d: 'Mars Hackathon va HackerRank React.',
      certTab1: 'Mars Hackathon 2026', certTab2: 'HackerRank React',
      techEyebrow: 'Texnologiyalar va vositalar',
      techLabel: 'Texnologiyalar',
      aiLabel: 'Foydalanadigan AI vositalarim',
      libLabel: 'Kutubxonalar va freymvorklar',
    },
    projects: {
      eyebrow: 'Loyihalarim',
      title: 'Men yaratgan narsalar',
      weatherT: 'Ob-havo ilovasi', weatherD: 'Joylashuvni qidirish imkoniyatiga ega ob-havo ilovasi.',
      courseT: 'Onlayn kurs', courseD: 'Kurslar orqali onlayn o\'rganish platformasi.',
      islamicT: 'Islomiy ilova', islamicD: "Namoz vaqtlari va Qur'on jamlangan islomiy ilova.",
      zumrutT: 'ZUMRUT IT School', zumrutD: "Zamonaviy premium dasturlash va IT maktabi platformasi.",
      soonT: 'Tez orada', soonD: 'Ajoyib narsa yo\'lda.',
      more: "Ko'proq loyihalarni ko'rish",
    },
    skills: {
      eyebrow: "Ko'nikmalar",
      title: 'Men bilan ishlaydigan narsalar',
    },
    contact: {
      eyebrow: 'Aloqa',
      title1: 'Keling birgalikda',
      title2: 'ajoyib',
      title3: 'narsa',
      title4: 'yarataylik!',
      location: 'Toshkent, O\'zbekiston',
      name: 'Ismingiz', email: 'Emailingiz', phone: 'Telefon raqamingiz', message: 'Xabar kiriting',
      send: 'Xabar yuborish',
      sending: 'Yuborilmoqda...',
      sent: 'Xabar yuborildi!',
    },
    footer: {
      rights: 'Barcha huquqlar himoyalangan.',
    },
  },
}

const getInitialLang = () => {
  if (typeof window === 'undefined') return 'en'
  const saved = window.localStorage.getItem('portfolio-lang')
  if (saved && translations[saved]) return saved
  return 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang)

  useEffect(() => {
    window.localStorage.setItem('portfolio-lang', lang)
    document.documentElement.setAttribute('lang', lang)
  }, [lang])

  const t = translations[lang]

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, languages: LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider')
  return ctx
}