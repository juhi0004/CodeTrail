const createRepository=(req,res)=>{
    res.send("Repository created!");
};

const getAllRepositories=(req,res)=>{
    res.send("All Repositories fetched!");
};

const fetchRepositoryById=(req,res)=>{
    res.send("Repository details fetched!");
};
const fetchRepositoryByName=(req,res)=>{
    res.send("Repository details fetched!");
};

const fetchRepositoryForCurrentUser=(req,res)=>{
    res.send("Repositories for logged in user fetched!");
};

const updateRepositoryById=(req,res)=>{
    res.send("Repository update!");
};

const deleteRepositoryById=(req,res)=>{
    res.send("Repository deleted!");
};

const toggleVisibilityById=(req,res)=>{
    res.send("Visibility!");
};

module.exports={
createRepository,
getAllRepositories,
fetchRepositoryById,
fetchRepositoryByName,
fetchRepositoryForCurrentUser,
updateRepositoryById,
deleteRepositoryById,
toggleVisibilityById
}