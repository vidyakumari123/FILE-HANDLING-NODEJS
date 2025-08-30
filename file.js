 const { Console } = require("console")
const fs = require("fs")
const os = require("os")
 console.log(os.cpus().length)
//sync call.....blockin
//  fs.writeFileSync('./test.txt','hey there')


//async...non blocking
// fs.writeFile("./test.txt","hey there me",(err)=>{})

//    const result = fs.readFileSync("./contacts.txt","utf-8")
//    console.log(result)


// fs.readFile("./contacts.txt","utf-8",(err,result)=>{
//     if(err){
//         console.log("error",err)
//     }else{
//         console.log(result)
//     }
// })


// 6