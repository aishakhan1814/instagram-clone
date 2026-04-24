const express = require("express");
const app = express();
const port = 8080;

const path = require("path");
const Post = require("./post.js");
const methodOverride = require("method-override");
const mongoose = require("mongoose");

// ================== CONFIG ==================
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Middleware
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// ================== DATABASE ==================
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/insta');
}

main()
    .then(() => {
        console.log("database connected");
    })
    .catch((err) => {
        console.log("DB connection error:", err);
    });

// ================== ROUTES ==================

// Home route
app.get("/", (req, res) => {
    res.send("server working....");
});

// View all posts
app.get("/posts", async (req, res) => {
    try {
        const posts = await Post.find();
        res.render("index", { posts });
    } catch (err) {
        console.log(err);
        res.status(500).send("Error fetching posts");
    }
});

// New post form
app.get("/posts/new", (req, res) => {
    res.render("new");
});

// Create new post
app.post("/posts", async (req, res) => {
    try {
        let { profile, username, location, postImg, likes, caption } = req.body;

        // Ensure postImg is array
        if (!Array.isArray(postImg)) {
            postImg = [postImg];
        }

        // Remove empty values
        postImg = postImg.filter(img => img.trim() !== "");

        let newPost = new Post({
            profile,
            username,
            location,
            postImg,
            likes,
            caption
        });

        await newPost.save();
        console.log("newPost is saved....");

        res.redirect("/posts");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error creating post");
    }
});

// Edit post form
app.get("/posts/:id/edit", async (req, res) => {
    try {
        let { id } = req.params;
        let post = await Post.findById(id);

        if (!post) {
            return res.status(404).send("Post not found");
        }

        res.render("edit", { post });
    } catch (err) {
        console.log(err);
        res.status(500).send("Error loading edit page");
    }
});

// Update post
app.put("/posts/:id", async (req, res) => {
    try {
        let { id } = req.params;
        let { caption: newCaption, profile: newProfile } = req.body;

        let updatedPost = await Post.findByIdAndUpdate(
            id,
            {
                caption: newCaption,
                profile: newProfile
            },
            { runValidators: true, new: true }
        );

        console.log(updatedPost);
        res.redirect("/posts");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error updating post");
    }
});

// Delete post
app.delete("/posts/:id", async (req, res) => {
    try {
        let { id } = req.params;

        let deletedPost = await Post.findByIdAndDelete(id);
        console.log(deletedPost);

        res.redirect("/posts");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error deleting post");
    }
});

// ================== SERVER ==================
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});