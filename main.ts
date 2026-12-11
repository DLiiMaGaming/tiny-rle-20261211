s=require('fs'),a=s.readdirSync('/input')[0],
s.writeFileSync(/output/+a.slice(0,-2)+"out",(s.readFileSync(/input/+a)+"").replace(/^.*\n|(.)\1*/g,(s,a)=>a?s.length+a:""))