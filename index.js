const express=require('express')

const app=express();

const {GoogleGenAI}=require('@google/genai');

let ai=new GoogleGenAI({apiKey:"AIzaSyBix-ToBLx_Scc8ufn16zLwSXRr1u_ZqOA"})

app.use(express.json())
app.use(express.static('public'))
app.use(express.urlencoded({extended:true}))

app.get('/',(req,res)=>{
    console.log("hello")
    res.send("/index.html")
})

app.post('/ask',async (req,res)=>{
    const {q}=req.body
    const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: q,
    })
    console.log(response.text);
    res.send(response.text)
})

 app.listen(3000,()=>{
    console.log("start ayyindi inka chusko")
})


