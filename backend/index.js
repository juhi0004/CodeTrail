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
        yargs.postional("file",{
            describe:"File to be addded to the staging area",
            type:"string",
        });
    },addRepo)
.command("commit <message>","Commit the staged files",
    (yargs)=>{
        yargs.postional("message",{
            describe:"Commit message",
            type:"string",
        });
    },commitRepo)
.command("pull","Pull the changes from main",{},pullRepo)
.command("push","Push the changes to the repository",{},pushRepo)
.command("revert <commitID>","Revert the changes to the repository",
    (yargs)=>{
        yargs.postional("commitID",{
            describe:"Commit ID to revert to",
            type:"string",
        });
    },revertRepo)
.demandCommand(1,"you need atleast one command")
.help()
.argv;