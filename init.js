const mongoose = require("mongoose");
const Post = require("./post.js");
const allPosts = [
  {
    profile: "https://randomuser.me/api/portraits/women/1.jpg",
    username: "aisha",
    location: "Hyderabad",
    postImg: "https://picsum.photos/id/1011/500/500",
    likes: 120,
    caption: "Beautiful day 🌸"
  },
  {
    profile: "https://randomuser.me/api/portraits/men/2.jpg",
    username: "rahul",
    location: "Mumbai",
    postImg: "https://picsum.photos/id/1015/500/500",
    likes: 98,
    caption: "City vibes 🏙️"
  },
  {
    profile: "https://randomuser.me/api/portraits/women/3.jpg",
    username: "sara",
    location: "Delhi",
    postImg: "https://picsum.photos/id/1025/500/500",
    likes: 210,
    caption: "Weekend ✨"
  },
  {
    profile: "https://randomuser.me/api/portraits/men/4.jpg",
    username: "arjun",
    location: "Bangalore",
    postImg: "https://picsum.photos/id/1035/500/500",
    likes: 150,
    caption: "Work mode 💻"
  },
  {
    profile: "https://randomuser.me/api/portraits/women/5.jpg",
    username: "neha",
    location: "Chennai",
    postImg: "https://picsum.photos/id/1041/500/500",
    likes: 175,
    caption: "Beach day 🌊"
  },
  {
    profile: "https://randomuser.me/api/portraits/men/6.jpg",
    username: "rohit",
    location: "Pune",
    postImg: "https://picsum.photos/id/1052/500/500",
    likes: 80,
    caption: "Chill time 😎"
  },
  {
    profile: "https://randomuser.me/api/portraits/women/7.jpg",
    username: "meera",
    location: "Kolkata",
    postImg: "https://picsum.photos/id/1062/500/500",
    likes: 132,
    caption: "Food love 🍕"
  },
  {
    profile: "https://randomuser.me/api/portraits/men/8.jpg",
    username: "aman",
    location: "Jaipur",
    postImg: "https://picsum.photos/id/1074/500/500",
    likes: 67,
    caption: "Travel diaries ✈️"
  },
  {
    profile: "https://randomuser.me/api/portraits/women/9.jpg",
    username: "riya",
    location: "Ahmedabad",
    postImg: "https://picsum.photos/id/1084/500/500",
    likes: 143,
    caption: "Golden hour 🌅"
  },
  {
    profile: "https://randomuser.me/api/portraits/men/10.jpg",
    username: "karan",
    location: "Goa",
    postImg: "https://picsum.photos/id/109/500/500",
    likes: 300,
    caption: "Vacation mode 🏖️"
  },
  {
  profile: "https://randomuser.me/api/portraits/women/1.jpg",
  username: "aisha",
  location: "Hyderabad",
  postImg: [
    "https://picsum.photos/id/1011/500/500",
    "https://picsum.photos/id/1012/500/500",
    "https://picsum.photos/id/1013/500/500"
  ],
  likes: 120,
  caption: "Swipe for more 🌸"
}
];

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/insta");
  console.log("connection successful");

  await Post.deleteMany({}); // optional (clears old data)
  await Post.insertMany(allPosts);

  console.log("All posts inserted");

  mongoose.connection.close(); // clean exit
}

main().catch((err) => console.log(err));