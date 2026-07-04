const express = require('express');
const router = express.Router();
console.log(router);
router.get('/login',(req,res)=>{
    res.send('Login Page');
});

router.get('/about',(req,res)=>{
    res.send('About Page');
});

router.post('/login',express.json(),(req,res)=>{
    console.log(req.body);
    res.send('login submitted');

});

module.exports = router;