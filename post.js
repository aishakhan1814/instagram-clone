const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    profile: {
        type: String   // URL of profile image
    },
    username: {
        type: String,
        required: true
    },
    location: {
        type: String
    },
    postImg: [
  {
    type: String
  }
],
    likes: {
        type: Number,
        default: 0     // good practice
    },
    caption: {
        type: String
    }
});

const Post = mongoose.model("Post", postSchema);

module.exports = Post;