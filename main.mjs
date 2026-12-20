import f from'fs'
for(let n of f.readdirSync('/input'))if(n.endsWith('.in')){
let b=f.readFileSync('/input/'+n),l=b.length,o=new Uint8Array(l+1),w=0,t=new Uint32Array(l+262144)
L:for(let i=0;i<l;){
 let j=w,h=1,c
 while(i<l&&(c=b[i++])!=10)o[w++]=c,h=(h^c)*999983|0
 o[w++]=10
 h=l+(h>>>14)
 for(let p;p=t[h];h=p)
  for(let k=p,a=j;o[k++]==o[a++];)
   if(a==w){w=j;continue L}
 t[h]=j
}
f.writeFileSync('/output/'+n.slice(0,-2)+'out',o.subarray(0,w))
}
