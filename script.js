// Smooth scrolling for nav links
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});

// Contact form
document.getElementById("contact-form").addEventListener("submit", function(event) {
  event.preventDefault();
  document.getElementById("success-message").style.display = "block";
  this.reset();
});

// Dynamically load blog posts
fetch('posts.json')
  .then(response => response.json())
  .then(posts => {
    const container = document.querySelector('.blog-cards');
    container.innerHTML = ''; // Clear existing cards
    posts.forEach(post => {
      const card = document.createElement('div');
      card.className = 'blog-card';
      card.innerHTML = `
        <img src="${post.image}" alt="${post.title}">
        <h3>${post.title}</h3>
        <p>${post.description}</p>
        <a class="read-more" href="${post.link}">Read More</a>
      `;
      container.appendChild(card);
    });
  })
  .catch(err => console.error('Error loading blog posts:', err));