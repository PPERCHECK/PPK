import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {calculate,localMiniAnswer,proofread} from '../chat/mini-tools.mjs';
test('calculator safely handles precedence, powers, percentages and errors without eval',()=>{
 assert.equal(calculate('2+3*4'),14);
 assert.equal(calculate('(2+3)*4'),20);
 assert.equal(calculate('-2^2'),-4);
 assert.equal(calculate('2^-2'),0.25);
 assert.equal(calculate('2,5+1,5'),4);
 assert.throws(()=>calculate('9/0'),/ноль/);
 assert.throws(()=>calculate('alert(1)'),/арифметическое/);
 assert.throws(()=>calculate('2+(3*4'),/скобки/);
 let a=localMiniAnswer('20% от 300');assert.equal(a.data.value,60);
 assert.equal(localMiniAnswer('а если 30%?',[a]).data.value,90);
 assert.match(localMiniAnswer('сколько процентов составляет 10 от 50').text,/20%/);
});
test('calculator code is valid and adapts to follow-up requirements/language',()=>{
 const first=localMiniAnswer('Напиши калькулятор на Python');
 assert.equal(first.topic,'code-calculator');
 const second=localMiniAnswer('добавь степень',[first]);assert.match(second.data.code,/return a \*\* b/);
 const third=localMiniAnswer('добавь проценты',[second]);assert.match(third.data.code,/a \* b \/ 100/);
 const python=spawnSync('python3',['-c','compile(__import__("sys").stdin.read(),"<generated>","exec")'],{input:third.data.code,encoding:'utf8'});assert.equal(python.status,0,python.stderr);
 const run=spawnSync('python3',['-c',third.data.code],{input:'2\n**\n3\n200\npct\n10\n2\n/\n0\nq\n',encoding:'utf8'});assert.equal(run.status,0,run.stderr);assert.match(run.stdout,/8\.0/);assert.match(run.stdout,/20\.0/);assert.match(run.stdout,/На ноль/);
 const js=localMiniAnswer('а на JS?',[third]);assert.equal(js.data.language,'javascript');assert.match(js.data.code,/a \*\* b/);assert.match(js.data.code,/a \* b \/ 100/);
 const check=spawnSync(process.execPath,['--check','-'],{input:js.data.code,encoding:'utf8'});assert.equal(check.status,0,check.stderr);
});
test('static code review reports known errors rather than running arbitrary code',()=>{
 const a=localMiniAnswer('Проверь код Python:\ndef hello()\nprint("hi")');assert.match(a.text,/двоеточие/);assert.match(a.text,/Код не запускался/);
 const b=localMiniAnswer('Проверь код JS:\nconst x = ;');assert.match(b.text,/не хватает значения/);
 const c=localMiniAnswer('Проверь JSON: {"a":1}');assert.match(c.text,/корректен/);
 assert.match(localMiniAnswer('Проверь JSON: {"a":}').text,/не разбирается/);
 const prompt=localMiniAnswer('Проверь код');assert.equal(prompt.topic,'code-prompt');
 assert.equal(localMiniAnswer('def hello():\nprint("hi")',[prompt]).topic,'code-review');
});
test('text, contextual app help, jokes and ordinary knowledge',()=>{
 assert.equal(proofread('превет как дила').text,'Привет, как дела?');
 assert.match(localMiniAnswer('Исправь текст: превет как дила').text,/Привет, как дела\?/);
 const help=localMiniAnswer('Как поменять фон в одном чате?');assert.match(help.text,/Оформление чата/);assert.match(help.text,/Этот чат/);
 assert.match(localMiniAnswer('а для всех чатов?',[help]).text,/Весь мессенджер/);
 const joke=localMiniAnswer('Расскажи шутку');assert.notEqual(localMiniAnswer('ещё',[joke]).text,joke.text);
 const riddle=localMiniAnswer('Загадай загадку');assert.equal(localMiniAnswer('ответ',[riddle]).text,riddle.data.answer);
 assert.match(localMiniAnswer('Что такое API?').text,/интерфейс/);
 assert.match(localMiniAnswer('Столица Японии').text,/Токио/);
 assert.equal(localMiniAnswer('Какая сейчас погода в Москве?'),null);
});
