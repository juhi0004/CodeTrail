const createIssue=(req,res)=>{
    res.send("Issue created!");
};

const updateIssueById=(req,res)=>{
    res.send("Issue updated!");
};
const deleteIssueById=(req,res)=>{
    res.send("Issue deleted!");
};
const getAllIssues=(req,res)=>{
    res.send("Issues fetched!");
};
const getIssueById=(req,res)=>{
    res.send("Issue details !");
};

module.exports={
    createIssue,
    updateIssueById,
    deleteIssueById,
    getAllIssues,
    getIssueById
}