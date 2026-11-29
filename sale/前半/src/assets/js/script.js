'use strict';

/////////////// 【ヘッダーの高さ読み取り】 ///////////////
// const setHeaderMarginTop = function () {
//   const headerEl = document.querySelector('.fix_menu');
//   const headerHeight = headerEl.clientHeight;
//   console.log(headerHeight);
//   document.querySelector('.main').style.marginTop = `${headerHeight}px`;
// };

/////////////// 【スライダーバナー】 ///////////////
const sliderBnr = function () {
  const mySwiper = new Swiper('.bnr_slider', {
    // オプション
    loop: true,
    spaceBetween: 50,
    slidesPerView: 1,
    // ページネーション
    pagination: {
      el: '.swiper-pagination',
    },

    // ナビボタン
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
};

/////////////// 【商品スライダー】 ///////////////
const itemSlider = function () {
  const itemSlider01 = new Swiper('.items_slider01', {
    // オプション
    loop: true,
    spaceBetween: 50,
    slidesPerView: 1,

    // ナビボタン
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
  const itemSlider02 = new Swiper('.items_slider02', {
    // オプション
    loop: true,
    spaceBetween: 50,
    slidesPerView: 1,

    // ナビボタン
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });

  // ↓START SCRIPT FOR NORMAL OPERATION「sale.html」↓
  const itemSlider91 = new Swiper('.items_slider91', {
    // オプション
    loop: true,
    spaceBetween: 50,
    slidesPerView: 1,
    // ナビボタン
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
  const itemSlider92 = new Swiper('.items_slider92', {
    // オプション
    loop: true,
    spaceBetween: 50,
    slidesPerView: 1,
    // ナビボタン
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
  const itemSlider93 = new Swiper('.items_slider93', {
    // オプション
    loop: true,
    spaceBetween: 50,
    slidesPerView: 1,
    // ナビボタン
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
  const itemSlider94 = new Swiper('.items_slider94', {
    // オプション
    loop: true,
    spaceBetween: 50,
    slidesPerView: 1,
    // ナビボタン
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
  const itemSlider95 = new Swiper('.items_slider95', {
    // オプション
    loop: true,
    spaceBetween: 50,
    slidesPerView: 1,
    // ナビボタン
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
  // ↑END SCRIPT FOR NORMAL OPERATION「sale.html」↑
  };



/////////////// 【カウントダウン】 ///////////////
// const countDown = function () {
//   const countDownElem = document.getElementById('countdown');
//   const endTimeTxt = countDownElem.getAttribute('data-sale-end');
//   let endFlg = true;
//   if (endTimeTxt == '' || endTimeTxt == null) {
//     endFlg = false;
//     countDownElem.style.display = 'none';
//   }
//   const endTime = new Date(endTimeTxt);
//   function countdown(due) {
//     const now = new Date(); //現在の日時を取得
//     if (now.getTime() < due.getTime()) {
//       const rest = due.getTime() - now.getTime(); //残り時間をミリ秒で取得
//       const sec = Math.floor(rest / 1000) % 60;
//       const min = Math.floor(rest / 1000 / 60) % 60;
//       const hours = Math.floor(rest / 1000 / 60 / 60) % 24;
//       const days = Math.floor(rest / 1000 / 60 / 60 / 24);
//       const count = [days, hours, min, sec];
//       if (days < 7) {
//         countDownElem.style.display = 'block';
//       }
//       return count;
//     } else {
//       countDownElem.style.display = 'none';
//       endFlg = false;
//     }
//   }

  /* ▼残日時（差分日時）を各表示位置に流し込み▼ */
  // function recalc() {
  //   const counter = countdown(endTime);
  //   if (endFlg) {
  //     document.querySelector('.mv__timer--day').textContent = counter[0];
  //     document.querySelector('.mv__timer--hour').textContent = counter[1];
  //     document.querySelector('.mv__timer--min').textContent = String(
  //       counter[2]
  //     ).padStart(2, '0');
  //     document.querySelector('.mv__timer--sec').textContent = String(
  //       counter[3]
  //     ).padStart(2, '0');
  //     refresh();
  //   }
  // }
  /* ▼1秒ごとに現在の日時を再取得することでカウントダウンが機能する▼ */
//   function refresh() {
//     setTimeout(recalc, 1000); //1000ミリ秒後にrecalcを実行
//   }
//   recalc();
// };

/////////////// 【追従バナー】 ///////////////
// const followingBnr = function () {
//   const followinBnrEl = document.querySelector('.followingBnr');
//   gsap.to(followinBnrEl, {
//     y: 0,
//     ease: 'linear',
//     scrollTrigger: {
//       trigger: '.main',
//       start: 'top+=10% center',
//       end: 'bottom-=19% center',
//       scrub: true,
//       onEnter: () => {
//         followinBnrEl.classList.add('show');
//         followinBnrEl.classList.remove('hidden');
//       },
//       onEnterBack: () => {
//         followinBnrEl.classList.add('show');
//         followinBnrEl.classList.remove('hidden');
//       },
//       onLeave: () => {
//         followinBnrEl.classList.add('hidden');
//         followinBnrEl.classList.remove('show');
//       },
//       onLeaveBack: () => {
//         followinBnrEl.classList.add('hidden');
//         followinBnrEl.classList.remove('show');
//       },
//     },
//   });
// };

/////////////// 【スムーススクロール】 ///////////////
const smoothScroll = function () {
  // const headerEl = document.querySelector('.fix_menu');
  // const headerHeight = headerEl.clientHeight;
  $('a[href^="#"]').on('click', function () {
    var href = $(this).attr('href');
    if (href != '#') {
      $('html, body')
        .stop()
        .animate(
          {
            scrollTop:
              $(href == '#top' ? 'html' : href).offset().top,
          },
          500
        );
      return false;
    }
  });
};

/////////////// 【POP UP】 ///////////////
const popUp = function () {
  window.onload = function () {
    var popup = document.getElementById('js-popup');
    if (!popup) return;
    popup.classList.add('is-show');

    var blackBg = document.getElementById('js-black-bg');
    var closeBtn = document.getElementById('js-close-btn');

    closePopUp(blackBg);
    closePopUp(closeBtn);

    function closePopUp(elem) {
      if (!elem) return;
      elem.addEventListener('click', function () {
        popup.classList.remove('is-show');
      });
    }
  };

  //Cookie
  $(function () {
    // 1回目のアクセス
    if ($.cookie('saleAccess') == undefined) {
      $.cookie('saleAccess', 'ONECE', {
        expires: 1,
      });
      $('.popup').add('is-show');

      console.log('01');
      // 2回目以降
    } else {
      $('.popup').css('display', 'none');
    }
  });
};

const init = function () {
  // setHeaderMarginTop();
  sliderBnr();
  itemSlider();
  // countDown();
  smoothScroll();
  // followingBnr();
  popUp();
};
init();

// window.addEventListener('resize', setHeaderMarginTop);
