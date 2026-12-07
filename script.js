
function gradeQuiz(){
 const key={q1:"a",q2:"a",q3:"b",q4:"c",q5:"a"};
 let score=0, missing=0;
 for(const q in key){
  const picked=document.querySelector('input[name="'+q+'"]:checked');
  if(!picked) missing++;
  else if(picked.value===key[q]) score++;
 }
 const result=document.getElementById("result");
 if(missing){result.textContent="Te faltan "+missing+" pregunta(s). Responde todas antes de comprobar.";return;}
 result.textContent="Resultado: "+score+" de 5. "+(score===5?"¡Misión cumplida! Excelente trabajo.":score>=3?"¡Buen avance! Revisa los capítulos y vuelve a intentarlo.":"Vuelve a explorar el cuaderno y prueba otra vez.");
}
