import mongoose from "mongoose";

export const connectDB = async () => {

    await mongoose.connect('mongodb+srv://gaurkhederonak:dEvRonAkG@cluster0.c82brdt.mongodb.net/FoodieBite?appName=Cluster0').then(()=>console.log("DB Connected"));
    
}