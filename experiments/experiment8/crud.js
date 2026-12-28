use('studentDB');
db.students.insertMany([{name:'Aman',age:21},{name:'Riya',age:19},{name:'Kunal',age:22},{name:'Neha',age:20},{name:'Arjun',age:23}]);
db.students.find({age:{$gt:20}});
db.students.updateOne({name:'Aman'},{$set:{age:22}});
db.students.deleteOne({name:'Arjun'});
