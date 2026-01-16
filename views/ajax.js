	var http=false;//script should where it have to load
	http=new XMLHttpRequest();
	function func(path,id){
		var obj=document.getElementById(id);
		http.open('get',path);
		http.onreadystatechange=function(){
		if(http.readyState==4 && http.status==200){
		obj.innerHTML=http.responseText;
		}
		}
		window.history.pushState('any','page_title',path);
		http.send();
		}
	function login(path,id){
		var obj=document.getElementById(id);
		var email=document.getElementById('email').value;
		var password=document.getElementById('pass').value;
		if(email.length==0){
			document.getElementById('alert').innerHTML="email is required";
		}
		else if(email.length!=0){
		http.open('get',path+'?eml='+email+'&pass='+password);
		http.onreadystatechange=function(){
		if(http.readyState==4 && http.status==200){
		obj.innerHTML=http.responseText;
		}
		}
		window.history.pushState('any','page_title',path+'?eml='+email+'&pass='+password);
		http.send();
		}
	}
	function chat(path,id){
		var obj=document.getElementById(id);
		var msg=document.getElementById('msg').value;
		if(msg.length==0){
			document.getElementById('alert').innerHTML="message is required";
		}
		else if((msg.length!=0)){
			http.open('get',path+msg,true);
			http.onreadystatechange=function(){
			if(http.readyState==4 && http.status==200){
				obj.innerHTML=http.responseText;
			}
			}
		window.history.pushState('any','page_title',path);
		http.send(null);
		}
	}
	