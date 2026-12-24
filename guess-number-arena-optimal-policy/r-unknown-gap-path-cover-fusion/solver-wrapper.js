const fs=require('fs');Function('input',fs.readFileSync(__dirname+'/solver.js','utf8'))({p:Number(process.argv[2]||0)});
