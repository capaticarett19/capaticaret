(function () {
  const YILBASI_AKTIF = true;
  if (!YILBASI_AKTIF) return;

  const style = document.createElement('style');
  style.id = 'yilbasi-stil';
  style.innerHTML = `
    .yilbasi-ust-serit {
      height: 4px;
      width: 100%;
      background: repeating-linear-gradient(
        90deg,
        #dc2626 0px,
        #dc2626 18px,
        #f59e0b 18px,
        #f59e0b 36px,
        #15803d 36px,
        #15803d 54px
      );
      position: sticky;
      top: 0;
      z-index: 9998;
      pointer-events: none;
    }

    .nav-btn.active {
      border-bottom: 2px solid #dc2626 !important;
    }

    .btn-primary {
      box-shadow: 0 4px 14px rgba(220, 38, 38, 0.25) !important;
    }

    #yilbasi-kar-alani {
      position: fixed;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      z-index: 9997;
    }

    .yilbasi-kar-tanesi {
      position: absolute;
      top: -24px;
      color: #bae6fd;
      text-shadow: 0 0 6px rgba(14, 165, 233, 0.35);
      user-select: none;
      pointer-events: none;
      animation: yilbasiKarDusus linear infinite;
    }

    @keyframes yilbasiKarDusus {
      0% {
        transform: translate3d(0, -10px, 0) rotate(0deg);
        opacity: 0;
      }
      12% {
        opacity: 0.85;
      }
      50% {
        transform: translate3d(18px, 50vh, 0) rotate(180deg);
        opacity: 0.8;
      }
      100% {
        transform: translate3d(-18px, 105vh, 0) rotate(360deg);
        opacity: 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .yilbasi-kar-tanesi {
        display: none;
      }
    }
  `;
  document.head.appendChild(style);

  const serit = document.createElement('div');
  serit.className = 'yilbasi-ust-serit';
  document.body.prepend(serit);

  const karAlani = document.createElement('div');
  karAlani.id = 'yilbasi-kar-alani';
  document.body.appendChild(karAlani);

  const karSekilleri = ['❄', '❅', '•'];
  const adet = window.innerWidth < 768 ? 16 : 28;

  for (let i = 0; i < adet; i++) {
    const tane = document.createElement('span');
    tane.className = 'yilbasi-kar-tanesi';
    tane.textContent = karSekilleri[i % karSekilleri.length];

    const boyut = (Math.random() * 9 + 11).toFixed(1);
    const sol = (Math.random() * 100).toFixed(2);
    const sure = (Math.random() * 7 + 8).toFixed(1);
    const gecikme = (Math.random() * 8).toFixed(1);

    tane.style.fontSize = `${boyut}px`;
    tane.style.left = `${sol}%`;
    tane.style.animationDuration = `${sure}s`;
    tane.style.animationDelay = `-${gecikme}s`;

    karAlani.appendChild(tane);
  }
})();	
