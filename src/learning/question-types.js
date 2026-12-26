const categories=['Ism','Fiʿl','Ḥarf']
const choose=(title,prompt,options,i,why)=>['choice',title,prompt,options.split('|'),i,why]
const build=(prompt,answer,extra,why)=>['build','Translate into Arabic',prompt,answer,null,why,extra]
const write=(title,prompt,answer,keys,why)=>['type',title,prompt,answer,[answer],why,keys]
