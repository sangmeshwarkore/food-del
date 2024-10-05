import mongoose from "mongoose";

export const  connectDB = async () =>{

    await mongoose.connect('mongodb+srv://sangmeshwarkore2003:sangmeshwarkore2003@cluster0.nfozz.mongodb.net/food-del').then(()=>console.log("DB Connected"));
   
} 


// add your mongoDB connection string above.
// Do not use '@' symbol in your databse user's password else it will show an error.