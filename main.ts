r=require("fs"),n=r.readdirSync("/input")[0]
,r.writeFileSync(/output/+n.slice(0,-2)+"out",(r.readFileSync(/input/+n)+"").replace(/\d+\n|(.)\1*/g,(n,r)=>r?n.length+r:""))