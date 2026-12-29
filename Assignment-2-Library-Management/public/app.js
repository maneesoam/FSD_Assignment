const api = '/api/books';
const form = document.getElementById('bookForm');
const notice = document.getElementById('notice');
const fields = ['title', 'author', 'category', 'year'];

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  return data;
}

function resetForm() {
  form.reset();
  document.getElementById('bookId').value = '';
  document.getElementById('formTitle').textContent = 'Add a book';
  document.getElementById('saveBtn').textContent = 'Add book';
}

async function loadBooks() {
  try {
    const books = await request(api);
    document.getElementById('bookCount').textContent = `${books.length} book${books.length === 1 ? '' : 's'}`;
    const root = document.getElementById('books');
    root.replaceChildren();
    if (!books.length) {
      root.innerHTML = '<p class="empty">No books yet. Add your first book above.</p>';
      return;
    }
    books.forEach(book => {
      const card = document.createElement('article');
      card.className = 'book-card';
      const title = document.createElement('h3'); title.textContent = book.title;
      const author = document.createElement('p'); author.textContent = `By ${book.author}`;
      const meta = document.createElement('p'); meta.textContent = `${book.category} · ${book.year}`;
      const actions = document.createElement('div'); actions.className = 'actions';
      const edit = document.createElement('button'); edit.textContent = 'Edit';
      edit.addEventListener('click', () => {
        document.getElementById('bookId').value = book.id;
        fields.forEach(field => document.getElementById(field).value = book[field]);
        document.getElementById('formTitle').textContent = 'Update book';
        document.getElementById('saveBtn').textContent = 'Save changes';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      const del = document.createElement('button'); del.textContent = 'Delete'; del.className = 'danger';
      del.addEventListener('click', async () => {
        if (!confirm(`Delete "${book.title}"?`)) return;
        try { await request(`${api}/${book.id}`, { method: 'DELETE' }); notice.textContent = 'Book deleted.'; await loadBooks(); }
        catch (error) { notice.textContent = error.message; }
      });
      actions.append(edit, del); card.append(title, author, meta, actions); root.append(card);
    });
  } catch (error) { notice.textContent = error.message; }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const id = document.getElementById('bookId').value;
  const payload = Object.fromEntries(fields.map(field => [field, field === 'year' ? Number(document.getElementById(field).value) : document.getElementById(field).value.trim()]));
  try {
    await request(id ? `${api}/${id}` : api, { method: id ? 'PUT' : 'POST', body: JSON.stringify(payload) });
    notice.textContent = id ? 'Book updated successfully.' : 'Book added successfully.';
    resetForm(); await loadBooks();
  } catch (error) { notice.textContent = error.message; }
});
document.getElementById('resetBtn').addEventListener('click', resetForm);
loadBooks();
