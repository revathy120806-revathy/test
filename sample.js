import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url';
import http from 'http'
import https from 'https'
import fs from 'fs'
import axios from 'axios'
import { MongoClient } from 'mongodb';
import cors from 'cors'
import fetch from 'node-fetch';


const app=express()

app.use(express.urlencoded({extended:true}));


const dbName="School"
const url="mongodb://localhost:27017"
 const client=new MongoClient(url);




 client.connect().then((connection)=>{
const db=connection.db(dbName);

app.get("/sample.html",async (req,resp)=>{
const collection=db.collection('department')
const  data=await collection.find().toArray()

const absPath=path.resolve('sample.html')  
resp.sendFile(absPath)
console.log(absPath)

})

app.post("/Data",async(req,resp)=>{
const name=req.body.name
const email=req.body.email
const subject=req.body.subject
const collection=db.collection('department')
const result=await collection.insertOne({name,email,subject})  

resp.redirect('/sample.html')

})


 })



app.listen(3500)