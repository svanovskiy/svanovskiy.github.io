var currentYear = new Date().getFullYear();
document.querySelectorAll('[data-year]').forEach(function(element){
  element.textContent = currentYear;
});
var slideshows = document.querySelectorAll('[data-slideshow]');
var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
slideshows.forEach(function(slideshow){
  var slides = Array.prototype.slice.call(slideshow.querySelectorAll('.slide'));
  if(slides.length<2)return;
  if(slideshow.classList.contains('personal-slideshow'))return;
  var slideIndex=0;
  if(!reducedMotion){
    function scheduleSlide(){
      var intervalDuration;
      if(slideshow.classList.contains('hero-showreel')){
        intervalDuration=3000;
      }else if(slideshow.closest('.projects-page')){
        intervalDuration=4000+Math.floor(Math.random()*3001);
      }else{
        intervalDuration=3300;
      }
      window.setTimeout(function(){
      var previousSlide = slides[slideIndex];
      previousSlide.classList.remove('active');
      previousSlide.classList.add('leaving');
      window.setTimeout(function(){previousSlide.classList.remove('leaving');},1000);
      slideIndex=(slideIndex+1)%slides.length;
      slides[slideIndex].classList.add('active');
        scheduleSlide();
      },intervalDuration);
    }
    scheduleSlide();
  }
});

(function(){
  if(reducedMotion)return;
  var duo=document.querySelector('.mobile-duo');
  if(!duo)return;
  var groups=Array.prototype.slice.call(duo.querySelectorAll('.personal-slideshow'));
  if(groups.length<2)return;
  var first=groups[0];
  var second=groups[1];
  var firstSlides=Array.prototype.slice.call(first.querySelectorAll('.slide'));
  var secondSlides=Array.prototype.slice.call(second.querySelectorAll('.slide'));
  if(firstSlides.length<2||secondSlides.length<2)return;
  var firstIndex=0;
  var secondIndex=1;

  firstSlides.forEach(function(slide,index){slide.classList.toggle('active',index===firstIndex);});
  secondSlides.forEach(function(slide,index){slide.classList.toggle('active',index===secondIndex);});

  window.setInterval(function(){
    var nextFirst=(firstIndex+1)%firstSlides.length;
    var nextSecond=(secondIndex+1)%secondSlides.length;
    while(secondSlides[nextSecond].src===firstSlides[nextFirst].src){
      nextSecond=(nextSecond+1)%secondSlides.length;
    }

    firstSlides[firstIndex].classList.remove('active');
    secondSlides[secondIndex].classList.remove('active');
    firstIndex=nextFirst;
    secondIndex=nextSecond;
    firstSlides[firstIndex].classList.add('active');
    secondSlides[secondIndex].classList.add('active');
  },6000);
})();

var buttons = document.querySelectorAll('.btn');
buttons.forEach(function(button){
  button.addEventListener('click',function(){
    button.classList.remove('clicked');
    void button.offsetWidth;
    button.classList.add('clicked');
    window.setTimeout(function(){button.classList.remove('clicked');},600);
  });
});

var promoButton = document.getElementById('promoBtn');
var promoPop = document.getElementById('promoPop');
var promoClose = document.getElementById('promoClose');
if(promoButton && promoPop){
  function closePromo(){
    promoPop.classList.remove('show');
    promoButton.classList.remove('open');
    promoButton.setAttribute('aria-expanded','false');
  }
  promoButton.addEventListener('click',function(event){
    event.stopPropagation();
    var open = promoButton.classList.toggle('open');
    promoButton.setAttribute('aria-expanded',open?'true':'false');
    promoPop.classList.toggle('show',open);
  });
  if(promoClose){promoClose.addEventListener('click',function(event){event.stopPropagation();closePromo();});}
  var promoWrap = promoPop.closest('.promo-wrap');
  var promoLeaveTimer;
  if(promoWrap){
    promoWrap.addEventListener('mouseenter',function(){window.clearTimeout(promoLeaveTimer);});
    promoWrap.addEventListener('mouseleave',function(event){
      if(event.relatedTarget&&promoWrap.contains(event.relatedTarget))return;
      window.clearTimeout(promoLeaveTimer);
      promoLeaveTimer=window.setTimeout(closePromo,120);
    });
  }
  document.addEventListener('click',function(event){
    if(!promoPop.contains(event.target)&&event.target!==promoButton){closePromo();}
  });
  document.addEventListener('keydown',function(event){if(event.key==='Escape')closePromo();});
}

