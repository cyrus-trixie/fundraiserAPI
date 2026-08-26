import express from 'express';
import cors from "cors";
const app = express();
const PORT =4560

app.use(express.json());
app.use(cors());

app.post('/api/fundraisers',(req,res)=>{
    const{title,description,goal,category}=req.body;
    if(!title){
 return res.status(400).json({error:"Title is required"});
    }
    if(!description){
 return res.status(400).json({error:"Description is required"});
    }
    if(!goal){
 return res.status(400).json({error:"Goal is required"});
    }
    if(!category){
 return res.status(400).json({error:"Category is required"});
    }
     const fundraiser = { title, description, goal, category };
 res.status(200).json({message:"Fundraiser created successfully", fundraiser});
})



app.listen(PORT,(err)=>{
    if(err){
        console.log(err);
    }
    console.log(`Server is running on port ${PORT}`);
})