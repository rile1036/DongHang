import HtmlBlock from "../HtmlBlock.jsx";

const markup = `<template id="emptyTemplate">
      <div class="empty-state">
        <strong>검색 결과가 없습니다</strong>
        <span>조건을 조금 넓혀보세요.</span>
      </div>
    </template>`;

export default function EmptyTemplate() {
  return <HtmlBlock html={markup} />;
}
