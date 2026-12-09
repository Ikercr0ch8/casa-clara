const fields=[
 ['Precio de compra (€)',240000,0],['Entrada (€)',48000,0],['Tipo nominal anual (%)',3,0],['Plazo (años)',30,0],
 ['Impuesto de compra (%)',8,1],['Otros gastos iniciales (€)',1800,1],['Seguro de hogar anual (€)',300,1],['Seguro de vida anual (€)',180,1],['Impuesto municipal anual (€)',480,1],['Comunidad mensual (€)',65,1]
];
const form=document.querySelector('form');
const inputs=fields.map(([name,value,group],i)=>{
 const label=document.createElement('label'),input=document.createElement('input');
 label.textContent=name;input.type='number';input.required=true;input.min=i===3?1:0;input.max=i===3?60:([2,4].includes(i)?100:1e10);input.step=i===3?1:0.01;input.value=value;
 label.append(input);form.querySelectorAll('fieldset')[group].append(label);return input;
});
const euro=n=>n.toLocaleString('es-ES',{style:'currency',currency:'EUR'});
function calculate(){
 const results=document.querySelector('#results'),table=document.querySelector('tbody');table.replaceChildren();results.replaceChildren();
 if(!form.checkValidity()){results.textContent='Revisa los valores indicados.';return}
 const [price,deposit,rate,years,tax,fees,home,life,ibi,community]=inputs.map(i=>i.valueAsNumber);
 if(deposit>price||price===0){results.textContent='El precio debe ser positivo y la entrada no puede superarlo.';return}
 const principal=price-deposit,r=rate/1200,n=years*12;
 const payment=r?principal*r/-Math.expm1(-n*Math.log1p(r)):principal/n;
 for(const [label,value] of [['Cuota hipotecaria mensual',payment],['Coste mensual con vivienda y seguros',payment+(home+life+ibi)/12+community],['Ahorro inicial necesario',deposit+price*tax/100+fees],['Intereses totales',payment*n-principal]]){
 const p=document.createElement('p');p.textContent=label+' · '+euro(value);results.append(p)}
 let balance=principal;
 for(let year=1;year<=years;year++){let interest=0,start=balance;for(let month=0;month<12;month++){const charge=balance*r;interest+=charge;balance=Math.max(0,balance+charge-payment)}
 const row=table.insertRow();for(const cell of [year,euro(start-balance),euro(interest),euro(balance)])row.insertCell().textContent=cell;}
}
form.oninput=calculate;form.onsubmit=e=>{e.preventDefault();calculate()};calculate();
