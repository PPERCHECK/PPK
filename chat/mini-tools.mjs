/* SSAIT Mini's deterministic local utilities. No network requests or eval. */
const answer=(text,topic='general',data={})=>({text,topic,data});
const clean=s=>String(s||'').trim();
const norm=s=>clean(s).toLowerCase().replace(/ё/g,'е');
const round=n=>Number.isFinite(n)?Number(n.toPrecision(12)):null;
const fmt=n=>String(round(n)).replace('.',',');
const fenced=(language,code)=>'\x60\x60\x60'+language+'\n'+code.trim()+'\n\x60\x60\x60';

export function calculate(expression){
  const source=clean(expression).replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/,/g,'.').replace(/\*\*/g,'^').replace(/\s+/g,'');
  if(!source||source.length>180||!/^[0-9.+\-*/%^()]+$/.test(source))throw Error('Введите арифметическое выражение.');
  const tokens=source.match(/\d+(?:\.\d*)?|\.\d+|[+\-*/%^()]/g)||[];
  if(tokens.join('')!==source||tokens.length>100)throw Error('Не удалось разобрать выражение.');
  let at=0;
  const atom=()=>{const token=tokens[at++];if(token==='('){const v=add();if(tokens[at++]!==')')throw Error('Не хватает закрывающей скобки.');return v;}if(!token||!/^\d|^\.\d/.test(token))throw Error('Ожидалось число.');return Number(token);};
  const power=()=>{let n=atom();if(tokens[at]==='^'){at++;const exponent=unary();if(Math.abs(exponent)>1000)throw Error('Слишком большая степень.');n=n**exponent;}return n;};
  const unary=()=>{if(tokens[at]==='+'){at++;return unary();}if(tokens[at]==='-'){at++;return -unary();}return power();};
  const mult=()=>{let n=unary();while(['*','/','%'].includes(tokens[at])){const op=tokens[at++],b=unary();if((op==='/'||op==='%')&&b===0)throw Error('На ноль делить нельзя.');n=op==='*'?n*b:op==='/'?n/b:n%b;}return n;};
  const add=()=>{let n=mult();while(tokens[at]==='+'||tokens[at]==='-'){const op=tokens[at++],b=mult();n=op==='+'?n+b:n-b;}return n;};
  const n=add();if(at!==tokens.length)throw Error('Лишний символ или скобка.');
  if(!Number.isFinite(n)||Math.abs(n)>1e100)throw Error('Результат слишком большой или неопределённый.');
  return round(n);
}
function mathAnswer(q,last){
  let s=norm(q).replace(/[?!]+$/,'').replace(/^(?:сколько\s+(?:будет\s+)?|посчитай\s+|вычисли\s+|реши\s+|а\s+если\s+)/,'').trim();
  const number='(-?\\d+(?:[.,]\\d+)?)';
  let m=s.match(new RegExp('^'+number+'\\s*(?:%|процент(?:ов|а)?)\\s*от\\s*'+number+'$'));
  if(m){const part=Number(m[1].replace(',','.')),base=Number(m[2].replace(',','.')),value=round(part*base/100);if(value===null)return answer('Результат слишком большой.','math');return answer(fmt(part)+'% от '+fmt(base)+' = '+fmt(value)+'.','math',{value,base,part});}
  m=s.match(new RegExp('^'+number+'\\s*(?:%|процент(?:ов|а)?)$'));
  if(m&&last?.topic==='math'&&Number.isFinite(last.data?.base))return mathAnswer(m[1]+'% от '+last.data.base,last);
  m=s.match(new RegExp('^процентов\\s+(?:составляет\\s+)?'+number+'\\s+от\\s+'+number+'$'))||s.match(new RegExp('^'+number+'\\s+от\\s+'+number+'\\s+(?:в\\s+процентах|процентов)$'));
  if(m){const a=Number(m[1].replace(',','.')),b=Number(m[2].replace(',','.'));return b===0?answer('На ноль делить нельзя.','math'):answer(fmt(a)+' — это '+fmt(a/b*100)+'% от '+fmt(b)+'.','math',{value:round(a/b*100)});}
  m=s.match(/^(?:корень\s+из|sqrt)\s*\(?(-?\d+(?:[.,]\d+)?)\)?$/);
  if(m){const a=Number(m[1].replace(',','.'));return a<0?answer('Квадратный корень отрицательного числа не является вещественным числом.','math'):answer('√'+fmt(a)+' = '+fmt(Math.sqrt(a))+'.','math',{value:round(Math.sqrt(a))});}
  m=s.match(/^(плюс|минус|умножь\s+на|раздели\s+на|прибавь|вычти)\s+(-?\d+(?:[.,]\d+)?)$/);
  if(m&&last?.topic==='math'&&Number.isFinite(last.data?.value)){
    const op=({'плюс':'+','минус':'-','умножь на':'*','раздели на':'/','прибавь':'+','вычти':'-'})[m[1]];
    return mathAnswer(String(last.data.value)+op+m[2],null);
  }
  if(/^[\d\s.,()+\-*/%^×÷−]+$/.test(s)&&/\d/.test(s)&&/[+\-*/%^×÷−]/.test(s)){
    try{const value=calculate(s);return answer(s+' = '+fmt(value)+'.','math',{value});}
    catch(e){return answer(e.message,'math');}
  }
  return null;
}
function calculatorCode(language,options={}){
  const ops=['+','-','*','/'];if(options.power)ops.push('**');if(options.remainder)ops.push('%');if(options.percent)ops.push('pct');
  if(language==='javascript'){
    const cases=ops.map(op=>op==='pct'?'    case "pct": return a * b / 100;':op==='/'||op==='%'?'    case "'+op+'":\n      if (b === 0) throw new Error("На ноль делить нельзя");\n      return a '+op+' b;':'    case "'+op+'": return a '+op+' b;').join('\n');
    return 'const readline = require("node:readline/promises");\nconst { stdin, stdout } = require("node:process");\n\nfunction calculate(a, op, b) {\n  switch (op) {\n'+cases+'\n    default: throw new Error("Неизвестная операция");\n  }\n}\n\nasync function main() {\n  const rl = readline.createInterface({ input: stdin, output: stdout });\n  try {\n    while (true) {\n      const first = await rl.question("Первое число (q — выход): ");\n      if (first.trim().toLowerCase() === "q") break;\n      const op = await rl.question("Операция ('+ops.join(', ')+'): ");\n      const second = await rl.question("Второе число: ");\n      const a = Number(first.replace(",", "."));\n      const b = Number(second.replace(",", "."));\n      if (!first.trim() || !second.trim() || !Number.isFinite(a) || !Number.isFinite(b)) {\n        console.log("Введите числа");\n        continue;\n      }\n      try { console.log("Результат:", calculate(a, op.trim(), b)); }\n      catch (error) { console.log(error.message); }\n    }\n  } finally { rl.close(); }\n}\nmain().catch(console.error);';
  }
  const lines=ops.map((op,i)=>'    '+(i?'elif':'if')+' op == "'+op+'":\n        return '+(op==='pct'?'a * b / 100':'a '+op+' b')).join('\n');
  return 'def calculate(a, op, b):\n'+lines+'\n    raise ValueError("Неизвестная операция")\n\n\nwhile True:\n    first = input("Первое число (q — выход): ").strip()\n    if first.lower() == "q":\n        break\n    try:\n        a = float(first.replace(",", "."))\n        op = input("Операция ('+ops.join(', ')+'): ").strip()\n        b = float(input("Второе число: ").replace(",", "."))\n        print("Результат:", calculate(a, op, b))\n    except ZeroDivisionError:\n        print("На ноль делить нельзя")\n    except ValueError as error:\n        print("Ошибка:", error)';
}
function codeAnswer(text,next,last){
  const q=norm(text),isRequest=/(?:напиши|сделай|создай|покажи|пример|код|программ|скрипт|реализуй|генератор)/.test(q);
  const related=last?.topic==='code-calculator'&&/^(?:а\s+|теперь\s+|еще\s+)?(?:на\s+|добавь|сделай|перепиши|с\s+|нужна|нужно)/.test(q);
  const lang=/\b(?:javascript|node(?:\.js)?|js)\b/.test(q)||/джаваскрипт/.test(q)?'javascript':/\bpython\b|питон|пайтон/.test(q)?'python':related?last.data.language:'python';
  if((isRequest&&/калькулятор/.test(q))||related&&(/калькулятор|степен|возвед|остаток|процент|javascript|\bjs\b|python|питон|пайтон/.test(q))){
    const options={power:!!(related&&last.data.power)||/степен|возвед|\*\*/.test(q),remainder:!!(related&&last.data.remainder)||/остаток|модул/.test(q),percent:!!(related&&last.data.percent)||/процент/.test(q)};
    const code=calculatorCode(lang,options);
    const description=lang==='javascript'?'Калькулятор JavaScript для Node.js. Сохраните как calculator.js и запустите node calculator.js.':'Калькулятор на Python 3. Сохраните как calculator.py и запустите python calculator.py.';
    return answer(description+'\n\n'+fenced(lang,code)+'\n\nПоддерживает '+['+','−','×','÷',...(options.power?['степень **']:[]),...(options.remainder?['остаток %']:[]),...(options.percent?['процент pct (b% от a)']:[])].join(', ')+'. Ввод q завершает программу.','code-calculator',{language:lang,...options,code});
  }
  if(!isRequest)return null;
  let code=null,title='';
  if(/угадай\s+число|угадайку/.test(q)&&lang==='python'){
    title='Игра «Угадай число» на Python 3';
    code='import random\n\nsecret = random.randint(1, 100)\nwhile True:\n    try:\n        guess = int(input("Угадай число от 1 до 100: "))\n    except ValueError:\n        print("Введи целое число")\n        continue\n    if guess == secret:\n        print("Угадал!")\n        break\n    print("Больше" if guess < secret else "Меньше")';
  }else if(/таблиц\S*\s+умножен/.test(q)&&lang==='python'){
    title='Таблица умножения от 1 до 10';code='for a in range(1, 11):\n    for b in range(1, 11):\n        print(f"{a * b:3}", end=" ")\n    print()';
  }else if(/палиндром/.test(q)&&lang==='python'){
    title='Проверка палиндрома';code='text = input("Введите текст: ")\nclean = "".join(c.lower() for c in text if c.isalnum())\nprint("Палиндром" if clean == clean[::-1] else "Не палиндром")';
  }else if(/генератор.*парол|парол.*генератор/.test(q)&&lang==='python'){
    title='Генератор случайного пароля с модулем secrets';code='import secrets\nimport string\n\nalphabet = string.ascii_letters + string.digits + "!@#$%"\npassword = "".join(secrets.choice(alphabet) for _ in range(20))\nprint(password)';
  }else if(/hello world|привет.*мир/.test(q)){
    title='Простейшая программа';code=lang==='javascript'?'console.log("Привет, мир!");':'print("Привет, мир!")';
  }
  if(code)return answer(title+':\n\n'+fenced(lang,code),'code-example',{language:lang,code});
  if(/(?:html|веб.?страниц|сайт)/.test(q)&&/прост|пример|страниц/.test(q))return answer('Простейшая страница HTML. Сохраните в index.html и откройте в браузере.\n\n'+fenced('html','<!doctype html>\n<html lang="ru">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Моя страница</title>\n</head>\n<body>\n  <h1>Привет!</h1>\n  <p>Моя первая страница.</p>\n</body>\n</html>'),'code-example',{language:'html'});
  return null;
}
function extractPayload(text){
  const fence=text.match(/(?:^|\n)\x60\x60\x60([\w+-]*)\s*\n([\s\S]*?)\x60\x60\x60/);
  if(fence)return {text:fence[2].trimEnd(),language:fence[1].toLowerCase()};
  const colon=text.indexOf(':');if(colon>=0&&text.slice(colon+1).trim())return {text:text.slice(colon+1).trim()};
  const line=text.indexOf('\n');if(line>=0&&text.slice(line+1).trim())return {text:text.slice(line+1).trim()};
  const quote=text.match(/[«“"](.*)[»”"]\s*[.!?]?$/s);if(quote)return {text:quote[1]};
  return {text:''};
}
function brackets(source,language){
  const stack=[],errors=[];let quote='',escape=false,comment=false,line=1;
  for(let i=0;i<source.length;i++){
    const c=source[i],next=source[i+1];
    if(c==='\n'){line++;comment=false;continue;}
    if(comment)continue;
    if(quote){if(escape){escape=false;continue;}if(c==='\\'){escape=true;continue;}if(c===quote)quote='';continue;}
    if(language==='python'&&c==='#'||language!=='python'&&c==='/'&&next==='/'){comment=true;continue;}
    if(c==='"'||c==="'"||c==='\x60'){quote=c;continue;}
    if('([{'.includes(c))stack.push({c,line});
    else if(')]}'.includes(c)){const opening=stack.pop();if(!opening||'([{'.indexOf(opening.c)!==')]}'.indexOf(c))errors.push('Строка '+line+': лишняя или несовпадающая скобка '+c+'.');}
  }
  if(quote)errors.push('Возможно, строка не закрыта кавычкой.');
  for(const entry of stack.slice(-4))errors.push('Строка '+entry.line+': не закрыта скобка '+entry.c+'.');
  return errors;
}
function reviewCode(source,lang){
  if(!source)return answer('Пришлите код после «Проверь код:» или отдельным сообщением. Проверю базовые ошибки, но запускать чужой код в браузере не буду.','code-prompt');
  if(!lang)lang=/^\s*[\[{]/.test(source)&&/":/.test(source)?'json':/\b(?:def|print|elif|import|except)\b|:\s*\n\s+/.test(source)?'python':'javascript';
  if(lang==='js')lang='javascript';if(lang==='py')lang='python';
  if(lang==='json'){
    try{const data=JSON.parse(source);return answer('JSON корректен. Тип верхнего уровня: '+(Array.isArray(data)?'массив':data===null?'null':typeof data)+'.\n\n'+fenced('json',JSON.stringify(data,null,2)),'code-review');}
    catch(e){return answer('JSON не разбирается: '+e.message+'\nПроверьте кавычки, запятые и скобки.','code-review');}
  }
  const errors=brackets(source,lang),lines=source.split('\n');
  if(lang==='python'){
    for(let i=0;i<lines.length;i++){
      const line=lines[i].trim();if(!line||line.startsWith('#'))continue;
      if(/^(?:async\s+)?(?:def|if|elif|else|for|while|class|try|except|finally|with)\b/.test(line)&&!/:\s*(?:#.*)?$/.test(line)&&!line.includes(':'))errors.push('Строка '+(i+1)+': после заголовка блока обычно нужно двоеточие (:).');
      if(/:\s*(?:#.*)?$/.test(line)&&/^(?:async\s+)?(?:def|if|elif|else|for|while|class|try|except|finally|with)\b/.test(line)){
        let j=i+1;while(j<lines.length&&(!lines[j].trim()||lines[j].trim().startsWith('#')))j++;
        if(j>=lines.length||lines[j].match(/^\s*/)[0].length<=lines[i].match(/^\s*/)[0].length)errors.push('Строка '+(i+1)+': следующий блок должен иметь отступ.');
      }
      if(/^print\s+["']/.test(line))errors.push('Строка '+(i+1)+': в Python 3 используйте print(...).');
    }
  }else if(lang==='javascript'){
    for(let i=0;i<lines.length;i++){
      const line=lines[i];if(/\b(?:let|const|var)\s+[\w$]+\s*=\s*;/.test(line))errors.push('Строка '+(i+1)+': после знака = не хватает значения.');
      if(/console\.logg\b/.test(line))errors.push('Строка '+(i+1)+': вероятно, нужно console.log, а не console.logg.');
    }
  }
  return answer('Локальная статическая проверка ('+lang+'). Код не запускался.\n\n'+(errors.length?errors.slice(0,12).map(e=>'• '+e).join('\n'):'Явных ошибок в проверяемых правилах не найдено.')+'\n\nЭто не компилятор: сложный код, зависимости и логику нужно проверять отдельно.','code-review');
}
const corrections=new Map(Object.entries({
 'превет':'привет','привт':'привет','дила':'дела','пажалуста':'пожалуйста','пожалуста':'пожалуйста','спосибо':'спасибо','севодня':'сегодня','завтро':'завтра','вчерась':'вчера','извени':'извини','извените':'извините','апельсинн':'апельсин','кароче':'короче','короч':'короче','што':'что','чево':'чего','ево':'его','чюдо':'чудо','жыть':'жить','щюка':'щука','делаиш':'делаешь','делаеш':'делаешь','пишиш':'пишешь','незнаю':'не знаю','наврятли':'навряд ли','всмысле':'в смысле','вообщем':'в общем','какбудто':'как будто','потомучто':'потому что','чтото':'что-то','чегото':'чего-то','гдето':'где-то','кудато':'куда-то','ктонибудь':'кто-нибудь','чтонибудь':'что-нибудь','вобще':'вообще','воопще':'вообще','интиресно':'интересно','харошо':'хорошо','хорашо':'хорошо','нормалньо':'нормально','приложэние':'приложение','месенджер':'мессенджер','мессенжер':'мессенджер','програма':'программа','програмировать':'программировать','калькулятар':'калькулятор','компютер':'компьютер','интерестный':'интересный'
}));
export function proofread(source){
  let changes=0,original=source;
  source=source.replace(/[А-Яа-яЁё]+/g,word=>{
    const fix=corrections.get(norm(word));if(!fix)return word;changes++;
    return word===word.toUpperCase()?fix.toUpperCase():word[0]===word[0].toUpperCase()?fix[0].toUpperCase()+fix.slice(1):fix;
  }).replace(/[ \t]+([,.!?;:])/g,'$1').replace(/([,!?;:])(?=[А-Яа-яЁёA-Za-z])/g,'$1 ').replace(/[ \t]{2,}/g,' ').replace(/(^|[.!?]\s+|\n\s*)([а-яa-zё])/g,(_,p,c)=>p+c.toUpperCase());
  source=source.replace(/^Привет\s+(?=(?:как|что|где)\b)/i,'Привет, ');
  // JS word boundary is ASCII-only, so explicitly match Russian greeting.
  source=source.replace(/^Привет\s+(?=как\s|что\s|где\s)/i,'Привет, ');
  if(/^Привет, как дела$/i.test(source))source+='?';
  return {text:source,changes,changed:source!==original};
}
function textAnswer(text,last){
  const q=norm(text),explicit=/(?:исправ|провер|орфограф|опечат|ошибки|грамматик|вычита|пунктуац)/.test(q);
  const isCode=/(?:код|python|javascript|\bjson\b|программ|скрипт)/.test(q)&&!/(?:кодовое слово|программирование это)/.test(q);
  if(/^(?:напиши|создай|сделай|реализуй)\s/.test(q))return null;
  if(explicit&&isCode){
    let payload=extractPayload(text);
    if(!payload.text&&last?.data?.code)payload={text:last.data.code,language:last.data.language};
    if(!payload.language)payload.language=/\bjson\b/.test(q)?'json':/python|питон/.test(q)?'python':/javascript|\bjs\b/.test(q)?'javascript':undefined;
    return reviewCode(payload.text,payload.language);
  }
  if(last?.topic==='code-prompt'&&(/\n|\x60\x60\x60|\b(?:print|def|const|let|function|console)\b/.test(text))){
    const payload=extractPayload(text);return reviewCode(payload.text||text,payload.language);
  }
  if(explicit&&!isCode){
    const payload=extractPayload(text);
    let source=payload.text||text.replace(/^(?:проверь|исправь|поправь)\s+(?:пожалуйста\s+)?(?:этот\s+)?(?:текст|ошибки|опечатки|орфографию)?\s*/i,'').trim();
    if(source===text||!source||/^(?:текст|ошибки|опечатки|орфографию|грамматику|пожалуйста)[.!?]*$/i.test(source))return answer('Пришлите сам текст, например: «Исправь текст: превет как дила». Проверю распространённые опечатки и оформление.','text-prompt');
    const fixed=proofread(source);
    return answer((fixed.changed?'Исправленный вариант:\n\n'+fixed.text:'В проверяемых правилах ошибок не нашёл:\n\n'+source)+'\n\nЛокальная проверка: '+fixed.changes+' слов исправлено. Это не полная проверка грамматики.','text-review');
  }
  if(last?.topic==='text-prompt'){
    const fixed=proofread(text);return answer((fixed.changed?'Исправленный вариант:\n\n'+fixed.text:'В проверяемых правилах ошибок не нашёл:\n\n'+text)+'\n\nЛокальная проверка: '+fixed.changes+' слов исправлено.','text-review');
  }
  if(/(?:посчитай|сколько|количество).*(?:слов|символ)/.test(q)&&extractPayload(text).text){
    const t=extractPayload(text).text;return answer('Слов: '+(t.match(/[\p{L}\p{N}]+/gu)||[]).length+'. Символов с пробелами: '+[...t].length+'. Без пробелов: '+[...t.replace(/\s/g,'')].length+'.','text-review');
  }
  return null;
}
const JOKES=[
 'Почему программист не боится темноты? Потому что всегда работает в тёмной теме.',
 'Кот написал программу. Она работала идеально, пока кто-то не убрал коробку.',
 '— Ты умеешь программировать?\n— Конечно. Главное — чтобы ошибка появлялась не на моей демонстрации.',
 'Интернет пропал на пять минут. Успел познакомиться с людьми, которые живут в моей квартире.',
 'У моего компьютера прекрасная память. Особенно хорошо он помнит, когда я не сохранил файл.',
 'Разработчик открыл 40 вкладок, чтобы понять, почему браузер потребляет много памяти.',
 'Баг — это такая функция, о которой ещё не успели написать в документации.',
 'На собеседовании спросили, знаю ли я Python. Я ответил: да, он был в зоопарке. Теперь я специализируюсь на интерфейсах.',
 'Робот пошёл в отпуск. Поставил статус «не беспокоить» и обновился до понедельника.',
 'Калькулятор решил стать блогером. Теперь он только и делает, что считает подписчиков.',
 '— Как дела у твоего проекта?\n— Отлично! Уже есть иконка и список будущих багов.',
 'Настоящий тест на терпение — видеть 99% загрузки и не нажимать «Обновить».'
];
const RIDDLES=[['Что становится больше, когда из него убирают?','Яма.'],['Что можно сломать, даже не прикасаясь?','Обещание.'],['Что принадлежит тебе, но другие используют чаще?','Твоё имя.'],['Что можно увидеть с закрытыми глазами?','Сон.']];
function funAnswer(q,history,last){
  const n=norm(q),again=/^(?:а\s+)?(?:еще|еще одну|еще один|давай еще|другую|другой)[.!?]*$/.test(n);
  if(last?.topic==='riddle'&&/^(?:ответ|какой ответ|сдаюсь|не знаю|что это)[.!?]*$/.test(n))return answer(last.data.answer,'riddle-answer');
  if(/(?:загадк|загадай)/.test(n)||again&&last?.topic==='riddle'){
    const idx=history.filter(x=>x.topic==='riddle').length%RIDDLES.length;return answer(RIDDLES[idx][0]+'\n\nНапишите «ответ», если хотите подсказку.','riddle',{answer:RIDDLES[idx][1]});
  }
  if(/(?:шутк|анекдот|рассмеш|пошути|прикол)/.test(n)&&!/(?:как|где)\s+(?:найти|открыть|сделать)/.test(n)||again&&last?.topic==='joke'){
    const idx=history.filter(x=>x.topic==='joke').length%JOKES.length;return answer(JOKES[idx],'joke');
  }
  if(/(?:подбрось|кинь|брось).*монет|орел\s+или\s+решка/.test(n))return answer(Math.random()<.5?'Орёл! 🪙':'Решка! 🪙','random');
  if(/(?:брось|кинь|подбрось).*(?:кубик|кость)/.test(n))return answer('Выпало '+(1+Math.floor(Math.random()*6))+' 🎲','random');
  const range=n.match(/случайн\S*\s+числ\S*\s+от\s+(-?\d+)\s+до\s+(-?\d+)/);
  if(range){const a=Number(range[1]),b=Number(range[2]);return Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&b>=a&&b-a<1e9?answer('Выпало '+(a+Math.floor(Math.random()*(b-a+1)))+'.','random'):answer('Укажите допустимый диапазон целых чисел.','random');}
  return null;
}
const KNOWLEDGE=[
 [/\bhtml\b/,'HTML — язык разметки веб-страниц. Он описывает элементы: заголовки, текст, ссылки, изображения и формы. CSS отвечает за оформление, JavaScript — за поведение.'],
 [/\bcss\b/,'CSS задаёт внешний вид веб-страниц: цвета, размеры, расположение и адаптивность. Например, display: flex помогает выстроить элементы в ряд или колонку.'],
 [/\bjavascript\b|джаваскрипт|\bjs\b/,'JavaScript — язык программирования веб-интерфейсов. Он работает в браузере и на сервере через Node.js. С его помощью обрабатывают нажатия, запросы и данные.'],
 [/\bpython\b|питон|пайтон/,'Python — язык программирования с читаемым синтаксисом. На нём пишут автоматизацию, веб-сервисы, анализ данных, ботов и программы для обучения. Для начала: print("Привет!") выводит текст.'],
 [/\bapi\b|апи/,'API — интерфейс, через который программы обмениваются данными или вызывают функции друг друга. Например, приложение отправляет запрос к серверу и получает JSON.'],
 [/\bjson\b/,'JSON — текстовый формат обмена данными. Объекты записывают в фигурных скобках, массивы — в квадратных; ключи строковые, например {"name":"Mini","active":true}.'],
 [/нейросет|искусственн\S*\s+интеллект|^ии$/,'Искусственный интеллект — общее название методов, позволяющих программам решать задачи, требующие человеческих навыков. Нейросеть обучается на примерах, чтобы находить закономерности и делать предсказания. Она может ошибаться.'],
 [/алгоритм/,'Алгоритм — конечная последовательность шагов для решения задачи. Например: получить два числа, сложить их, вывести результат. Хороший алгоритм имеет понятные входные данные и проверяемый результат.'],
 [/интернет/,'Интернет — сеть взаимосвязанных компьютерных сетей. Устройства обмениваются пакетами по протоколам, а DNS сопоставляет доменные имена с сетевыми адресами.'],
 [/процессор|\bcpu\b/,'Процессор выполняет машинные инструкции и вычисления. Производительность зависит не только от частоты, но и от архитектуры, количества ядер, памяти и конкретной задачи.'],
 [/оперативн\S*\s+памят|^озу$/,'Оперативная память (ОЗУ) временно хранит данные и программы, с которыми работает процессор. Обычно её содержимое исчезает при отключении питания, в отличие от SSD.'],
 [/гравитац/,'Гравитация — взаимодействие, связанное с массой и энергией. На поверхности Земли она ускоряет свободно падающие тела примерно на 9,8 м/с²; в общей теории относительности описывается искривлением пространства-времени.'],
 [/почему.*неб\S*.*(?:голуб|син)/,'Молекулы воздуха рассеивают солнечный свет. Короткие волны (синие) рассеиваются сильнее длинных, поэтому в ясный день небо выглядит голубым. На закате длинный путь света через атмосферу усиливает красные оттенки.'],
 [/почему.*мор\S*.*солен/,'Вода растворяет минералы в горных породах; реки переносят соли в океан. Вода испаряется, а большая часть солей остаётся, поэтому морская вода солёная.'],
 [/фотосинтез/,'Фотосинтез — процесс, при котором растения, водоросли и некоторые бактерии используют свет для синтеза органических веществ. У растений из углекислого газа и воды образуются углеводы и выделяется кислород.'],
 [/черн\S*\s+дыр/,'Чёрная дыра — область пространства-времени, из-за горизонта событий которой свет не может выйти наружу. Её обнаруживают, наблюдая движение вещества, гравитационные волны и излучение окружающего газа.'],
 [/что такое.*блокчейн/,'Блокчейн — структура данных, где записи объединены в блоки, а каждый блок содержит криптографическую ссылку на предыдущий. Это помогает обнаруживать изменения истории; конкретные гарантии зависят от протокола.'],
 [/почему.*земл\S*.*кругл/,'Гравитация притягивает вещество к центру планеты, поэтому крупные тела стремятся к форме, близкой к шару. Земля немного сплюснута у полюсов из-за вращения.'],
 [/что такое.*мем/,'Мем — идея, изображение, шутка или формат, который люди копируют, переделывают и распространяют. Интернет-мем часто строится на узнаваемом шаблоне и неожиданном контексте.']
];
const capitals={'россии':'Москва','франции':'Париж','германии':'Берлин','италии':'Рим','испания':'Мадрид','испании':'Мадрид','японии':'Токио','китая':'Пекин','казахстана':'Астана','эстонии':'Таллин','великобритании':'Лондон','сша':'Вашингтон','канады':'Оттава','бразилии':'Бразилиа','австралии':'Канберра','индии':'Нью-Дели','турции':'Анкара','польши':'Варшава','финляндии':'Хельсинки','швеции':'Стокгольм','норвегии':'Осло','южной кореи':'Сеул'};
function helpAnswer(text,last){
  const q=norm(text),background=/(?:фон|обои|оформлени|тему|стиль)/.test(q),room=/(?:одн|этот|конкретн|отдельн|личн|самом)\S*\s+(?:чат|диалог)|в\s+чате|чата\b|одном\s+чат/.test(q);
  if(background&&(room||/(?:как|где|поменя|измен|установ|настро|выбрать|поставить|мессенджер|ssait)/.test(q))||last?.topic==='appearance'&&/(?:чат|весь|везде|все)/.test(q)){
    const isRoom=room||/чат/.test(q)&&!/всех\s+чат|весь\s+мессенджер|во\s+всех/.test(q);
    return answer(isRoom?'Для одного чата:\n1. Откройте нужную переписку и нажмите на её название сверху.\n2. В «Сведения» выберите «Оформление чата».\n3. Откройте вкладку «Обои», выберите фон или «Своё фото».\n\nПроверьте надпись «Этот чат». Фон изменится только у вас для этой переписки.':'Для всего мессенджера нажмите «Стиль» рядом с поиском или откройте Профиль → Оформление. Выберите «Весь мессенджер», затем вкладку «Обои» для фона или «Стили» для темы. Если нужно изменить только одну переписку, напишите «в одном чате».','appearance');
  }
  if(/(?:как|где|хочу|можно).*(?:профил|аватар|ник|имя)/.test(q))return answer('Откройте вкладку «Профиль» и нажмите «Изменить профиль». Полноэкранный редактор позволяет изменить имя, ник, описание, статус, фото и обложку. Нажмите «Сохранить» внизу.','profile');
  if(/(?:как|где).*(?:доску|рисова|смотрет.*вместе|совместн.*видео)/.test(q))return answer('Откройте голосовой или видеозвонок с другом. В подключённом звонке LiveKit доступны кнопки «Доска» и «Смотреть вместе». Для совместного просмотра сначала отправьте обычное видео в этот чат.','calls');
  if(/(?:как|где).*(?:расшифр|голосов.*текст)/.test(q))return answer('В голосовом сообщении нажмите «Аа» или откройте меню сообщения → «Расшифровать голосовое». Выберите язык и начните обработку. Нужен браузер с локальным распознаванием; при необходимости скачайте языковой пакет.','voice');
  if(/(?:как|где).*(?:уведомлен|мут|без звука)/.test(q))return answer('Для отдельного чата: откройте переписку → название сверху → «Настройки» → «Уведомления». Выберите все, только упоминания или без уведомлений. Для общих настроек откройте Профиль → Уведомления.','notifications');
  if(/(?:как|где).*(?:закреп|архив|папк)/.test(q))return answer('В списке чатов откройте контекстное меню нужного чата (удержанием на телефоне или правой кнопкой на ПК). Там можно закрепить, поместить в архив или добавить в папку.','chat-help');
  if(/(?:иде[яий]|придумай).*(?:мессенджер|чат|ssait|функц)/.test(q))return answer('Три идеи для SSAIT Chat:\n• Общий список дел в группе: отмечать задачи галочками и видеть прогресс.\n• Короткие звуковые реакции: нажатие воспроизводит оригинальный сигнал прямо в звонке.\n• Совместные мини-ивенты: выбрать время встречи и проголосовать, кто придёт.\n\nЯ бы начал со списка дел: он полезен каждый день, а не только для развлечения.','ideas');
  return null;
}
function knowledgeAnswer(text){
  const q=norm(text).replace(/[?!]+$/,'').trim();
  if(/^(?:привет|приветик|здарова|здравствуй|добрый день|доброе утро|хай|hello)[.!]?$/.test(q))return answer('Привет! 👋 Чем займёмся: кодом, задачкой или чем-нибудь смешным?','greeting');
  if(/^(?:спасибо|спс|благодарю|круто|отлично)[.!]?$/.test(q))return answer('Пожалуйста! 😊','greeting');
  if(/^(?:как дела|как ты|как жизнь)[.!]?$/.test(q))return answer('Работаю, считаю и шучу. А у тебя как?','greeting');
  if(/(?:что умеешь|что ты умеешь|кто ты|какая.*модель|что можешь)/.test(q))return answer('Я SSAIT Mini. На устройстве умею считать выражения и проценты, создавать некоторые примеры кода, проверять базовые ошибки в Python, JavaScript и JSON, исправлять распространённые опечатки, отвечать на ряд вопросов, подсказывать по SSAIT и рассказывать шутки.\n\nДля других запросов в режиме «Авто» используется существующий сервер SSAIT. Локальные инструменты — это правила, а не универсальная нейросеть.','general');
  if(/^(?:какое сегодня число|сегодняшн.*дата|какой сегодня день|который час|сколько времени|какое время)$/.test(q)){
    const now=new Date();return answer('По часам вашего устройства: '+now.toLocaleString('ru-RU',{weekday:'long',year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit'})+'.','time');
  }
  const capital=q.match(/^(?:какая\s+)?столиц[аы]\s+(.+)$/);
  if(capital&&capitals[capital[1]])return answer('Столица '+capital[1]+': '+capitals[capital[1]]+'.','knowledge');
  if(/(?:что такое|объясни|расскажи|зачем|почему|для чего|что значит)/.test(q)){
    const item=KNOWLEDGE.find(([re])=>re.test(q));if(item)return answer(item[1],'knowledge');
  }
  return null;
}
export function localMiniAnswer(text,history=[]){
  const value=clean(text);if(!value)return null;const last=history.at(-1);
  // Checking/code intent first, so examples and pasted source aren't mistaken for FAQ.
  return textAnswer(value,last)||codeAnswer(value,history,last)||mathAnswer(value,last)||funAnswer(value,history,last)||helpAnswer(value,last)||knowledgeAnswer(value);
}
