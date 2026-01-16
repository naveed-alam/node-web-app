var express = require('express');
var mysql = require('mysql');
var session=require('express-session');
var bodyParser = require('body-parser');
var multer=require('multer');
var fs=require('fs');
 var app = express();
 app.use(bodyParser.json());
app.use(express.static('./'));
app.use(require('body-parser')());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(session({secret:'anytextiogoi'}));
app.set('view engine','jade');
var connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'practice'
});
//form file
app.get('/form', function (req, res) {
	var toId=req.query.data;
	connection.query('select * from account',function(err,rec){//for all members
		if(err) throw err
		
	connection.query("SELECT * FROM chat inner join account on chat.from_id=account.id where from_id='"+req.session.idd+"' AND to_id='"+toId+"' OR from_id='"+toId+"' AND to_id='"+req.session.idd+"'", function(err, results) {
		 if (err) throw err;
		res.render('form',{page_title:"chatting",data:results,length1:results.length,id:req.session.idd,name:req.session.name,allMem:rec,length2:rec.length,to_id:toId});
 });
	});
});
app.get('/chat',function(req,res){//entry to chat table 
	var toId=req.query.data;
		var data={
			from_id:req.session.idd,
			to_id:toId,
			message:req.query.msg
		};
		console.log('message'+req.query.msg+'id'+req.session.idd+'id'+req.query.data);
		connection.query('insert into chat set ?',data);
		res.redirect('/form?data='+toId);
})
app.get('/', function (req, res) { 
if(req.session.idd)
	res.render('index',{id:req.session.idd,name:req.session.name});
else
	res.render('index');
    });
 
app.get('/account', function (req, res) { 
 res.render('account',{page_title:"create account"}); 
    });

 app.post('/accountsubmit',function(req,res){
	 console.log('name is ',req.body.name);
	 var name=req.body.name;
	 var fname=req.body.fname;
	 var email=req.body.email;
	 var password=req.body.password;
	 var dob=req.body.dob;
	 var address=req.body.address;
	 var mob=req.body.address;
	 var submit={
		 name:name,
		 fname:fname,
		 email:email,
		 password:password,
		 address:address,
		 dob:dob,
		 mob:mob
	 }	 
	 connection.query('insert into account set ?',submit)
	connection.query('select * from account order by id desc limit 1',function(err,result){
		if(err) throw err
		req.session.idd=result[0].id;
		req.session.name=result[0].name;
		res.redirect("profile");
	});
	 
	//res.sendfile(__dirname+"/index.html"); 
 });

 app.get('/profile',function(req,res){// for other than sessioned users
	var id;
	if(req.query.data)
		id=req.query.data;
	else
		id=req.session.idd;
	 connection.query("select * from account where id='"+id+"'",function(err,result){
			if(err) throw err
			res.render('profile',{data:result,name:req.session.name,id:req.session.idd});
		});
 });
 app.get('/allusers',function(req,res){
	 connection.query('select * from account',function(err,rec){
		 if(err) throw err
		 res.render('allusers',{data:rec,length:rec.length,name:req.session.name,id:req.session.idd});
	 });
 });
 
 app.post('/uploadPic',function(req,res){
 var rand=Math.random();
 var photo='picture'+rand+'.jpg';
 req.session.photo=photo;
 var storage =   multer.diskStorage({
  destination: function (req, file, callback) {
    callback(null, './upload');
  },
  filename: function (req, file, callback) {
	 // var photo=file.fieldname+Math.random();
    callback(null,photo);
  }
});
var upload = multer({ storage : storage }).array('photo',1);

    upload(req,res,function(err) {
       // console.log(req.body);
      // console.log(req.files);
        if(err)
            return res.end("Error uploading file.");
		else{
			var id=req.query.id;
			connection.query('UPDATE account SET photo= ? WHERE id= ?',[photo,id]);
		}
    });
	res.redirect('/profile');
});
 
 app.get('/login',function(req,res){
	 res.render('login');
 });
 app.get('/signin',function(req,res){
	 console.log('email'+req.query.eml);
	 console.log('password'+req.query.pass);
	connection.query("select * from account where email='"+req.query.eml+"' and password='"+req.query.pass+"'",function(err,result){
		if(result.length==0)
			res.render('login',{alert:"invalid information"});
		else{
			req.session.name=result[0].name;
			req.session.idd=result[0].id;
			res.redirect('profile');//if out side of ftn then no creation of session
			
		}
		});
	 
 });
 app.get('/logout',function(req,res){
	 req.session.destroy();
	 res.redirect('/');
 });
 
 
var server = app.listen(3000, function () {
  var host = server.address().address 
 var port = server.address().port
  console.log("Example app listening at http://%s:%s", host, port);
});
