export default async function decorate(block) {
  // 1. Read the data URL the author linked inside the block
  const source = block.querySelector('a')?.getAttribute('href');
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  block.replaceChildren(status);

  if (!source) {
    status.textContent = 'Course list: no data link found.';
    return;
  }
  status.textContent = 'Loading courses…';
  block.setAttribute('aria-busy', 'true');

  try {
    // 2. Fetch the sheet JSON
    const resp = await fetch(source);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const json = await resp.json();
    const rows = Array.isArray(json.data) ? json.data : [];

    // 3. Empty data → a clear message, not an empty box
    if (rows.length === 0) {
      status.textContent = 'No courses available yet.';
      return;
    }

    // 4. Build the list. textContent (not innerHTML) so data can't inject HTML
    const ul = document.createElement('ul');
    rows
      .filter((row) => row.title && row.path)
      .forEach((row) => {
        const li = document.createElement('li');
        const link = document.createElement('a');
        link.href = row.path;
        link.textContent = row.title;
        const text = document.createElement('p');
        text.textContent = row.description || '';
        li.append(link, text);
        ul.append(li);
      });
    status.replaceWith(ul);
  } catch (error) {
    // 5. Failure → a readable message; error detail kept for debugging
    status.textContent = 'Courses could not be loaded. Please try again later.';
    status.dataset.error = error.message;
  } finally {
    block.removeAttribute('aria-busy');
  }
}
