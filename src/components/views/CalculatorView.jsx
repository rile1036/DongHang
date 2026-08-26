import HtmlBlock from "../HtmlBlock.jsx";

const markup = `<section id="calculatorView" class="main-panel addon-view" data-main-panel="calculator" hidden>
        <div class="addon-titlebar">
          <div class="brand-block">
            <p class="eyebrow">DongHang TW</p>
            <h1>계산기</h1>
          </div>
          <div class="addon-tab-field">
            <span>계산기 메뉴</span>
            <nav class="addon-subtabs" aria-label="계산기 메뉴">
              <button class="addon-tab is-active" type="button" data-calculator-tab="coefficient">장비 계산기</button>
              <button class="addon-tab" type="button" data-calculator-tab="onekill">원킬 계산기</button>
              <button class="addon-tab" type="button" data-calculator-tab="damage" hidden>대미지 계산기</button>
            </nav>
          </div>
        </div>

        <div class="addon-window">
          <section class="addon-content is-active" data-calculator-panel="coefficient">
            <div id="coefficientSelectView" class="coefficient-select">
              <div id="characterGrid" class="character-grid" aria-label="장비 계산기 캐릭터 선택"></div>
            </div>

            <div id="coefficientDetailView" class="coefficient-detail" hidden>
              <div class="coefficient-detail-header">
                <button id="coefficientBackButton" class="ghost-button" type="button">← 뒤로</button>
                <div class="coefficient-selected">
                  <img id="coefficientSelectedImage" src="" alt="" />
                  <strong id="coefficientSelectedName">나야트레이</strong>
                </div>
                <div id="coefficientPresetGroup" class="preset-group" aria-label="프리셋 선택">
                  <span class="preset-label">프리셋</span>
                  <button class="preset-button is-active" type="button" data-preset="1">1</button>
                  <button class="preset-button" type="button" data-preset="2">2</button>
                  <button class="preset-button" type="button" data-preset="3">3</button>
                </div>
                <button id="coefficientResetButton" class="ghost-button reset-button" type="button">↺ 초기화</button>
                <label class="dark-field">
                  <span>계산 타입</span>
                  <select id="coefficientTypeSelect"></select>
                </label>
              </div>

              <div class="coefficient-grid">
                <div class="coefficient-table-card">
                  <table class="coefficient-table" aria-label="부위별 입력 테이블">
                    <thead>
                      <tr id="coefficientTableHead"></tr>
                    </thead>
                    <tbody id="coefficientTableBody"></tbody>
                  </table>
                  <div id="coefficientMainTotal" class="coefficient-maintotal" aria-label="합계"></div>
                </div>

                <aside class="coefficient-side">
                  <table class="side-score-table" aria-label="보조 입력">
                    <thead>
                      <tr>
                        <th></th>
                        <th>명중</th>
                        <th id="sideHeadPrimary">주스탯</th>
                        <th id="sideHeadSecondary">부스탯</th>
                      </tr>
                    </thead>
                    <tbody id="coefficientSideBody"></tbody>
                  </table>
                  <label class="toggle-row">
                    <span>아바타 강화(주스탯)</span>
                    <input id="avatarMainEnhance" type="checkbox" />
                  </label>
                  <label class="toggle-row">
                    <span>아바타 강화(부스탯)</span>
                    <input id="avatarSubEnhance" type="checkbox" />
                  </label>
                </aside>
              </div>

            </div>
          </section>

          <section class="addon-content onekill-panel" data-calculator-panel="onekill" hidden>
            <div class="onekill-grid">
              <section class="onekill-card onekill-result-card">
                <div id="onekillResult" class="onekill-result" aria-live="polite"></div>
              </section>

              <section class="onekill-card onekill-inputs">
                <div class="onekill-field-grid">
                  <label class="field">
                    <span>사냥터</span>
                    <select id="onekillDungeon"></select>
                  </label>
                  <label class="field">
                    <span>에타 레벨</span>
                    <input id="onekillEtaLevel" type="number" min="1" max="100" value="1" />
                  </label>
                  <label class="field">
                    <span>스킬 타수</span>
                    <input id="onekillSkillHits" type="number" min="1" value="4" />
                  </label>
                  <label class="field">
                    <span>무기 추가대미지</span>
                    <input id="onekillWeaponAdd" type="number" min="0" value="735822" />
                  </label>
                </div>
              </section>

              <section class="onekill-card">
                <div class="onekill-field-grid compact">
                  <label class="field">
                    <span>장비강화석</span>
                    <select id="onekillGem"></select>
                  </label>
                  <label class="field">
                    <span>저격연마</span>
                    <select id="onekillSniper"></select>
                  </label>
                  <label class="field">
                    <span>피버</span>
                    <select id="onekillFever"></select>
                  </label>
                  <label class="field">
                    <span>언데드</span>
                    <select id="onekillUndead"></select>
                  </label>
                  <label class="field">
                    <span>칭호</span>
                    <select id="onekillTitle"></select>
                  </label>
                  <label class="field">
                    <span>기타</span>
                    <input id="onekillEtc" type="number" min="0" value="0" />
                  </label>
                </div>
              </section>
            </div>
          </section>

          <section class="addon-content sim-panel" data-calculator-panel="damage" hidden>
            <div id="dmgNoData" class="dmg-nodata">
              <strong>장비 계산기의 데이터를 입력하세요.</strong>
              <span>캐릭터를 선택하고 장비 값을 입력하면 대미지 계산기에 자동 반영됩니다.</span>
            </div>

            <div id="dmgBody" class="dmg-body" hidden>
              <div class="dmg-head">
                <div class="dmg-head-info">
                  <span>캐릭터 <strong id="dmgCharName">-</strong></span>
                  <span>계산타입 <strong id="dmgCalcType">-</strong></span>
                  <span>최종 계수 <strong id="dmgFinalCoeff">0</strong></span>
                </div>
                <label class="field dmg-monster"><span>몬스터</span><select id="dmgMonster"></select></label>
              </div>

              <div id="dmgResult" class="dmg-result"></div>

              <div class="dmg-grid">
                <section class="dmg-card">
                  <h3>기본 정보</h3>
                  <div class="dmg-rows">
                    <label class="dmg-row"><span class="dmg-row-label">스킬 프리셋</span><select id="dmgSkillSelect"></select></label>
                    <label class="dmg-row"><span class="dmg-row-label">스킬 배율 (%)</span><input id="dmgSkill" type="number" value="0" /></label>
                    <label class="dmg-row"><span class="dmg-row-label">크리 배율 (%)</span><input id="dmgCrit" type="number" value="0" /></label>
                    <label class="dmg-row"><span class="dmg-row-label">타수</span><input id="dmgHitCount" type="number" value="1" /></label>
                    <label class="dmg-row"><span class="dmg-row-label">무기 추가 대미지</span><input id="dmgWeaponAdd" type="number" value="0" /></label>
                    <label class="dmg-row"><span class="dmg-row-label">에타 레벨 (1~100)</span><input id="dmgEtaLevel" type="number" value="1" /></label>
                    <label class="dmg-row"><span class="dmg-row-label">속성 값</span><input id="dmgElement" type="number" value="210" /></label>
                    <label class="dmg-row"><span class="dmg-row-label">특수 피해 감소율</span><input id="dmgSpecialReduction" type="number" value="0" /></label>
                  </div>
                </section>

                <section class="dmg-card">
                  <h3>공격 피해량(이자벨) <span id="dmgAtk1Sum" class="dmg-badge">0% / 50%</span></h3>
                  <div class="dmg-rows">
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/눈사람.png" alt="" />눈사람 (20%)</span><input id="dmgA1Snowman" type="checkbox" class="dmg-switch" /></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/일루미.png" alt="" />일루미 (10%)</span><input id="dmgA1Illumi" type="checkbox" class="dmg-switch" /></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/특선(대미지).png" alt="" />대미지 (10%)</span><input id="dmgA1IsabelDmg" type="checkbox" class="dmg-switch" /></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/특선(대미지).png" alt="" />특선 대미지 (10%)</span><input id="dmgA1IsabelSpecial" type="checkbox" class="dmg-switch" /></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/전투.png" alt="" />전투 (10%)</span><input id="dmgA1IsabelBattle" type="checkbox" class="dmg-switch" /></label>
                    <label class="dmg-row"><span class="dmg-row-label">기타</span><input id="dmgA1Etc" type="number" value="0" /></label>
                  </div>
                </section>

                <section class="dmg-card">
                  <h3>공격 피해량(일반) <span id="dmgAtk2Sum" class="dmg-badge">0% / 30%</span></h3>
                  <div class="dmg-rows">
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/각비.png" alt="" />改-각성 (5%)</span><input id="dmgA2Awakening" type="checkbox" class="dmg-switch" /></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/클럽.png" alt="" />클럽 Type-P (5%)</span><input id="dmgA2ClubP" type="checkbox" class="dmg-switch" /></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/탐험공증.png" alt="" />탐험 공증 (5%)</span><input id="dmgA2Explore" type="checkbox" class="dmg-switch" /></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/기운.png" alt="" />TW 기운 (5%)</span><input id="dmgA2TwPower" type="checkbox" class="dmg-switch" /></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/괴햄.png" alt="" />괴력의 햄 (10%)</span><input id="dmgA2Ham" type="checkbox" class="dmg-switch" /></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/스페셜.png" alt="" />이벤트 (10%)</span><input id="dmgA2Event" type="checkbox" class="dmg-switch" /></label>
                    <label class="dmg-row"><span class="dmg-row-label">기타</span><input id="dmgA2Etc" type="number" value="0" /></label>
                  </div>
                </section>

                <section class="dmg-card">
                  <h3>공격 피해량(캐릭터) <span id="dmgAtk4Sum" class="dmg-badge">0% / 80%</span></h3>
                  <div class="dmg-rows">
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/칭호.png" alt="" />칭호 (20%)</span><input id="dmgAfTitle" type="checkbox" class="dmg-switch" /></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/피버.png" alt="" />피버 (10%)</span><input id="dmgAfFever" type="checkbox" class="dmg-switch" /></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/야성.png" alt="" />무기 어빌리티</span><select id="dmgAfWeapon"></select></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/야성.png" alt="" />손목 어빌리티</span><select id="dmgAfWrist"></select></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/야성.png" alt="" />손 어빌리티</span><select id="dmgAfHand"></select></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/안식.png" alt="" />루나리아 어빌리티</span><select id="dmgAfLunaria"></select></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/심화.png" alt="" />심화 룬</span><select id="dmgAfDeepRune"></select></label>
                    <label class="dmg-row"><span class="dmg-row-label">기타</span><input id="dmgAfEtc" type="number" value="0" /></label>
                  </div>
                </section>

                <div class="dmg-stack">
                <section class="dmg-card">
                  <h3>추가 정보</h3>
                  <div class="dmg-rows">
                    <label class="dmg-row"><span class="dmg-row-label">어빌 - 전설의 스킬 공격력</span><input id="dmgHelmet" type="checkbox" class="dmg-switch" /></label>
                    <label class="dmg-row"><span class="dmg-row-label">부가 - 물리/마법 피해 증폭</span><input id="dmgWeaponAmp" type="checkbox" class="dmg-switch" /></label>
                    <label class="dmg-row"><span class="dmg-row-label">콤보 보너스</span><input id="dmgCombo" type="checkbox" class="dmg-switch" /></label>
                  </div>
                </section>

                <section class="dmg-card">
                  <h3>시에나 <span id="dmgSienaSum" class="dmg-badge">0%</span></h3>
                  <div class="dmg-rows">
                    <label class="dmg-row"><span class="dmg-row-label">시에나 (%)</span><input id="dmgSiena" type="number" value="0" /></label>
                  </div>
                </section>
                </div>

                <div class="dmg-stack">
                <section class="dmg-card">
                  <h3>계열 공격력 <span id="dmgSeriesSum" class="dmg-badge">0%</span></h3>
                  <div class="dmg-rows">
                    <label class="dmg-row"><span class="dmg-row-label"><img id="dmgArtifactIcon" class="dmg-chk-icon" src="./equipment-images/이클립스의_참력.png" alt="" data-dynamic />아티팩트</span><select id="dmgSeriesArtifact"></select></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/손목부가.png" alt="" />손목 부가옵션</span><select id="dmgSeriesWrist"></select></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/렐릭어빌.png" alt="" />루나리아 부가옵션</span><select id="dmgSeriesLunaria"></select></label>
                  </div>
                </section>

                <section class="dmg-card">
                  <h3>추가 피해량 <span id="dmgAddDmgSum" class="dmg-badge">0%</span></h3>
                  <div class="dmg-rows">
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/저격연마.png" alt="" />저격 연마</span><select id="dmgAddSniper"></select></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/장비강화석.png" alt="" />장비 강화석 부가옵션</span><select id="dmgAddGem"></select></label>
                    <label class="dmg-row"><span class="dmg-row-label">기타</span><input id="dmgAddWeapon" type="number" value="0" /></label>
                  </div>
                </section>
                </div>

                <section class="dmg-card">
                  <h3>캐릭터 특성 <span id="dmgTraitName" class="dmg-badge">-</span></h3>
                  <div id="dmgTraitChecks" class="dmg-rows dmg-trait-checks"></div>
                  <div id="dmgTraitList" class="dmg-trait-list"></div>
                </section>

                <div class="dmg-stack">
                <section class="dmg-card">
                  <h3>치명타 배율 <span id="dmgCritSum" class="dmg-badge">0%</span></h3>
                  <div class="dmg-rows">
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/약점간파.png" alt="" />약점 간파 (40%)</span><input id="dmgWeakPoint" type="checkbox" class="dmg-switch" /></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/정의의심판.png" alt="" />정의의 심판</span><select id="dmgJudgement"></select></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/치배.png" alt="" />에타 - 치명타 배율</span><select id="dmgEtaCrit"></select></label>
                  </div>
                </section>

                <section class="dmg-card">
                  <h3>최종 대미지 <span id="dmgFinalSum" class="dmg-badge">0%</span></h3>
                  <div class="dmg-rows">
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/클럽공증.png" alt="" />클럽 공격력 증가 (5%)</span><input id="dmgClubFinal" type="checkbox" class="dmg-switch" /></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/코어.png" alt="" />코어 세트 (0~20)</span><input id="dmgCoreSet" type="number" value="0" /></label>
                    <label class="dmg-row"><span class="dmg-row-label"><img class="dmg-chk-icon" src="./images/최종.png" alt="" />에타 - 최종 대미지</span><select id="dmgEtaFinal"></select></label>
                  </div>
                </section>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>`;

export default function CalculatorView() {
  return <HtmlBlock html={markup} />;
}
