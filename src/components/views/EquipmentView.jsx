import HtmlBlock from "../HtmlBlock.jsx";

const markup = `<section id="equipmentView" class="main-panel" data-main-panel="equipment" hidden>
        <nav class="db-subtabs" aria-label="아이템 정보 선택">
          <button class="db-subtab is-active" type="button" data-db-tab="equipment">장비</button>
          <button class="db-subtab" type="button" data-db-tab="ability">어빌리티</button>
          <button class="db-subtab" type="button" data-db-tab="avatar">아바타</button>
        </nav>

        <div data-db-panel="equipment">
        <section class="toolbar" aria-label="장비 검색 조건">
          <div class="brand-block">
            <p class="eyebrow">DongHang TW</p>
              <h1>장비</h1>
          </div>

          <div class="control-grid">
            <label class="field">
              <span>카테고리</span>
              <select id="categorySelect"></select>
            </label>
            <label class="field">
              <span>분류</span>
              <select id="typeSelect"></select>
            </label>
            <label class="field search-field">
              <span>검색</span>
              <input id="searchInput" type="search" placeholder="장비명, 재료, 캐릭터" autocomplete="off" />
            </label>
          </div>
        </section>

        <section class="result-band" aria-live="polite">
          <div class="pager">
            <button id="backToListButton" type="button" class="back-list-button" hidden>← 목록</button>
            <button id="prevButton" type="button" class="icon-button" aria-label="이전 장비">‹</button>
            <span id="pageLabel">0 / 0</span>
            <button id="nextButton" type="button" class="icon-button" aria-label="다음 장비">›</button>
          </div>
        </section>

        <section id="listWorkspace" class="workspace list-workspace">
          <div class="equip-list-wrap">
            <table class="equip-list" aria-label="장비 목록">
              <thead>
                <tr>
                  <th class="equip-info-head">장비 정보</th>
                  <th>찌르기</th>
                  <th>베기</th>
                  <th>물리방어</th>
                  <th>마법공격</th>
                  <th>마법방어</th>
                  <th>명중</th>
                  <th>회피</th>
                  <th>민첩</th>
                  <th>크리티컬</th>
                </tr>
              </thead>
              <tbody id="equipmentListBody"></tbody>
            </table>
          </div>
        </section>

        <section id="detailWorkspace" class="workspace" hidden>
          <article id="equipmentCard" class="equipment-card"></article>

          <aside class="compare-panel" aria-label="장비 비교">
            <div class="panel-heading">
              <div>
                <p class="eyebrow">Compare</p>
                <h2>장비 비교</h2>
              </div>
              <label class="limit-toggle">
                <input id="limitCompareToggle" type="checkbox" />
                <span>한계작 비교</span>
              </label>
            </div>

            <label class="field">
              <span>비교 장비</span>
              <select id="compareSelect"></select>
            </label>

            <div id="compareSummary" class="compare-summary"></div>
          </aside>
        </section>
        </div>

        <div data-db-panel="ability" hidden>
          <section class="toolbar" aria-label="어빌리티 검색 조건">
            <div class="brand-block">
              <p class="eyebrow">DongHang TW</p>
              <h1>어빌리티</h1>
            </div>

            <div class="control-grid ability-control-grid">
              <label class="field">
                <span>종류</span>
                <select id="abilityCategorySelect"></select>
              </label>
              <label class="field search-field">
                <span>검색</span>
                <input id="abilitySearchInput" type="search" placeholder="어빌리티명, 효과" autocomplete="off" />
              </label>
            </div>
          </section>

          <section class="workspace list-workspace">
            <div class="equip-list-wrap ability-list-wrap">
              <table class="equip-list ability-list" aria-label="어빌리티 목록">
                <thead>
                  <tr>
                    <th class="equip-info-head">어빌리티</th>
                    <th class="ability-prob-head">확률</th>
                    <th class="ability-effects-head">효과</th>
                  </tr>
                </thead>
                <tbody id="abilityListBody"></tbody>
              </table>
            </div>
          </section>
        </div>

        <div data-db-panel="avatar" hidden>
          <section class="toolbar" aria-label="아바타 검색 조건">
            <div class="brand-block">
              <p class="eyebrow">DongHang TW</p>
              <h1>아바타</h1>
            </div>

            <div class="control-grid avatar-control-grid">
              <label class="field">
                <span>카테고리</span>
                <select id="avatarSourceSelect"></select>
              </label>
              <label class="field">
                <span>분류</span>
                <select id="avatarSlotSelect"></select>
              </label>
              <label class="field search-field">
                <span>검색</span>
                <input id="avatarSearchInput" type="search" placeholder="아바타명" autocomplete="off" />
              </label>
            </div>
          </section>

          <section class="result-band" aria-live="polite">
            <button id="avatarBackButton" type="button" class="back-list-button" hidden>← 목록</button>
          </section>

          <section id="avatarListWorkspace" class="workspace list-workspace">
            <div class="equip-list-wrap avatar-list-wrap">
              <table class="equip-list avatar-list" aria-label="아바타 목록">
                <thead>
                  <tr>
                    <th class="equip-info-head">아바타</th>
                    <th class="avatar-slot-head">분류</th>
                    <th>획득처</th>
                  </tr>
                </thead>
                <tbody id="avatarListBody"></tbody>
              </table>
            </div>
          </section>

          <section id="avatarDetailWorkspace" class="workspace avatar-detail-workspace" hidden>
            <article id="avatarDetailCard" class="equipment-card avatar-detail-card"></article>
          </section>
        </div>
      </section>`;

export default function EquipmentView() {
  return <HtmlBlock html={markup} />;
}
