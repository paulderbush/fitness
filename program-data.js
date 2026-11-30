// ============ PROGRAM PAGE: DAY DATA + RECIPE CARDS ============
// Loaded on program.html only, after i18n.js (needs bmT/bmCurrentLang) and
// before program-guard.js. Renders the 7-day accordion (Monday fully
// populated, Tuesday-Sunday are stubs) the same way script.js's FAQ does,
// and re-renders on bm:langchange.

const PROGRAM_ICONS = {
  flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"></polygon></svg>',
  protein: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1.2" y="9" width="3" height="6" rx="1"></rect><rect x="19.8" y="9" width="3" height="6" rx="1"></rect><rect x="4.6" y="7" width="2.2" height="10" rx="1"></rect><rect x="17.2" y="7" width="2.2" height="10" rx="1"></rect><line x1="6.8" y1="12" x2="17.2" y2="12"></line></svg>',
  sprout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21v-8"></path><path d="M12 13a6 6 0 0 1 6-6A6 6 0 0 1 12 13Z"></path><path d="M12 16a5 5 0 0 0-5-5 5 5 0 0 0 5 5Z"></path></svg>',
  drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c3.2 4 6 7.6 6 11a6 6 0 1 1-12 0c0-3.4 2.8-7 6-11Z"></path></svg>',
  grain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="22" x2="12" y2="10"></line><ellipse cx="8.8" cy="9.5" rx="2.1" ry="3.1" transform="rotate(-30 8.8 9.5)"></ellipse><ellipse cx="15.2" cy="9.5" rx="2.1" ry="3.1" transform="rotate(30 15.2 9.5)"></ellipse><ellipse cx="12" cy="5" rx="2.1" ry="3.1"></ellipse></svg>',
  egg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><ellipse cx="12" cy="13" rx="6.5" ry="8.5"></ellipse></svg>',
  avocado: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><ellipse cx="12" cy="12" rx="6.5" ry="8.5"></ellipse><circle cx="12" cy="14" r="3"></circle></svg>',
  bread: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="4"></rect><circle cx="8" cy="11" r="0.6" fill="currentColor" stroke="none"></circle><circle cx="12.5" cy="14.5" r="0.6" fill="currentColor" stroke="none"></circle><circle cx="16.5" cy="10.5" r="0.6" fill="currentColor" stroke="none"></circle><circle cx="9.5" cy="15.5" r="0.6" fill="currentColor" stroke="none"></circle></svg>',
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 20c0-9 6-15 15-15 0 9-6 15-15 15Z"></path><path d="M5 20c2.5-2.5 5-6 6-10"></path></svg>',
  veg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="6"></rect></svg>',
  citrus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><line x1="12" y1="3.5" x2="12" y2="20.5"></line><line x1="3.5" y1="12" x2="20.5" y2="12"></line><line x1="6" y1="6" x2="18" y2="18"></line><line x1="18" y1="6" x2="6" y2="18"></line></svg>',
  shrimp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M5 18A9.5 9.5 0 0 1 16 4.5"></path><circle cx="17.3" cy="4" r="1.1" fill="currentColor" stroke="none"></circle></svg>',
  garlic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21a7 7 0 0 1-7-7c0-5 3-8.5 7-13.5 4 5 7 8.5 7 13.5a7 7 0 0 1-7 7Z"></path><line x1="10" y1="1.8" x2="9.2" y2="3.8"></line><line x1="14" y1="1.8" x2="14.8" y2="3.8"></line></svg>',
  shaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 2.5h5l1.5 4h-8l1.5-4Z"></path><rect x="6.5" y="6.5" width="11" height="15" rx="4"></rect><circle cx="10" cy="11.5" r="0.6" fill="currentColor" stroke="none"></circle><circle cx="14.5" cy="13.5" r="0.6" fill="currentColor" stroke="none"></circle><circle cx="11" cy="16.5" r="0.6" fill="currentColor" stroke="none"></circle></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 12 9 17 20 6"></polyline></svg>',
};

function programIconBadge(name, size){
  const svg = PROGRAM_ICONS[name] || PROGRAM_ICONS.leaf;
  return `<span class="icon-badge${size === 'sm' ? ' icon-badge-sm' : ''}">${svg}</span>`;
}

