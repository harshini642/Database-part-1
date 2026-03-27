const sqlite3=require('sqlite3')
const db=new sqlite3.Database('db.sqlite',(err)=>{
    if (err){
        console.error(err.message)
    }
    console.log("Database successfully connected")
})
db.run(
    `
    CREATE TABLE USERS (id INTEGER,name Text,email Text) 
    `
);   
