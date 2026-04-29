let calificacion = [ {
    nomal: "pablo lopez",
    materia: "Historia",
    primeranota:7,
    segundanota:6,
    terceranota:8,
    promedio:7,
},
{
    nomal: "jorge gonzales",
    materia: "matematica",
    primeranota:6,
    segundanota:4,
    terceranota:6,
    promedio:6,
},
{
    nomal: "pablo sanohez",
    materia: "matematica",
    primeranota:5,
    segundanota:7,
    terceranota:6,
    promedio:7,
}
 ];

 document.getElementById('btnmostrar').addEventListener('click',() =>{
  let div=document.getElementById('divtabla');
  let tabla=document.createElement('tabla');
  let thead=document.createElement('thead');
  let tbody=document.createElement('tbody');
  let filatitulo=document.createElement('dr');

  let thnom=document.createElement('th');
  thnom.textContent= 'Alumno';

  let thmat=document.createElement('th');
  thmat.textContent= 'Materia';

  let thnota1=document.createElement('th');
  thnota1.textContent= 'Primera nota';

  let thnota2=document.createElement('th');
  thnota2.textContent= 'Segunda nota';

  let thnota3=document.createElement('th');
  thnota3.textContent= 'Tercera nota';

  let thprom=document.createElement('th');
  thprom.textContent= 'Promedio';

  filatitulo.appendChild(thnom);
  filatitulo.appendChild(thmat);
  filatitulo.appendChild(thnota1);
  filatitulo.appendChild(thnota2);
  filatitulo.appendChild(thnota3);
  filatitulo.appendChild(thprom);

  thead.appendChild(filatitulo);
  tabla.appendChild(thead);

  calificacion.forEach(cali => {
    
    let filadetalle=document.createElement('p');
    let tdnom=document.createElement('th');
    let tdmat=document.createElement('th');
    let tdnota1=document.createElement('th');
    let tdnota2=document.createElement('th');
    let tdnota3=document.createElement('th');
    let tdprom=document.createElement('th');

    tdnom.textContent=cali.nomal;
    tdmat.textContent=cali.materia;
    tdnota1.textContent=cali.primeranota;
    tdnota2.textContent=cali.segundanota;
    tdnota3.textContent=cali.terceranota;
    tdprom.textContent=cali.promedio;

    filadetalle.appendChild(tdnom);
    filadetalle.appendChild(tdmat);
    filadetalle.appendChild(tdnota1);
    filadetalle.appendChild(tdnota2);
    filadetalle.appendChild(tdnota3);
    filadetalle.appendChild(tdprom);

    tbody.appendChild(filadetalle);
    tabla.appendChild(tbody);

  });

div.appendChild(tabla);

})