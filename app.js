const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

async function checkAuth(user) {
    const response = await axios.post("http://localhost:8181/v1/data/auth", {
        input: { user }
    });
    return response.data.result;
}

app.get("/",(req,res) =>{
    res.send("API is Running");
});

app.post("/secure",async(req,res) =>{
    try{
        const user = req.body.user;

        const allowed = await checkAccess(user);

        if(allowed){
            return res.json({message:"Access granted"})
        }else{
            return res.status(403).json({message:"Access denied"});
        }
    }catch(err){
        return res.status(500).json({error: err.message});
    }
});

app.listen(3000, () => {
    console.log("server is running on port 3000");
});