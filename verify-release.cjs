const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const html=fs.readFileSync(process.argv[2]||'index.html','utf8').replace(/\r\n/g,'\n');
function digest(id){
  const script=html.match(new RegExp('<script(?=[^>]* id="'+id+'")[^>]*>([\\s\\S]*?)</script>'));
  if(!script)throw Error('缺少组件 '+id);
  return crypto.createHash('sha256').update(script[1]).digest('hex');
}
const proof='ZBW ♥ ZJ\n'+digest('sceneEngine')+'\n'+digest('handAssets');
const seal=html.match(/name="winter-seal" content="([^"]+)"/);
const ok=seal&&crypto.verify(null,Buffer.from(proof),fs.readFileSync(path.join(__dirname,'release-public.pem')),Buffer.from(seal[1],'base64'));
console.log(ok?'通过 · 场景程序与手势资源匹配 ZBW 的发布签名':'未通过 · 签名缺失或内容有变动');process.exitCode=ok?0:1;
