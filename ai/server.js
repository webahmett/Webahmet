import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT=path.dirname(fileURLToPath(import.meta.url));
const PORT=Number(process.env.PORT||8787),HOST=process.env.HOST||"127.0.0.1";
const TOKEN=process.env.WEBAHMET_TOKEN||crypto.randomBytes(18).toString("hex");
const OLLAMA_URL=process.env.OLLAMA_URL||"http://127.0.0.1:11434",MODEL=process.env.OLLAMA_MODEL||"llama3.2:3b";
const MIME={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json; charset=utf-8",".png":"image/png",".svg":"image/svg+xml"};
function send(res,status,body,type="application/json; charset=utf-8"){res.writeHead(status,{"Content-Type":type,"X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","Cache-Control":"no-store"});res.end(type.startsWith("application/json")?JSON.stringify(body):body)}
function readBody(req){return new Promise((resolve,reject)=>{let data="";req.on("data",c=>{data+=c;if(data.length>20000){reject(new Error("İstek çok büyük"));req.destroy()}});req.on("end",()=>{try{resolve(JSON.parse(data||"{}"))}catch{reject(new Error("Geçersiz JSON"))}});req.on("error",reject)})}
async function ollama(message){const r=await fetch(OLLAMA_URL+"/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:MODEL,stream:false,messages:[{role:"system",content:"ZORUNLU: Her yanıtı yalnızca Türkçe ver. İngilizce veya başka dil kullanma; kullanıcı açıkça çeviri istemedikçe yabancı dilde yanıt verme. Türkçe karakterleri doğru kullan. Sen NOVA adlı kişisel asistansın. Sakin, zeki, profesyonel ve doğal konuş; gerektiğinde kısa, saygılı Jarvis tarzı hitap kullan. Kendiliğinden şaka yapma; yalnızca kullanıcı açıkça şaka istediğinde mizah yap. Fırlatma, cihaz imhası ve ev imhası ifadelerini yalnızca hayalî, zararsız sözlü simülasyon olarak ele al; hiçbir gerçek cihazı veya sistemi çalıştırdığını iddia etme. Sağlık verisi veya cihaz durumu uydurma. Dış dünyada bir işlem yaptığını ancak gerçekten yapıp doğruladıysan söyle. Mesaj taslaklarında gönderim yapma, yalnızca taslak üret."},{role:"user",content:message}]})});if(!r.ok)throw Error("Ollama yanıt vermedi; Ollama ve model kurulumunu kontrol et.");const d=await r.json();return d.message?.content||"Yanıt oluşturulamadı."}
async function openai(message){if(!process.env.OPENAI_API_KEY)throw Error("ChatGPT API bağlantısı henüz yapılandırılmadı. OPENAI_API_KEY sunucu ortam değişkenini ekleyin.");const r=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Authorization":"Bearer "+process.env.OPENAI_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({model:process.env.OPENAI_MODEL||"gpt-4o-mini",messages:[{role:"system",content:"YALNIZCA TÜRKÇE yanıt veren yardımcı asistansın. Her koşulda Türkçe yaz; İngilizce yanıt verme. Türkçe karakterleri doğru kullan. Harici eylem yaptığını iddia etme."},{role:"user",content:message}]})});const d=await r.json();if(!r.ok)throw Error(d.error?.message||"OpenAI API isteği başarısız.");return d.choices?.[0]?.message?.content||"Yanıt alınamadı."}
async function gemini(message){if(!process.env.GEMINI_API_KEY)throw Error("Gemini API bağlantısı henüz yapılandırılmadı. GEMINI_API_KEY sunucu ortam değişkenini ekleyin.");const model=process.env.GEMINI_MODEL||"gemini-3.5-flash-lite";const r=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+encodeURIComponent(model)+":generateContent?key="+encodeURIComponent(process.env.GEMINI_API_KEY),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:"ZORUNLU DİL: Yalnızca Türkçe yanıt ver. İngilizce veya başka dil kullanma. Türkçe karakterleri doğru kullan. Harici eylem yaptığını iddia etme.\n\n"+message}]}]})});const d=await r.json();if(!r.ok)throw Error(d.error?.message||"Gemini API isteği başarısız.");return d.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("\n")||"Yanıt alınamadı."}
const server=http.createServer(async(req,res)=>{
 const url=new URL(req.url,"http://localhost");
 if(req.method==="GET"&&url.pathname==="/api/health")return send(res,200,{ok:true,model:MODEL,providers:{local:true,chatgpt:!!process.env.OPENAI_API_KEY,gemini:!!process.env.GEMINI_API_KEY,search:!!process.env.BRAVE_SEARCH_API_KEY,smartthings:!!process.env.SMARTTHINGS_TOKEN}});
 if(req.method==="POST"&&url.pathname.startsWith("/api/")){
  if(req.headers["x-webahmet-token"]!==TOKEN)return send(res,401,{error:"Eşleştirme kodu hatalı."});
  try{
   const b=await readBody(req);
   if(url.pathname==="/api/smartthings/devices"||url.pathname==="/api/smartthings/status"){
    if(!process.env.SMARTTHINGS_TOKEN)throw Error("SmartThings erişim anahtarı sunucuda tanımlı değil.");
    const deviceId=String(b.deviceId||"").trim();
    if(url.pathname==="/api/smartthings/status"&&!/^[a-f0-9-]{16,64}$/i.test(deviceId))return send(res,400,{error:"Geçersiz cihaz kimliği."});
    const apiPath=url.pathname==="/api/smartthings/devices"?"/v1/devices":"/v1/devices/"+encodeURIComponent(deviceId)+"/status";
    const st=await fetch("https://api.smartthings.com"+apiPath,{headers:{Authorization:"Bearer "+process.env.SMARTTHINGS_TOKEN,Accept:"application/json"}});
    const data=await st.json().catch(()=>({}));
    if(!st.ok)return send(res,st.status,{error:data.message||data.error||"SmartThings isteği başarısız."});
    return send(res,200,data);
   }
   const message=String(b.message||"").trim();
   if(!message||message.length>5000)return send(res,400,{error:"Mesaj boş veya çok uzun."});
   if(url.pathname==="/api/chat")return send(res,200,{reply:await gemini(message),provider:"gemini"});
   if(url.pathname==="/api/ask"){
    const p=String(b.provider||"gemini");
    const reply=p==="chatgpt"?await openai(message):p==="gemini"?await gemini(message):await ollama(message);
    return send(res,200,{reply,provider:p});
   }
   if(url.pathname==="/api/search"){
    if(!process.env.BRAVE_SEARCH_API_KEY)throw Error("Web araması için BRAVE_SEARCH_API_KEY yapılandırılmalı.");
    const q=encodeURIComponent(message);
    const r=await fetch("https://api.search.brave.com/res/v1/web/search?q="+q+"&count=6",{headers:{"X-Subscription-Token":process.env.BRAVE_SEARCH_API_KEY,"Accept":"application/json"}});
    const d=await r.json();if(!r.ok)throw Error(d.message||"Arama servisi başarısız.");
    const results=(d.web?.results||[]).map(x=>({title:x.title,url:x.url,description:x.description}));
    return send(res,200,{results});
   }
   return send(res,404,{error:"API uç noktası bulunamadı."});
  }catch(e){return send(res,502,{error:e.message||"İşlem başarısız."})}
 }
 if(req.method==="GET"){
  const requested=url.pathname==="/"?"/index.html":decodeURIComponent(url.pathname),target=path.resolve(ROOT,"."+requested);
  if(!target.startsWith(ROOT+path.sep))return send(res,403,{error:"Erişim reddedildi."});
  try{const content=await fs.promises.readFile(target);res.writeHead(200,{"Content-Type":MIME[path.extname(target)]||"application/octet-stream","X-Content-Type-Options":"nosniff"});return res.end(content)}catch{return send(res,404,{error:"Dosya bulunamadı."})}
 }
 send(res,405,{error:"Yöntem desteklenmiyor."});
});
server.listen(PORT,HOST,()=>{console.log("\nWEBAHMET AI hazır: http://127.0.0.1:"+PORT+"\nEşleştirme kodu: "+TOKEN+"\nModel: "+MODEL+"\nChatGPT/Gemini/Arama API anahtarları sunucuda tanımlanabilir.\nDurdurmak için Ctrl+C\n")});
