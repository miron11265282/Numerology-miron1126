// Numerology widgets: destiny number + Pythagorean square and the oracle; results also appear on the 3D phone.
(function(){
var M={
1:['Лидер','Leader','Ты первопроходец: самостоятельный, смелый и упрямый в хорошем смысле. Лучше всего получается начинать новое и вести за собой.','A pioneer: independent, brave and stubborn in a good way. You shine when starting new things and leading others.'],
2:['Дипломат','Diplomat','Ты чувствуешь людей и умеешь мирить. Сила в партнёрстве, терпении и внимании к мелочам.','You read people and make peace. Your strength is partnership, patience and attention to detail.'],
3:['Творец','Creator','Яркий, общительный, с фантазией. Слова, музыка, рисунки и идеи даются легко. Главное — доводить до конца.','Bright, social and imaginative. Words, music, art and ideas come easily. The trick is finishing them.'],
4:['Строитель','Builder','Надёжный и практичный. Ты делаешь системы, планы и вещи, которые работают годами.','Reliable and practical. You build systems, plans and things that keep working for years.'],
5:['Искатель','Seeker','Свобода, движение, перемены. Ты быстро учишься и не выносишь скуку. Путешествия и новое — твоё топливо.','Freedom, motion, change. You learn fast and hate boredom. Travel and novelty are your fuel.'],
6:['Хранитель','Guardian','Заботливый и ответственный. Дом, семья, друзья и красота вокруг для тебя важнее всего.','Caring and responsible. Home, family, friends and beauty around you matter most.'],
7:['Мудрец','Sage','Аналитик и мечтатель одновременно. Любишь докапываться до сути, нужна тишина, чтобы думать.','Analyst and dreamer at once. You dig for the truth and need quiet to think.'],
8:['Стратег','Strategist','Сила, цели и результат. Умеешь управлять деньгами, людьми и временем. Не забывай отдыхать.','Power, goals and results. You manage money, people and time well. Remember to rest.'],
9:['Гуманист','Humanist','Широкая душа: хочешь сделать мир лучше, сочувствуешь и вдохновляешь. Умеешь отпускать.','A big heart: you want to make the world better, you empathize and inspire. You know how to let go.'],
11:['Вдохновитель','Inspirer','Мастер-число. Сильная интуиция и тонкое чутьё. Ты зажигаешь других, но важно беречь себя.','A master number. Strong intuition and sensitivity. You light others up, but protect your own energy.'],
22:['Архитектор','Architect','Мастер-число. Большие мечты плюс умение их построить. Тебе по плечу проекты на годы вперёд.','A master number. Big dreams plus the skill to build them. Long, ambitious projects suit you.'],
33:['Учитель','Teacher','Мастер-число. Забота, мудрость и желание помогать. Люди тянутся к тебе за советом.','A master number. Care, wisdom and a wish to help. People come to you for advice.']};
var DAY={1:['День начал: стартуй новое.','Day of beginnings: start something.'],2:['День союзов: договаривайся.','Day of unions: make deals.'],3:['День идей: твори и общайся.','Day of ideas: create and chat.'],4:['День порядка: доделай дела.','Day of order: finish tasks.'],5:['День перемен: попробуй новое.','Day of change: try something new.'],6:['День заботы: побудь с близкими.','Day of care: be with loved ones.'],7:['День тишины: подумай и почитай.','Day of quiet: think and read.'],8:['День силы: займись деньгами и целями.','Day of power: money and goals.'],9:['День итогов: отпусти лишнее.','Day of endings: let go.']};
var ZOD=[[1,20,'♑ Козерог','♑ Capricorn'],[2,19,'♒ Водолей','♒ Aquarius'],[3,21,'♓ Рыбы','♓ Pisces'],[4,20,'♈ Овен','♈ Aries'],[5,21,'♉ Телец','♉ Taurus'],[6,21,'♊ Близнецы','♊ Gemini'],[7,23,'♋ Рак','♋ Cancer'],[8,23,'♌ Лев','♌ Leo'],[9,23,'♍ Дева','♍ Virgo'],[10,23,'♎ Весы','♎ Libra'],[11,22,'♏ Скорпион','♏ Scorpio'],[12,22,'♐ Стрелец','♐ Sagittarius'],[12,32,'♑ Козерог','♑ Capricorn']];
var CELL={1:['Характер','Character','воля и уверенность в себе','willpower and self-confidence'],2:['Энергия','Energy','запас сил и обаяние','stamina and charm'],3:['Интерес','Curiosity','тяга к наукам и порядку','love of science and order'],4:['Здоровье','Health','крепость тела','physical strength'],5:['Логика','Logic','интуиция и умение планировать','intuition and planning'],6:['Труд','Work','любовь к делу руками','love of hands-on work'],7:['Удача','Luck','везение и таланты','luck and talents'],8:['Долг','Duty','ответственность и доброта','responsibility and kindness'],9:['Память','Memory','ум и память','intellect and memory']};
var ANS=[['Да','Yes'],['Нет','No'],['Звёзды говорят «да»','The stars say yes'],['Пока рано','Not yet'],['Спроси завтра','Ask tomorrow'],['Без сомнений','Without a doubt'],['Лучше не надо','Better not'],['Число 7 за тебя','Number 7 is on your side'],['Скорее да','Most likely'],['Вселенная думает','The universe is thinking']];
function sum(n){return String(n).split('').reduce(function(a,b){return a+(+b||0)},0)}
function red(n,keep){while(n>9&&!(keep&&(n===11||n===22||n===33)))n=sum(n);return n}
function zodiac(m,dd){for(var i=0;i<ZOD.length;i++){if(m===ZOD[i][0]&&dd<ZOD[i][1])return ZOD[i];if(m===ZOD[i][0])return ZOD[(i+1)%ZOD.length]}return ZOD[0]}
var c=document.createElement('canvas');c.width=600;c.height=1260;var x=c.getContext('2d');window.WCANVAS=c;
function bg(){var g=x.createLinearGradient(0,0,0,1260);g.addColorStop(0,'#16123a');g.addColorStop(1,'#05040f');x.fillStyle=g;x.fillRect(0,0,600,1260);
 x.fillStyle='rgba(255,255,255,.5)';for(var i=0;i<70;i++){var sx=(i*197)%600,sy=(i*331)%1260;x.fillRect(sx,sy,2,2)}x.fillStyle='#fff';x.font='700 30px Unbounded';x.fillText('Нумерология',40,90)}
function idle(){bg();x.fillStyle='#b9b4e8';x.font='500 30px "Golos Text"';x.fillText('Введи дату рождения',40,170);x.fillText('на сайте слева',40,212);window.WDIRTY=1}
var last=null;
function drawSq(lp,cnt,o,z){bg();x.fillStyle='#F2700C';x.font='800 190px Unbounded';x.fillText(lp,40,360);x.fillStyle='#fff';x.font='700 38px "Golos Text"';x.fillText(M[lp][0],40,430);
 x.fillStyle='#b9b4e8';x.font='500 28px "Golos Text"';x.fillText(z[2],40,480);
 var order=[1,4,7,2,5,8,3,6,9];order.forEach(function(n,i){var cx=40+(i%3)*178,cy=560+Math.floor(i/3)*178;x.fillStyle=cnt[n]?'rgba(242,112,12,.18)':'rgba(255,255,255,.06)';x.fillRect(cx,cy,164,164);
  x.fillStyle=cnt[n]?'#fff':'#6a668f';x.font='800 '+(cnt[n]>3?34:46)+'px Unbounded';x.fillText(cnt[n]?String(n).repeat(cnt[n]):'—',cx+16,cy+82);x.font='500 20px "Golos Text"';x.fillStyle='#b9b4e8';x.fillText(CELL[n][0],cx+16,cy+140)});
 window.WDIRTY=1}
function drawAns(q,a){bg();x.fillStyle='#b9b4e8';x.font='500 28px "Golos Text"';wrap(q||'Твой вопрос',40,200,520,38);x.fillStyle='#F2700C';x.beginPath();x.arc(300,640,190,0,7);x.fill();x.fillStyle='#16123a';x.beginPath();x.arc(300,640,120,0,7);x.fill();
 x.fillStyle='#fff';x.font='700 34px "Golos Text"';x.textAlign='center';wrap(a,300,630,220,40);x.textAlign='left';window.WDIRTY=1}
function wrap(t,X,Y,W,lh){var w=t.split(' '),l='',y=Y;w.forEach(function(s){if(x.measureText(l+s).width>W&&l){x.fillText(l.trim(),X,y);y+=lh;l=''}l+=s+' '});x.fillText(l.trim(),X,y)}
var f=document.getElementById('nf'),o=document.getElementById('nfo');
if(f)f.onsubmit=function(e){e.preventDefault();var v=document.getElementById('bd').value;if(!v)return;var p=v.split('-').map(Number),Y=p[0],Mo=p[1],D=p[2];
 var lp=red(sum(Y)+sum(Mo)+sum(D),true),z=zodiac(Mo,D),t=new Date(),pd=red(red(sum(Mo)+sum(D)+sum(t.getFullYear()))+sum(t.getMonth()+1)+sum(t.getDate()));
 var ds=String(D)+String(Mo)+String(Y),a=sum(ds),b=sum(a),c1=Math.abs(a-2*(+String(D)[0])),e=sum(c1),all=ds+a+b+c1+e,cnt={};for(var i=1;i<=9;i++)cnt[i]=0;all.split('').forEach(function(ch){if(ch>'0')cnt[ch]++});
 var strong=[],weak=[];for(i=1;i<=9;i++){if(cnt[i]>=3)strong.push(CELL[i][0].toLowerCase());if(!cnt[i])weak.push(CELL[i][0].toLowerCase())}
 o.innerHTML='<p><b>'+lp+'</b>'+M[lp][0]+'. '+M[lp][2]+'</p><p>Знак: '+z[2]+'. Твоё число на сегодня: '+pd+'. '+DAY[pd][0]+'</p>'+(strong.length?'<p>Сильнее всего в квадрате: '+strong.join(', ')+'.</p>':'')+(weak.length?'<p>Пустые клетки: '+weak.join(', ')+'.</p>':'');
 last=[lp,cnt,o,z];drawSq(lp,cnt,o,z);try{localStorage.setItem('nm_bd',v)}catch(_){}};
var q=document.getElementById('oq'),ob=document.getElementById('ob'),oo=document.getElementById('oo');
if(ob)ob.onclick=function(){var a=ANS[Math.random()*ANS.length|0][0];oo.innerHTML='<b>'+(1+Math.random()*9|0)+'</b>'+a;drawAns(q.value.trim(),a)};
if(q)q.onkeydown=function(e){if(e.key==='Enter')ob.click()};
idle();try{var sv=localStorage.getItem('nm_bd');if(sv){document.getElementById('bd').value=sv;f.requestSubmit?f.requestSubmit():f.onsubmit(new Event('submit'))}}catch(_){}
})();
