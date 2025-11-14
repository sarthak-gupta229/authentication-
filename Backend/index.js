import express from 'express';
const app = express();
const PORT =  3000;
app.use(cors(origin='*'));
app.use(express.json());


app.get("/", (req, res) => {
    console.log(req.body.username)
    console.log(req.body.password)
    console.log("inside /");
});
app.post("/", (req, res) => {
    console.log(req.body)
});
    
app.listen(PORT, () => {
   
    console.log("Server is running ", PORT);
});