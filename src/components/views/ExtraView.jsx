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
              <button class="addon-tab" type="button" data-extra-tab="exp-buff">경험치 버프</button>
            </nav>
          </div>
        </div>

        <div class="addon-window">
          <section class="addon-content eta-will-panel is-active" data-extra-panel="content">
            <h2>에타의 의지</h2>

            <nav class="eta-will-tabs" aria-label="에타의 의지 보기 선택">
              <button class="eta-will-tab is-active" type="button" data-eta-will-tab="calculator">계산기</button>
              <button class="eta-will-tab" type="button" data-eta-will-tab="tables">표</button>
            </nav>

            <div class="eta-will-section is-active" data-eta-will-panel="calculator">
              <div class="eta-calc-card">
                <div class="eta-calc-controls">
                  <label class="field">
                    <span>현재 에타 레벨</span>
                    <input id="etaCalcCurrent" type="number" min="1" max="99" placeholder="현재 레벨" />
                  </label>
                  <span class="eta-calc-arrow" aria-hidden="true">→</span>
                  <label class="field">
                    <span>목표 에타 레벨</span>
                    <input id="etaCalcTarget" type="number" min="2" max="100" placeholder="목표 레벨" />
                  </label>
                  <div class="eta-calc-source">
                    <strong>획득처</strong>
                    <label><input type="checkbox" data-eta-calc-source="will" /> 에타의 의지</label>
                    <label><input type="checkbox" data-eta-calc-source="box" /> 에타의 의지 레벨업 상자</label>
                    <label><input type="checkbox" data-eta-calc-source="gorge" /> 골고다의 협곡</label>
                    <label><input type="checkbox" data-eta-calc-source="request" /> 의뢰서</label>
                    <label><input type="checkbox" data-eta-calc-source="tp" /> 의뢰서 TP 교환</label>
                  </div>
                </div>

                <h3 id="etaCalcRangeTitle">에타 레벨을 입력해주세요</h3>
                <div id="etaCalcMaterials" class="eta-calc-materials"></div>
                <div id="etaCalcDays" class="eta-calc-days"></div>
              </div>
            </div>

            <div class="eta-will-section" data-eta-will-panel="tables" hidden>
              <h3>구간 별 필요 재료</h3>
              <div class="eta-info-table-wrap">
                <table id="extraEtaSummaryTable" class="eta-info-table" aria-label="에타의 의지 구간 별 필요 재료"></table>
              </div>

              <h3>단계별 필요 재료</h3>
              <div class="eta-info-table-wrap">
                <table id="extraEtaLevelTable" class="eta-info-table" aria-label="에타의 의지 단계별 필요 재료"></table>
              </div>
            </div>
          </section>

          <section class="addon-content soul-link-panel" data-extra-panel="soul" hidden>
            <div id="soulLinkBody" class="info-table-stack"></div>
          </section>

          <section class="addon-content exp-buff-panel" data-extra-panel="exp-buff" hidden>
            <div class="buff-layout">
              <section id="expBaseBox" class="buff-base" aria-label="기본 획득 경험치"></section>
              <section id="expResultBox" class="buff-result" aria-live="polite"></section>
              <section id="expBuffBody" class="buff-body" aria-label="경험치 버프 목록"></section>
            </div>
          </section>
        </div>
      </section>`;

export default function ExtraView() {
  return <HtmlBlock html={markup} />;
}
