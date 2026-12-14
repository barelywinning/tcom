import { createServer } from "node:http";
import { readFile, writeFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join, resolve, sep } from "node:path";
const root=fileURLToPath(new URL("../public/",import.meta.url));
const asset=join(root,"assets/brand/tfg-social-preview.png");
const types={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".png":"image/png"};
let server,browser;
try {
  const [{default:chromium},{default:puppeteer}]=await Promise.all([import("@sparticuz/chromium"),import("puppeteer-core")]);
  server=createServer(async(req,res)=>{
    try {
      const path=resolve(root,"."+decodeURIComponent(new URL(req.url,"http://localhost").pathname));
      if(!path.startsWith(resolve(root)+sep)){res.writeHead(403).end();return;}
      const ext=path.slice(path.lastIndexOf("."));
      const bytes=await readFile(path);
      res.writeHead(200,{"Content-Type":types[ext]||"application/octet-stream"}).end(bytes);
    } catch {res.writeHead(404).end();}
  });
  await new Promise((ok,fail)=>{server.once("error",fail);server.listen(0,"127.0.0.1",ok)});
  browser=await puppeteer.launch({args:chromium.args,executablePath:await chromium.executablePath(),headless:"shell",ignoreHTTPSErrors:false,defaultViewport:{width:1280,height:800}});
  const page=await browser.newPage();
  await page.goto("http://127.0.0.1:"+server.address().port+"/social-preview.html",{waitUntil:"load",timeout:45000});
  await page.waitForFunction(()=>!document.querySelector("#save").disabled,{timeout:45000});
  const encoded=await page.$eval("#banner",c=>c.toDataURL("image/png").split(",")[1]);
  const png=Buffer.from(encoded,"base64");
  if(png.length<10000||png.readUInt32BE(16)!==1200||png.readUInt32BE(20)!==630)throw Error("Invalid social preview PNG");
  await writeFile(asset,png);
  console.log("Generated approved 1200 x 630 Open Graph PNG ("+png.length+" bytes)");
} catch(error) {
  // Keep the existing website deployable if the browser or remote fonts fail.
  console.warn("Social banner generation failed; using original logo for this deployment:",error.message);
  async function fallback(dir){
    for(const entry of await readdir(dir,{withFileTypes:true})){
      const path=join(dir,entry.name);
      if(entry.isDirectory())await fallback(path);
      else if(entry.name.endsWith(".html")){
        let html=await readFile(path,"utf8");
        html=html.replaceAll("/assets/brand/tfg-social-preview.png","/assets/brand/tfg-logo.png").replace(/<meta property="og:image:(width|height)"[^>]*>/g,"").replace('name="twitter:card" content="summary_large_image"','name="twitter:card" content="summary"');
        await writeFile(path,html);
      }
    }
  }
  await fallback(root);
} finally {if(browser)await browser.close();if(server)server.close();}
