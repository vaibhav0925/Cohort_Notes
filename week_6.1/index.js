const express = require("express");
const app = express();
const JWT = require("jsonwebtoken");
const JWT_Secret = "vaibhavocaisionallyloveallowbutalltimefavioritisbhindi"
const cors = require("cors")

const users = []

app.use(express.json())


app.use(cors({}));


function logger(req, res, next) {
    console.log(req.method +"  Type Of Request Method")
    next();
}

app.get("/", function(req, res) {
    res.sendFile(__dirname + "/Public/index.html");
});

app.post("/signup", logger, function(req, res) {
    const username = req.body.username;
    const password = req.body.password;

    users.push({
        username: username,
        password: password
    })

    res.status(200).send({
        message: "You are signed up"
    })
});


app.post("/signin", logger, function(req, res) {
    const username = req.body.username;
    const password = req.body.password;

    const user = users.find(user => user.username == username && user.password == password)

    if(user) {
        const token = JWT.sign({
            username: user.username,
            password: user.password
        }, JWT_Secret);
        res.header("token", token);
        res.header("random", "Vaibhav");
        res.json({
            token: token
        })
    } else {
        res.status(404).send({
          msg: "Invalid username or password"  
        })
    }
});


function auth(req, res, next) {
    const token = req.headers.token;
    const userDetail = JWT.verify(token, JWT_Secret);

    if (userDetail.username && userDetail.password) {
        req.username = userDetail.username;
        req.password = userDetail.password;
        next()
    } else {
        res.status(404).send({
            msg: "You are not logged In"
        })
    }
};

app.get("/me", logger, auth, function(req, res) {

    /*
    const token = req.headers.token;
    const userDetail = JWT.verify(token, JWT_Secret);

    const username = userDetail.username
    const password = userDetail.password
    */
   
    const user = users.find(user => user.username == req.username && user.password == req.password)
    

    if (user) {
        res.status(200).send({
            username: user.username,
            password: user.password
        })
    } else{
        res.status(404).send({
            msg: 'Invalid Token'
        })
    }
});



app.listen(3000);