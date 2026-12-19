(function(){
  var services = [
    {
      title:'Видеосъёмка мероприятий',
      description:'Съёмка мероприятий с последующим монтажом готового ролика',
      cardPrice:'От 3 500 ₽/час',
      prices:['5 000 ₽/час','Каждый последующий — 4 000 ₽'],
      includes:['Съёмка','Монтаж','Готовый горизонтальный ролик до 1 минуты','За каждый следующий час — ещё один готовый ролик'],
      icon:'video',
      section:'shooting'
    },
    {
      title:'Репортажная фотосъёмка',
      description:'Фотографии мероприятий, событий и репортажей',
      cardPrice:'От 4 000 ₽/час',
      prices:['Первый час — 4 000 ₽','Каждый последующий — 3 500 ₽'],
      includes:['1 час — 40 обработанных фотографий','Устранение мелких временных несовершенств при близком ракурсе','Авторская обработка'],
      icon:'camera',
      section:'shooting'
    },
    {
      title:'Свадебная фотосессия',
      description:'Постановочная съёмка пары',
      cardPrice:'Индивидуально ₽/час',
      prices:['Стоимость обсуждается индивидуально'],
      includes:['Постановочная съёмка пары','1 час — 40 обработанных фотографий','Устранение мелких временных несовершенств при близком ракурсе','Авторская обработка'],
      icon:'wedding',
      section:'shooting'
    },
    {
      title:'Портретная съёмка',
      description:'Индивидуальные портретные съёмки',
      cardPrice:'4 000 ₽/час',
      prices:['4 000 ₽/час'],
      includes:['Индивидуальная портретная съёмка','1 час — 40 обработанных фотографий','Устранение мелких временных несовершенств при близком ракурсе','Авторская обработка'],
      icon:'portrait',
      section:'shooting'
    },
    {
      title:'Love Story',
      description:'Парная фотосессия',
      cardPrice:'3 400 ₽/час',
      prices:['3 400 ₽/час'],
      includes:['Индивидуальная парная фотосессия','1 час — 40 обработанных фотографий','Устранение мелких временных несовершенств при близком ракурсе','Авторская обработка'],
      icon:'heart',
      section:'shooting'
    },
    {
      title:'SMM-сопровождение',
      description:'Создание контента и развитие социальных сетей для бизнеса',
      cardPrice:'53 000 ₽/месяц',
      prices:['53 000 ₽/месяц'],
      includes:['Разработка контент-плана и рубрик','3 съёмочных дня в месяц','Дополнительные 3 съёмочных дня для специальных мероприятий и важных событий','Фото- и видеосъёмка','Обработка фотографий','Монтаж 8 вертикальных видеороликов для Reels, VK Клипов и Shorts','Подготовка 8 фото-публикаций: карточек и каруселей','Написание текстов для публикаций','Адаптация контента под до 3 социальных сетей','Оформление и планирование публикаций','Анализ основных показателей и рекомендации по развитию контента'],      icon:'smm',
      section:'smm'
    },
    {
      title:'Контент для бизнеса',
      description:'Фото- и видеоконтент для компаний, заведений и брендов',
      cardPrice:'Индивидуально ₽/мес',
      prices:['Стоимость рассчитывается индивидуально'],
      includes:[],
      icon:'business',
      section:'smm'
    },
    {
      title:'Оформление сообщества в ВК',
      description:'Полное оформление сообщества ВКонтакте для бренда',
      cardPrice:'15 000 ₽',
      prices:['15 000 ₽'],
      includes:['Оформление сообщества','Создание обложки','Создание меню','Настройка кнопок','Добавление виджетов','Подготовка к запуску','Публикация первых 5 постов'],
      icon:'community',
      section:'smm'
    },
    {
      title:'Монтаж длинных видео',
      description:'Монтаж длинных видео для YouTube и других площадок',
      cardPrice:'От 12 000 ₽',
      prices:['Монтаж одного длинного видео — от 12 000 ₽'],
      includes:[],
      icon:'youtube',
      section:'editing'
    },
    {
      title:'Монтаж коротких видео',
      description:'Монтаж роликов для социальных сетей в формате Reels / Shorts',
      cardPrice:'От 2 500 ₽',
      prices:['Один ролик до 1 минуты — 2 500 ₽','Пакет из 10 роликов — 20 000 ₽','Стоимость правок больше одной — 100 ₽'],
      includes:['Экспертный монтаж роликов для социальных сетей','Возможность внесения одного захода правок'],
      icon:'edit',
      section:'editing'
    },
    {
      title:'Выезд на съёмку',
      description:'Выезд на место проведения фото- и видеосъёмки',
      cardPrice:'От 1 500 ₽',
      prices:['По Санкт-Петербургу — 1 500 ₽','За КАД цена обговаривается индивидуально'],
      includes:[],
      icon:'location',
      section:'travel'
    }
  ];

  var mobileCategories = [
    {
      title:'Фотосъёмка',
      services:[
        {
          title:'Портретная съёмка',
          description:'Индивидуальные портретные съёмки',
          cardPrice:'4 000 ₽/час',
          prices:['4 000 ₽/час'],
          includes:['Индивидуальная портретная съёмка','1 час — 40 обработанных фотографий','Устранение мелких временных несовершенств при близком ракурсе','Авторская обработка'],
          icon:'portrait'
        },
        {
          title:'Love Story',
          description:'Парная фотосессия',
          cardPrice:'3 400 ₽/час',
          prices:['3 400 ₽/час'],
          includes:['Индивидуальная парная фотосессия','1 час — 40 обработанных фотографий','Устранение мелких временных несовершенств при близком ракурсе','Авторская обработка'],
          icon:'heart'
        },
        {
          title:'Репортажная съёмка',
          description:'Фотографии мероприятий, событий и репортажей',
          cardPrice:'От 4 000 ₽/час',
          prices:['Первый час — 4 000 ₽','Каждый последующий — 3 500 ₽'],
          includes:['1 час — 40 обработанных фотографий','Устранение мелких временных несовершенств при близком ракурсе','Авторская обработка'],
          icon:'camera'
        },
        {
          title:'Коммерческая съёмка',
          description:'Фотографии для ресторанов, кафе, магазинов, брендов, компаний и социальных сетей. Подходит для рекламы, сайтов, меню, маркетплейсов и публикаций.',
          cardPrice:'Индивидуально ₽/час',
          prices:['Стоимость рассчитывается индивидуально'],
          includes:['Подготовка к съёмке и обсуждение задачи','Авторская обработка всех лучших кадров','Лёгкая ретушь при необходимости','Подготовка фотографий для публикации и печати'],
          icon:'business'
        },
        {
          title:'Свадебная фотосессия',
          description:'Постановочная съёмка пары',
          cardPrice:'Индивидуально ₽/час',
          prices:['Стоимость рассчитывается индивидуально'],
          includes:['Постановочная съёмка пары','1 час — 40 обработанных фотографий','Устранение мелких временных несовершенств при близком ракурсе','Авторская обработка'],
          icon:'wedding'
        }
      ]
    },
    {
      title:'Видеосъёмка',
      services:[
        {
          title:'Репортажная видеосъёмка',
          description:'Видео мероприятий, городских событий, открытий, корпоративов и других событий с передачей атмосферы и ключевых моментов.',
          cardPrice:'5 000 ₽/час',
          prices:['5 000 ₽/час'],
          includes:['Подготовка к съёмке и обсуждение задачи','Съёмка на профессиональную камеру','Работа со стабилизацией и записью основных моментов','Цветокоррекция материала','Монтаж готового ролика (по согласованию)'],
          icon:'video'
        },
        {
          title:'Съёмка коротких видео',
          description:'Вертикальные ролики для Reels, VK Клипов, Shorts и других социальных сетей.',
          cardPrice:'От 3 000 ₽/ролик',
          prices:['От 3 000 ₽ за ролик с учётом выезда','Пакеты роликов — стоимость рассчитывается индивидуально'],
          includes:['Подготовка идеи и сценарного плана','Съёмка динамичных кадров и деталей','Монтаж ролика','Цветокоррекция','Подготовка формата под соцсети'],
          icon:'video'
        }
      ]
    },
    {
      title:'Монтаж роликов',
      services:[
        {
          title:'Монтаж коротких видео',
          description:'Монтаж вертикальных роликов для Reels, VK Клипов, Shorts и социальных сетей из предоставленных заранее материалов.',
          cardPrice:'От 2 500 ₽/мин',
          prices:['От 2 500 ₽ за минутный ролик'],
          includes:['Отбор лучших кадров','Динамичный монтаж','Цветокоррекция','Музыкальное сопровождение','Титры и базовая графика'],
          icon:'edit'
        },
        {
          title:'Монтаж репортажных роликов',
          description:'Создание горизонтальных видео из предоставленных заранее материалов с мероприятий и событий.',
          cardPrice:'От 5 000 ₽/мин',
          prices:['От 5 000 ₽ за минутный ролик'],
          includes:['Отбор и структурирование материала','Монтаж сюжета','Цветокоррекция','Работа со звуком','Подготовка финального видео'],
          icon:'video'
        },
        {
          title:'Монтаж имиджевых видео',
          description:'Монтаж видео для бизнеса, брендов, социальных сетей и презентаций.',
          cardPrice:'Индивидуально ₽/час',
          prices:['Стоимость рассчитывается индивидуально'],
          includes:['Разбор задачи и структуры ролика','Монтаж по сценарию или идее','Цветокоррекция','Подбор музыки','Титры и простая графика'],
          icon:'business'
        }
      ]
    },
    {
      title:'Прочее',
      services:[
        {
          title:'SMM-сопровождение',
          description:'Создание контента и развитие социальных сетей для бизнеса',
          cardPrice:'53 000 ₽/месяц',
          prices:['53 000 ₽/месяц'],
          includes:['Разработка контент-плана и рубрик','3 съёмочных дня в месяц','Дополнительные 3 съёмочных дня для специальных мероприятий и важных событий','Фото- и видеосъёмка','Обработка фотографий','Монтаж 8 вертикальных видеороликов для Reels, VK Клипов и Shorts','Подготовка 8 фото-публикаций: карточек и каруселей','Написание текстов для публикаций','Адаптация контента под до 3 социальных сетей','Оформление и планирование публикаций','Анализ основных показателей и рекомендации по развитию контента'],
          icon:'smm'
        },
        {
          title:'Оформление сообщества в ВК',
          description:'Полное оформление сообщества ВКонтакте для бренда',
          cardPrice:'15 000 ₽',
          prices:['15 000 ₽'],
          includes:['Оформление сообщества','Создание обложки','Создание меню','Настройка кнопок','Добавление виджетов','Подготовка к запуску','Публикация первых 5 постов'],
          icon:'community'
        }
      ]
    }
  ];

  var icons = {
    video:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/></svg>',
    camera:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    portrait:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
    heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 8.5c0 5-8.5 10-8.5 10s-8.5-5-8.5-10A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8.5 2.5Z"/></svg>',
    wedding:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="13" r="5"/><circle cx="15" cy="13" r="5"/></svg>',
    edit:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M10 5h4M11 18.5h2"/></svg>',
    business:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V5h10v15M14 10h6v10M8 9h2M8 13h2M8 17h2M17 14h1M17 17h1M2 20h20"/></svg>',
    smm:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v13H9l-5 3z"/><path d="M8 9h8M8 13h5"/></svg>',
    community:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5"/></svg>',
    location:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    youtube:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect class="youtube-mark" x="2" y="5" width="20" height="14" rx="4"/><path class="youtube-play" d="m10 9 6 3-6 3z"/></svg>'
  };

  var grid = document.getElementById('serviceCards');
  var modal = document.getElementById('serviceModal');
  if(!grid||!modal)throw new Error('Service cards and modal are required on the prices page');

  function createIcon(name,className){
    if(!icons[name])throw new Error('Unknown service icon: '+name);
    var icon = document.createElement('span');
    icon.className = className;
    icon.innerHTML = icons[name];
    return icon;
  }

  function fillList(list,items){
    list.replaceChildren();
    items.forEach(function(item){
      var entry = document.createElement('li');
      entry.textContent = item;
      list.appendChild(entry);
    });
  }

  function createServiceCard(service,index,group){
    var card = document.createElement('article');
    card.className = 'catalog-card service-card';
    card.dataset.serviceIndex = index;

    var heading = document.createElement('div');
    heading.className = 'service-card-heading';
    heading.appendChild(createIcon(service.icon,'service-card-icon service-card-icon--'+service.icon));

    var title = document.createElement('h2');
    title.textContent = service.title;
    heading.appendChild(title);

    var footer = document.createElement('div');
    footer.className = 'service-card-footer';

    var price = document.createElement('span');
    price.className = 'price service-card-price';
    price.textContent = service.cardPrice;

    footer.append(price);
    card.append(heading,footer);
    group.appendChild(card);
  }

  var title = document.getElementById('serviceModalTitle');
  var description = document.getElementById('serviceModalDescription');
  var includesSection = document.getElementById('serviceModalIncludesSection');
  var includes = document.getElementById('serviceModalIncludes');
  var prices = document.getElementById('serviceModalPrices');
  var conditionsSection = document.getElementById('serviceModalConditionsSection');
  var conditions = document.getElementById('serviceModalConditions');
  var closeButton = document.getElementById('serviceModalClose');
  var contactLink = document.getElementById('serviceModalContact');
  var mobileQuery = window.matchMedia('(max-width: 767px)');
  var reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var previousOverflow = '';
  var lastFocusedElement = null;
  var closeTimer;
  var isClosing = false;

  function openService(service,trigger){
    window.clearTimeout(closeTimer);
    isClosing = false;
    modal.style.pointerEvents = '';
    if(modal.hidden)previousOverflow = document.body.style.overflow;
    lastFocusedElement = trigger;
    title.textContent = service.title;
    description.textContent = service.description;
    fillList(includes,service.includes);
    includesSection.hidden = !service.includes.length;
    fillList(prices,service.prices);
    conditions.textContent = service.conditions||'';
    conditionsSection.hidden = !service.conditions;
    contactLink.href = mobileQuery.matches?'#mobile-contacts':'#contacts';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    window.requestAnimationFrame(function(){
      if(!modal.hidden&&!isClosing)modal.classList.add('is-open');
    });
    closeButton.focus();
  }

  function closeServiceModal(targetId){
    if(modal.hidden)return;
    window.clearTimeout(closeTimer);
    isClosing = true;
    modal.classList.remove('is-open');
    modal.style.pointerEvents = 'none';
    document.body.style.overflow = previousOverflow;
    if(lastFocusedElement)lastFocusedElement.focus({preventScroll:true});
    if(targetId){
      var target = document.getElementById(targetId);
      if(!target)throw new Error('Contact section not found: '+targetId);
      window.history.replaceState(null,'','#'+targetId);
      target.scrollIntoView({behavior:reducedMotionQuery.matches?'auto':'smooth'});
    }
    closeTimer = window.setTimeout(function(){
      if(!isClosing)return;
      modal.hidden = true;
      isClosing = false;
      document.body.style.overflow = previousOverflow;
    },mobileQuery.matches&&!reducedMotionQuery.matches?1040:0);
  }

  var renderedServices=services;
  if(mobileQuery.matches){
    renderedServices=[];
    mobileCategories.forEach(function(category,categoryIndex){
      var categoryElement=document.createElement('section');
      categoryElement.className='mobile-service-category';
      var toggle=document.createElement('button');
      toggle.type='button';
      toggle.className='mobile-service-toggle';
      toggle.setAttribute('aria-expanded','false');
      toggle.setAttribute('aria-controls','mobile-service-panel-'+categoryIndex);
      var categoryTitle=document.createElement('span');
      categoryTitle.textContent=category.title;
      var toggleIcon=document.createElement('span');
      toggleIcon.className='mobile-service-toggle-icon';
      toggleIcon.setAttribute('aria-hidden','true');
      toggle.append(categoryTitle,toggleIcon);

      var panel=document.createElement('div');
      panel.className='mobile-service-panel';
      panel.id='mobile-service-panel-'+categoryIndex;
      panel.setAttribute('role','region');
      panel.setAttribute('aria-label',category.title);
      panel.setAttribute('aria-hidden','true');
      var panelInner=document.createElement('div');
      panelInner.className='mobile-service-panel-inner';
      var group=document.createElement('div');
      group.className='service-group';
      category.services.forEach(function(service){
        var index=renderedServices.length;
        renderedServices.push(service);
        createServiceCard(service,index,group);
      });
      panelInner.appendChild(group);
      panel.appendChild(panelInner);
      categoryElement.append(toggle,panel);
      grid.appendChild(categoryElement);
    });
  }else{
    renderedServices=[];
    mobileCategories.forEach(function(category,categoryIndex){
      var categoryElement=document.createElement('section');
      categoryElement.className='desktop-service-category';
      var toggle=document.createElement('button');
      toggle.type='button';
      toggle.className='desktop-service-toggle';
      toggle.setAttribute('aria-expanded','false');
      toggle.setAttribute('aria-controls','desktop-service-panel-'+categoryIndex);
      var categoryTitle=document.createElement('span');
      categoryTitle.className='desktop-service-category-title';
      categoryTitle.textContent=category.title;
      var toggleIcon=document.createElement('span');
      toggleIcon.className='desktop-service-toggle-icon';
      toggleIcon.setAttribute('aria-hidden','true');
      toggle.append(categoryTitle,toggleIcon);

      var panel=document.createElement('div');
      panel.className='desktop-service-panel';
      panel.id='desktop-service-panel-'+categoryIndex;
      panel.setAttribute('role','region');
      panel.setAttribute('aria-label',category.title);
      panel.setAttribute('aria-hidden','true');
      var panelInner=document.createElement('div');
      panelInner.className='desktop-service-panel-inner';
      category.services.forEach(function(service){
        var index=renderedServices.length;
        renderedServices.push(service);
        var row=document.createElement('button');
        row.type='button';
        row.className='desktop-service-row service-card';
        row.dataset.serviceIndex=index;
        var title=document.createElement('span');
        title.className='desktop-service-name';
        title.textContent=service.title;
        var price=document.createElement('span');
        price.className='desktop-service-price';
        price.textContent=service.cardPrice;
        row.append(title,price);
        panelInner.appendChild(row);
      });
      panel.appendChild(panelInner);
      categoryElement.append(toggle,panel);
      grid.appendChild(categoryElement);
    });
  }
  grid.addEventListener('click',function(event){
    var toggle=event.target.closest('.mobile-service-toggle,.desktop-service-toggle');
    if(toggle){
      var expanded=toggle.getAttribute('aria-expanded')==='true';
      toggle.setAttribute('aria-expanded',String(!expanded));
      var category=toggle.closest('.mobile-service-category')||toggle.closest('.desktop-service-category');
      if(category)category.classList.toggle('is-open',!expanded);
      toggle.nextElementSibling.setAttribute('aria-hidden',String(expanded));
      return;
    }
    var card = event.target.closest('.service-card');
    if(!card)return;
    var cardIndex = Number(card.dataset.serviceIndex);
    var trigger = event.target.closest('button')||card;
    openService(renderedServices[cardIndex],trigger);
  });
  closeButton.addEventListener('click',function(){closeServiceModal();});
  modal.addEventListener('swipedown',function(){closeServiceModal();});
  contactLink.addEventListener('click',function(event){
    event.preventDefault();
    closeServiceModal(mobileQuery.matches?'mobile-contacts':'contacts');
  });
  modal.addEventListener('click',function(event){
    if(event.target===modal)closeServiceModal();
  });
  document.addEventListener('keydown',function(event){
    if(modal.hidden)return;
    if(event.key==='Escape'){
      closeServiceModal();
      return;
    }
    if(event.key==='Tab'){
      var focusable = modal.querySelectorAll('button:not([disabled]),a[href]:not([hidden])');
      var first = focusable[0];
      var last = focusable[focusable.length-1];
      if(event.shiftKey&&document.activeElement===first){
        event.preventDefault();
        last.focus();
      }else if(!event.shiftKey&&document.activeElement===last){
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
