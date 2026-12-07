const ls={get(k,d){try{const v=localStorage.getItem('tn_'+k);return v===null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem('tn_'+k,JSON.stringify(v))}catch{}}};
let L=ls.get('lang',0);
