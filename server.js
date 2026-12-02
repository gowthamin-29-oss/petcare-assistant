import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import Groq from 'groq-sdk';
dotenv.config();
const app=express(); app.use(cors({origin:process.env.CLIENT_ORIGIN?.split(',')||true})); app.use(express.json({limit:'1mb'}));
const supabase=createClient(process.env.SUPABASE_URL,process.env.SUPABASE_PUBLISHABLE_KEY);
const groq=process.env.GROQ_API_KEY?new Groq({apiKey:process.env.GROQ_API_KEY}):null;
async function requireUser(req,res,next){const token=(req.headers.authorization||'').replace(/^Bearer\s+/i,'');if(!token)return res.status(401).json({error:'Please sign in.'});const {data,error}=await supabase.auth.getUser(token);if(error||!data.user)return res.status(401).json({error:'Your session is invalid. Please sign in again.'});req.user=data.user;next();}
app.get('/api/health',(_req,res)=>res.json({ok:true,service:'Pet Care Assistant API'}));
app.post('/api/advice',requireUser,async(req,res)=>{try{if(!groq)return res.status(503).json({error:'AI service is not configured. Add GROQ_API_KEY to server/.env.'});const {petName='your pet',petType='pet',breed='',age='',concern='',question=''}=req.body||{};const completion=await groq.chat.completions.create({model:process.env.GROQ_MODEL||'llama-3.3-70b-versatile',temperature:0.4,max_tokens:700,messages:[{role:'system',content:'You are a careful pet-care education assistant. Give practical, species-aware general care information. Never diagnose, prescribe medication, or replace a veterinarian. For urgent symptoms advise prompt veterinary care. Use concise headings and bullet points.'},{role:'user',content:`Create a general care plan for ${petName}, species ${petType}, breed ${breed}, age ${age}. Concern: ${concern}. Question: ${question}`} ]});res.json({advice:completion.choices[0]?.message?.content||'No advice was returned.'});}catch(e){console.error(e);res.status(502).json({error:'The AI service could not generate advice. Check the Groq key and try again.'});}});
const port=process.env.PORT||3000;app.listen(port,()=>console.log(`Pet Care API running at http://localhost:${port}`));
