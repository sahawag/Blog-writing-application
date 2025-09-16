const saveBtn = document.getElementById("saveBtn");
const blogList = document.getElementById("blogList");

let blogs = [];
let editIndex = -1;

saveBtn.addEventListener("click", () => {
  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const content = document.getElementById("content").value.trim();

  if (!title || !author || !content) {
    alert("Please fill all fields!");
    return;
  }

  const blog = {
    title,
    author,
    content,
    date: new Date().toLocaleString()
  };

  if (editIndex === -1) {
    blogs.push(blog);
  } else {
    blogs[editIndex] = blog;
    editIndex = -1;
    saveBtn.textContent = "Publish Blog";
  }

  displayBlogs();
  clearForm();
});

function displayBlogs() {
  blogList.innerHTML = "";
  blogs.forEach((blog, index) => {
    const blogDiv = document.createElement("div");
    blogDiv.classList.add("blog");

    blogDiv.innerHTML = `
      <h3>${blog.title}</h3>
      <small>By ${blog.author} | ${blog.date}</small>
      <p>${blog.content}</p>
      <div class="actions">
        <button onclick="editBlog(${index})">Edit</button>
        <button class="delete" onclick="deleteBlog(${index})">Delete</button>
      </div>
    `;

    blogList.appendChild(blogDiv);
  });
}

function clearForm() {
  document.getElementById("title").value = "";
  document.getElementById("author").value = "";
  document.getElementById("content").value = "";
}

function editBlog(index) {
  const blog = blogs[index];
  document.getElementById("title").value = blog.title;
  document.getElementById("author").value = blog.author;
  document.getElementById("content").value = blog.content;

  editIndex = index;
  saveBtn.textContent = "Update Blog";
}

function deleteBlog(index) {
  blogs.splice(index, 1);
  displayBlogs();
}
