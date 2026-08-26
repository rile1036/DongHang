import HtmlBlock from "../HtmlBlock.jsx";

const markup = `<div id="rateModal" class="modal" hidden>
      <div class="modal-backdrop" data-rate-close></div>
      <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="rateModalTitle">
        <div class="modal-head">
          <h2 id="rateModalTitle"></h2>
          <button class="modal-close" type="button" data-rate-close aria-label="닫기">✕</button>
        </div>
        <p id="rateModalNote" class="modal-note"></p>
        <div id="rateModalBody" class="modal-body"></div>
      </div>
    </div>`;

export default function RateModal() {
  return <HtmlBlock html={markup} />;
}
