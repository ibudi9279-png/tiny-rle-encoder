F=require('fs'),E=process.env,I=E.MAKEFUN_INPUT_DIR,O=E.MAKEFUN_OUTPUT_DIR,n=F.readdirSync(I)+''
out=(F.readFileSync(I+'/'+n)+'').replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:'')
F.writeFileSync(O+'/'+n.replace('in','out'),out)