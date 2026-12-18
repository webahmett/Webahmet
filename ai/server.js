import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8787);
const HOST = process.env.HOST || "127.0.0.1";
const TOKEN = process.env.WEBAHMET_TOKEN || crypto.randomBytes(18).toString("hex");
const OLLAMA_URL = process.env.OLLAMA_URL || "http://127.0.0.1:11434";
const MODEL = process.env.OLLAMA_MODEL || "llama3.2:3b";
const MIME = {".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json; charset=utf-8",".png":"image/png",".svg":"image/svg+xml"};

function send(res, status, body, type="application/json; charset=utf-8") {
  res.writeHead(status, {"Content-Type":type,"X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","Cache-Control":"no-store"});
  res.end(type.startsWith("application/json") ? JSON.stringify(body) : body);
}
function readBody(req) {
  return new Promise((resolve,reject)=>{
    let data="";
    req.on("data",chunk=>{data+=chunk;if(data.length>16000){reject(new Error("İstek çok büyük"));req.destroy();}});
    req.on("end",()=>{try{resolve(JSON.parse(data||"{}"));}catch{reject(new Error("Geçersiz JSON"));}});
    req.on("error",reject);
  });
}
const server=http.createServer(async(req,res)=>{
  const url=new URL(req.url,"http://localhost");
  if(req.method==="GET" && url.pathname==="/api/health") return send(res,200,{ok:true,model:MODEL});
  if(req.method==="POST" && url.pathname==="/api/chat"){
    if(req.headers["x-webahmet-token"]!==TOKEN) return send(res,401,{error:"Eşleştirme kodu hatalı."});
    try{
      const body=await readBody(req);
      const message=String(body.message||"").trim();
      if(!message || message.length>4000) return send(res,400,{error:"Mesaj boş veya çok uzun."});
      const upstream=await fetch(OLLAMA_URL+"/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:MODEL,stream:false,messages:[{role:"system",content:"Sen WEBAHMET AI adlı Türkçe konuşan kişisel asistansın. Açık, güvenli ve dürüst cevap ver. Bilgisayarda işlem yaptığını iddia etme; şu anda yalnızca sohbet edebilirsin."},{role:"user",content:message}]})});
      if(!upstream.ok) return send(res,502,{error:"Yerel model yanıt vermedi. Ollama ve model kurulumunu kontrol et."});
      const data=await upstream.json();
      return send(res,200,{reply:data.message?.content||"Yanıt oluşturulamadı."});
    }catch(e){return send(res,500,{error:e.message||"Sunucu hatası"});}
  }
  if(req.method==="GET"){
    const requested=url.pathname==="/"?"/index.html":decodeURIComponent(url.pathname);
    const target=path.resolve(ROOT,"."+requested);
    if(!target.startsWith(ROOT+path.sep)) return send(res,403,{error:"Erişim reddedildi."});
    try{const content=await fs.promises.readFile(target);res.writeHead(200,{"Content-Type":MIME[path.extname(target)]||"application/octet-stream","X-Content-Type-Options":"nosniff"});return res.end(content);}
    catch{return send(res,404,{error:"Dosya bulunamadı."});}
  }
  send(res,405,{error:"Yöntem desteklenmiyor."});
});
server.listen(PORT,HOST,()=>{
  console.log("\nWEBAHMET AI yerel sunucusu hazır.");
  console.log("Bilgisayar: http://127.0.0.1:"+PORT);
  console.log("Eşleştirme kodu: "+TOKEN);
  console.log("Model: "+MODEL);
  console.log("Durdurmak için Ctrl+C\n");
});
