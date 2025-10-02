const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

const port = 5000;

mongoose.connect(
  "mongodb+srv://niteshnishanth:nitesh123@cluster0.cwczvul.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",
  { useNewUrlParser: true, useUnifiedTopology: true }
)
.then(() => console.log('MongoDB connected'))
.catch(err => console.error(err));

const userSchema = new mongoose.Schema({
    firstName:String,
    lastName:String,
    email:String,
    phoneNumber:String,
    state:String,
    city:String,
    password:String,  
});


// ✅ define once
const User = mongoose.models.User || mongoose.model("User", userSchema);

// ✅ login endpoint
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  console.log("Login attempt:", email, password);

  try {
    const user = await User.findOne({ email, password });

    if (user) {
      return res.json({ success: true, message: "Login successful!" ,username:user.firstName});
    } else {
      return res.status(401).json({ success: false, message: "Invalid credentials" ,username:null});
    }
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ success: false, message: "Server error" ,username:null });
  }
});
// ✅ login endpoint

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
app.post('/api/register',async (req,res)=>{
  const { firstName, lastName, registerEmail, phoneNumber, state, city, registerPassword }=req.body
  try{
    const user=await User.findOne({email:registerEmail})
    console.log(user)
    if(user)
    return res.json({success:false})
    else
      {
        const newUser= new User(
          {
            firstName:firstName,
            lastName:lastName,
            email:registerEmail,
            phoneNumber:phoneNumber,
            state:state,
            city:city,
            password:registerPassword
          })
          await newUser.save()
          .then(() => { console.log('User saved') })
          .catch((e) => { console.log(e) })
          return res.json({ success: true })
      }
  }
  catch(e)
  {
    console.log(e)
  }
})