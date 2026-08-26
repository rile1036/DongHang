import HtmlBlock from "../HtmlBlock.jsx";

const markup = `<section id="extraView" class="main-panel addon-view is-active" data-main-panel="extra">
        <div class="addon-titlebar">
          <div class="brand-block">
            <p class="eyebrow">DongHang TW</p>
            <h1>테일즈 정보</h1>
          </div>
          <div class="addon-tab-field">
            <span>정보 메뉴</span>
            <nav class="addon-subtabs" aria-label="정보 메뉴">
              <button class="addon-tab is-active" type="button" data-extra-tab="content">에타의 의지</button>
              <button class="addon-tab" type="button" data-extra-tab="soul">소울 링크</button>
            </nav>
          </div>
        </div>

        <div class="addon-window">
          <section class="addon-content eta-will-panel is-active" data-extra-panel="content">
            <h2>에타의 의지</h2>

            <h3>구간 별 필요 재료</h3>
            <div class="eta-info-table-wrap">
              <table id="extraEtaSummaryTable" class="eta-info-table" aria-label="에타의 의지 구간 별 필요 재료"></table>
            </div>

            <h3>단계별 필요 재료</h3>
            <div class="eta-info-table-wrap">
              <table id="extraEtaLevelTable" class="eta-info-table" aria-label="에타의 의지 단계별 필요 재료"></table>
            </div>
          </section>

          <section class="addon-content soul-link-panel" data-extra-panel="soul" hidden>
            <div id="soulLinkBody" class="info-table-stack"></div>
          </section>
        </div>
      </section>`;

export default function ExtraView() {
  return <HtmlBlock html={markup} />;
}