const PROGRAM_DATA = {
  en: {
    workoutLabel: 'Workout',
    ingredientsLabel: 'Ingredients',
    recipeLabel: 'Recipe',
    whyLabel: 'Why It Works',
    tipLabel: 'Body Muse Tip',
    days: [
      {
        id: 'day-mon', navLabel: 'Mon', title: 'Monday',
        desc: 'Lower-Body Strength — glutes, legs & hips. Includes your Champion’s Breakfast and Mediterranean Seafood Pasta lunch.',
        full: true,
        motivation: '\u{1F525} Lower-body power day! Strong glutes and powerful legs start today. Show up, move with intention, and finish knowing you gave it everything.',
        videos: ['vBdAq2uWhE9t3WJNseZFEH', '6CgLJFajoiL2njmnHqmiup', '2pj3nGWx5to6KB1rS9asXL', 'wXU6uH7U2zvSsw4L9hGbtU'],
        meals: {
          breakfast: {
            emoji: '\u{1F373}', label: 'Breakfast',
            title: 'Champion’s Breakfast',
            subtitle: 'Whole-food, high-protein breakfast for long-lasting energy, satiety and focus.',
            photo: 'images/breakfast1.webp',
            macros: [
              { icon: 'flame', value: '~550 kcal' },
              { icon: 'protein', value: '~30g Protein' },
              { icon: 'sprout', value: 'Rich in fiber & nutrients' },
            ],
            ingredients: [
              { icon: 'egg', text: 'Eggs', amount: '3 pcs' },
              { icon: 'grain', text: 'Buckwheat', amount: '40 g (dry weight)' },
              { icon: 'avocado', text: 'Avocado', amount: '½ pc (= 30 g)' },
              { icon: 'bread', text: 'Crispbread', amount: '1 pc (= 10-15 g)' },
              { icon: 'leaf', text: 'Spinach', amount: '40 g' },
              { icon: 'veg', text: 'Cucumber', amount: '½ pc' },
              { icon: 'leaf', text: 'Parsley', amount: 'a small bunch' },
              { icon: 'citrus', text: 'Lemon', amount: '¼ pc' },
              { icon: 'drop', text: 'Water', amount: '150-200 ml (for smoothie)' },
            ],
            steps: [
              'Cook the buckwheat until tender (about 15-20 minutes).',
              'Fry or boil 3 eggs to your preference (e.g., sunny-side up, soft-boiled or hard-boiled).',
              'Make a green smoothie: blend spinach, cucumber, parsley, lemon juice and water until smooth.',
              'Slice the avocado and arrange it on a crispbread. Sprinkle with seeds (optional).',
              'Serve everything together and enjoy a balanced, nourishing breakfast.',
            ],
            why: [
              'High-quality animal protein (eggs)',
              'Complex carbohydrates (buckwheat) for steady energy',
              'Healthy fats (avocado) for hormones and satiety',
              'Greens for fiber, vitamins and antioxidants',
            ],
            tip: 'Choose real, whole foods. Combine quality protein, fiber-rich carbohydrates, fresh vegetables, and healthy fats to stay satisfied and energized throughout the morning.',
          },
          lunch: {
            emoji: '\u{1F957}', label: 'Lunch',
            title: 'Mediterranean Seafood Pasta',
            subtitle: '10 Minutes Prep | 15 Minutes Cooking | 25 Minutes Total. A Mediterranean-inspired lunch with shrimp, whole-wheat pasta, fresh vegetables, and healthy fats. A balanced meal for muscle maintenance, sustained energy, and satiety.',
            photo: 'images/lunch1.webp',
            macros: [
              { icon: 'flame', value: '~470 kcal' },
              { icon: 'protein', value: '~38g Protein' },
              { icon: 'drop', value: '~13g Fats' },
              { icon: 'grain', value: '~52g Carbs' },
            ],
            ingredients: [
              { icon: 'grain', text: 'Whole-wheat durum wheat pasta', amount: '60 g (dry weight)' },
              { icon: 'veg', text: 'Cherry tomatoes', amount: '100 g' },
              { icon: 'leaf', text: 'Fresh spinach', amount: '40 g' },
              { icon: 'drop', text: 'Extra virgin olive oil', amount: '10 g' },
              { icon: 'citrus', text: 'Lemon juice', amount: '1 tbsp' },
              { icon: 'shrimp', text: 'Raw peeled shrimp OR mixed seafood', amount: '130 g / 170 g (raw weight)' },
              { icon: 'veg', text: 'Zucchini', amount: '100 g' },
              { icon: 'garlic', text: 'Garlic', amount: '1-2 cloves' },
              { icon: 'leaf', text: 'Fresh basil', amount: '10 g' },
              { icon: 'shaker', text: 'Salt, black pepper, chili flakes', amount: 'to taste' },
            ],
            steps: [
              'Cook the pasta. Boil 60 g whole-wheat pasta until al dente, following package instructions. Reserve a little pasta water before draining.',
              'Cook the seafood. Heat olive oil in a non-stick skillet. Briefly sauté garlic, then add shrimp or mixed seafood. Cook until done; shrimp should be pink and opaque.',
              'Combine everything. Add cooked pasta and a little reserved pasta water. Toss gently to make a light sauce without cream.',
              'Prepare the vegetables. Halve cherry tomatoes, dice zucchini, chop garlic, and wash spinach and basil.',
              'Add the vegetables. Add zucchini and tomatoes. Cook for 3-4 minutes until slightly softened. Stir in spinach until wilted.',
              'Finish and serve. Add lemon juice, chopped basil, black pepper, and chili flakes. Serve immediately.',
            ],
            why: [
              'High-quality protein: shrimp and seafood support muscle maintenance, recovery, and satiety.',
              'Vitamins & antioxidants: zucchini, tomatoes, and spinach provide vitamins and minerals.',
              'Nutrient-rich seafood: provides iodine, selenium, and vitamin B12.',
              'Complex carbohydrates: whole-wheat durum pasta provides energy and dietary fiber.',
              'Healthy fats: extra virgin olive oil supplies monounsaturated fats.',
            ],
            tip: 'Enjoy this pasta 1-2 times per week for variety. On other days, choose buckwheat, quinoa, bulgur, wild rice, or other whole grains. This is a meal-planning suggestion, not a medical restriction. Eat real food. Stay full longer. Feel stronger.',
          },
        },
      },
      { id: 'day-tue', navLabel: 'Tue', title: 'Tuesday', desc: 'Coming soon — this day’s workout and nutrition plan are being finalized.', full: false },
      { id: 'day-wed', navLabel: 'Wed', title: 'Wednesday', desc: 'Coming soon — this day’s workout and nutrition plan are being finalized.', full: false },
      { id: 'day-thu', navLabel: 'Thu', title: 'Thursday', desc: 'Coming soon — this day’s workout and nutrition plan are being finalized.', full: false },
      { id: 'day-fri', navLabel: 'Fri', title: 'Friday', desc: 'Coming soon — this day’s workout and nutrition plan are being finalized.', full: false },
      { id: 'day-sat', navLabel: 'Sat', title: 'Saturday', desc: 'Coming soon — this day’s workout and nutrition plan are being finalized.', full: false },
      { id: 'day-sun', navLabel: 'Sun', title: 'Sunday', desc: 'Coming soon — this day’s workout and nutrition plan are being finalized.', full: false },
    ],
    placeholder: 'This day is coming soon. Check back shortly! \u{1F3AC}',
  },
  ru: {
    workoutLabel: 'Тренировка',
    ingredientsLabel: 'Ингредиенты',
    recipeLabel: 'Рецепт',
    whyLabel: 'Почему это работает',
    tipLabel: 'Совет Body Muse',
    days: [
      {
        id: 'day-mon', navLabel: 'Пн', title: 'Понедельник',
        desc: 'Тренировка низа тела — ягодицы, ноги и бёдра. Внутри рецепты завтрака «Завтрак чемпиона» и обеда «Средиземноморская паста с морепродуктами».',
        full: true,
        motivation: '\u{1F525} День силы нижней части тела — поехали! Сильные ягодицы и мощные ноги начинаются сегодня. Включайся, двигайся осознанно и финишируй, зная, что выложилась на полную.',
        videos: ['vBdAq2uWhE9t3WJNseZFEH', '6CgLJFajoiL2njmnHqmiup', '2pj3nGWx5to6KB1rS9asXL', 'wXU6uH7U2zvSsw4L9hGbtU'],
        meals: {
          breakfast: {
            emoji: '\u{1F373}', label: 'Завтрак',
            title: 'Завтрак чемпиона',
            subtitle: 'Цельный, богатый белком завтрак для долгой энергии, сытости и концентрации.',
            photo: 'images/breakfast1.webp',
            macros: [
              { icon: 'flame', value: '~550 ккал' },
              { icon: 'protein', value: '~30 г белка' },
              { icon: 'sprout', value: 'Богат клетчаткой и нутриентами' },
            ],
            ingredients: [
              { icon: 'egg', text: 'Яйца', amount: '3 шт' },
              { icon: 'grain', text: 'Гречка', amount: '40 г (сухой вес)' },
              { icon: 'avocado', text: 'Авокадо', amount: '½ шт (= 30 г)' },
              { icon: 'bread', text: 'Хлебец', amount: '1 шт (= 10-15 г)' },
              { icon: 'leaf', text: 'Шпинат', amount: '40 г' },
              { icon: 'veg', text: 'Огурец', amount: '½ шт' },
              { icon: 'leaf', text: 'Петрушка', amount: 'небольшой пучок' },
              { icon: 'citrus', text: 'Лимон', amount: '¼ шт' },
              { icon: 'drop', text: 'Вода', amount: '150-200 мл (для смузи)' },
            ],
            steps: [
              'Отвари гречку до готовности (около 15-20 минут).',
              'Пожарь или свари 3 яйца по вкусу (глазунья, всмятку или вкрутую).',
              'Сделай зелёный смузи: взбей шпинат, огурец, петрушку, лимонный сок и воду до однородности.',
              'Нарежь авокадо и выложи на хлебец. По желанию посыпь семенами.',
              'Подавай всё вместе — сбалансированный, питательный завтрак готов.',
            ],
            why: [
              'Качественный животный белок (яйца)',
              'Сложные углеводы (гречка) для стабильной энергии',
              'Полезные жиры (авокадо) для гормонов и чувства сытости',
              'Зелень для клетчатки, витаминов и антиоксидантов',
            ],
            tip: 'Выбирай настоящую, цельную еду. Сочетай качественный белок, богатые клетчаткой углеводы, свежие овощи и полезные жиры, чтобы оставаться сытой и полной энергии всё утро.',
          },
          lunch: {
            emoji: '\u{1F957}', label: 'Обед',
            title: 'Средиземноморская паста с морепродуктами',
            subtitle: '10 минут подготовка | 15 минут готовка | 25 минут итого. Обед в средиземноморском стиле с креветками, цельнозерновой пастой, свежими овощами и полезными жирами. Сбалансированный приём пищи для поддержания мышц, стабильной энергии и сытости.',
            photo: 'images/lunch1.webp',
            macros: [
              { icon: 'flame', value: '~470 ккал' },
              { icon: 'protein', value: '~38 г белка' },
              { icon: 'drop', value: '~13 г жиров' },
              { icon: 'grain', value: '~52 г углеводов' },
            ],
            ingredients: [
              { icon: 'grain', text: 'Цельнозерновая паста дурум', amount: '60 г (сухой вес)' },
              { icon: 'veg', text: 'Томаты черри', amount: '100 г' },
              { icon: 'leaf', text: 'Свежий шпинат', amount: '40 г' },
              { icon: 'drop', text: 'Оливковое масло extra virgin', amount: '10 г' },
              { icon: 'citrus', text: 'Лимонный сок', amount: '1 ст. л.' },
              { icon: 'shrimp', text: 'Очищенные сырые креветки ИЛИ микс морепродуктов', amount: '130 г / 170 г (сырой вес)' },
              { icon: 'veg', text: 'Цукини', amount: '100 г' },
              { icon: 'garlic', text: 'Чеснок', amount: '1-2 зубчика' },
              { icon: 'leaf', text: 'Свежий базилик', amount: '10 г' },
              { icon: 'shaker', text: 'Соль, чёрный перец, хлопья чили', amount: 'по вкусу' },
            ],
            steps: [
              'Свари пасту. Отвари 60 г цельнозерновой пасты до состояния аль денте по инструкции на упаковке. Оставь немного воды от пасты перед тем как слить.',
              'Приготовь морепродукты. Разогрей оливковое масло на антипригарной сковороде. Быстро обжарь чеснок, затем добавь креветки или микс морепродуктов. Готовь до готовности — креветки должны стать розовыми и непрозрачными.',
              'Соедини всё вместе. Добавь готовую пасту и немного оставленной воды от пасты. Аккуратно перемешай, чтобы получился лёгкий соус без сливок.',
              'Подготовь овощи. Разрежь томаты черри пополам, нарежь кубиками цукини, измельчи чеснок, промой шпинат и базилик.',
              'Добавь овощи. Добавь цукини и томаты. Готовь 3-4 минуты, пока они слегка не размягчатся. Вмешай шпинат до увядания.',
              'Заверши и подавай. Добавь лимонный сок, нарезанный базилик, чёрный перец и хлопья чили. Подавай сразу.',
            ],
            why: [
              'Качественный белок: креветки и морепродукты поддерживают мышцы, восстановление и чувство сытости.',
              'Витамины и антиоксиданты: цукини, томаты и шпинат дают витамины и минералы.',
              'Питательные морепродукты: содержат йод, селен и витамин B12.',
              'Сложные углеводы: цельнозерновая паста дурум даёт энергию и пищевые волокна.',
              'Полезные жиры: оливковое масло extra virgin содержит мононенасыщенные жиры.',
            ],
            tip: 'Ешь эту пасту 1-2 раза в неделю для разнообразия. В другие дни выбирай гречку, киноа, булгур, дикий рис или другие цельные злаки. Это рекомендация по планированию питания, а не медицинское предписание. Ешь настоящую еду. Дольше оставайся сытой. Становись сильнее.',
          },
        },
      },
      { id: 'day-tue', navLabel: 'Вт', title: 'Вторник', desc: 'Скоро здесь появится тренировка и план питания на этот день.', full: false },
      { id: 'day-wed', navLabel: 'Ср', title: 'Среда', desc: 'Скоро здесь появится тренировка и план питания на этот день.', full: false },
      { id: 'day-thu', navLabel: 'Чт', title: 'Четверг', desc: 'Скоро здесь появится тренировка и план питания на этот день.', full: false },
      { id: 'day-fri', navLabel: 'Пт', title: 'Пятница', desc: 'Скоро здесь появится тренировка и план питания на этот день.', full: false },
      { id: 'day-sat', navLabel: 'Сб', title: 'Суббота', desc: 'Скоро здесь появится тренировка и план питания на этот день.', full: false },
      { id: 'day-sun', navLabel: 'Вс', title: 'Воскресенье', desc: 'Скоро здесь появится тренировка и план питания на этот день.', full: false },
    ],
    placeholder: 'Этот день скоро будет готов. Загляни немного позже! \u{1F3AC}',
  },
};

