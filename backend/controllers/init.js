
const fs=require("fs").promises;
const path=require("path");
const { exec } = require("child_process");

exec('attrib +h ".trailGit"', (err) => {
    if (err) {
        console.error("Unable to hide repository folder");
    }
});

async function initRepo(){
    const repoPath=path.resolve(process.cwd(),".trailGit");
    const commitsPath=path.join(repoPath,"commits");

    try{
        await fs.mkdir(repoPath,{recursive:true});
        await fs.mkdir(commitsPath,{recursive:true});
        await fs.writeFile(
            path.join(repoPath,"config.json"),
        JSON.stringify({bucket:process.env.S3_BUCKET}));
        console.log("Repo initialised")
    }catch(err){
        console.error("Error initialising repository",err);
    }
}

module.exports={initRepo};