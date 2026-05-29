const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://jiyarajput268_db_user:jiya8803@cluster0.3trir04.mongodb.net/?appName=Cluster0")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

module.exports = mongoose;