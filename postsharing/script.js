
// document.addEventListener('DOMContentLoaded', () => {
//   const form = document.getElementById('postForm');
//   const titleInput = document.getElementById('title');
//   const contentInput = document.getElementById('content');
//   const postsContainer = document.getElementById('postsContainer');
//   const toggleBtn = document.getElementById('togglePostsBtn');

//   let posts = JSON.parse(localStorage.getItem('posts')) || [];
//   let postsVisible = false;

//   function savePosts() {
//     localStorage.setItem('posts', JSON.stringify(posts));
//   }

//   function renderPosts() {
//     postsContainer.innerHTML = '';
//     posts.forEach(post => {
//       const postDiv = document.createElement('div');
//       postDiv.className = 'post';
//       postDiv.innerHTML = `
//         <h3>${post.title}</h3>
//         <p>${post.content}</p>
//         <hr />
//       `;
//       postsContainer.prepend(postDiv);
//     });
//   }

//   toggleBtn.addEventListener('click', () => {
//     postsVisible = !postsVisible;
//     postsContainer.style.display = postsVisible ? 'block' : 'none';
//     toggleBtn.textContent = postsVisible ? 'Hide Shared Posts' : 'Show Shared Posts';

//     if (postsVisible) {
//       renderPosts();
//     }
//   });

//   form.addEventListener('submit', (e) => {
//     e.preventDefault();
//     const title = titleInput.value.trim();
//     const content = contentInput.value.trim();

//     if (!title || !content) {
//       alert('Please fill in both fields.');
//       return;
//     }

//     posts.unshift({ title, content });
//     savePosts();
//     if (postsVisible) renderPosts();
//     form.reset();
//   });
// });
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('postForm');
  const titleInput = document.getElementById('title');
  const contentInput = document.getElementById('content');
  const postsContainer = document.getElementById('postsContainer');
  const toggleBtn = document.getElementById('togglePostsBtn');

  let postsVisible = false;
  let posts = [];

  // Toggle posts feed visibility
  toggleBtn.addEventListener('click', () => {
    postsVisible = !postsVisible;
    postsContainer.style.display = postsVisible ? 'block' : 'none';
    toggleBtn.textContent = postsVisible ? 'Hide Shared Posts' : 'Show Shared Posts';

    if (postsVisible) {
      renderPosts();
    }
  });

  // Render posts inside container
  function renderPosts() {
    postsContainer.innerHTML = '';
    posts.forEach(post => {
      const postDiv = document.createElement('div');
      postDiv.classList.add('post');

      postDiv.innerHTML = `
        <h3>${escapeHtml(post.title)}</h3>
        <p>${escapeHtml(post.content)}</p>
      `;

      postsContainer.appendChild(postDiv);
    });
  }

  // Basic escaping to prevent HTML injection
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Handle form submission
  form.addEventListener('submit', e => {
    e.preventDefault();

    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (!title || !content) {
      alert('Please fill in both fields.');
      return;
    }

    // Add new post to the front of the array
    posts.unshift({ title, content });

    // Reset form
    form.reset();

    // Auto-show posts and update UI
    if (!postsVisible) {
      postsVisible = true;
      postsContainer.style.display = 'block';
      toggleBtn.textContent = 'Hide Shared Posts';
    }

    renderPosts();
  });
});
