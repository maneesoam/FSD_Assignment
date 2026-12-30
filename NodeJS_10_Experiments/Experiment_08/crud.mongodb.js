use("studentDB");
db.students.insertMany([
  {rollNo:101,name:"Asha",age:21,course:"CSE"},
  {rollNo:102,name:"Ravi",age:19,course:"CSE"},
  {rollNo:103,name:"Neha",age:22,course:"AIML"},
  {rollNo:104,name:"Arjun",age:20,course:"DS"},
  {rollNo:105,name:"Meera",age:23,course:"CSE"}
]);
print("Students older than 20:");
printjson(db.students.find({age:{$gt:20}}).toArray());
db.students.updateOne({rollNo:101},{$set:{age:22}});
db.students.deleteOne({rollNo:102});
print("Remaining students:");
printjson(db.students.find().toArray());