function renderMealCard(meal, langData){
  const macrosHtml = meal.macros.map(m => `
    <div class="recipe-macro">
      ${programIconBadge(m.icon)}
      <span class="recipe-macro-value">${m.value}</span>
    </div>
  `).join('');

  const ingredientsHtml = meal.ingredients.map(ing => `
    <li>${programIconBadge(ing.icon, 'sm')}<span class="recipe-ingredient-text">${ing.text} <b>— ${ing.amount}</b></span></li>
  `).join('');

  const stepsHtml = meal.steps.map(step => `<li>${step}</li>`).join('');

  const whyHtml = meal.why.map(point => `<li>${PROGRAM_ICONS.check}<span>${point}</span></li>`).join('');

  return `
    <div class="faq-item meal-item" id="${meal.domId}">
      <div class="faq-q">
        <span>${meal.emoji} ${meal.label}</span>
        <span class="plus">+</span>
      </div>
      <div class="faq-a"><div class="faq-a-inner">
        <div class="recipe-card">
          <h4 class="recipe-title">${meal.title}</h4>
          <p class="recipe-subtitle">${meal.subtitle}</p>
          <img class="recipe-photo" src="${meal.photo}" alt="${meal.title}" loading="lazy">
          <div class="recipe-macros">${macrosHtml}</div>
          <h5 class="recipe-section-label">${langData.ingredientsLabel}</h5>
          <ul class="recipe-ingredients">${ingredientsHtml}</ul>
          <h5 class="recipe-section-label">${langData.recipeLabel}</h5>
          <ol class="recipe-steps">${stepsHtml}</ol>
          <h5 class="recipe-section-label">${langData.whyLabel}</h5>
          <ul class="recipe-why">${whyHtml}</ul>
          <div class="recipe-tip">
            <div class="recipe-tip-title">${langData.tipLabel}</div>
            <p class="recipe-tip-text">${meal.tip}</p>
          </div>
        </div>
      </div></div>
    </div>
  `;
}

