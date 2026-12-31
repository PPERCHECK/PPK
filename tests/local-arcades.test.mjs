import test from 'node:test';
import assert from 'node:assert/strict';
import {createBreakout,stepBreakout,createJumper,stepJumper,createMatchBoard,findMatches,findMove,collapseBoard} from '../chat/local-arcades.mjs';
test('breakout: collision, score, next wave, lives and terminal state',()=>{
 const s=createBreakout();s.phase='playing';
 for(let i=0;i<240;i++)stepBreakout(s,1/120,0,240);
 assert.ok(s.score>=10);assert.ok(s.bricks.some(b=>b.hp===0));
 const last=s.bricks.find(b=>b.hp>0);for(const b of s.bricks)b.hp=b===last?1:0;
 s.ball={x:last.x+last.w/2,y:last.y+last.h+9,vx:0,vy:-330};s.phase='playing';stepBreakout(s,.02);
 assert.equal(s.level,2);assert.equal(s.phase,'ready');assert.ok(s.bricks.every(b=>b.hp>0));
 for(let n=0;n<3;n++){s.phase='playing';s.ball.y=580;s.ball.vy=300;stepBreakout(s,.02);}
 assert.equal(s.lives,0);assert.equal(s.phase,'over');
});
test('jumper: auto-bounce, camera progression, stars and fall',()=>{
 const s=createJumper(()=>.5);s.phase='playing';
 for(let i=0;i<240;i++)stepJumper(s,1/120,0,240);
 assert.ok(s.climb>0);assert.ok(s.score>0);assert.ok(s.stars>0);assert.equal(s.phase,'playing');
 s.player.y=700;s.player.vy=200;stepJumper(s,.02);assert.equal(s.phase,'over');
});
test('match-3: generated boards have legal swaps, match detection and refill',()=>{
 for(let i=0;i<40;i++){const board=createMatchBoard();assert.equal(board.length,64);assert.equal(findMatches(board).size,0);const [a,b]=findMove(board);[board[a],board[b]]=[board[b],board[a]];const matches=findMatches(board);assert.ok(matches.size>=3);const next=collapseBoard(board,matches);assert.equal(next.length,64);assert.ok(next.every(x=>Number.isInteger(x)&&x>=0&&x<6));}
 const forced=createMatchBoard(()=>0);assert.equal(findMatches(forced).size,0);assert.ok(findMove(forced));
});
