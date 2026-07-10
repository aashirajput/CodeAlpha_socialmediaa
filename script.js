async function createPost(){

const username=document.getElementById("username").value;

const content=document.getElementById("content").value;

await fetch("/createPost",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
username,
content
})

});

document.getElementById("content").value="";

loadPosts();

}

async function loadPosts(){

const response=await fetch("/posts");

const posts=await response.json();

let output="";

posts.reverse().forEach(post=>{

output+=`
<div class="post">

<h3>${post.username}</h3>

<p>${post.content}</p>

<button onclick="deletePost('${post._id}')">Delete</button>

<hr>

</div>
`;


});

document.getElementById("posts").innerHTML=output;

}

loadPosts();
async function deletePost(id){

await fetch("/deletePost/"+id,{
method:"DELETE"
});

loadPosts();

}
function logout(){

window.location.href="login.html";

}
