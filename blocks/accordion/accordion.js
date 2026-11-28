export default function decorate(block) {
  [...block.children].forEach((row) => {
    const [question, answer] = [...row.children];

    // Invalid row (missing cell or empty text): leave it visible, flag it
    if (!question?.textContent.trim() || !answer?.textContent.trim()) {
      row.classList.add('accordion-invalid');
      return;
    }

    const details = document.createElement('details');
    details.className = 'accordion-item';

    const summary = document.createElement('summary');
    summary.textContent = question.textContent.trim();

    const panel = document.createElement('div');
    panel.className = 'accordion-panel';
    panel.append(...answer.childNodes); // MOVE nodes → keeps <ol>, <a>, formatting

    details.append(summary, panel);
    row.replaceWith(details);
  });
}