// Nested meal accordions can grow/shrink a day that's already open, so every
// open ancestor's own max-height needs to be re-measured too. Right after a
// toggle, a just-opened child is still mid max-height transition - its own
// scrollHeight already reports its full target height, but an ancestor's
// scrollHeight still reflects the child's *current* (animating) rendered
// height, not its target - so an immediate sync alone under-measures it.
// Re-syncing again once that transition has had time to finish corrects it.
function syncAncestorHeights(item){
  let node = item.parentElement;
  while(node){
    if(node.classList && node.classList.contains('faq-a') && node.style.maxHeight){
      node.style.maxHeight = node.scrollHeight + 'px';
    }
    node = node.parentElement;
  }
}

function wireAccordionToggle(item){
  const q = item.querySelector('.faq-q');
  const a = item.querySelector('.faq-a');
  if(!q || !a) return;
  q.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    item.classList.toggle('open', !isOpen);
    a.style.maxHeight = isOpen ? null : a.scrollHeight + 'px';
    syncAncestorHeights(item);
    setTimeout(() => syncAncestorHeights(item), 260);
  });
}

function renderProgramDays(){
  const lang = bmCurrentLang();
  const data = PROGRAM_DATA[lang] || PROGRAM_DATA.en;
  const nav = document.getElementById('programDayNav');
  const days = document.getElementById('programDays');
  if(!nav || !days) return;

  const navBtn = day => `<a href="#${day.id}" class="program-daynav-btn">${day.navLabel}</a>`;
  // Two explicit groups (not just one wrapping row) so mobile can force a
  // clean 3-then-4 split regardless of label width in either language -
  // see .program-daynav-row in style.css.
  nav.innerHTML = `
    <div class="program-daynav-row">${data.days.slice(0, 3).map(navBtn).join('')}</div>
    <div class="program-daynav-row">${data.days.slice(3).map(navBtn).join('')}</div>
  `;

  days.innerHTML = data.days.map(day => {
    let bodyHtml;
    if(day.full){
      day.meals.breakfast.domId = day.id + '-breakfast';
      day.meals.lunch.domId = day.id + '-lunch';
      const videosHtml = day.videos.map((v, i) => `
        <div class="day-video-wrap">
          <div class="day-video-label">${data.workoutLabel} ${i + 1}/${day.videos.length}</div>
          <div class="video-player"><iframe src="https://kinescope.io/embed/${v}" title="${data.workoutLabel} ${i + 1}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer" allowfullscreen loading="lazy"></iframe></div>
        </div>
      `).join('');
      bodyHtml = `
        <p class="day-motivation">${day.motivation}</p>
        <div class="day-videos">${videosHtml}</div>
        <div class="meal-list">
          ${renderMealCard(day.meals.breakfast, data)}
          ${renderMealCard(day.meals.lunch, data)}
        </div>
      `;
    } else {
      bodyHtml = `<p class="day-placeholder">${data.placeholder}</p>`;
    }
    return `
      <div class="faq-item day-item" id="${day.id}">
        <div class="faq-q">
          <div class="faq-q-text">
            <div class="day-title">${day.title}</div>
            <div class="day-desc">${day.desc}</div>
          </div>
          <span class="plus">+</span>
        </div>
        <div class="faq-a"><div class="faq-a-inner">${bodyHtml}</div></div>
      </div>
    `;
  }).join('');

  days.querySelectorAll('.faq-item').forEach(wireAccordionToggle);
}

document.addEventListener('DOMContentLoaded', renderProgramDays);
document.addEventListener('bm:langchange', renderProgramDays);