var reviewInner = document.getElementById('reviewInner');
if(reviewInner){
  var reviews = [
    {text:'«[Отзыв: 2–3 предложения о том, как проходила работа и что понравилось.]»',name:'Христина',role:'[чем занимается]'},
    {text:'«[Отзыв №2: например, про скорость сдачи и удобство общения в процессе.]»',name:'[Имя]',role:'[мероприятие/бизнес]'},
    {text:'«[Отзыв №3: например, про качество монтажа и готовность снять ещё раз.]»',name:'[Имя]',role:'[мероприятие/бизнес]'}
  ];
  var index=0;
  var textElement=document.getElementById('reviewText');
  var citeElement=document.getElementById('reviewCite');
  var dotsWrap=document.getElementById('reviewDots');
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  reviews.forEach(function(_,dotIndex){
    var dot=document.createElement('button');
    dot.type='button';
    dot.setAttribute('aria-label','Отзыв '+(dotIndex+1));
    if(dotIndex===0)dot.className='active';
    dot.addEventListener('click',function(){show(dotIndex);restart();});
    dotsWrap.appendChild(dot);
  });

  function render(){
    textElement.textContent=reviews[index].text;
    citeElement.innerHTML=reviews[index].name+' <span>· '+reviews[index].role+'</span>';
    Array.prototype.forEach.call(dotsWrap.children,function(dot,dotIndex){dot.classList.toggle('active',dotIndex===index);});
  }
  function show(nextIndex){
    if(reduced){index=nextIndex;render();return;}
    reviewInner.classList.add('out');
    window.setTimeout(function(){
      index=nextIndex;render();
      reviewInner.classList.remove('out');reviewInner.classList.add('in');
      requestAnimationFrame(function(){requestAnimationFrame(function(){reviewInner.classList.remove('in');});});
    },300);
  }
  function next(){show((index+1)%reviews.length);}
  var timer;
  function restart(){window.clearInterval(timer);timer=window.setInterval(next,3500);}
  render();
  if(!reduced)restart();
}

(function(){
  var desktopVideo=document.querySelector('.page>.hero video');
  var mobileVideo=document.querySelector('.mobile-reel-video');
  var desktopQuery=window.matchMedia('(min-width: 768px)');

  function setVideoSource(video,active,clearPoster){
    if(!video)return;
    var source=video.querySelector('source[data-src]');
    if(!source)return;
    var changed=false;
    if(active&&!source.hasAttribute('src')){
      source.setAttribute('src',source.getAttribute('data-src'));
      if(video.dataset.poster)video.setAttribute('poster',video.dataset.poster);
      changed=true;
    }else if(!active&&source.hasAttribute('src')){
      source.removeAttribute('src');
      if(clearPoster)video.removeAttribute('poster');
      changed=true;
    }
    if(changed)video.load();
  }

  function syncHeroMedia(){
    setVideoSource(desktopVideo,desktopQuery.matches,true);
    setVideoSource(mobileVideo,!desktopQuery.matches,false);
  }

  syncHeroMedia();
  if(desktopQuery.addEventListener)desktopQuery.addEventListener('change',syncHeroMedia);
  else desktopQuery.addListener(syncHeroMedia);
})();

