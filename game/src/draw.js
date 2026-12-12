export const C={bg:'#0c1820',panel:'#10232a',gold:'#d6b979',muted:'#8ca8a8',ink:'#edf0d8',green:'#88d9ad',red:'#ee9b8a',blue:'#98cbdc',purple:'#c5a3df'};
export let ctx;export let areas=[];
export function setContext(c){ctx=c;}export function resetAreas(){areas=[];}
export function zone(x,y,w,h,action,tip=''){areas.push({x,y,w,h,action,tip});}
export function text(t,x,y,size=18,color=C.ink,align='left',font='sans-serif'){ctx.fillStyle=color;ctx.font=`${size>=26?'600 ':''}${size}px ${font}`;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(String(t),x,y);}
export function box(x,y,w,h,fill=C.panel,stroke='#49615b',r=10){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke();}}
export function line(x,y,x2,y2,color=C.gold,width=1){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
export function circle(x,y,r,fill,stroke=null,width=1){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}}
export function wrap(t,x,y,width,size=16,color=C.ink,lineHeight=23){const words=t.split(' ');let row='',yy=y;ctx.font=`${size}px sans-serif`;for(const w of words){if(ctx.measureText(row+w).width>width&&row){text(row.trim(),x,yy,size,color);yy+=lineHeight;row='';}row+=w+' ';}if(row)text(row.trim(),x,yy,size,color);return yy;}
export function button(label,x,y,w,h,action,active=true){box(x,y,w,h,active?'#24433f':'#1a252a',active?C.gold:'#455153');text(label,x+w/2,y+h/2,17,active?C.ink:C.muted,'center');zone(x,y,w,h,action);}
export function polygon(points,fill,stroke=C.gold){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}}
