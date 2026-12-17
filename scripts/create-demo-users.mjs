const SUPABASE_URL = 'https://aszdjopjlzfkyqguqeps.supabase.co';
const SUPABASE_KEY = process.env.SUPABASE_SECRET_KEY;
const password = process.env.DEMO_USER_PASSWORD;

if (!SUPABASE_KEY || !password || password.length < 12) {
  console.error('Проверь настройки секретного ключа и пароля.');
  process.exit(1);
}

  const users = [
  { name: 'Расул', email: 'askarov05rasul@gmail.com' },
  { name: 'Диана', email: 'd1wvnraa08@gmail.com' },
  { name: 'Timur', email: 'timurakhmetov019@gmail.com' },
  { name: 'Амина', email: 'ermek.amina0808@gmail.com' },
  { name: 'Аяулым', email: 'bauyrzhankyzyayaulym3101@gmail.com' },
  { name: 'Marzhan', email: 'marzhan30056567@gmail.com' },
  { name: 'Айгерим', email: 'abitaevvaaiko0804@gmail.com' },
  { name: 'Arnur', email: 'arnur07nurlybekovvv@gmail.com' },
  { name: 'Бекзат', email: 'bekzattulegen090821@gmail.com' },
  { name: 'Жанар', email: 'zhanarbolllatbekova127@gmail.com' },
  { name: 'Арман', email: 'ka55ymovarman01@gmail.com' },
  { name: 'Adil', email: 'adil11ibrayev@gmail.com' },
  { name: 'Динара', email: 'alidinaraaa000@gmail.com' },
  { name: 'Айым', email: 'ayym0112nurgaliqyzy@gmail.com' },
  { name: 'Алина', email: 'saparovaalinka35@gmail.com' },
  { name: 'Nurali', email: 'nurali011zangaruly@gmail.com' },
  { name: 'Амина', email: 'bagdankyzyam1ina031203@gmail.com' },
  { name: 'Дильназ', email: 'dilnazzz1411dilkaaa@gmail.com' },
  { name: 'Сабина', email: 'im.ssabiko1802@gmail.com' },
  { name: 'Алибек', email: 'zhenisulyalibekz290305@gmail.com' },
  { name: 'Ерасыл', email: 'eraerasylsmagul0v615@gmail.com' },
  { name: 'Карина', email: 'karinkaermek0va1@gmail.com' },
  { name: 'Арсен', email: 'arsenmurat091205@gmail.com' },
  { name: 'Aidana', email: 'nurrrlanaidana2006@gmail.com' },
  { name: 'Инжу', email: 'inzhuabi1611@gmail.com' },
  { name: 'Нұрсұлтан', email: 'abil.nurike@gmail.com' },
  { name: 'Әмір', email: 'am1rahim0v@gmail.com' },
  { name: 'Аделя', email: 'adelya.suleimenova.itsme@gmail.com' },
  { name: 'Dias', email: 'imdiassonesenov@gmail.com' },
  { name: 'Tomi', email: 'tomiris1237805@gmail.com' },
  { name: 'Лаура', email: 'musinalaura05@gmail.com' },
  { name: 'Назерке', email: 'beisenovanaz17@gmail.com' },
  { name: 'Адильхан', email: 'nurlanov.adilkhan00@gmail.com' },
  { name: 'Sayan', email: 'sayanqasenov5216@gmail.com' },
];

  for (const user of users.slice(1)) {
  try {
    const response = await fetch(
      `${SUPABASE_URL}/auth/v1/admin/users`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
        body: JSON.stringify({
          email: user.email,
          password,
          email_confirm: true,
          user_metadata: {
            name: user.name,
            consent: true,
            consent_version: '1.0',
          },
        }),
      }
    );

    const result = await response.json();

    if (response.ok) {
      console.log(`Создан: ${user.name}`);
    } else {
      console.log(
        `Ошибка для ${user.email}:`,
        result.msg || result.message || result.code || response.status
      );
    }
  } catch (error) {
    console.log(`Ошибка соединения для ${user.email}:`, error.message);
  }
}
