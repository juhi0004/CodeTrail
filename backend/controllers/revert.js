
const fs = require('fs').promises;
const path = require("path");

async function revertRepo(commitID) {
    const repoPath = path.resolve(process.cwd(), ".trailGit");
    const commitsPath = path.join(repoPath, "commits");

    try {
        const commitDir = path.join(commitsPath, commitID);

        // Check whether the commit exists
        await fs.access(commitDir);

        const files = await fs.readdir(commitDir);
        const parentDir = path.resolve(repoPath, "..");

        for (const file of files) {
            const source = path.join(commitDir, file);
            const destination = path.join(parentDir, file);

            await fs.copyFile(source, destination);
        }

        console.log(`Commit ${commitID} has been reverted`);

    } catch (err) {
        console.error("Unable to revert:", err);
    }
}

module.exports = { revertRepo };
