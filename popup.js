"use strict";
function num(id){var v=parseFloat(document.getElementById(id).value);return isNaN(v)||v<0?0:v;}
function fmt(n,d){return n.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});}
// Pure calculation (also unit-tested in Node)
function calculateMarble(length,width,wastagePct,slabL,slabW,rate){
  var net=length*width;
  var gross=net*(1+wastagePct/100);
  var slabArea=slabL*slabW;
  var slabs=slabArea>0?Math.ceil(gross/slabArea):0;
  var cost=rate>0?gross*rate:0;
  return {net:net,gross:gross,slabArea:slabArea,slabs:slabs,cost:cost,
          sqft:gross*10.7639};
}
function calculateBoq(qty,unitRate){return qty*unitRate;}
if(typeof document!=="undefined"){
  document.getElementById("calc").addEventListener("click",function(){
    var r=calculateMarble(num("length"),num("width"),num("wastage"),num("slabL"),num("slabW"),num("rate"));
    var el=document.getElementById("result");el.style.display="block";
    el.innerHTML="Net area: <b>"+fmt(r.net,2)+" m²</b><br>"+
      "With wastage: <b>"+fmt(r.gross,2)+" m²</b> ("+fmt(r.sqft,1)+" ft²)<br>"+
      "Slab area: <b>"+fmt(r.slabArea,2)+" m²</b><br>"+
      "Slabs needed: <b>"+r.slabs+"</b>"+
      (r.cost>0?"<br>Estimated material cost: <b>AED "+fmt(r.cost,2)+"</b>":"");
  });
  document.getElementById("calcBoq").addEventListener("click",function(){
    var total=calculateBoq(num("qty"),num("unitRate"));
    var el=document.getElementById("boqResult");el.style.display="block";
    el.innerHTML="BOQ total: <b>AED "+fmt(total,2)+"</b>";
  });
}
if(typeof module!=="undefined"&&module.exports){module.exports={calculateMarble:calculateMarble,calculateBoq:calculateBoq};}
