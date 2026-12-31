import {icon} from '../studio/icons.js?v=20001';

const glyphs = {
 saitok:'PlayCircle',
 messenger:'MessagesSquare',assistant:'Sparkles','chat-games':'Gamepad2',account:'UserRound',store:'Package',install:'MonitorSmartphone','tool-catalog':'LayoutGrid','game-catalog':'Gamepad2',
 photo:'Camera',beats:'Music2',pdf:'FileText',qr:'QrCode',percent:'Percent',units:'ArrowLeftRight',ratio:'Ratio',clockcalc:'Timer',dates:'CalendarDays',json:'Code',palette:'Palette',audio:'AudioWaveform',text:'LetterText',focus:'Focus',collage:'Grid2X2',notes:'NotebookPen',pixel:'Grid3X3',sound:'Headphones',
 ncs:'Race',tower:'Tower',order:'ListTodo',game:'Building',gta:'City',crafting:'Cube',drift:'Wheel',runner:'Runner',puzzle:'Puzzle',typing:'Keyboard',memory:'BrainCircuit',
};
const custom = {
 Percent:'<path d="M5 19 19 5"/><circle cx="7" cy="7" r="3"/><circle cx="17" cy="17" r="3"/>',
 Race:'<path d="M3 16v-4l2-2 2-4h10l2 4 2 2v4zM7 10h10M7 13h.01M17 13h.01M6 17v2M18 17v2"/>',
 Tower:'<rect x="3" y="15" width="18" height="5" rx="1"/><rect x="5" y="9" width="14" height="5" rx="1"/><rect x="8" y="3" width="8" height="5" rx="1"/>',
 Building:'<path d="M3 21h18M4 21V8h7v13M11 21V3h9v18M7 11h1M7 15h1M15 7h1M15 11h1M15 15h1"/>',
 City:'<path d="M2 21h20M4 21V12h5v9M9 21V4h6v17M15 21V9h5v12M11 7h2M11 11h2M11 15h2M17 13h1M17 17h1"/>',
 Cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>',
 Wheel:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 15v6M9 11l-5-3M15 11l5-3"/>',
 Runner:'<path d="m14 7-5 5 4 3-2 5M8 11l-4 3M14 9l2 3h4M13 15l4 4"/><circle cx="16" cy="4" r="2"/>',
 Puzzle:'<path d="M4 4h6a2.5 2.5 0 1 1 5 0h5v6a2.5 2.5 0 1 1 0 5v5h-6a2.5 2.5 0 1 0-5 0H4v-6a2.5 2.5 0 1 0 0-5z"/>',
};
// Only trusted catalog IDs determine SVG contents; never accepts user query markup.
export function resultIcon(item,size=22) {
 const name=glyphs[item.id]||({Игры:'Gamepad2',Инструменты:'LayoutGrid',Сервисы:'Package'}[item.category])||'Package';
 return custom[name]?'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+custom[name]+'</svg>':icon(name,size);
}
