
    const express = require("express");
    const cors = require("cors");
    const app = express();

    app.use(cors());
    app.use(express.json());


    const User={
        username:"babu",
        password:"123"   
    };

    app.use(express.urlencoded({extended:true}));

    app.post("/login", (req, res) => {

        
        const {username, password} = req.body;
        
        if(username == User.username && password == User.password){
            res.json({success:true});
        }else{
            res.status(401).json({success:false});
        }
    });
        

         app.listen(3000, () => {
          console.log("server is running");
  });