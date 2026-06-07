import express from "express";
import { v4 as uuidv4 } from "uuid";
import { fileURLToPath } from "url";
import path, { format } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;


function formatDate(dateString) {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString("en-US", options);
}

let posts = [
  {
    id: uuidv4(),
    title: "How I Improved My Productivity in College",
    category: "Productivity",
    excerpt: "A place where ideas breathe and words find their wings.",
    content:"College can become overwhelming when assignments, coding practice, and personal goals compete for attention. I started using a simple system: planning three important tasks every day, reducing distractions during study sessions, and tracking progress weekly. Consistency mattered more than motivation. Even on low-energy days, completing a small amount of work helped maintain momentum. After a few months, I noticed improvements in academic performance, coding skills, and overall discipline.",
    author: "Jayesh Gupta",
    date: formatDate(new Date().toISOString()),
    
  },
  {
    id: uuidv4(),
    title: "Thank You, 12th Man Army ❤️🏆",
    category: "Sports",
    excerpt: "A special message from RCB to our incredible fans after winning our second IPL trophy.",
    content:"Dear RCB Fans,\n This trophy belongs to every one of you. Your support, passion, and belief have driven us through every challenge and every victory.\n Winning our second IPL title is a proud moment for the entire RCB family. Thank you for standing with us, cheering for us, and believing in us.\n We celebrate this success together and look forward to creating even more memories with you.\n Ee Sala, Forever Ours! \n — RCB Team",
    author: "RCB Team",
    date: formatDate(new Date(Date.now() - 86400000).toISOString()),

  },
];
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));






app.get("/", (req, res) => {
  res.render("index.ejs", { posts, formatDate });
});


app.get("/new", (req, res) => {
  res.render("form.ejs", { post: null, action: "/posts", method: "POST" });
});


app.post("/posts", (req, res) => {
  const { title, category, excerpt, content, author } = req.body;
  const newPost = {
    id: uuidv4(),
    title: title.trim(),
    category: category.trim() || "Uncategorized",
    excerpt: excerpt.trim(),
    content: content.trim(),
    author: author.trim() || "Anonymous",
    date: new Date().toISOString(),
 
  };
  posts.unshift(newPost);
  res.redirect("/");
});


app.get("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  if (!post) return res.redirect("/");
  res.render("post.ejs", { post, formatDate });
});


app.get("/posts/:id/edit", (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  if (!post) return res.redirect("/");
  res.render("form.ejs", {
    post,
    action: `/posts/${post.id}?_method=PUT`,
    method: "POST",
  });
});




app.post("/posts/:id", (req, res) => {
  const { _method } = req.query;
  if (_method === "PUT") {
    const index = posts.findIndex((p) => p.id === req.params.id);
    if (index !== -1) {
      const { title, category, excerpt, content, author } = req.body;
      posts[index] = {
        ...posts[index],
        title: title.trim(),
        category: category.trim() || "Uncategorized",
        excerpt: excerpt.trim(),
        content: content.trim(),
        author: author.trim() || "Anonymous",
        
      };
    }
    return res.redirect(`/posts/${req.params.id}`);
  }
  if (_method === "DELETE") {
    posts = posts.filter((p) => p.id !== req.params.id);
    return res.redirect("/");
  }
  res.redirect("/");
});


































app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
}); 