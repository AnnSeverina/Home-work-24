const root = document.querySelector('#root');
const books = [
  {
    id: 1,
    title: 'JavaScript для початківців',
    author: 'Іван Петренко',
    year: 2021,
    description:
      'Книга знайомить з основами JavaScript та пояснює ключові поняття простою мовою.',
  },

  {
    id: 2,
    title: 'Сучасний JavaScript',
    author: 'Олена Коваль',
    year: 2020,
    description:
      'Посібник з сучасних можливостей JavaScript та прикладів їх використання.',
  },

  {
    id: 3,
    title: 'Веб-розробка з нуля',
    author: 'Андрій Мельник',
    year: 2019,
    description:
      'Книга про створення веб-застосунків з використанням HTML, CSS та JavaScript.',
  },
];

const h1 = document.createElement('h1');
h1.textContent = 'Список книг';

root.append(h1);

const layout = document.createElement('div');
const bookList = document.createElement('div');
const bookDetails = document.createElement('div');

layout.classList.add('layout');
bookList.classList.add('book-list');
bookDetails.classList.add('book-details');

layout.append(bookList, bookDetails);
root.append(layout);

const booksItems = document.createElement('ul');
booksItems.classList.add('books');
bookList.append(booksItems);

const markup = books
  .map(
    ({ title }) =>
      `<li><span>${title}</span><button type="button">View Details</button></li>`
  )
  .join('');

booksItems.insertAdjacentHTML('afterbegin', markup);
