import {User} from '../models/user.model.js';


const registerUser = async (req, res) =>{
    try {
        const {username, email, password} = req.body;
        
        // basic validation
        if(!username || !email || !password){
            return res.status(400).json({
                message: "All fields are required!"
            })

        }

        // check if user already exists
        const existingUser = await User.findOne({email: email.toLowerCase()});
        if(existingUser){
            return res.status(409).json({
                message: "User already exists"
            })
        }

        // create new user
        const newUser = await User.create({
            username,
            email: email.toLowerCase(),
            password,
            loggedIn: false,
        });
        res.status(201).json({
            message: "User registered successfully",
            user: {id: newUser._id, email: newUser.email, username: newUser.username}
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error", error: error.message
        })
    }
};

const loginUser = async (req, res) => {

    try {
        // check if the user exists
        const {email, password} = req.body;
        const user = await User.findOne({
            email: email.toLowerCase()
        });
        if (!user)return res.status(400).json({
                message: "user not found!"
            });
        // compare passwords
        const isMatch = await user.comparePassword(password);
        if (!isMatch) return res.status(400).json({
            message: "Invalid credentials!"
        })

        res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        })
    }
};

const logoutUser = async (req, res) =>{
    try{
        const {email} = req.body;
        const user = await User.findOne({
            email: email.toLowerCase()
        });
        if(!user) return res.status(400).json({
            message: "User not found!"
        })
        res.status(200).json({
            message: "Logout Successful",
            username: user.username
        })
    }
    catch(error){
        res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        })
    }
}

export {registerUser, loginUser, logoutUser};