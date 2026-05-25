async function loadBlogPost(){
    const response = await fetch("./blog.json")

    const posts = await response.json();

    //post.html?post=1

    const params = new URLSearchParams(window.location.search);
    const postIndex = params.get("post") || 0;
    const selectedPost = posts[postIndex];

    document.querySelector("#blog-post").innerHTML = `

        <img src="./img/${selectedPost.image}" />
        <h2>${selectedPost.title}</h2>
        <div>${selectedPost.post}</div>
    
    
    
    `;


}

loadBlogPost();