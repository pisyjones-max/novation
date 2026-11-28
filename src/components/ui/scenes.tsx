/** Декоративные сцены, общие для главной и страницы услуг. Всё — CSS/SVG, без растровых картинок. */

export function MapCard({ className }: { className?: string }) {
  return (
    <div className={`map-card ${className ?? ""}`} aria-hidden="true">
      <svg className="map" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="400" fill="#e9ecef" />
        <path d="M-20 120 C 80 100, 140 160, 220 140 S 360 90, 420 120" stroke="#fff" strokeWidth="22" fill="none" />
        <path d="M120 -20 C 140 100, 100 220, 160 420" stroke="#fff" strokeWidth="16" fill="none" />
        <path d="M-20 300 C 100 280, 260 320, 420 270" stroke="#fff" strokeWidth="12" fill="none" />
        <path d="M300 -20 C 280 120, 330 260, 290 420" stroke="#fff" strokeWidth="10" fill="none" />
        <rect x="170" y="190" width="90" height="60" rx="8" fill="#d9f0d4" />
        <rect x="20" y="160" width="70" height="90" rx="8" fill="#dde1e6" />
        <rect x="320" y="150" width="70" height="80" rx="8" fill="#dde1e6" />
        <rect x="200" y="20" width="80" height="80" rx="8" fill="#dde1e6" />
        <circle cx="70" cy="60" r="6" fill="#b4bac3" />
        <circle cx="340" cy="320" r="6" fill="#b4bac3" />
        <circle cx="250" cy="330" r="6" fill="#b4bac3" />
        <circle cx="60" cy="350" r="6" fill="#b4bac3" />
      </svg>
      <div className="map-pulse" />
      <div className="map-pin-big">
        <span className="pin" />
      </div>
      <div className="biz-tag">Ваша компания на Картах</div>
      <div className="biz-card">
        <div className="biz-row">
          <div>
            <div className="biz-name">Ваша компания</div>
            <div className="biz-cat">Категория · Открыто</div>
          </div>
          <span className="pin size-[30px]" />
        </div>
        <div className="biz-actions">
          <span>Позвонить</span>
          <span>Маршрут</span>
          <span>Сайт</span>
        </div>
      </div>
    </div>
  );
}

export function AvitoStage({ className }: { className?: string }) {
  return (
    <div className={`avito-stage ${className ?? ""}`} aria-hidden="true">
      <div className="avito-bg" />
      <div className="listing l1">
        <div className="ph" />
        <div className="t">Ваша услуга или товар</div>
        <div className="m">Ваш город · сегодня</div>
        <div className="act">
          <span className="b">Написать</span>
          <span>Позвонить</span>
        </div>
      </div>
      <div className="listing l2">
        <div className="ph bg-[linear-gradient(135deg,#cfeeff,#8fd6ff)]" />
        <div className="t">Ещё одно объявление</div>
        <div className="m">Ваш город · сегодня</div>
        <div className="act">
          <span className="b">Написать</span>
          <span>Позвонить</span>
        </div>
      </div>
      <div className="msg-bubble">
        <i />
        Здравствуйте! Ещё актуально?
      </div>
    </div>
  );
}
