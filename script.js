$(function(){
    $(".hamburger").click(function () {
        $(this) .toggleClass("active");
        $("#header .navi").toggleClass("active");
    });

    $(".navi a").click(function () {
        $(".hamburger").removeClass("active");
        $("#header .navi").removeClass("active");
    });
});

const thumbs =document.querySelectorAll(".thumb");

thumbs.forEach(thumb => {
    thumb.addEventListener("click", function() {
        //1.クリックされた画像のdata-image属性から、切り替え先のパスを取得
        const newImageSrc = this.getAttribute("data-image");
        const parentBlock = this.closest(".custom-part");
        const targetMainImage = parentBlock.querySelector(".main-image");

        targetMainImage.classList.add("fade-out");
        setTimeout(() => {
            targetMainImage.src = newImageSrc;
            targetMainImage.classList.remove("fade-out");
        }, 400);

        //2.下の大きい画像の src を書き換える
        mainImage.src = newImageSrc;
    })
})


const backBtn = document.getElementById('back-to-select');
const returnTarget = document.querySelector('.custom-zone, .prise-select');

if (backBtn && returnTarget) {
  const toggleBackBtn = () => {
    const targetPosition = returnTarget.getBoundingClientRect().top + window.scrollY;

    if (window.scrollY > targetPosition + 100) {
      backBtn.classList.add('is-show');
    } else {
      backBtn.classList.remove('is-show');
    }
  };

  window.addEventListener('scroll', toggleBackBtn, { passive: true });
  window.addEventListener('resize', toggleBackBtn, { passive: true });
  toggleBackBtn();

  backBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const y = returnTarget.getBoundingClientRect().top + window.scrollY - 60;
    window.scrollTo({
      top: Math.max(0, y),
      behavior: 'smooth'
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("galleryModal");
  const modalBackdrop = document.getElementById("galleryModalBackdrop");
  const modalClose = document.getElementById("galleryModalClose");
  const modalCaption = document.getElementById("galleryModalCaption");
  const modalImg = document.getElementById("galleryModalImg");
  const modalBtn = document.getElementById("galleryModalBtn");
  const pictures = document.querySelectorAll(".gallery-images .picture");

  if (!modal || !pictures.length) return;

  pictures.forEach((pic) => {
    const img = pic.querySelector("img");
    const label = pic.querySelector("p");
    if (!img) return;

    img.addEventListener("click", () => {
      const title = (label ? label.textContent.trim() : "") || img.dataset.title || "";
      const target = img.dataset.target || "";

      modalImg.src = img.getAttribute("src");
      modalImg.alt = title;
      modalCaption.textContent = title;
      location.href = target ? `recommend.html#${target}` : "recommend.html";

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    modalImg.src = "";
  }

  modalClose?.addEventListener("click", closeModal);
  modalBackdrop?.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
});


document.addEventListener('DOMContentLoaded', () => {
  // 1. 年代選択ボタンによるスムーススクロール（ページ内リンク）
  const eraButtons = document.querySelectorAll('.era-btn');
  eraButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('href');
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // 2. スクロールに応じて中央の縦線が下に伸びる動き
  const timelineTracks = document.querySelectorAll('.timeline-track');

  function updateCenterLines() {
    // 画面の上から約65%の位置を基準点として線を伸ばす
    const triggerPoint = window.innerHeight * 0.65;

    timelineTracks.forEach((track) => {
      const progressLine = track.querySelector('.center-line-progress');
      if (!progressLine) return;

      const rect = track.getBoundingClientRect();
      const trackHeight = rect.height;

      // トラックの上端が基準点を通過した距離を計算
      const scrolledDistance = triggerPoint - rect.top;
      const percentage = Math.max(0, Math.min(100, (scrolledDistance / trackHeight) * 100));

      progressLine.style.height = `${percentage}%`;
    });
  }

  window.addEventListener('scroll', updateCenterLines, { passive: true });
  window.addEventListener('resize', updateCenterLines);
  updateCenterLines(); // 初期表示時にも実行

  // 3. 画面内に入ったタイミングで横棒が伸び、テキストと写真が下から浮かび上がる動き
  const timelineItems = document.querySelectorAll('.timeline-item');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -15% 0px', // 画面下端から15%上に入ったタイミングで発火
    threshold: 0.1
  };

  const itemObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // 一度表示したら監視を解除（スクロールで戻した際にも再アニメーションさせたい場合は下の行を削除）
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  timelineItems.forEach((item) => {
    itemObserver.observe(item);
  });
});




