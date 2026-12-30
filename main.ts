import{readdirSync as R,readFileSync as F,writeFileSync as W}from'fs'
let e=process.env,i=e.MAKEFUN_INPUT_DIR,o=e.MAKEFUN_OUTPUT_DIR,f=R(i)[0]
W(o+'/'+f.slice(0,-2)+'out',(F(i+'/'+f)+'').split`\n`.map(l=>l.replace(/([^])([^])/gu,'$2$1')).join`\n`)