const express = require("express");
//const { use } = require("react");
const app = express();
const jwt = require("jsonwebtoken")
const JWT_SECRET = "vaibhavocasionallylovealooandalltimefavouritsisbhindi"


app.use(express.json());


const users = []

// It should return random long string
/*
function generateToken() {
    let options = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r',
        's', 't', 'u', 'v', 'w', 'x', 'y', 'z', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'
    ]

    let token = ''
    
    for(let i=0; i<32; i++) {
        token += options[Math.floor(Math.random() * options.length)];
    }
    return token;
}
*/


app.post("/signup", function(req, res) {
    // input validation
    const username = req.body.username;
    const password = req.body.password;

    users.push({
        username: username,
        password: password
    });

    res.json({
        "msg": "You are sign Up"
    });

    console.log(users)
})


app.post("/signin", function(req, res) {
    const username = req.body.username;
    const password = req.body.password;

    let foundUser = null;

    
    for(let i = 0; i<users.length; i++) {
        if(users[i].username == username && users[i].password == password) {
            foundUser = users[i]
        }
    }
            

    /*
    const foundUser = users.find(function(u) {
        if(u.username == username && u.password == password) {
            return true;
        } else{
            return false;
        }
    })
    */

    if(foundUser) {
        const token = jwt.sign({
            username: username 
        }, JWT_SECRET); // generateToken(); // Now we want to convert username to JWT 
        // foundUser.token = token;
        res.json({
            token: token
        })
    } else{
        res.status(404).send({
            message: "Invalid Username Or Password"
        })
    }

    console.log(users)
})


app.get("/me", function(req, res) {
    const token = req.headers.token;
    const decodedInformation = jwt.verify(token, JWT_SECRET);
    const username = decodedInformation.username;


    let foundUser = null;

    for (let i =0; i< users.length; i++){
        if(users[i].username == username) {
            foundUser = users[i];
        }
    }

    if(foundUser) {
        res.json({
            username: foundUser.username,
            password: foundUser.password
        })
    }else{
        res.status(404).send({
            msg: "Invalid Token"
        })
    }
})


app.listen(3000);