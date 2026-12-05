import React,{useEffect} from 'react';

function vibrate(pattern){
  if('vibrate' in navigator){
    try{navigator.vibrate(pattern)}catch{}
  }
}

export default function FlameTransition({
  active,
  onComplete,
  title='Cleansing your path.',
  subtitle='Release • Renew • Enter'
}){
  useEffect(()=>{
    if(!active) return;
    vibrate(14);
    const a=setTimeout(()=>vibrate([18,24,30,20,34]),620);
    const b=setTimeout(()=>vibrate([12,16,10]),2500);
    const c=setTimeout(onComplete,4400);
    return()=>{clearTimeout(a);clearTimeout(b);clearTimeout(c)};
  },[active,onComplete]);

  if(!active) return null;

  return (
    <div className="flame-transition flame-walkthrough-real" aria-live="polite">
      <div className="walkthrough-source real-source" aria-hidden="true"/>
      <div className="real-flame-walker" aria-hidden="true">
        <img src="/assets/flame-walker-violet.png" alt="" />
      </div>

      <svg
        className="real-fire-svg"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="realFireGradient" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#fff8ff" stopOpacity="1"/>
            <stop offset="10%" stopColor="#f0d7ff" stopOpacity=".99"/>
            <stop offset="22%" stopColor="#d9a2ff" stopOpacity=".96"/>
            <stop offset="38%" stopColor="#b96be8" stopOpacity=".95"/>
            <stop offset="55%" stopColor="#7d35b5" stopOpacity=".9"/>
            <stop offset="72%" stopColor="#54247f" stopOpacity=".78"/>
            <stop offset="100%" stopColor="#190b2d" stopOpacity="0"/>
          </linearGradient>

          <linearGradient id="realFireCore" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1"/>
            <stop offset="18%" stopColor="#fff4e3" stopOpacity=".99"/>
            <stop offset="36%" stopColor="#e9c1ff" stopOpacity=".94"/>
            <stop offset="56%" stopColor="#b76be7" stopOpacity=".8"/>
            <stop offset="78%" stopColor="#702aa1" stopOpacity=".52"/>
            <stop offset="100%" stopColor="#2b1048" stopOpacity="0"/>
          </linearGradient>

          <filter id="realFireTurbulence" x="-35%" y="-35%" width="170%" height="170%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.065"
              numOctaves="2"
              seed="7"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                values="0.012 0.055;0.018 0.095;0.010 0.06;0.012 0.055"
                dur="1.05s"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="72"
              xChannelSelector="R"
              yChannelSelector="B"
              result="displaced"
            />
            <feGaussianBlur in="displaced" stdDeviation="1.6" result="soft"/>
            <feMerge>
              <feMergeNode in="soft"/>
              <feMergeNode in="displaced"/>
            </feMerge>
          </filter>

          <filter id="realFireSoft" x="-50%" y="-50%" width="200%" height="200%">
            <feTurbulence
              type="turbulence"
              baseFrequency="0.008 0.04"
              numOctaves="3"
              seed="3"
              result="noise2"
            >
              <animate
                attributeName="baseFrequency"
                values="0.008 0.035;0.015 0.06;0.008 0.035"
                dur="1.35s"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise2" scale="95" result="wobble"/>
            <feGaussianBlur in="wobble" stdDeviation="5.5"/>
          </filter>
        </defs>

        <g className="fire-sheet fire-sheet-left" filter="url(#realFireTurbulence)">
          <path
            fill="url(#realFireGradient)"
            d="M-40 1030 L-40 730 C80 650 72 535 170 470 C90 378 210 292 144 160 C290 262 260 410 355 495 C305 605 430 735 332 1030 Z"
          />
          <path
            fill="url(#realFireCore)"
            opacity=".78"
            d="M-20 1030 L-20 800 C86 715 112 615 190 560 C145 475 232 390 196 285 C305 395 274 520 342 604 C286 720 358 830 316 1030 Z"
          />
        </g>

        <g className="fire-sheet fire-sheet-right" filter="url(#realFireTurbulence)" transform="translate(1000 0) scale(-1 1)">
          <path
            fill="url(#realFireGradient)"
            d="M-40 1030 L-40 730 C80 650 72 535 170 470 C90 378 210 292 144 160 C290 262 260 410 355 495 C305 605 430 735 332 1030 Z"
          />
          <path
            fill="url(#realFireCore)"
            opacity=".78"
            d="M-20 1030 L-20 800 C86 715 112 615 190 560 C145 475 232 390 196 285 C305 395 274 520 342 604 C286 720 358 830 316 1030 Z"
          />
        </g>

        <g className="fire-sheet fire-sheet-bottom" filter="url(#realFireTurbulence)">
          <path
            fill="url(#realFireGradient)"
            d="M-40 1030 L-40 850 C70 760 112 832 176 700 C236 826 298 756 342 640 C406 786 462 710 505 575 C548 722 616 778 676 648 C728 774 804 710 842 602 C886 734 936 782 1040 694 L1040 1030 Z"
          />
          <path
            fill="url(#realFireCore)"
            opacity=".65"
            d="M-40 1030 L-40 900 C92 820 164 880 234 760 C296 866 350 812 416 710 C474 838 542 794 604 676 C670 806 728 822 792 720 C852 830 922 812 1040 744 L1040 1030 Z"
          />
        </g>

        <g className="fire-haze-sheet" filter="url(#realFireSoft)" opacity=".54">
          <ellipse cx="500" cy="710" rx="470" ry="330" fill="#8d2f31"/>
          <ellipse cx="500" cy="760" rx="350" ry="250" fill="#ef6a2f" opacity=".42"/>
          <ellipse cx="500" cy="655" rx="280" ry="220" fill="#ffbf55" opacity=".32"/>
          <ellipse cx="500" cy="530" rx="230" ry="270" fill="#7545a8" opacity=".28"/>
        </g>
      </svg>

      <div className="real-fire-core" aria-hidden="true"/>
      <div className="real-fire-smoke" aria-hidden="true"/>
      <div className="real-fire-embers" aria-hidden="true">
        {Array.from({length:60}).map((_,i)=>(
          <i
            key={i}
            style={{
              '--x':`${2+(i*9.7)%96}%`,
              '--delay':`${(i%18)*.045}s`,
              '--size':`${2+(i%4)}px`,
              '--drift':`${-70+(i%15)*10}px`
            }}
          />
        ))}
      </div>

      <div className="flame-initiate" aria-hidden="true">
        <svg viewBox="0 0 220 520" role="presentation">
          <defs>
            <linearGradient id="initiateBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0d0713"/>
              <stop offset="55%" stopColor="#12091a"/>
              <stop offset="100%" stopColor="#030104"/>
            </linearGradient>
            <linearGradient id="initiateRim" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7b37d4" stopOpacity=".25"/>
              <stop offset="50%" stopColor="#f0cfff" stopOpacity=".9"/>
              <stop offset="100%" stopColor="#7b37d4" stopOpacity=".25"/>
            </linearGradient>
            <filter id="initiateGlow" x="-50%" y="-30%" width="200%" height="180%">
              <feGaussianBlur stdDeviation="5" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          <path
            className="initiate-rim"
            d="M110 28 C87 28 73 44 73 69 C73 88 79 103 91 113 C73 119 62 132 54 151 C47 168 43 187 42 208 L37 288 C36 322 37 360 47 394 C53 417 63 441 74 459 L81 507 L139 507 L146 459 C157 441 167 417 173 394 C183 360 184 322 183 288 L178 208 C177 187 173 168 166 151 C158 132 147 119 129 113 C141 103 147 88 147 69 C147 44 133 28 110 28 Z"
            fill="none"
            stroke="url(#initiateRim)"
            strokeWidth="5"
            opacity=".78"
            filter="url(#initiateGlow)"
          />

          <ellipse cx="110" cy="72" rx="29" ry="37" fill="url(#initiateBody)"/>

          <path
            className="initiate-hair"
            d="M82 67 C82 39 96 25 112 25 C131 25 141 42 140 69 C139 93 130 108 123 116 C118 109 113 104 110 101 C105 106 100 111 96 117 C88 106 81 91 82 67 Z"
            fill="#08040d"
          />

          <path
            className="initiate-body"
            d="M88 120 C76 130 69 146 65 169 C62 194 60 232 61 273 L66 321 C69 350 78 372 89 389 C96 397 103 401 110 402 C117 401 124 397 131 389 C142 372 151 350 154 321 L159 273 C160 232 158 194 155 169 C151 146 144 130 132 120 C126 133 119 141 110 143 C101 141 94 133 88 120 Z"
            fill="url(#initiateBody)"
          />

          <path className="initiate-leg-left" d="M90 365 C85 397 82 430 81 459 L76 503 L101 503 L108 397 L108 365 Z"/>
          <path className="initiate-leg-right" d="M112 365 L112 397 L119 503 L144 503 L139 459 C138 430 135 397 130 365 Z"/>

          <path
            className="initiate-left-arm"
            d="M79 151 C65 164 57 184 53 211 L49 267 C48 288 45 308 39 326 L32 346 C29 355 33 364 41 367 C49 370 56 364 59 356 L69 320 C75 300 79 278 81 250 L86 186 Z"
            fill="#09050e"
          />

          <path
            className="initiate-right-arm"
            d="M141 151 C155 164 163 184 167 211 L171 267 C172 288 175 308 181 326 L188 346 C191 355 187 364 179 367 C171 370 164 364 161 356 L151 320 C145 300 141 278 139 250 L134 186 Z"
            fill="#09050e"
          />
        </svg>
      </div>

      <div className="real-fire-heat" aria-hidden="true"/>
      <div className="real-fire-bloom" aria-hidden="true"/>

      <div className="transition-copy real-fire-copy">
        <strong>{title}</strong>
        <span>{subtitle}</span>
      </div>
    </div>
  );
}
