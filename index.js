//#Assignment2:
// //required core module:
// const path = require("node:path");
// const fs = require("node:fs");
// const {EventEmitter}=require("node:events");
// const event =new EventEmitter();
// const zlib = require("node:zlib");
// //(1):
// function CurrentPath(){
//     return {File:__filename,Dir:__dirname};
// };
// console.log(CurrentPath());
// //--------------------------------------------------------------------
// //(2):
// function FilePath(SourcePath){
//     return path.basename(SourcePath);
// };
// console.log(FilePath('/user/files/report.pdf'));
// //--------------------------------------------------------------------
// //(3):
// function BuildPath(SourcePath){
//     return path.format(SourcePath)
// };
// console.log(BuildPath({dir:"/folder", name:"app", ext:".js"}));
// //--------------------------------------------------------------------
// //(4):
// function FileExtension(SourcePath){
//    return path.extname(SourcePath);
// };
// console.log(FileExtension("/docs/readme.md"));
// //--------------------------------------------------------------------
// //(5):
// function Parse(SourcePath){
//    const extract= path.parse(SourcePath);
//    return{
//     Name:extract.name,
//     Ext:extract.ext
//    };
// };
// console.log(Parse('/home/app/main.js'));
// //--------------------------------------------------------------------
// //(6):
// function IsAbsolute(SourcePath){
//     return path.isAbsolute(SourcePath);
// };
// console.log(IsAbsolute('/home/user/file.txt'));
// //--------------------------------------------------------------------
// //(7):
// function Join(...SourcePath){
//     return path.join(...SourcePath);
// };
// console.log(Join("src","components","App.js"));
// //--------------------------------------------------------------------
// //(8):
// function AbsolutePath(SourcePath){
//     return path.resolve(SourcePath);
// };
// console.log(AbsolutePath('./index.js'));
// //--------------------------------------------------------------------
// //(9):
// function TwoPaths(FirstPath,SecondPath){
//     return path.join(FirstPath,SecondPath);
// }
// console.log(TwoPaths('/folder1','folder2/file.txt'));
// //--------------------------------------------------------------------
// //(10):

// function DeletesFile(SourcePath){
//     fs.unlink(SourcePath,(err)=>{
//         err?console.log({err}):console.log("The file.txt is deleted");
//     })
// };
// DeletesFile('file.txt');
// //--------------------------------------------------------------------
// //(11):
// function MakeFolder(paths){
//     try {
//         fs.mkdirSync(paths);
//         console.log("Success");
//     } catch (error) {
//         console.log({error});
//     }
// };
// MakeFolder('mohamed');
// //--------------------------------------------------------------------
// //(12):
// function Start(){
// event.on("start",()=>{
//      console.log(" Welcome event triggered!");
//     })
// event.emit("start");
// }
// Start();
// //--------------------------------------------------------------------
// //(13):
// function LogIn(){

//     event.on("login",(username)=>{
//         console.log(`User logged in:${username}`);
//     });
//     event.emit("login","Ahmed");
// }
// LogIn();
// //--------------------------------------------------------------------
// //(14):
// function ReadFile(paths){
//     try {
//         const data=fs.readFileSync(paths,'utf-8');
//         console.log({data});
        
//     } catch (error) {
//         console.log({error});
//     }
// }
// ReadFile("./notes.txt");
// //-------------------------------------------------------------------
// //(15):
// function WriteFile(paths,content){
//    fs.writeFile(paths,content,(err)=>{
//     err?console.log({err}):console.log("Done");
//    })
// }
// WriteFile("./async.txt","Async save");
// //--------------------------------------------------------------------
// //(16):
// function IsExists(paths){
//   console.log(fs.existsSync(paths));
// }
// IsExists("./mohamed");
// //--------------------------------------------------------------------
// //(17):
// const os=require("node:os");

// function GetfromDevice(){
//     return{
//        Platform:os.platform(),
//        Arch:os.arch()

//     }
// }
// console.log(GetfromDevice());
// //-------------------------------------------------------------------
// //(18):
// function ReadStrem(paths){
//   const ReadableStream= fs.createReadStream(paths,{
//     encoding:'utf-8'
//    })
//  ReadableStream.on("open",()=>{
//     console.log("open")
// });
// ReadableStream.on("ready",()=>{
//     console.log("Ready")
// });
// ReadableStream.on("data",(data)=>{
//     console.log(data)
// });
// ReadableStream.on("error",(err)=>{
//     console.log({err})
// });
// ReadableStream.on("end",()=>{
//     console.log("end")
// });
// ReadableStream.on("close",()=>{
//     console.log("close")
// });
// };
// ReadStrem("./big.txt");
// //--------------------------------------------------------------------
// //(19):
// function ReadAndWrite(SourcePath1,SourcePath2){
//     const ReadableStream=fs.createReadStream(SourcePath1,{
//         encoding:'utf-8'
//     });
//     const WritableStream=fs.createWriteStream(SourcePath2);
//     ReadableStream.on("data",(chunk)=>{
//     console.log({chunk});
//     WritableStream.write(chunk)
//     });
//     ReadableStream.on("end",()=>{
//         WritableStream.end();
//     })
// }
// ReadAndWrite("./source.txt","./dest.txt");
// //-------------------------------------------------------------------
// //(20):
// function Pipeline(SourcePath1,SourcePath2){
//     const ReadableStream=fs.createReadStream(SourcePath1);
//     const WritableStream=fs.createWriteStream(SourcePath2);
    
//     ReadableStream.pipe(zlib.createGzip()).pipe(WritableStream);
// }
// Pipeline("./data.txt","./data.txt.gz");
// //#-----------------------------------------------------------------