(function(){
  var header=document.querySelector('.mobile-home-header');
  if(!header)return;
  var toggle=header.querySelector('.mobile-menu-toggle');
  var menu=header.querySelector('.mobile-home-menu');
  var bubbles=header.querySelector('.mobile-menu-bubbles');
  var closeTimer;
  var bubblePositions=[
    {x:'-22px',y:'-22px',size:'7px',delay:'0ms'},
    {x:'23px',y:'-20px',size:'5px',delay:'35ms'},
    {x:'-26px',y:'8px',size:'4px',delay:'70ms'},
    {x:'24px',y:'12px',size:'7px',delay:'20ms'},
    {x:'0px',y:'-29px',size:'4px',delay:'90ms'}
  ];

  function showBubbles(){
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    bubbles.replaceChildren();
    bubblePositions.forEach(function(position){
      var bubble=document.createElement('span');
      bubble.className='mobile-menu-bubble';
      bubble.style.setProperty('--bubble-x',position.x);
      bubble.style.setProperty('--bubble-y',position.y);
      bubble.style.setProperty('--bubble-size',position.size);
      bubble.style.setProperty('--bubble-delay',position.delay);
      bubbles.appendChild(bubble);
    });
    window.setTimeout(function(){bubbles.replaceChildren();},750);
  }

  function setMenu(open){
    window.clearTimeout(closeTimer);
    toggle.setAttribute('aria-expanded',open?'true':'false');
    toggle.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');
    if(open){
      menu.hidden=false;
      window.requestAnimationFrame(function(){
        if(toggle.getAttribute('aria-expanded')==='true')menu.classList.add('is-open');
      });
      return;
    }
    menu.classList.remove('is-open');
    if(menu.contains(document.activeElement))toggle.focus();
    closeTimer=window.setTimeout(function(){
      if(toggle.getAttribute('aria-expanded')==='false')menu.hidden=true;
    },window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:1040);
  }

  toggle.addEventListener('click',function(){
    showBubbles();
    setMenu(toggle.getAttribute('aria-expanded')!=='true');
  });
  menu.addEventListener('click',function(event){
    if(event.target.closest('a'))setMenu(false);
  });
  document.addEventListener('pointerdown',function(event){
    if(toggle.getAttribute('aria-expanded')==='true'&&!header.contains(event.target))setMenu(false);
  });
  document.addEventListener('keydown',function(event){
    if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){
      setMenu(false);
      toggle.focus();
    }
  });
})();

(function(){
  var mobileModalQuery=window.matchMedia('(max-width: 767px)');
  document.querySelectorAll('.swipe-dismiss').forEach(function(panel){
    var touchStart=null;
    panel.addEventListener('touchstart',function(event){
      if(event.touches.length!==1||panel.scrollTop>0){
        touchStart=null;
        return;
      }
      touchStart={x:event.touches[0].clientX,y:event.touches[0].clientY};
    },{passive:true});
    panel.addEventListener('touchend',function(event){
      if(!mobileModalQuery.matches||!touchStart)return;
      var touch=event.changedTouches[0];
      var distanceY=touch.clientY-touchStart.y;
      var distanceX=touch.clientX-touchStart.x;
      touchStart=null;
      if(distanceY>70&&distanceY>Math.abs(distanceX)*1.25){
        panel.dispatchEvent(new Event('swipedown',{bubbles:true}));
      }
    },{passive:true});
  });
})();

(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var snow = document.createElement('div');
  snow.className = 'soft-snow';
  snow.setAttribute('aria-hidden','true');
  for(var i=0;i<9;i++){
    var flake = document.createElement('span');
    var size = 4+Math.round(Math.random()*5);
    flake.style.setProperty('--flake-size',size+'px');
    flake.style.setProperty('--flake-left',(2+Math.random()*96)+'vw');
    flake.style.setProperty('--flake-delay',(-Math.random()*18)+'s');
    flake.style.setProperty('--flake-duration',(18+Math.random()*14)+'s');
    flake.style.setProperty('--flake-drift',(-18+Math.random()*36)+'px');
    flake.style.opacity=(.18+Math.random()*.22).toFixed(2);
    snow.appendChild(flake);
  }
  document.body.appendChild(snow);
})();
