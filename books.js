    fetch('books.json')
      .then(response => response.json())
      .then(data => {
        const list = document.getElementById('book-list');

        data.books.forEach(book => {
          const li = document.createElement('li');

          // Create clickable link
          const link = document.createElement('a');
           link.href = `planner.html?title=${encodeURIComponent(book.title)}&pdf=${encodeURIComponent(book.pdf)}`;
           link.textContent = book.title;

          li.appendChild(link);
          list.appendChild(li);
        });
      })
      .catch(error => console.error('Error loading books:', error));