fetch('https://dummyjson.com/posts')
  .then(res => res.json())
  .then(data => {
    const container = document.querySelector('.let');
    container.innerHTML = ''; 

    data.posts.forEach(post => {
      container.innerHTML += `
        <section class="card left-card" id="leftPostCard" onclick="loadPostDetail()">
             
            <h3 class="post-title">${post.title}</h3>
            <p class="post-snippet">${post.body}</p>
            <div class="post-footer">
                <small><i class="fa-solid fa-thumbs-up"></i> ${post.reactions.likes || post.reactions} Likes</small>
            </div>
        </section>
      `;
    });
  });