import HtmlBlock from "../HtmlBlock.jsx";

const markup = `<nav class="top-tabs" aria-label="상단 메뉴">
        <button class="tab-button is-active" type="button" data-main-tab="extra" aria-controls="extraView" aria-current="page">테일즈 정보</button>
        <button class="tab-button" type="button" data-main-tab="eta" aria-controls="etaView">에타 순위</button>
        <button class="tab-button" type="button" data-main-tab="equipment" aria-controls="equipmentView">아이템 정보</button>
        <button class="tab-button" type="button" data-main-tab="calculator" aria-controls="calculatorView">계산기</button>
        <button class="tab-button" type="button" data-main-tab="simulator" aria-controls="simulatorView">시뮬레이터</button>
      </nav>`;

export default function TopNavigation() {
  return <HtmlBlock html={markup} />;
}
