// Opened by the "Request approval" Sidekick plugin.
// Sidekick adds ?referrer=<page URL> because the plugin has "passReferrer": true.

const REPO = 'vasims-code/eds-week-lab';
const PREVIEW_ORIGIN = 'https://main--eds-week-lab--vasims-code.aem.page';

function getPagePath() {
  const referrer = new URLSearchParams(window.location.search).get('referrer');
  if (!referrer) return '';
  try {
    return new URL(referrer).pathname;
  } catch (error) {
    return '';
  }
}

function buildIssueUrl(path, note) {
  const body = [
    'Please review this page and approve it for publishing.',
    '',
    `Path: ${path}`,
    `Preview: ${PREVIEW_ORIGIN}${path}`,
    '',
    `Note: ${note || '-'}`,
    '',
    'To approve: add the label **approved**. A GitHub Action will publish the page.',
  ].join('\n');

  const params = new URLSearchParams({
    title: `Approval: ${path}`,
    body,
    labels: 'approval-request',
  });
  return `https://github.com/${REPO}/issues/new?${params.toString()}`;
}

const message = document.getElementById('approval-page');
const form = document.getElementById('approval-form');
const path = getPagePath();

if (!path) {
  message.textContent = 'No page found. Open this from the Request approval button in Sidekick.';
} else {
  message.textContent = `Page: ${path}`;
  form.hidden = false;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const note = document.getElementById('approval-note').value.trim();
    window.location.href = buildIssueUrl(path, note);
  });
}
