const dotenv=require("dotenv").config();
const express=require('express');
const cors=require("cors");
const mongoose=require("mongoose");
const bodyParser = require("body-parser");
const http=require("http");
const {Server}=require("socket.io");
const mainRouter=require("./routes/main.router");
const yargs=require("yargs/yargs");
const {hideBin}=require("yargs/helpers");

const { initRepo }=require("./controllers/init");
const {addRepo}=require("./controllers/add");
const {commitRepo}=require("./controllers/commit");
const {pullRepo}=require("./controllers/pull");
const {pushRepo}=require("./controllers/push");
const {revertRepo}=require("./controllers/revert");
const { describe } = require("yargs");



// dotenv.config();

yargs(hideBin(process.argv))
.command("start","Starts a new server",{},startServer)
.command("init","Initialised a new repository",{},initRepo,)
.command("add <file>","Add a file to the repository",
    (yargs)=>{
        yargs.positional("file",{
            describe:"File to be addded to the staging area",
            type:"string",
        });
    },(argv)=>{
        addRepo(argv.file);
    })
.command("commit <message>","Commit the staged files",
    (yargs)=>{
        yargs.positional("message",{
            describe:"Commit message",
            type:"string",
        });
    },(argv)=>{
        commitRepo(argv.message);
    })
.command("pull","Pull the changes from main",{},pullRepo)
.command("push","Push the changes to the repository",{},pushRepo)
.command("revert <commitID>","Revert the changes to the repository",
    (yargs)=>{
        yargs.positional("commitID",{
            describe:"Commit ID to revert to",
            type:"string",
        });
    },(argv)=>{
        revertRepo(argv.commitID);
    })
.demandCommand(1,"you need atleast one command")
.help()
.argv;

function startServer(){
    const app=express();
    const port=process.env.PORT ||3000;

    app.use(bodyParser.json());
    app.use(express.json());

    const mongoURI=process.env.MONGODB_URI;

    mongoose.connect(mongoURI).then(()=>{
        console.log("mongodb connected");
    }).catch((err)=>{
        console.error("unable to connect: ",err);
    });

    app.use(cors({origin:"*"}));
    app.use("/",mainRouter);
    

    const user="test";
    const httpServer=http.createServer(app);
    const io=new Server(httpServer,{
        cors:{
            origin:"*",
            methods:["GET","POST"],
        },
    });

    io.on("connection",(socket)=>{
        socket.on("joinRoom",(userID)=>{
            // user=userID;
            console.log("====");
            console.log("user");
            console.log("====");
            socket.join(userID);
        });
    });
    const db=mongoose.connection;

    db.once("open",async()=>{
        console.log("CRUD operations called");
    });

    httpServer.listen(port,()=>{
        console.log(`Server is running on the port ${port}`);
    })
}


