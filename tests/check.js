const fs=require('fs'),assert=require('assert'),path=require('path'),vm=require('vm');
process.chdir(path.join(__dirname,'..'));
const read=p=>fs.readFileSync(p,'utf8');
const s=read('skills/fledge/SKILL.md');
assert(s.startsWith('---\nname: fledge\n')||s.startsWith('---\r\nname: fledge\r\n'));
for(const id of 'L0 L1 L2 L3 L4 L5 I0 I1 I2 I3'.split(' '))assert(s.includes('- '+id+' '));
for(const file of ['scenarios','rubric'])assert.deepStrictEqual(read('tests/'+file+'.md').match(/^- T\d\d /gm),Array.from({length:20},(_,i)=>'- T'+String(i+1).padStart(2,'0')+' '));
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){
 if(e.name==='.git')continue;
 const p=path.join(dir,e.name);
 if(e.isDirectory()){walk(p);continue}
 if(p.endsWith('.md'))for(const m of read(p).matchAll(/\]\(([^)]+)\)/g))if(!/^https?:/.test(m[1]))assert(fs.existsSync(path.resolve(dir,m[1])),m[1]);
}}
walk('.');
const html=read('examples/lab.html'),rows=html.split('<tbody>')[1].split('</tbody>')[0].trim().split(/\r?\n/).map(line=>({cells:Array.from(line.matchAll(/<td>(.*?)<\/td>/g),m=>({textContent:m[1]})),classList:{toggle(){}}}));
const controls=[{add(){}},{add(){}}],out={};
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0],{document:{querySelectorAll:k=>k==='select'?controls:rows,querySelector:()=>out},Option:function(){}},{timeout:1000});
const times=[120,100,90,75];
for(let a=0;a<4;a++)for(let b=0;b<4;b++){
 controls[0].selectedIndex=a;controls[1].selectedIndex=b;controls[1].onchange();
 const msg=out.textContent,d=times[b]-times[a];
 if(!d)assert(msg.includes('不同'));else{
 assert(msg.includes((d>0?'增加':'减少')+Math.abs(d)+' ms'));
 assert.strictEqual(msg.includes('无法单独归因'),a+b===3);
 }}
console.log('OK: skill levels, local links, 20 scenario IDs, 16 simulated selections');
