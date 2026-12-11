(function(){
  var isDesktop = window.matchMedia('(min-width: 768px)').matches;
  var grid = document.getElementById(isDesktop?'portfolioGrid':'portfolioMobileGrid');
  var modal = document.getElementById('projectModal');
  if(!grid || !modal)return;

  var photoSlides = [
    'assets/images/projects/goose-goose/IMG_6517_b35d26af.webp',
    'assets/images/projects/goose-goose/IMG_6526_84d301cc.webp',
    'assets/images/projects/goose-goose/IMG_6529_23658d56.webp'
  ];
  var projects = [
    {
      label:'Обзор места',
      title:'Ресторан Goose Goose',
      summary:'Обзор нового зимнего меню ресторана. Съёмка, монтаж и подготовка текста публикации',
      meta:'Коммерческое короткое видео для группы «По Поребрику», 2024 год',
      format:'portrait',
      kind:'slideshow',
      images:photoSlides,
      url:'https://t.me/spbporebrik/9659',
      modalSize:'compact'
    },
    {
      label:'Короткий ролик',
      title:'II Молодёжный патриотический форум Курортного района',
      summary:'Организация, съёмка и монтаж',
      meta:'Клип для государственной группы «Курортный район Санкт-Петербурга», 2026 год',
      format:'reel',
      kind:'photo',
      images:['assets/images/projects/youth-patriotic-forum/DSC03093_cb3a8eb8.webp'],
      url:'https://vk.ru/clip-36447152_456243695?c=1',
      modalSize:'compact'
    },
    {
      label:'Фотосессия',
      title:'Свадебная фотография',
      summary:'Кадр из постановочной свадебной прогулки, 2025 год',
      format:'portrait',
      kind:'photo',
      images:['assets/images/projects/wedding-photography/IMG_4362_3c30fc8f.webp'],
      linkStatus:'none',
      modalSize:'compact'
    },
    {
      label:'Репортаж',
      title:'Молодёжный центр «Калинский»',
      summary:'Съёмка и монтаж репортажного ролика с элементами интервью',
      meta:'Видеоролик для государственной группы «Молодежный центр «Калинский»», 2026 год',
      format:'landscape',
      kind:'video',
      images:['assets/images/projects/dobrocentr/2026-12-11_01.56.09_1173624e.webp'],
      url:'https://vk.ru/wall-41110175_56079',
      modalSize:'wide'
    },
    {
      label:'Фотосессия',
      title:'Фотосессия дня рождения',
      summary:'Репортажная съёмка праздника, 2025 год',
      format:'landscape',
      kind:'slideshow',
      images:[
        'assets/images/projects/birthday-photoshoot/IMG_6041_d217bd59.webp',
        'assets/images/projects/birthday-photoshoot/IMG_6076_79fbd778.webp',
        'assets/images/projects/birthday-photoshoot/IMG_6189_f9c87809.webp',
        'assets/images/projects/birthday-photoshoot/IMG_6328_31bc455c.webp',
        'assets/images/projects/birthday-photoshoot/IMG_6444_8c53cfa7.webp'
      ],
      gallery:true,
      linkStatus:'none',
      modalSize:'wide'
    },
    {
      label:'Видеоролик',
      title:'Хоккейный матч в Колпинском районе',
      summary:'Съёмка и монтаж',
      meta:'Динамичный репортажный ролик с игры для государственной группы администрации Колпинского района, 2026 год',
      format:'landscape',
      kind:'video',
      images:['assets/images/projects/hockey/hockey-preview.jpg'],
      url:'https://vk.ru/wall-29333979_125692',
      modalSize:'wide'
    }
  ];

  function createProjectCard(project){
    var card = document.createElement('button');
    card.type = 'button';
    card.className = 'card portfolio-card portfolio-card--' + project.format;
    var ratio = project.format === 'landscape' ? 16/9 : project.format === 'portrait' ? 3/4 : 9/16;
    card.style.setProperty('--portfolio-ratio',ratio);
    card.dataset.format = project.format;
    card.dataset.kind = project.kind;
    card.dataset.title = project.title;
    card.dataset.summary = project.summary || '';
    card.dataset.meta = project.meta || '';
    card.dataset.url = project.url || '';
    card.dataset.linkStatus = project.linkStatus || (project.url ? 'available' : 'pending');
    card.dataset.modalSize = project.modalSize || '';
    card.dataset.gallery = project.gallery ? JSON.stringify(project.images || []) : '';
    card.setAttribute('aria-label',project.title + '. Открыть детали проекта');

    var media = document.createElement('div');
    media.className = 'thumb portfolio-media' + (project.images ? ' slideshow' : ' placeholder-thumb');
    media.dataset.kind = project.kind;
    if(project.images && project.images.length){
      media.dataset.slideshow = '';
      project.images.forEach(function(src,index){
        var image = document.createElement('img');
        image.className = 'slide' + (index === 0 ? ' active' : '');
        image.src = src;
        image.alt = '';
        image.setAttribute('aria-hidden','true');
        media.appendChild(image);
      });
    }else{
      var hint = document.createElement('span');
      hint.className = 'portfolio-placeholder';
      hint.textContent = project.kind === 'video' ? 'Превью ролика' : project.kind === 'slideshow' ? 'Кадры добавим' : 'Фото добавим';
      media.appendChild(hint);
    }

    var caption = document.createElement('span');
    caption.className = 'card-caption portfolio-caption';
    var glass = document.createElement('span');
    glass.className = 'glass-hover-layer';
    glass.setAttribute('aria-hidden','true');
    var title = document.createElement('span');
    title.className = 'portfolio-title';
    title.textContent = project.label;
    var description = document.createElement('span');
    description.className = 'portfolio-description';
    description.textContent = '';
    description.hidden = true;
    caption.append(glass,title,description);
    card.append(media,caption);
    return card;
  }

  projects.forEach(function(project){grid.appendChild(createProjectCard(project));});
  var shuffledCards = Array.prototype.slice.call(grid.children);
  for(var i=shuffledCards.length-1;i>0;i--){
    var swapIndex = Math.floor(Math.random()*(i+1));
    var card = shuffledCards[i];
    shuffledCards[i] = shuffledCards[swapIndex];
    shuffledCards[swapIndex] = card;
  }
  grid.replaceChildren();
  var remainingCards = shuffledCards.slice();
  var formatRatios = {landscape:16/9,portrait:3/4,reel:9/16};
  function takeCard(format){
    var index = remainingCards.findIndex(function(card){return card.dataset.format===format;});
    if(index<0)throw new Error('Portfolio is missing a '+format+' card');
    return remainingCards.splice(index,1)[0];
  }
  function shuffle(items){
    for(var i=items.length-1;i>0;i--){
      var swapIndex=Math.floor(Math.random()*(i+1));
      var item=items[i];
      items[i]=items[swapIndex];
      items[swapIndex]=item;
    }
    return items;
  }
  var blocks = [];
  var reelCount = remainingCards.filter(function(card){return card.dataset.format==='reel';}).length;
  var landscapeCount = remainingCards.filter(function(card){return card.dataset.format==='landscape';}).length;
  var portraitCount = remainingCards.filter(function(card){return card.dataset.format==='portrait';}).length;
  var interlockCount = isDesktop
    ? Math.min(reelCount,Math.floor(landscapeCount/2),Math.floor(portraitCount/2),Math.random()<.5?1:2)
    : 0;
  for(var interlockIndex=0;interlockIndex<interlockCount;interlockIndex++){
    var interlock = document.createElement('div');
    interlock.className = 'portfolio-interlock';
    var topLane = document.createElement('div');
    topLane.className = 'portfolio-interlock-lane';
    var bottomLane = document.createElement('div');
    bottomLane.className = 'portfolio-interlock-lane';
    [topLane,bottomLane].forEach(function(lane){
      shuffle([takeCard('landscape'),takeCard('portrait')]).forEach(function(card){
        lane.appendChild(card);
      });
    });
    var reelCard = takeCard('reel');
    reelCard.classList.add('portfolio-card--interlock');
    interlock.append(topLane,bottomLane,reelCard);
    blocks.push(interlock);
  }
  var formatNames = Object.keys(formatRatios).filter(function(format){
    return remainingCards.some(function(card){return card.dataset.format===format;});
  });
  var formatCounts = formatNames.map(function(format){
    return remainingCards.filter(function(card){return card.dataset.format===format;}).length;
  });
  var maxCardsPerRow = isDesktop ? 3 : 2;
  var minCardsPerRow = isDesktop ? 2 : 1;
  var planCache = {};
  function enumerateGroups(counts,size,formatIndex,selected,groups){
    if(formatIndex===formatNames.length){
      if(size===0)groups.push({counts:selected.slice(),formats:selected.reduce(function(formats,count,index){
        for(var i=0;i<count;i++)formats.push(formatNames[index]);
        return formats;
      },[])});
      return;
    }
    for(var count=Math.min(counts[formatIndex],size);count>=0;count--){
      selected[formatIndex]=count;
      enumerateGroups(counts,size-count,formatIndex+1,selected,groups);
    }
  }
  function planRows(counts,rowsRemaining,previousSignature){
    var cardCount = counts.reduce(function(total,count){return total+count;},0);
    if(!rowsRemaining)return cardCount===0?{score:0,groups:[]}:null;
    var cacheKey = counts.join(',')+'|'+rowsRemaining+'|'+previousSignature;
    if(Object.prototype.hasOwnProperty.call(planCache,cacheKey))return planCache[cacheKey];
    var minRowSize = Math.max(minCardsPerRow,cardCount-maxCardsPerRow*(rowsRemaining-1));
    var maxRowSize = Math.min(maxCardsPerRow,cardCount-minCardsPerRow*(rowsRemaining-1));
    var totalRatio = counts.reduce(function(total,count,index){
      return total+count*formatRatios[formatNames[index]];
    },0);
    var targetRatio = totalRatio/rowsRemaining;
    var candidates = [];
    for(var rowSize=minRowSize;rowSize<=maxRowSize;rowSize++){
      enumerateGroups(counts,rowSize,0,[],candidates);
    }
    var bestPlan = null;
    var bestScore = Infinity;
    candidates.forEach(function(candidate){
      var signature = candidate.formats.slice().sort().join('|');
      var nextCounts = counts.map(function(count,index){return count-candidate.counts[index];});
      var nextPlan = planRows(nextCounts,rowsRemaining-1,signature);
      if(!nextPlan)return;
      var rowRatio = candidate.formats.reduce(function(total,format){return total+formatRatios[format];},0);
      var repeatPenalty = signature===previousSignature?100:0;
      var score = Math.abs(rowRatio-targetRatio)+repeatPenalty+nextPlan.score+Math.random()*.35;
      if(score<bestScore){
        bestScore=score;
        bestPlan={score:score,groups:[candidate.formats].concat(nextPlan.groups)};
      }
    });
    planCache[cacheKey]=bestPlan;
    return bestPlan;
  }
  var compositionPlan = planRows(formatCounts,Math.ceil(remainingCards.length/maxCardsPerRow),'');
  if(compositionPlan){
    compositionPlan.groups.forEach(function(formats){
      for(var i=formats.length-1;i>0;i--){
        var swapIndex=Math.floor(Math.random()*(i+1));
        var format=formats[i];
        formats[i]=formats[swapIndex];
        formats[swapIndex]=format;
      }
      var row = document.createElement('div');
      row.className = 'portfolio-row';
      formats.forEach(function(format){
        var cardIndex = remainingCards.findIndex(function(card){return card.dataset.format===format;});
        if(cardIndex<0)throw new Error('Portfolio row is missing a '+format+' card');
        row.appendChild(remainingCards.splice(cardIndex,1)[0]);
      });
      blocks.push(row);
    });
  }else{
    while(remainingCards.length){
      var row = document.createElement('div');
      row.className = 'portfolio-row';
      row.appendChild(remainingCards.shift());
      blocks.push(row);
    }
  }
  shuffle(blocks).forEach(function(block){grid.appendChild(block);});

  function sizePortfolioInterlocks(){
    var gridStyles=window.getComputedStyle(grid);
    var gap=parseFloat(gridStyles.columnGap);
    var laneRatio=formatRatios.landscape+formatRatios.portrait;
    var width=grid.getBoundingClientRect().width;
    var laneHeight=(width-2.5625*gap)/(laneRatio+1.125);
    var reelWidth=(2*laneHeight+gap)*9/16;
    grid.querySelectorAll('.portfolio-interlock').forEach(function(interlock){
      interlock.style.setProperty('--interlock-gap',gap+'px');
      interlock.style.setProperty('--interlock-lane-height',laneHeight+'px');
      interlock.style.setProperty('--interlock-reel-width',reelWidth+'px');
    });
  }
  sizePortfolioInterlocks();
  if('ResizeObserver' in window){
    var portfolioObserver = new ResizeObserver(sizePortfolioInterlocks);
    portfolioObserver.observe(grid);
  }else{
    window.addEventListener('resize',sizePortfolioInterlocks);
  }

  var closeButton = document.getElementById('projectModalClose');
  var preview = document.getElementById('projectModalPreview');
  var title = document.getElementById('projectModalTitle');
  var description = document.getElementById('projectModalDescription');
  var link = document.getElementById('projectModalLink');
  var unavailable = document.getElementById('projectModalUnavailable');
  var pending = document.getElementById('projectModalPending');
  var lastFocusedElement = null;
  var previousOverflow = '';
  var modalCloseTimer;
  var modalIsClosing = false;
  var mobileModalQuery = window.matchMedia('(max-width: 767px)');
  var reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  function closeModal(){
    if(modal.hidden)return;
    window.clearTimeout(modalCloseTimer);
    modalIsClosing = true;
    modal.classList.remove('is-open');
    var closeDelay = reducedMotionQuery.matches ? 0 : (mobileModalQuery.matches ? 180 : 420);
    modalCloseTimer = window.setTimeout(function(){
      if(!modalIsClosing)return;
      modal.hidden = true;
      modalIsClosing = false;
      document.body.style.overflow = previousOverflow;
      if(lastFocusedElement)lastFocusedElement.focus();
    },closeDelay);
  }

  function openModal(card){
    window.clearTimeout(modalCloseTimer);
    modalIsClosing = false;
    if(modal.hidden)previousOverflow = document.body.style.overflow;
    lastFocusedElement = card;
    title.textContent = card.dataset.title;
    description.replaceChildren();
    var summary = document.createElement('span');
    summary.className = 'project-modal-summary';
    summary.textContent = card.dataset.summary;
    var meta = document.createElement('span');
    meta.className = 'project-modal-meta';
    meta.textContent = card.dataset.meta;
    description.append(summary,meta);
    modal.classList.toggle('project-modal--compact',card.dataset.modalSize === 'compact');
    preview.style.setProperty('--portfolio-ratio',card.style.getPropertyValue('--portfolio-ratio')||'1.6');
    preview.dataset.format = card.dataset.format || '';
    preview.replaceChildren();

    var gallery = [];
    if(card.dataset.gallery){
      try{gallery = JSON.parse(card.dataset.gallery);}catch(error){gallery=[];}
    }
    var activeImage = card.querySelector('.portfolio-media img.active') || card.querySelector('.portfolio-media img');
    if(gallery.length || activeImage){
      var sources = gallery.length ? gallery : [(activeImage.currentSrc || activeImage.src)];
      var galleryIndex = 0;
      var image = document.createElement('img');
      image.alt = '';
      preview.appendChild(image);

      var dots = document.createElement('div');
      dots.className = 'project-modal-dots';
      dots.setAttribute('aria-label','Перелистать фотографии');
      function showGalleryImage(index){
        galleryIndex = (index + sources.length) % sources.length;
        image.classList.remove('is-visible');
        window.setTimeout(function(){
          image.src = sources[galleryIndex];
          image.classList.add('is-visible');
        },reducedMotionQuery.matches?0:180);
        Array.prototype.forEach.call(dots.children,function(dot,dotIndex){
          dot.classList.toggle('active',dotIndex===galleryIndex);
          dot.setAttribute('aria-current',dotIndex===galleryIndex?'true':'false');
        });
      }
      sources.forEach(function(_,dotIndex){
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label','Фото '+(dotIndex+1));
        dot.addEventListener('click',function(event){
          event.stopPropagation();
          showGalleryImage(dotIndex);
        });
        dots.appendChild(dot);
      });
      if(sources.length>1)preview.appendChild(dots);
      showGalleryImage(0);
      if(sources.length>1){
        var touchStartX = 0;
        preview.addEventListener('touchstart',function(event){
          touchStartX = event.changedTouches[0].clientX;
        },{passive:true});
        preview.addEventListener('touchend',function(event){
          var distance = event.changedTouches[0].clientX-touchStartX;
          if(Math.abs(distance)>45)showGalleryImage(galleryIndex+(distance<0?1:-1));
        },{passive:true});
      }
    }else{
      var placeholder = document.createElement('span');
      placeholder.className = 'portfolio-modal-placeholder';
      placeholder.textContent = 'Превью проекта добавим позже';
      preview.appendChild(placeholder);
    }

    var url = card.dataset.url;
    link.hidden = !url;
    var linkStatus = card.dataset.linkStatus;
    unavailable.hidden = Boolean(url) || linkStatus === 'none';
    pending.hidden = Boolean(url) || linkStatus === 'none';
    if(url){
      link.href = url;
      link.textContent = 'Смотреть работу';
    }
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    window.requestAnimationFrame(function(){
      if(!modal.hidden&&!modalIsClosing)modal.classList.add('is-open');
    });
    closeButton.focus();
  }

  grid.addEventListener('click',function(event){
    var card = event.target.closest('.portfolio-card');
    if(card)openModal(card);
  });
  closeButton.addEventListener('click',closeModal);
  modal.addEventListener('click',function(event){
    if(event.target === modal)closeModal();
  });
  document.addEventListener('keydown',function(event){
    if(modal.hidden)return;
    if(event.key === 'Escape'){
      closeModal();
      return;
    }
    if(event.key === 'Tab'){
      var focusable = modal.querySelectorAll('button:not([disabled]),a[href]:not([hidden])');
      var first = focusable[0];
      var last = focusable[focusable.length-1];
      if(event.shiftKey && document.activeElement === first){
        event.preventDefault();
        last.focus();
      }else if(!event.shiftKey && document.activeElement === last){
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
