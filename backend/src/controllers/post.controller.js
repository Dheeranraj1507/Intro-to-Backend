import { Post } from "../models/post.modal.js";

const createPost = async (req,res) => {
    try {
        const {name,description,age} = req.body;

        if(!name || !description || !age) return res.status(400).json({
            message: "All fields are required"
        })

        const post = await Post.create({name,description,age});

        res.status(201).json({
            message: "Post created",
            post
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error",
            error
        })
    }
}

const getPosts = async (req,res) => {
    try {
        const posts =  await Post.find();
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error",
            error
        })
    }
}

const updatePosts = async (req,res) => {
    try {
        
        if(Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: "No data provided for update"
            })
        }

        const post = await Post.findByIdAndUpdate(req.params.id,req.body,{new: true})

        if(!post) return res.status(404).json({
            message: "Post not found"
        })

        res.status(200).json({
            message: "Post Updated",
            post
        })

    } catch (error) {
        res.status(500).json({
            message:"Internal Server Error",
            error
        })
    }
}

const deletePost = async (req,res) => {
    try {
        const del = await Post.findByIdAndDelete(req.params.id);
        if(!del) return res.status(404).json({
            message: "Post not found"
        })
        res.status(200).json({
            message: "Post deleted"
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error",
            error
        })
    }
}
export {
    createPost,
    getPosts,
    updatePosts,
    deletePost
}