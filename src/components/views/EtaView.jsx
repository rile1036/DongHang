import HtmlBlock from "../HtmlBlock.jsx";

const markup = `<section id="etaView" class="main-panel" data-main-panel="eta" hidden>
        <section class="toolbar" aria-label="에타 순위 검색 조건">
          <div class="brand-block">
            <p class="eyebrow">DongHang TW</p>
            <h1>에타 순위 <button id="etaInfoButton" class="eta-help-button" type="button" title="에타 정보" aria-label="에타 정보">?</button></h1>
          </div>

          <div class="control-grid eta-control-grid">
            <label class="field search-field">
              <span>검색</span>
              <input id="etaSearchInput" type="search" placeholder="아이디, 캐릭터" autocomplete="off" />
            </label>
          </div>
        </section>

        <section class="result-band" aria-live="polite">
          <div class="result-meta">
            <div id="etaServerTabs" class="eta-server-tabs" role="radiogroup" aria-label="서버 선택"></div>
            <strong id="etaCount">에타 41이상</strong>
          </div>
        </section>

        <section class="workspace eta-workspace">
          <aside class="eta-sidebar" id="etaSidebar" aria-label="에타 순위 카테고리">
            <button class="eta-cat is-active" type="button" data-eta-category="전체">전체</button>
            <div class="eta-divider"></div>
            <details class="eta-cat-group">
              <summary>캐릭터</summary>
              <div id="etaCharacterList"></div>
            </details>
          </aside>

          <div class="equip-list-wrap eta-list-wrap">
            <table class="equip-list eta-list" aria-label="에타 순위 목록">
              <thead>
                <tr>
                  <th class="eta-rank-head">순위</th>
                  <th>캐릭터</th>
                  <th>아이디</th>
                  <th>에타레벨</th>
                  <th>정수</th>
                </tr>
              </thead>
              <tbody id="etaRankingBody"></tbody>
            </table>
          </div>
        </section>

        <section id="etaInfoPanel" class="workspace eta-info" hidden>
          <div class="eta-info-head">
            <button id="etaInfoBackButton" class="back-list-button" type="button">← 에타 순위</button>
            <h2>에타 정보</h2>
          </div>

          <h3>구간 별 필요 재료</h3>
          <div class="eta-info-table-wrap">
            <table id="etaSummaryTable" class="eta-info-table" aria-label="구간 별 필요 재료"></table>
          </div>

          <h3>단계별 필요 재료</h3>
          <div class="eta-info-table-wrap">
            <table id="etaLevelTable" class="eta-info-table" aria-label="단계별 필요 재료"></table>
          </div>
        </section>
      </section>`;

export default function EtaView() {
  return <HtmlBlock html={markup} />;
}
