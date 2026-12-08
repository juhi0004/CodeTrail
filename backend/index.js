require("dotenv").config();
const yargs=require("yargs/yargs");
const {hideBin}=require("yargs/helpers");

const { initRepo }=require("./controllers/init");
const {addRepo}=require("./controllers/add");
const {commitRepo}=require("./controllers/commit");
const {pullRepo}=require("./controllers/pull");
const {pushRepo}=require("./controllers/push");
const {revertRepo}=require("./controllers/revert");
const { describe } = require("yargs");

yargs(hideBin(process.argv))
.command("init","Initialised a bew repository",{},initRepo,)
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

