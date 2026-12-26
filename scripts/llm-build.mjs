// Keep the tokenizer, corpus, sampler, archive, search and routing in app-base.
// Swap only the language desk components, failing on changed bundle boundaries.
export function wireLanguage(app,read) {
  const once=(from,to)=>{
    if(app.split(from).length!==2)throw Error('Language desk anchor changed: '+from);
    app=app.replace(from,()=>to);
  };
  function replaceSection(first,next,replacement=''){
    const start=app.indexOf(first),end=app.indexOf(next,start);
    if(start<0||end<=start||app.indexOf(first,start+1)!==-1)throw Error('Language desk boundary: '+first);
    app=app.slice(0,start)+replacement+'\n'+app.slice(end);
  }
  once('Birden çok adaylı bir cümle seç. Otomatik örnekle, geri al, sıcaklığı değiştirip tekrar örnekle.|Choose a prefix with several candidates. Sample, undo, change temperature and sample again.',
    'Model bir kelime seçsin. Aynı başlangıçla iki sıcaklığı karşılaştır.|Let the model pick a word. Compare two temperatures on the same start.');
  once('Kendi derlemin|Your corpus','Örnek cümle koleksiyonum|My example sentences');
  once('Kendi derlemim|My corpus','Örnek cümle koleksiyonum|My example sentences');
  once('Metni parçalara ayır|Break text into tokens','Metin parçası (token)|Text pieces (tokens)');
  once('W.jsx(nP,{text:o,selected:c,select:a})','W.jsx(LlmPieces,{text:o,selected:c,select:a})');
  once('Metin yazınca parçaları burada göreceksin.|Enter text to reveal its tokens here.',
    'Bir örnek seç veya kısa bir metin yaz.|Pick a sample or enter some text.');
  once('Yerel n-gram modeli|Local n-gram model','Örneklerle öğrenen küçük model|Small model using examples');
  once('Sıcaklığı yükseltmek hangi adayı öne çıkarır?|What happens to rare candidates as temperature rises?',
    'En olası kelime, doğru bilgi verdiğimizi gösterir mi?|Does the likeliest word make a claim true?');
  replaceSection('function lP({s:e,u:t,l:n,model:r})','function uP(e,t)',read('src/features/llm-lab.js'));
  replaceSection('function dP({s:e,u:t,l:n,model:r})','function hP(e)');
  once('r===2?W.jsx(pP,{...e})','r===2?W.jsx(lP,{...e})');
  once('set:e=>n({mode:e,...(e<2?{mission:4+e}:{})})',
    'set:e=>n(e===2?{page:1,mission:1}:{mode:e,...(e<2?{mission:4+e}:{})})');
  replaceSection('function gP({i:e,large:t=!1})','function yP({results:e,selected:t,choose:n})');
  replaceSection('function bP({s:e,u:t,l:n})','function xP({s:e,u:t,level:n,go:r})');
  return app;
}
