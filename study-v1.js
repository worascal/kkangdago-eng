
"use strict";
/* ================= helpers ================= */
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function shuffle(arr){
  var a=arr.slice();
  for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; }
  return a;
}
function fmt(n){ return n.toLocaleString("ko-KR"); }

/* question shape: {label,text,sub,correct,wrong[3],hint,say}  (say = English to read aloud, optional) */
function X(label,text,sub,correct,wrong,hint,say){
  return {label:label,text:text,sub:sub||"",correct:correct,wrong:wrong,hint:hint||"",say:say||""};
}

/* ================= word banks: [english, korean, picture?] ================= */
var COLORS=[["red","빨강","🟥"],["blue","파랑","🟦"],["yellow","노랑","🟨"],["green","초록","🟩"],["black","검정","⬛"],["white","하양","⬜"],["pink","분홍","🩷"],["orange","주황","🟧"],["purple","보라","🟪"],["brown","갈색","🟫"]];
var ANIMALS=[["dog","개","🐶"],["cat","고양이","🐱"],["pig","돼지","🐷"],["cow","소","🐮"],["horse","말","🐴"],["duck","오리","🦆"],["bear","곰","🐻"],["lion","사자","🦁"],["tiger","호랑이","🐯"],["elephant","코끼리","🐘"],["monkey","원숭이","🐵"],["rabbit","토끼","🐰"]];
var NUMBERS1=[["one","하나","1"],["two","둘","2"],["three","셋","3"],["four","넷","4"],["five","다섯","5"],["six","여섯","6"],["seven","일곱","7"],["eight","여덟","8"],["nine","아홉","9"],["ten","열","10"]];
var FRUITS=[["apple","사과","🍎"],["banana","바나나","🍌"],["orange","오렌지","🍊"],["grape","포도","🍇"],["strawberry","딸기","🍓"],["watermelon","수박","🍉"],["peach","복숭아","🍑"],["pear","배","🍐"],["lemon","레몬","🍋"],["melon","멜론","🍈"]];
var BODY=[["head","머리"],["eye","눈"],["ear","귀"],["nose","코"],["mouth","입"],["hand","손"],["foot","발"],["leg","다리"],["arm","팔"],["hair","머리카락"]];
var SCHOOL=[["book","책"],["pencil","연필"],["eraser","지우개"],["bag","가방"],["desk","책상"],["chair","의자"],["ruler","자"],["crayon","크레용"],["notebook","공책"],["scissors","가위"]];
var ACTIONS=[["run","달리다"],["jump","뛰다"],["swim","수영하다"],["sing","노래하다"],["dance","춤추다"],["read","읽다"],["write","쓰다"],["draw","그리다"],["eat","먹다"],["sleep","자다"]];
var PLACES1=[["home","집"],["school","학교"],["park","공원"],["zoo","동물원"],["store","가게"],["hospital","병원"],["library","도서관"],["beach","해변"],["farm","농장"],["market","시장"]];
var ADJ1=[["big","큰"],["small","작은"],["tall","키 큰"],["long","긴"],["happy","행복한"],["sad","슬픈"],["hot","뜨거운"],["cold","차가운"],["fast","빠른"],["slow","느린"]];
var DAYS=[["Monday","월요일"],["Tuesday","화요일"],["Wednesday","수요일"],["Thursday","목요일"],["Friday","금요일"],["Saturday","토요일"],["Sunday","일요일"]];
var WEATHER=[["sunny","맑은","☀️"],["rainy","비 오는","🌧️"],["cloudy","흐린","☁️"],["snowy","눈 오는","🌨️"],["windy","바람 부는","💨"],["hot","더운","🥵"],["cold","추운","🥶"],["warm","따뜻한","🌤️"]];
var NUMBERS2=[["eleven","열하나","11"],["twelve","열둘","12"],["thirteen","열셋","13"],["fourteen","열넷","14"],["fifteen","열다섯","15"],["sixteen","열여섯","16"],["seventeen","열일곱","17"],["eighteen","열여덟","18"],["nineteen","열아홉","19"],["twenty","스물","20"]];
var FAMILY=[["dad","아빠"],["mom","엄마"],["brother","형·오빠"],["sister","누나·언니"],["baby","아기"],["grandfather","할아버지"],["grandmother","할머니"],["uncle","삼촌"],["aunt","이모·고모"],["cousin","사촌"]];
var FOOD=[["rice","밥"],["bread","빵"],["milk","우유"],["egg","달걀"],["cheese","치즈"],["chicken","닭고기"],["fish","생선"],["soup","수프"],["cake","케이크"],["juice","주스"]];
var SUBJECTS=[["Korean","국어"],["math","수학"],["English","영어"],["science","과학"],["music","음악"],["art","미술"],["history","역사"],["computer","컴퓨터"]];
var PLACES2=[["bank","은행"],["post office","우체국"],["station","역"],["airport","공항"],["restaurant","식당"],["museum","박물관"],["theater","극장"],["bakery","빵집"],["pharmacy","약국"],["playground","놀이터"]];
var DAILY=[["get up","일어나다"],["wash my face","세수하다"],["brush my teeth","양치하다"],["eat breakfast","아침을 먹다"],["go to school","학교에 가다"],["do homework","숙제를 하다"],["watch TV","텔레비전을 보다"],["go to bed","자러 가다"]];
var HOBBY=[["soccer","축구"],["baseball","야구"],["basketball","농구"],["tennis","테니스"],["piano","피아노"],["violin","바이올린"],["swimming","수영"],["skating","스케이트"],["drawing","그림 그리기"],["cooking","요리"]];
var JOBS=[["teacher","선생님"],["doctor","의사"],["nurse","간호사"],["cook","요리사"],["farmer","농부"],["singer","가수"],["driver","운전사"],["police officer","경찰관"],["firefighter","소방관"],["scientist","과학자"]];
var FEELINGS=[["tired","피곤한"],["hungry","배고픈"],["thirsty","목마른"],["sick","아픈"],["angry","화난"],["scared","무서운"],["surprised","놀란"],["excited","신난"],["bored","지루한"],["busy","바쁜"]];
var NATURE=[["spring","봄"],["summer","여름"],["fall","가을"],["winter","겨울"],["mountain","산"],["river","강"],["sea","바다"],["island","섬"],["forest","숲"],["sky","하늘"]];

/* ================= levels =================
   bank: {name:힌트용 분류, label:문제 라벨, pairs:단어장} → 영어→뜻, 뜻→영어 두 방향으로 출제
   alpha: "upper" 대문자→소문자 / "lower" 소문자→대문자
   items: 직접 쓴 문제 (문장 빈칸·순서·문법 등) */
var LEVELS=[
{ id:"1-1", grade:1, sem:1, color:"#ff6b5e",
  topics:"알파벳 대소문자 · 색깔 단어",
  example:"A의 소문자는?",
  guide:"영어를 처음 만나는 단계예요. 알파벳 대문자와 소문자가 짝을 이루는 것을 익히고, 색깔처럼 눈으로 바로 확인할 수 있는 단어부터 시작해요. 글자 모양을 소리 내어 읽어보면 금방 익숙해져요.",
  alpha:"upper",
  banks:[{name:"색깔",label:"색깔 단어",pairs:COLORS}],
  items:[
    X("인사말","Hello의 뜻은?","","안녕",["잘 가","고마워","미안해"],"만났을 때 하는 인사예요.","Hello"),
    X("인사말","Goodbye의 뜻은?","","잘 가",["안녕","고마워","축하해"],"헤어질 때 하는 인사예요.","Goodbye")
  ]},
{ id:"1-2", grade:1, sem:2, color:"#ff8a3d",
  topics:"알파벳 소문자 · 동물과 숫자 단어",
  example:"a의 대문자는?",
  guide:"소문자를 보고 대문자를 찾는 연습으로 알파벳 짝을 완성해요. 동물 이름과 숫자 one부터 ten까지, 그림과 함께 외우기 좋은 기초 단어를 다뤄요.",
  alpha:"lower",
  banks:[{name:"동물",label:"동물 단어",pairs:ANIMALS},{name:"숫자",label:"숫자 단어",pairs:NUMBERS1}],
  items:[
    X("인사말","Thank you의 뜻은?","","고마워",["미안해","안녕","잘 자"],"도움을 받았을 때 하는 말이에요.","Thank you"),
    X("인사말","'미안해'는 영어로?","","Sorry",["Hello","Please","Yes"],"사과할 때 쓰는 말이에요.")
  ]},
{ id:"2-1", grade:2, sem:1, color:"#f5a623",
  topics:"과일 · 몸 · 학용품 단어",
  example:"apple의 뜻은?",
  guide:"과일, 몸의 부분, 학용품처럼 매일 보는 물건의 영어 이름을 익혀요. 단어를 외울 때는 실제 물건을 가리키며 소리 내어 말해보는 게 가장 효과적이에요.",
  banks:[{name:"과일",label:"과일 단어",pairs:FRUITS},{name:"몸",label:"몸 단어",pairs:BODY},{name:"학용품",label:"학용품 단어",pairs:SCHOOL}],
  items:[
    X("인사말","Good morning의 뜻은?","","좋은 아침이야",["잘 자","맛있게 먹어","축하해"],"아침에 하는 인사예요.","Good morning"),
    X("인사말","Good night의 뜻은?","","잘 자",["좋은 아침이야","어서 와","잘 가"],"밤에 잠들기 전 하는 인사예요.","Good night"),
    X("단어 뜻","Yes의 뜻은?","","네, 그래",["아니","글쎄","몰라"],"긍정할 때 쓰는 말이에요.","Yes"),
    X("단어 뜻","No의 뜻은?","","아니",["네","좋아","맞아"],"부정할 때 쓰는 말이에요.","No")
  ]},
{ id:"2-2", grade:2, sem:2, color:"#e8b400",
  topics:"동작 · 장소 · 모양을 나타내는 말",
  example:"run의 뜻은?",
  guide:"달리다, 뛰다 같은 동작 단어와 공원, 동물원 같은 장소, 크다·작다 같은 표현을 배워요. 몸으로 흉내 내며 외우면 동작 단어는 금방 익혀져요.",
  banks:[{name:"동작",label:"동작 단어",pairs:ACTIONS},{name:"장소",label:"장소 단어",pairs:PLACES1},{name:"모양·느낌",label:"표현 단어",pairs:ADJ1}],
  items:[
    X("문장 뜻","I am happy.의 뜻은?","","나는 행복해.",["나는 슬퍼.","나는 배고파.","나는 졸려."],"happy는 '행복한'이라는 뜻이에요.","I am happy."),
    X("문장 뜻","This is a dog.의 뜻은?","","이것은 개야.",["저것은 고양이야.","나는 개를 좋아해.","개가 달려."],"This is는 '이것은 ~야'라는 뜻이에요.","This is a dog."),
    X("교실 영어","Stand up.의 뜻은?","","일어서.",["앉아.","책을 펴.","조용히 해."],"stand는 '서다'라는 뜻이에요.","Stand up."),
    X("교실 영어","Sit down.의 뜻은?","","앉아.",["일어서.","눈을 감아.","손을 들어."],"sit은 '앉다'라는 뜻이에요.","Sit down."),
    X("교실 영어","Open your book.의 뜻은?","","책을 펴.",["책을 덮어.","책을 읽어.","책을 줘."],"open은 '열다, 펴다'라는 뜻이에요.","Open your book."),
    X("교실 영어","Close your eyes.의 뜻은?","","눈을 감아.",["눈을 떠.","입을 벌려.","귀를 막아."],"close는 '닫다, 감다'라는 뜻이에요.","Close your eyes.")
  ]},
{ id:"3-1", grade:3, sem:1, color:"#2ec4a6",
  topics:"인사 · 요일 · 날씨 · 숫자 11~20",
  example:"Monday의 뜻은?",
  guide:"3학년부터 학교에서 영어를 본격적으로 배워요. 인사하고 이름과 나이를 말하는 표현, 요일과 날씨, 11부터 20까지의 숫자가 첫 학기의 핵심이에요.",
  banks:[{name:"요일",label:"요일 단어",pairs:DAYS},{name:"날씨",label:"날씨 단어",pairs:WEATHER},{name:"숫자",label:"숫자 단어",pairs:NUMBERS2}],
  items:[
    X("인사 표현","How are you?의 뜻은?","","어떻게 지내니?",["몇 살이니?","어디에 사니?","무엇을 좋아하니?"],"안부를 묻는 인사예요.","How are you?"),
    X("인사 표현","I'm fine, thank you.의 뜻은?","","잘 지내, 고마워.",["나는 열 살이야.","만나서 반가워.","나중에 보자."],"How are you?에 대한 대답이에요.","I'm fine, thank you."),
    X("자기소개","What's your name?의 뜻은?","","네 이름은 뭐니?",["몇 살이니?","어디에서 왔니?","무엇을 원하니?"],"name은 '이름'이라는 뜻이에요.","What's your name?"),
    X("빈칸 채우기","My name is ___.","자기 이름을 말할 때 빈칸에 알맞은 것은?","Jinsu",["fine","Korea","seven"],"이름이 들어가는 자리예요."),
    X("인사 표현","Nice to meet you.의 뜻은?","","만나서 반가워.",["잘 지내니?","고마워.","잘 가."],"처음 만났을 때 하는 말이에요.","Nice to meet you."),
    X("자기소개","How old are you?의 뜻은?","","몇 살이니?",["이름이 뭐니?","어디에 사니?","어떻게 지내니?"],"old가 들어가면 나이를 묻는 말이에요.","How old are you?"),
    X("빈칸 채우기","I'm ten years ___.","","old",["fine","name","happy"],"나이를 말할 때는 years old라고 해요."),
    X("자기소개","Where are you from?의 뜻은?","","어디에서 왔니?",["어디에 가니?","누구니?","몇 살이니?"],"출신지를 묻는 말이에요.","Where are you from?"),
    X("빈칸 채우기","I'm from ___.","한국에서 왔다고 말할 때","Korea",["fine","ten","name"],"나라 이름이 들어가는 자리예요."),
    X("인사 표현","See you later.의 뜻은?","","나중에 보자.",["지금 보자.","어제 봤어.","볼 수 없어."],"헤어질 때 하는 말이에요.","See you later."),
    X("인사 표현","Thank you.에 대한 대답으로 알맞은 것은?","","You're welcome.",["I'm fine.","Goodbye.","Yes, I do."],"'천만에요'라는 뜻의 대답이에요.")
  ]},
{ id:"3-2", grade:3, sem:2, color:"#1a9e6b",
  topics:"가족 · 음식 · 좋아하는 것 말하기",
  example:"mother의 뜻은?",
  guide:"가족과 음식 단어를 배우고, 좋아하는 것과 원하는 것을 영어로 말해요. Do you like ~?로 묻고 Yes, I do.로 대답하는 짝을 익히는 게 중요해요.",
  banks:[{name:"가족",label:"가족 단어",pairs:FAMILY},{name:"음식",label:"음식 단어",pairs:FOOD}],
  items:[
    X("빈칸 채우기","Do you like apples?","Yes, I ___.","do",["am","can","is"],"Do로 물으면 do로 대답해요."),
    X("빈칸 채우기","Do you like milk?","No, I ___.","don't",["am not","can't","isn't"],"Do로 물으면 don't로 부정해요."),
    X("문장 순서","'나는 축구를 좋아해.'를 영어로 바르게 쓴 것은?","","I like soccer.",["I am soccer.","Soccer I like.","I soccer like."],"주어 I 다음에 like가 와요."),
    X("가족 소개","Who is he?의 뜻은?","","그는 누구니?",["그는 어디 있니?","그는 몇 살이니?","그는 무엇을 하니?"],"who는 '누구'라는 뜻이에요.","Who is he?"),
    X("빈칸 채우기","She is my ___.","그녀는 우리 엄마예요.","mother",["father","brother","baby"],"엄마는 mother예요."),
    X("빈칸 채우기","He is my ___.","그는 우리 할아버지예요.","grandfather",["grandmother","uncle","cousin"],"할아버지는 grandfather예요."),
    X("빈칸 채우기","This is my ___.","이쪽은 우리 누나예요.","sister",["brother","dad","baby"],"누나·언니는 sister예요."),
    X("표현 뜻","What do you want?의 뜻은?","","무엇을 원하니?",["무엇을 좋아하니?","무엇을 하니?","무엇이니?"],"want는 '원하다'라는 뜻이에요.","What do you want?"),
    X("빈칸 채우기","I want some ___.","우유를 원해요.","milk",["bread","egg","cake"],"우유는 milk예요."),
    X("빈칸 채우기","I don't like ___.","생선을 좋아하지 않아요.","fish",["rice","juice","cheese"],"생선은 fish예요."),
    X("가족 소개","How many brothers do you have?의 뜻은?","","형제가 몇 명 있니?",["형제는 누구니?","형제는 어디 있니?","형제를 좋아하니?"],"How many는 개수를 물을 때 써요.","How many brothers do you have?"),
    X("문장 순서","단어를 순서대로 배열한 문장은?","like / I / bananas","I like bananas.",["Like I bananas.","Bananas like I.","I bananas like."],"주어 I가 맨 앞에 와요.")
  ]},
{ id:"4-1", grade:4, sem:1, color:"#3a86ff",
  topics:"시간 · 위치 · 학교 과목과 장소",
  example:"It's ___ the desk.",
  guide:"몇 시인지 묻고 답하기, 물건이 어디 있는지 on·in·under로 말하기를 배워요. 학교 과목과 동네 장소 단어도 함께 익혀요.",
  banks:[{name:"학교 과목",label:"과목 단어",pairs:SUBJECTS},{name:"장소",label:"장소 단어",pairs:PLACES2}],
  items:[
    X("시간 표현","What time is it?의 뜻은?","","몇 시니?",["오늘은 무슨 요일이니?","날씨가 어때?","어디에 있니?"],"time은 '시간'이라는 뜻이에요.","What time is it?"),
    X("빈칸 채우기","It's seven ___.","7시예요.","o'clock",["time","day","clock"],"정각을 말할 때는 o'clock을 붙여요."),
    X("위치 표현","Where is my bag?의 뜻은?","","내 가방은 어디 있니?",["내 가방은 무엇이니?","내 가방을 좋아하니?","내 가방은 몇 개니?"],"where는 '어디'라는 뜻이에요.","Where is my bag?"),
    X("빈칸 채우기","It's ___ the desk.","책상 위에 있어요.","on",["in","under","behind"],"위에 닿아 있을 때는 on을 써요."),
    X("빈칸 채우기","It's ___ the box.","상자 안에 있어요.","in",["on","under","next to"],"안에 있을 때는 in을 써요."),
    X("빈칸 채우기","It's ___ the chair.","의자 아래에 있어요.","under",["on","in","behind"],"아래에 있을 때는 under를 써요."),
    X("빈칸 채우기","It's ___ the door.","문 뒤에 있어요.","behind",["on","in","under"],"뒤에 있을 때는 behind를 써요."),
    X("날씨 표현","How's the weather today?의 뜻은?","","오늘 날씨 어때?",["오늘은 무슨 요일이니?","오늘 몇 시니?","오늘 어디 가니?"],"weather는 '날씨'라는 뜻이에요.","How's the weather today?"),
    X("빈칸 채우기","It's ___.","비가 와요.","rainy",["sunny","snowy","windy"],"rain(비)에서 온 말이에요."),
    X("빈칸 채우기","It's ___.","눈이 와요.","snowy",["rainy","sunny","cloudy"],"snow(눈)에서 온 말이에요."),
    X("요일 표현","What day is it today?의 뜻은?","","오늘은 무슨 요일이니?",["오늘 날씨 어때?","오늘 몇 시니?","오늘 어디 가니?"],"day는 '요일·날'이라는 뜻이에요.","What day is it today?"),
    X("빈칸 채우기","It's ___.","오늘은 월요일이에요.","Monday",["Tuesday","Friday","Sunday"],"월요일은 Monday예요."),
    X("표현 뜻","Don't run.의 뜻은?","","뛰지 마.",["뛰어.","천천히 걸어.","멈춰."],"Don't는 '~하지 마'라는 뜻이에요.","Don't run."),
    X("표현 뜻","Be careful!의 뜻은?","","조심해!",["빨리 해!","괜찮아!","축하해!"],"위험할 때 하는 말이에요.","Be careful!"),
    X("문장 순서","단어를 순서대로 배열한 문장은?","is / Where / my pencil / ?","Where is my pencil?",["Where my pencil is?","Is where my pencil?","My pencil where is?"],"의문사는 맨 앞에 와요.")
  ]},
{ id:"4-2", grade:4, sem:2, color:"#4361ee",
  topics:"할 수 있는 것 · 제안하기 · 하루 일과",
  example:"Can you swim?",
  guide:"can으로 할 수 있는 일을 말하고, Let's로 함께 하자고 제안해요. 일어나서 학교에 가기까지 하루 일과 표현도 이 학기에 배워요.",
  banks:[{name:"하루 일과",label:"일과 표현",pairs:DAILY},{name:"운동·취미",label:"취미 단어",pairs:HOBBY}],
  items:[
    X("can 표현","Can you swim?의 뜻은?","","수영할 수 있니?",["수영을 좋아하니?","수영하러 가니?","수영을 했니?"],"can은 '~할 수 있다'라는 뜻이에요.","Can you swim?"),
    X("빈칸 채우기","Can you swim?","Yes, I ___.","can",["do","am","like"],"Can으로 물으면 can으로 대답해요."),
    X("빈칸 채우기","Can you dance?","No, I ___.","can't",["don't","am not","isn't"],"Can으로 물으면 can't로 부정해요."),
    X("빈칸 채우기","I can play the ___.","피아노를 칠 수 있어요.","piano",["soccer","baseball","tennis"],"악기 앞에는 the를 붙여요."),
    X("빈칸 채우기","I can play ___.","축구를 할 수 있어요.","soccer",["the soccer","piano","the piano"],"운동 앞에는 the를 붙이지 않아요."),
    X("제안 표현","Let's play soccer.의 뜻은?","","축구하자.",["축구를 좋아해.","축구할 수 있어.","축구했어."],"Let's는 '~하자'라는 제안이에요.","Let's play soccer."),
    X("빈칸 채우기","Let's ___.","수영하자.","swim",["swimming","swims","to swim"],"Let's 뒤에는 동사 원형이 와요."),
    X("빈칸 채우기","I ___ my teeth.","양치해요.","brush",["wash","eat","do"],"brush my teeth가 '양치하다'예요."),
    X("빈칸 채우기","I ___ up at 7.","7시에 일어나요.","get",["go","do","wash"],"get up이 '일어나다'예요."),
    X("빈칸 채우기","It's time for ___.","점심 시간이에요.","lunch",["breakfast","dinner","morning"],"점심은 lunch예요."),
    X("표현 뜻","I'm hungry.의 뜻은?","","배고파.",["목말라.","피곤해.","아파."],"hungry는 '배고픈'이라는 뜻이에요.","I'm hungry."),
    X("표현 뜻","I'm thirsty.의 뜻은?","","목말라.",["배고파.","졸려.","추워."],"thirsty는 '목마른'이라는 뜻이에요.","I'm thirsty."),
    X("can 표현","Can you help me?의 뜻은?","","도와줄 수 있니?",["나를 좋아하니?","나와 놀래?","나를 아니?"],"help는 '돕다'라는 뜻이에요.","Can you help me?"),
    X("표현 뜻","Sure.의 뜻은?","","물론이지.",["미안해.","몰라.","안 돼."],"부탁에 응할 때 하는 말이에요.","Sure."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","can / I / ride a bike","I can ride a bike.",["Can I ride a bike.","I ride can a bike.","Ride I can a bike."],"주어 I 다음에 can이 와요.")
  ]},
{ id:"5-1", grade:5, sem:1, color:"#7b5ea7",
  topics:"동사 과거형 · 직업 · 어제 한 일",
  example:"go의 과거형은?",
  guide:"어제 한 일을 말하려면 동사의 과거형이 필요해요. played처럼 -ed를 붙이는 규칙형과 went, ate처럼 모양이 바뀌는 불규칙형을 함께 익혀요. 직업 단어도 배워요.",
  banks:[{name:"직업",label:"직업 단어",pairs:JOBS}],
  items:[
    X("과거형","go의 과거형은?","","went",["goed","goes","going"],"go는 모양이 완전히 바뀌는 불규칙형이에요."),
    X("과거형","eat의 과거형은?","","ate",["eated","eats","eating"],"eat → ate로 바뀌어요."),
    X("과거형","see의 과거형은?","","saw",["seed","sees","seeing"],"see → saw로 바뀌어요."),
    X("과거형","play의 과거형은?","","played",["plaied","plays","playing"],"규칙형은 -ed를 붙여요."),
    X("과거형","watch의 과거형은?","","watched",["watcht","watches","watching"],"규칙형은 -ed를 붙여요."),
    X("과거형","buy의 과거형은?","","bought",["buyed","buys","buying"],"buy → bought로 바뀌어요."),
    X("과거형","have의 과거형은?","","had",["haved","has","having"],"have → had로 바뀌어요."),
    X("과거형","do의 과거형은?","","did",["doed","does","doing"],"do → did로 바뀌어요."),
    X("과거형","study의 과거형은?","","studied",["studyed","studies","studying"],"y를 i로 바꾸고 -ed를 붙여요."),
    X("과거형","swim의 과거형은?","","swam",["swimed","swims","swimming"],"swim → swam으로 바뀌어요."),
    X("과거형","run의 과거형은?","","ran",["runed","runs","running"],"run → ran으로 바뀌어요."),
    X("과거형","make의 과거형은?","","made",["maked","makes","making"],"make → made로 바뀌어요."),
    X("빈칸 채우기","I ___ to the park yesterday.","","went",["go","goes","going"],"yesterday(어제)가 있으니 과거형이에요."),
    X("빈칸 채우기","She ___ an apple this morning.","","ate",["eat","eats","eating"],"이미 지난 일이니 과거형이에요."),
    X("빈칸 채우기","We ___ soccer last Sunday.","","played",["play","plays","playing"],"last Sunday(지난 일요일)는 과거예요."),
    X("빈칸 채우기","He ___ TV last night.","","watched",["watch","watches","watching"],"last night(어젯밤)는 과거예요."),
    X("빈칸 채우기","I ___ my grandmother yesterday.","","visited",["visit","visits","visiting"],"yesterday가 있으니 과거형이에요."),
    X("빈칸 채우기","They ___ to school by bus yesterday.","","came",["come","comes","coming"],"come의 과거형은 came예요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","went / I / to school / yesterday","I went to school yesterday.",["Went I to school yesterday.","I to school went yesterday.","Yesterday school I went to."],"주어 I 다음에 동사 went가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","a book / read / She / yesterday","She read a book yesterday.",["Read she a book yesterday.","She a book read yesterday.","A book she read yesterday."],"주어 She 다음에 동사가 와요."),
    X("빈칸 채우기","My father is a ___.","아버지는 의사예요.","doctor",["teacher","farmer","cook"],"의사는 doctor예요."),
    X("빈칸 채우기","I want to be a ___.","선생님이 되고 싶어요.","teacher",["nurse","singer","driver"],"선생님은 teacher예요.")
  ]},
{ id:"5-2", grade:5, sem:2, color:"#9b4dca",
  topics:"과거 묻고 답하기 · 순서와 이유 · 기분",
  example:"What did you do yesterday?",
  guide:"What did you do?로 어제 한 일을 묻고 답하는 연습을 해요. First, Then으로 순서를 말하고 because로 이유를 붙이는 법, 기분을 나타내는 말도 익혀요.",
  banks:[{name:"기분·상태",label:"기분 단어",pairs:FEELINGS}],
  items:[
    X("과거 표현","What did you do yesterday?의 뜻은?","","어제 무엇을 했니?",["오늘 무엇을 하니?","내일 무엇을 할 거니?","어제 어디에 있었니?"],"did가 들어가면 과거를 묻는 말이에요.","What did you do yesterday?"),
    X("빈칸 채우기","I ___ soccer yesterday.","","played",["play","plays","playing"],"yesterday가 있으니 과거형이에요."),
    X("빈칸 채우기","Did you watch TV?","Yes, I ___.","did",["do","was","can"],"Did로 물으면 did로 대답해요."),
    X("빈칸 채우기","Did you go to school?","No, I ___.","didn't",["don't","wasn't","can't"],"Did로 물으면 didn't로 부정해요."),
    X("빈칸 채우기","First, wash your hands. ___, eat lunch.","","Then",["But","Or","Yesterday"],"순서를 말할 때 First 다음은 Then이에요."),
    X("빈칸 채우기","Why are you happy?","___ I got a present.","Because",["But","So","And"],"이유를 말할 때는 because를 써요."),
    X("빈칸 채우기","How was your trip?","It was ___. 재미있었어요.","fun",["sad","tired","hungry"],"fun은 '재미있는'이라는 뜻이에요."),
    X("과거형","write의 과거형은?","","wrote",["writed","writes","writing"],"write → wrote로 바뀌어요."),
    X("과거형","sing의 과거형은?","","sang",["singed","sings","singing"],"sing → sang으로 바뀌어요."),
    X("과거형","drink의 과거형은?","","drank",["drinked","drinks","drinking"],"drink → drank로 바뀌어요."),
    X("과거형","sleep의 과거형은?","","slept",["sleeped","sleeps","sleeping"],"sleep → slept로 바뀌어요."),
    X("과거형","teach의 과거형은?","","taught",["teached","teaches","teaching"],"teach → taught로 바뀌어요."),
    X("과거형","catch의 과거형은?","","caught",["catched","catches","catching"],"catch → caught로 바뀌어요."),
    X("과거형","think의 과거형은?","","thought",["thinked","thinks","thinking"],"think → thought로 바뀌어요."),
    X("과거형","bring의 과거형은?","","brought",["bringed","brings","bringing"],"bring → brought로 바뀌어요."),
    X("문장 뜻","I was sick yesterday.의 뜻은?","","나는 어제 아팠어.",["나는 오늘 아파.","나는 어제 바빴어.","나는 내일 아플 거야."],"was는 am·is의 과거형이에요.","I was sick yesterday."),
    X("빈칸 채우기","She ___ to Busan last week.","","went",["go","goes","going"],"last week(지난주)는 과거예요."),
    X("빈칸 채우기","He ___ his homework last night.","","did",["do","does","doing"],"do의 과거형은 did예요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","did / What / you do / yesterday / ?","What did you do yesterday?",["What you did do yesterday?","Did what you do yesterday?","You did what yesterday do?"],"What 다음에 did가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","to the beach / went / We / last summer","We went to the beach last summer.",["Went we to the beach last summer.","We to the beach went last summer.","Last summer beach we went to the."],"주어 We 다음에 동사 went가 와요.")
  ]},
{ id:"6-1", grade:6, sem:1, color:"#e5488c",
  topics:"비교급 · 미래 표현 · 계절과 자연",
  example:"big의 비교급은?",
  guide:"더 크다, 더 빠르다처럼 두 가지를 비교하는 비교급과, will·be going to로 내일 일을 말하는 미래 표현을 배워요. 계절과 자연 단어도 함께 익혀요.",
  banks:[{name:"계절·자연",label:"자연 단어",pairs:NATURE}],
  items:[
    X("비교급","big의 비교급은?","","bigger",["biger","bigest","more big"],"big은 g를 하나 더 쓰고 -er를 붙여요."),
    X("비교급","tall의 비교급은?","","taller",["tallier","tallest","more tall"],"비교급은 보통 -er를 붙여요."),
    X("비교급","fast의 비교급은?","","faster",["fastier","fastest","more fast"],"비교급은 보통 -er를 붙여요."),
    X("비교급","happy의 비교급은?","","happier",["happyer","happiest","more happy"],"y를 i로 바꾸고 -er를 붙여요."),
    X("비교급","good의 비교급은?","","better",["gooder","best","more good"],"good은 better로 완전히 바뀌어요."),
    X("비교급","bad의 비교급은?","","worse",["badder","worst","more bad"],"bad는 worse로 완전히 바뀌어요."),
    X("비교급","small의 비교급은?","","smaller",["smallier","smallest","more small"],"비교급은 보통 -er를 붙여요."),
    X("비교급","long의 비교급은?","","longer",["longier","longest","more long"],"비교급은 보통 -er를 붙여요."),
    X("비교급","hot의 비교급은?","","hotter",["hoter","hottest","more hot"],"hot은 t를 하나 더 쓰고 -er를 붙여요."),
    X("최상급","big의 최상급은?","","biggest",["biger","bigger","most big"],"최상급은 보통 -est를 붙여요."),
    X("최상급","good의 최상급은?","","best",["better","goodest","most good"],"good → better → best 순서예요."),
    X("빈칸 채우기","An elephant is ___ than a mouse.","","bigger",["big","biggest","more big"],"than이 있으면 비교급을 써요."),
    X("빈칸 채우기","Which is ___, summer or winter?","어느 쪽이 더 더운가요?","hotter",["hot","hottest","more hot"],"둘을 비교할 때는 비교급을 써요."),
    X("빈칸 채우기","My bag is ___ than yours.","내 가방이 네 것보다 더 무거워요.","heavier",["heavy","heaviest","more heavy"],"heavy는 y를 i로 바꾸고 -er를 붙여요."),
    X("미래 표현","I ___ visit my grandmother tomorrow.","","will",["was","did","goes"],"tomorrow(내일)는 미래예요. will 뒤에는 동사 원형이 와요."),
    X("미래 표현","She is going to ___ a book.","","read",["reads","reading","readed"],"be going to 뒤에는 동사 원형이 와요."),
    X("미래 표현","What will you do tomorrow?의 뜻은?","","내일 무엇을 할 거니?",["어제 무엇을 했니?","오늘 무엇을 하니?","지금 무엇을 하니?"],"will이 들어가면 미래를 묻는 말이에요.","What will you do tomorrow?"),
    X("빈칸 채우기","It will be ___ tomorrow.","내일은 맑을 거예요.","sunny",["rainy","snowy","cloudy"],"맑은 날씨는 sunny예요."),
    X("빈칸 채우기","We ___ go camping this weekend.","","will",["was","did","goes"],"this weekend의 계획은 미래 표현으로 말해요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","is / taller / than me / He","He is taller than me.",["Taller he is than me.","He than me is taller.","Than me he taller is."],"주어 He 다음에 is가 와요.")
  ]},
{ id:"6-2", grade:6, sem:2, color:"#c2337b",
  topics:"문법 총정리 · 문장 순서 · 중학교 준비",
  example:"She ___ a student.",
  guide:"초등학교 영어를 마무리하는 단계예요. be동사와 일반동사, 주어에 따라 바뀌는 동사 모양, 의문사와 전치사까지 중학교에서 바로 이어지는 기초 문법을 총정리해요.",
  items:[
    X("be동사","I ___ a student.","","am",["is","are","be"],"I 뒤에는 am이 와요."),
    X("be동사","She ___ my friend.","","is",["am","are","be"],"She 뒤에는 is가 와요."),
    X("be동사","They ___ happy.","","are",["am","is","be"],"They 뒤에는 are가 와요."),
    X("be동사","He ___ a teacher.","","is",["am","are","be"],"He 뒤에는 is가 와요."),
    X("be동사","We ___ ready.","","are",["am","is","be"],"We 뒤에는 are가 와요."),
    X("be동사","You ___ kind.","","are",["am","is","be"],"You 뒤에는 are가 와요."),
    X("동사 모양","She ___ soccer every day.","","likes",["like","liking","liked"],"She 뒤의 동사에는 -s가 붙어요."),
    X("동사 모양","He ___ baseball on Sundays.","","plays",["play","playing","played"],"He 뒤의 동사에는 -s가 붙어요."),
    X("동사 모양","He ___ TV after dinner.","","watches",["watch","watching","watched"],"watch는 -es가 붙어요."),
    X("동사 모양","She ___ English every morning.","","studies",["study","studying","studied"],"study는 y를 i로 바꾸고 -es가 붙어요."),
    X("동사 모양","He ___ to school by bus.","","goes",["go","going","went"],"go는 -es가 붙어요. every day 같은 평소 습관이에요."),
    X("부정문","I ___ like onions.","","don't",["doesn't","isn't","am not"],"I의 부정에는 don't를 써요."),
    X("부정문","She ___ like onions.","","doesn't",["don't","isn't","aren't"],"She의 부정에는 doesn't를 써요."),
    X("의문문","___ you like music?","","Do",["Does","Is","Are"],"you에게 물을 때는 Do로 시작해요."),
    X("의문문","___ she like music?","","Does",["Do","Is","Are"],"she에게 물을 때는 Does로 시작해요."),
    X("빈칸 채우기","There ___ a book on the desk.","","is",["are","am","be"],"책이 한 권이니 is를 써요."),
    X("빈칸 채우기","There ___ two books on the desk.","","are",["is","am","be"],"책이 두 권이니 are를 써요."),
    X("전치사","I am ___ school now.","","at",["on","in","to"],"장소를 말할 때 at school이라고 해요."),
    X("전치사","We have music ___ Monday.","","on",["at","in","to"],"요일 앞에는 on을 써요."),
    X("전치사","I get up early ___ the morning.","","in",["at","on","to"],"in the morning이 '아침에'예요."),
    X("전치사","The movie starts ___ 7 o'clock.","","at",["on","in","to"],"정확한 시각 앞에는 at을 써요."),
    X("의문사","___ is your favorite food?","좋아하는 음식을 물을 때","What",["Where","When","Who"],"무엇을 물을 때는 What이에요."),
    X("의문사","___ is the library?","장소를 물을 때","Where",["What","When","Why"],"어디를 물을 때는 Where예요."),
    X("의문사","___ is your birthday?","때를 물을 때","When",["What","Where","Who"],"언제를 물을 때는 When이에요."),
    X("의문사","___ is that boy?","사람을 물을 때","Who",["What","Where","How"],"누구를 물을 때는 Who예요."),
    X("의문사","___ are you late?","이유를 물을 때","Why",["What","Where","When"],"왜를 물을 때는 Why예요."),
    X("의문사","___ many students are there?","수를 물을 때","How",["What","Where","Who"],"개수는 How many로 물어요."),
    X("의문사","___ much is this bag?","가격을 물을 때","How",["What","Where","When"],"가격은 How much로 물어요."),
    X("소유격","This is ___ book. 내 책이에요.","","my",["I","me","mine"],"명사 앞에는 my를 써요."),
    X("소유격","That is ___ bag. 그녀의 가방이에요.","","her",["she","hers","him"],"명사 앞에는 her를 써요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","likes / She / apples","She likes apples.",["Likes she apples.","She apples likes.","Apples she likes."],"주어 She 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","do / What / you want / ?","What do you want?",["What you do want?","Do what you want?","You want what do?"],"What 다음에 do가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","is / There / a cat / under the table","There is a cat under the table.",["There a cat is under the table.","Is there a cat under the table.","A cat there is under the table."],"There is로 시작하는 문장이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","goes / He / to school / by bus","He goes to school by bus.",["Goes he to school by bus.","He to school goes by bus.","By bus he to school goes."],"주어 He 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","your / What is / favorite subject / ?","What is your favorite subject?",["What your favorite subject is?","Is what your favorite subject?","Your favorite subject what is?"],"What is로 시작하는 질문이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","don't / I / like / spicy food","I don't like spicy food.",["Don't I like spicy food.","I like don't spicy food.","Spicy food I don't like."],"주어 I 다음에 don't가 와요.")
  ]}
];

/* ================= question pool ================= */
function alphaQuestions(dir){
  var out=[], letters="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  for(var i=0;i<26;i++){
    var upper=letters[i], lower=upper.toLowerCase();
    var others=shuffle(letters.split("").filter(function(c){ return c!==upper; })).slice(0,3);
    var neighbor=i>0?letters[i-1]:letters[i+1];
    if(dir==="upper"){
      out.push(X("알파벳 짝",upper+"의 소문자는?","",lower,
        others.map(function(c){ return c.toLowerCase(); }),
        "알파벳 순서에서 "+neighbor+" "+(i>0?"다음":"앞")+"에 오는 글자예요.",upper));
    }else{
      out.push(X("알파벳 짝",lower+"의 대문자는?","",upper,
        others,
        "알파벳 순서에서 "+neighbor.toLowerCase()+" "+(i>0?"다음":"앞")+"에 오는 글자예요.",lower));
    }
  }
  return out;
}
function bankQuestions(bank){
  var out=[], pairs=bank.pairs;
  pairs.forEach(function(pair,idx){
    var en=pair[0], ko=pair[1], pic=pair[2]||"";
    var others=shuffle(pairs.filter(function(_,j){ return j!==idx; })).slice(0,3);
    out.push(X(bank.label,en+"의 뜻은?","",ko,
      others.map(function(p){ return p[1]; }),
      bank.name+"에 대한 말이에요. 소리 내어 읽어보세요.",en));
    out.push(X(bank.label,"'"+ko+"'은(는) 영어로?",pic,en,
      others.map(function(p){ return p[0]; }),
      "첫 글자는 '"+en.charAt(0)+"'이에요."));
  });
  return out;
}
function buildPool(level){
  var pool=[];
  if(level.alpha) pool=pool.concat(alphaQuestions(level.alpha));
  (level.banks||[]).forEach(function(b){ pool=pool.concat(bankQuestions(b)); });
  pool=pool.concat(level.items||[]);
  return pool;
}

/* ================= state ================= */
var state={
  level:null, pool:[], score:0, streak:0, correct:0, total:0,
  timeLimit:15, deadline:0, timerId:null, locked:false,
  current:null, lastText:"", sound:true, bestStreak:0
};
var $=function(id){ return document.getElementById(id); };

/* ================= level select ================= */


/* ================= sound ================= */
var audioCtx=null;
function beep(freq,dur,type){
  if(!state.sound) return;
  try{
    if(!audioCtx) audioCtx=new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state==="suspended") audioCtx.resume();
    var o=audioCtx.createOscillator(), g=audioCtx.createGain();
    o.type=type||"sine"; o.frequency.value=freq;
    g.gain.setValueAtTime(0.12,audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime+dur);
  }catch(e){}
}
function soundGood(){ beep(880,.14); setTimeout(function(){beep(1318,.2);},110); }
function soundBad(){ beep(220,.25,"triangle"); }
function soundWin(){ [784,988,1175,1568].forEach(function(f,i){ setTimeout(function(){beep(f,.28);},i*140); }); }
function speak(text){
  if(!text || !("speechSynthesis" in window)) return;
  try{
    window.speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(text);
    u.lang="en-US"; u.rate=0.85;
    window.speechSynthesis.speak(u);
  }catch(e){}
}

/* ================= game flow ================= */
function startLevel(id,unit){
  state.level={...LEVELS.find(l=>l.id===id),topics:unit.name,gens:unit.gens};
  state.pool=buildPool(state.level).filter(q=>q.label===unit.name);
  state.score=0; state.streak=0; state.correct=0; state.total=0; state.bestStreak=0; state.lastText="";
  /* 학년별 기본 시간: 1~4학년 30초, 5~6학년은 문장을 읽어야 해서 45초 */
  setTimeLimit(state.level.grade>=5?45:30);
  $("home").style.display="none";
  $("game").classList.add("on");
  $("levelTitle").innerHTML=state.level.id+" 단계<small>"+state.level.topics+"</small>";
  document.documentElement.style.setProperty("--c",state.level.color);
  $("qLabel").style.background=state.level.color;
  window.scrollTo(0,0);
  updateStats();
  nextProblem();
}
function goHome(){
  stopTimer();
  if("speechSynthesis" in window) window.speechSynthesis.cancel();
  $("overlay").classList.remove("on");
  $("game").classList.remove("on");
  $("home").style.display="";
  window.scrollTo(0,0);
}
function updateStats(){
  $("scoreV").textContent=fmt(state.score);
  $("streakV").textContent=state.streak;
  $("correctV").textContent=state.correct;
  var dots="";
  for(var i=0;i<10;i++) dots+='<i class="'+(i<state.streak?"fill":"")+'"></i>';
  $("streakDots").innerHTML=dots;
}
function nextProblem(){
  var p,tries=0;
  do{ p=pick(state.pool); tries++; }while(p.text+"|"+p.sub===state.lastText && tries<8);
  state.lastText=p.text+"|"+p.sub;
  state.current=p;
  state.locked=false;
  $("qLabel").textContent=p.label;
  var qt=$("qText");
  qt.textContent=p.text;
  qt.className="q-text"+(p.text.length>95?" xxlong":p.text.length>55?" xlong":p.text.length>26?" long":"");
  $("qSub").textContent=p.sub||"";
  $("speakBtn").style.display=(p.say && "speechSynthesis" in window)?"":"none";
  $("fbMsg").textContent=""; $("fbMsg").className="msg";
  $("fbDetail").innerHTML=""; $("fbAction").innerHTML="";
  $("hintText").textContent=""; $("hintBtn").style.display="";
  renderChoices(p);
  startTimer();
}
function renderChoices(p){
  var options=shuffle([p.correct].concat(p.wrong));
  var long=options.some(function(o){ return o.length>18; });
  var host=$("choices");
  host.className="choices"+(long?" long":"");
  host.innerHTML=options.map(function(o,i){
    return '<button type="button" class="choice" data-value="'+o.replace(/"/g,"&quot;")+'">'+
      '<span class="no">'+(i+1)+'</span><span>'+o+'</span></button>';
  }).join("");
  Array.prototype.forEach.call(host.querySelectorAll(".choice"),function(btn){
    btn.addEventListener("click",function(){ choose(btn); });
  });
}

/* ================= timer ================= */
function setTimeLimit(sec){
  state.timeLimit=sec;
  Array.prototype.forEach.call(document.querySelectorAll(".timer-seg button"),function(b){
    b.classList.toggle("sel",parseInt(b.getAttribute("data-sec"),10)===sec);
  });
}
function startTimer(){
  stopTimer();
  var bar=$("timerBar"), fill=$("timerFill"), sec=$("timerSec");
  if(state.timeLimit===0){
    bar.classList.add("off"); bar.classList.remove("low");
    fill.style.width="100%"; sec.textContent="시간제한 없음"; sec.classList.remove("low");
    return;
  }
  bar.classList.remove("off","low"); sec.classList.remove("low");
  state.deadline=Date.now()+state.timeLimit*1000;
  tick();
  state.timerId=setInterval(tick,100);
  function tick(){
    var remain=Math.max(0,state.deadline-Date.now());
    var s=Math.ceil(remain/1000);
    fill.style.width=(remain/(state.timeLimit*1000)*100)+"%";
    sec.textContent=s+"초";
    if(s<=10){ bar.classList.add("low"); sec.classList.add("low"); }
    if(remain<=0){ stopTimer(); onTimeout(); }
  }
}
function stopTimer(){ if(state.timerId){ clearInterval(state.timerId); state.timerId=null; } }
function remainSec(){
  if(state.timeLimit===0) return 0;
  return Math.max(0,Math.ceil((state.deadline-Date.now())/1000));
}

/* ================= answering ================= */
function choose(btn){
  if(state.locked||!state.current) return;
  state.locked=true;
  stopTimer();
  state.total++;
  var ok=btn.getAttribute("data-value")===state.current.correct;
  markChoices(ok?btn:null);
  if(ok) onCorrect(); else onWrong(false);
}
function markChoices(clickedBtn){
  Array.prototype.forEach.call($("choices").querySelectorAll(".choice"),function(b){
    b.disabled=true;
    if(b.getAttribute("data-value")===state.current.correct) b.classList.add("right");
    else if(b===clickedBtn) b.classList.add("wrong");
    else b.classList.add("dim");
  });
}
function onCorrect(){
  state.correct++;
  state.streak++;
  state.bestStreak=Math.max(state.bestStreak,state.streak);
  var ratio=state.timeLimit===0?0:Math.max(0,Math.min(1,(state.deadline-Date.now())/(state.timeLimit*1000)));
  var speedBonus=Math.round(900*ratio*ratio);
  var streakBonus=(state.streak-1)*10;
  var gained=100+speedBonus+streakBonus;
  var extra="";
  if(state.streak%3===0 && state.streak<10){ gained+=50; extra=" 3연속 보너스 +50점!"; }
  state.score+=gained;
  updateStats();
  soundGood();
  var card=$("qCard"); card.classList.remove("pop"); void card.offsetWidth; card.classList.add("pop");
  var praise=pick(["정답이에요!","맞혔어요!","완벽해요!","그렇죠!","멋져요!"]);
  $("fbMsg").textContent=praise+" +"+gained+"점 (기본 100 + 속도 보너스 "+speedBonus+(streakBonus?" + 연속 "+streakBonus:"")+")";
  $("fbMsg").className="msg good";
  $("fbDetail").innerHTML=state.streak>=10?"10문제 연속 성공!":("연속 <b>"+state.streak+"문제</b>째 맞히는 중이에요."+extra);
  $("hintBtn").style.display="none"; $("hintText").textContent="";
  if(state.streak>=10){ setTimeout(celebrate,700); }
  else setTimeout(nextProblem,1100);
}
function onWrong(timeout){
  state.streak=0;
  updateStats();
  soundBad();
  var card=$("qCard"); card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
  $("fbMsg").textContent=timeout?"시간이 다 됐어요":"아쉬워요";
  $("fbMsg").className="msg bad";
  $("fbDetail").innerHTML="정답은 <b>"+state.current.correct+"</b>이에요. 연속 기록은 처음부터 다시 시작해요."+
    (state.current.hint?"<br />"+state.current.hint:"");
  $("hintBtn").style.display="none"; $("hintText").textContent="";
  $("fbAction").innerHTML='<button type="button" class="next-btn" id="nextBtn">다음 문제 →</button>';
  $("nextBtn").addEventListener("click",nextProblem);
  $("nextBtn").focus();
}
function onTimeout(){
  if(state.locked) return;
  state.locked=true; state.total++;
  markChoices(null);
  onWrong(true);
}
function celebrate(){
  soundWin();
  $("celebText").innerHTML=state.level.id+" 단계에서 10문제를 연속으로 맞혔어요.<br />지금 점수는 <b>"+fmt(state.score)+"점</b>, 맞힌 문제는 모두 "+state.correct+"문제예요.";
  $("overlay").classList.add("on");
  var colors=["#ff6b5e","#ffc93c","#2ec4a6","#3a86ff","#e5488c"];
  for(var i=0;i<60;i++){
    var c=document.createElement("div");
    c.className="confetti";
    c.style.left=(Math.random()*100)+"vw";
    c.style.background=pick(colors);
    c.style.animation="fall "+(2.2+Math.random()*1.8)+"s ease-in "+(Math.random()*0.7)+"s forwards";
    document.body.appendChild(c);
    (function(el){ setTimeout(function(){ el.remove(); },5200); })(c);
  }
}

/* ================= events ================= */
$("backBtn").addEventListener("click",goHome);
$("changeBtn").addEventListener("click",goHome);
$("againBtn").addEventListener("click",function(){
  $("overlay").classList.remove("on");
  state.streak=0; updateStats(); nextProblem();
});
$("hintBtn").addEventListener("click",function(){
  $("hintText").textContent=state.current&&state.current.hint?state.current.hint:"선택지를 소리 내어 읽어보세요.";
});
$("speakBtn").addEventListener("click",function(){
  if(state.current) speak(state.current.say);
});
$("soundBtn").addEventListener("click",function(){
  state.sound=!state.sound;
  this.textContent=state.sound?"🔊":"🔇";
  if(state.sound) beep(880,.12);
});
Array.prototype.forEach.call(document.querySelectorAll(".timer-seg button"),function(btn){
  btn.addEventListener("click",function(){
    setTimeLimit(parseInt(btn.getAttribute("data-sec"),10));
    if(state.current&&!state.locked) startTimer();
  });
});
document.addEventListener("keydown",function(e){
  if(!$("game").classList.contains("on")) return;
  if($("overlay").classList.contains("on")) return;
  if(/^[1-4]$/.test(e.key)){
    var btns=$("choices").querySelectorAll(".choice");
    var btn=btns[parseInt(e.key,10)-1];
    if(btn&&!btn.disabled) choose(btn);
  }
});





const stages=LEVELS.map((l,i)=>[...new Set(buildPool(l).map(q=>q.label))].map(name=>({name})));
let lastChallenge;
document.querySelectorAll('.challenge').forEach(btn=>{
 const level=Number(btn.dataset.term),unit=stages[level][Number(btn.dataset.unit)];
 btn.addEventListener('click',()=>{lastChallenge=btn; startLevel(LEVELS[level].id,unit)});
});
for(const key of ['backBtn','changeBtn'])document.getElementById(key).addEventListener('click',()=>requestAnimationFrame(()=>{
 if(lastChallenge){lastChallenge.focus({preventScroll:true});lastChallenge.scrollIntoView({block:'center',behavior:'instant'})}
}));
const picker=document.querySelector('.trail select');
if(picker)picker.onchange=()=>location.assign('/guide/'+LEVELS[Number(picker.value)].id+'.html');

/* ================= ranking (Supabase, nickname + device id, no login) ================= */
var SB_URL="https://ustqxqhdnwtqioljobyd.supabase.co";
var SB_KEY="sb_publishable_fVwg5dmS-RJJRJQopPrhaw_3BfN6hRn";
var KK_SUBJECT="eng";
var KK_GRADE_RULE="grade"; /* "grade" | "history" | "none" */
function kkCookieGet(name){
  var m=document.cookie.match(new RegExp("(?:^|; )"+name.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"=([^;]*)"));
  return m?decodeURIComponent(m[1]):"";
}
function kkCookieSet(name,value){
  try{ document.cookie=name+"="+encodeURIComponent(value)+"; Domain=.kkangdago.com; Path=/; Max-Age=31536000; SameSite=Lax"; }catch(e){}
}
function kkStoreGet(key){
  var v=kkCookieGet(key);
  if(v) return v;
  try{ v=localStorage.getItem(key)||""; }catch(e){ v=""; }
  if(v) kkCookieSet(key,v);
  return v;
}
function kkStoreSet(key,value){
  kkCookieSet(key,value);
  try{ localStorage.setItem(key,value); }catch(e){}
}
function kkDeviceId(){
  var id=kkStoreGet("kk-device-id");
  if(!id){ id=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():"d"+Date.now()+Math.random().toString(36).slice(2,12);
    kkStoreSet("kk-device-id",id); }
  return id;
}
function kkGrade(){ var g=parseInt(kkStoreGet("kk-grade"),10); return (g>=1&&g<=7)?g:0; }
function kkNickname(){ return kkStoreGet("kk-nickname"); }
function kkGradeRange(){
  if(!state.level||KK_GRADE_RULE==="none") return null;
  if(KK_GRADE_RULE==="history"){
    var map={h1:[1,2],h2:[1,2],h3:[3,4],h4:[3,4],h5:[5,5],h6:[6,6]};
    return map[state.level.id]||null;
  }
  var g=state.level.grade||parseInt(state.level.id,10);
  return g?[g,g]:null;
}
function kkPractice(){
  var r=kkGradeRange(); if(!r||!kkGrade()) return false;
  return kkGrade()<r[0]||kkGrade()>r[1];
}
function kkChallenge(){
  var r=kkGradeRange(); return !!(r&&kkGrade()&&kkGrade()<r[0]);
}
function kkUnit(){ return KK_SUBJECT==="eng"?(state.level?state.level.topics:""):"전체"; }
function kkEsc(s){ return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }
function kkRankKey(){ return state.level?KK_SUBJECT+"|"+state.level.id+"|"+kkUnit():""; }
function sbFetch(path,opts){
  opts=opts||{};
  opts.headers=Object.assign({apikey:SB_KEY,Authorization:"Bearer "+SB_KEY,"Content-Type":"application/json"},opts.headers||{});
  return fetch(SB_URL+"/rest/v1/"+path,opts);
}
function sbCount(filter){
  return sbFetch("scores?select=id&"+filter,{headers:{Prefer:"count=exact",Range:"0-0"}})
    .then(function(r){ var cr=r.headers.get("content-range")||""; var n=Number(cr.split("/")[1]); return isNaN(n)?null:n; });
}
function recordBest(){
  if(state.level&&state.score>state.bestScore){
    state.bestScore=state.score;
    try{ localStorage.setItem(state.bestKey,String(state.bestScore)); }catch(e){}
    maybeSubmitScore();
    return true;
  }
  return false;
}
function renderBanner(){
  var banner=document.getElementById("bestBanner"); if(!banner) return;
  var best=Math.max(state.bestScore||0,state.score||0);
  var line1="🏆 내 최고점수 <b>"+fmt(best)+"점</b>";
  var line2="";
  if(kkPractice()){
    line2=kkChallenge()?"도전 모드예요. 점수는 1.2배지만 순위는 자기 학년 단계에서만 올라가요":"연습 모드예요. 순위는 자기 학년 단계에서만 올라가요";
  }else if(state.rank && state.rankKey===kkRankKey()){
    line1+=" · <b>"+state.rank.rank+"위</b> / 전체 "+fmt(Math.max(state.rank.total,state.rank.rank))+"명";
    if(state.rank.nextScore!=null)
      line2="⬆️ "+(state.rank.rank-1)+"위 "+kkEsc(state.rank.nextName)+"("+fmt(state.rank.nextScore)+"점)까지 <b>"+fmt(state.rank.nextScore-state.bestScore+1)+"점</b> 남았어요";
    else if(state.rank.total>1) line2="👑 현재 1등이에요. 기록을 지켜보세요!";
    else line2="👑 이 단계 첫 기록이에요!";
  }else if(!kkNickname()){
    line2='<button type="button" class="rank-btn" onclick="askNickname(true)">닉네임 정하고 내 순위 보기</button>';
  }else if(!state.bestScore){
    line2="기록을 세우면 순위가 떠요";
  }else{
    line2="순위 불러오는 중…";
  }
  if(kkNickname()&&line2) line2+=' · <button type="button" class="rank-btn" onclick="askNickname(true)">닉네임 바꾸기</button>';
  banner.innerHTML=line1+(line2?'<div class="rank-line">'+line2+"</div>":"");
}
function fetchRank(){
  if(!state.level||!state.bestScore||!kkNickname()){ renderBanner(); return Promise.resolve(); }
  var key=kkRankKey(), r=kkGradeRange();
  var base="subject=eq."+KK_SUBJECT+"&level=eq."+encodeURIComponent(state.level.id)+"&unit=eq."+encodeURIComponent(kkUnit());
  if(r) base+="&player_grade="+(r[0]===r[1]?"eq."+r[0]:"in.("+r[0]+","+r[1]+")");
  return Promise.all([
    sbCount(base+"&score=gt."+state.bestScore),
    sbCount(base),
    sbFetch("scores?select=nickname,score&"+base+"&score=gt."+state.bestScore+"&order=score.asc&limit=1")
      .then(function(res){ return res.ok?res.json():[]; })
  ]).then(function(res){
    if(kkRankKey()!==key) return;
    var greater=res[0], total=res[1], next=(res[2]&&res[2][0])||null;
    if(greater==null) return;
    state.rank={rank:greater+1,total:total||0,nextName:next?next.nickname:"",nextScore:next?next.score:null};
    state.rankKey=key;
    renderBanner();
  }).catch(function(){});
}
function submitScore(){
  if(!state.level||!state.bestScore||!kkNickname()||!kkGrade()){ renderBanner(); return Promise.resolve(); }
  var row={device_id:kkDeviceId(),nickname:kkNickname(),subject:KK_SUBJECT,
    level:state.level.id,unit:kkUnit(),score:state.bestScore,
    streak:Math.min(state.bestStreak||0,10),player_grade:kkGrade(),updated_at:new Date().toISOString()};
  return sbFetch("scores?on_conflict=device_id,subject,level,unit",{
    method:"POST",
    headers:{Prefer:"resolution=merge-duplicates,return=minimal"},
    body:JSON.stringify(row)
  }).then(function(){ return fetchRank(); }).catch(function(){});
}
function syncRank(){
  if(!state.level) return;
  if(kkNickname()&&state.bestScore>0) submitScore();
  else fetchRank();
}
function maybeSubmitScore(){
  if(!state.level||!state.bestScore) return;
  if(kkNickname()&&kkGrade()){ submitScore(); return; }
  var asked=false;
  try{ asked=sessionStorage.getItem("kk-nick-asked-record")==="1"; }catch(e){}
  var game=document.getElementById("game");
  if(!asked && game && game.classList.contains("on")) askNickname(false,"record");
  renderBanner();
}
var KK_BAD=["시발","씨발","병신","개새","좆","존나","fuck","shit","bitch"];
function askNickname(manual,context){
  if(document.getElementById("nickModal")) return;
  var wrap=document.createElement("div");
  wrap.id="nickModal"; wrap.className="nick-modal";
  wrap.innerHTML='<div class="nick-card"><div class="nick-title">닉네임을 정해주세요</div>'+
    '<p>순위에 이 이름이 떠요. 로그인 없이 한 번만 정하면 돼요.</p>'+
    '<input id="nickInput" maxlength="12" autocomplete="off" />'+
    '<div class="nick-grade-label">내 학년</div><div class="nick-grades" id="nickGrades">'+
    [1,2,3,4,5,6].map(function(g){return '<button type="button" data-grade="'+g+'">'+g+'학년</button>';}).join("")+
    '<button type="button" data-grade="7">성인</button></div>'+
    '<div class="nick-err" id="nickErr"></div>'+
    '<div class="nick-btns"><button type="button" id="nickLater">나중에</button>'+
    '<button type="button" id="nickOk" class="nick-ok">시작하기</button></div></div>';
  document.body.appendChild(wrap);
  var input=document.getElementById("nickInput");
  input.value=kkNickname();
  var selGrade=kkGrade();
  var gradeBtns=wrap.querySelectorAll("#nickGrades button");
  function paintGrades(){ gradeBtns.forEach(function(b){ b.classList.toggle("sel",parseInt(b.getAttribute("data-grade"),10)===selGrade); }); }
  gradeBtns.forEach(function(b){ b.onclick=function(){ selGrade=parseInt(b.getAttribute("data-grade"),10); paintGrades(); }; });
  paintGrades();
  setTimeout(function(){ input.focus(); },50);
  function close(){ wrap.remove(); }
  document.getElementById("nickLater").onclick=function(){
    try{ sessionStorage.setItem("kk-nick-asked-"+(context||"manual"),"1"); }catch(e){}
    close(); renderBanner();
  };
  document.getElementById("nickOk").onclick=function(){
    var name=input.value.trim().replace(/\s+/g," ");
    var err=document.getElementById("nickErr");
    if(!name){ err.textContent="이름을 입력해주세요."; return; }
    if(!selGrade){ err.textContent="학년을 골라주세요."; return; }
    var low=name.toLowerCase();
    for(var i=0;i<KK_BAD.length;i++) if(low.indexOf(KK_BAD[i])>=0){ err.textContent="다른 이름으로 정해주세요."; return; }
    err.textContent="이름 확인 중…";
    sbFetch("profiles?select=device_id&nickname=eq."+encodeURIComponent(name))
      .then(function(r){ return r.ok?r.json():[]; })
      .then(function(rows){
        if(rows.length&&rows[0].device_id!==kkDeviceId()){ err.textContent="이미 쓰는 이름이에요. 다른 이름으로 정해주세요."; return null; }
        return sbFetch("profiles?on_conflict=device_id",{method:"POST",
          headers:{Prefer:"resolution=merge-duplicates,return=minimal"},
          body:JSON.stringify({device_id:kkDeviceId(),nickname:name,grade:selGrade,updated_at:new Date().toISOString()})});
      })
      .then(function(r){
        if(!r) return;
        if(r.status===409){ err.textContent="이미 쓰는 이름이에요. 다른 이름으로 정해주세요."; return; }
        kkStoreSet("kk-nickname",name); kkStoreSet("kk-grade",String(selGrade));
        close();
        if(state.bestScore>0) submitScore(); else renderBanner();
      })
      .catch(function(){ err.textContent="연결이 안 돼요. 잠시 뒤 다시 해주세요."; });
  };
  input.addEventListener("keydown",function(e){ if(e.key==="Enter") document.getElementById("nickOk").click(); });
}
/* 배너 + 스타일 주입 */
(function(){
  var style=document.createElement("style");
  style.textContent=".best-banner{text-align:center;font-family:\"Jua\",sans-serif;font-size:clamp(24px,6vw,32px);line-height:1.25;color:var(--ink,#222);background:var(--yellow,#ffd94d);border-radius:18px;padding:10px 16px;margin:0 0 12px;box-shadow:var(--shadow,0 4px 14px rgba(0,0,0,.12))}"+
  ".best-banner b{font-variant-numeric:tabular-nums}"+
  ".best-banner .rank-line{font-size:clamp(15px,4vw,19px);margin-top:2px}"+
  ".best-banner .rank-btn{font-family:inherit;font-size:inherit;background:transparent;border:0;border-bottom:2px dashed currentColor;color:inherit;cursor:pointer;padding:0}"+
  ".nick-modal{position:fixed;inset:0;background:rgba(20,24,40,.55);display:flex;align-items:center;justify-content:center;z-index:60;padding:20px}"+
  ".nick-card{background:#fff;border-radius:20px;padding:24px;max-width:360px;width:100%;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.3)}"+
  ".nick-title{font-family:\"Jua\",sans-serif;font-size:26px;margin-bottom:6px}"+
  ".nick-card p{margin:0 0 14px;color:#555;font-size:15px}"+
  ".nick-card input{width:100%;box-sizing:border-box;font-size:20px;text-align:center;padding:12px;border:2px solid #ddd;border-radius:14px}"+
  ".nick-err{color:#d33;font-size:14px;min-height:20px;margin-top:6px}"+
  ".nick-btns{display:flex;gap:10px;margin-top:8px}"+
  ".nick-btns button{flex:1;font-family:\"Jua\",sans-serif;font-size:17px;padding:12px;border:0;border-radius:14px;background:#eee;cursor:pointer}"+
  ".nick-btns .nick-ok{background:var(--yellow,#ffd94d)}"+
  ".nick-grade-label{margin:14px 0 8px;font-weight:700;font-size:14px}"+
  ".nick-grades{display:flex;flex-wrap:wrap;gap:6px}"+
  ".nick-grades button{flex:1 1 22%;padding:10px 0;border:2px solid #d8dee9;border-radius:10px;background:#fff;font-weight:700;cursor:pointer}"+
  ".nick-grades button.sel{border-color:#3a86ff;background:#e8f1ff;color:#1c5fd6}";
  document.head.appendChild(style);
  var q=document.getElementById("qCard");
  if(q&&!document.getElementById("bestBanner")){
    var banner=document.createElement("div");
    banner.className="best-banner"; banner.id="bestBanner";
    banner.innerHTML="🏆 최고점수 <b>0점</b>";
    q.parentNode.insertBefore(banner,q);
  }
})();
/* 엔진 훅 연결 */
var kkFromHistory=false;
(function(){
  var origStart=startLevel;
  startLevel=function(id,unit){
    if(!kkFromHistory) history.pushState({kkGame:true,level:id,unit:unit?unit.name:""},"","#"+id);
    kkFromHistory=false;
    origStart(id,unit);
    state.bestKey="kk-best-"+KK_SUBJECT+"-"+state.level.id+"-"+kkUnit();
    try{ state.bestScore=Number(localStorage.getItem(state.bestKey))||0; }catch(e){ state.bestScore=0; }
    state.rank=null; state.rankKey="";
    updateStats();
    syncRank();
  };
  var origUpdate=updateStats;
  updateStats=function(){ origUpdate(); renderBanner(); };
  if(typeof onCorrect==="function"){
    var origCorrect=onCorrect;
    onCorrect=function(){
      var before=state.score;
      origCorrect();
      if(kkChallenge()&&state.score>before){
        var extra=Math.round((state.score-before)*0.2);
        state.score+=extra;
        var fb=document.getElementById("fbDetail");
        if(fb) fb.innerHTML+=" 위 학년 도전 보너스 +"+extra+"점!";
        updateStats();
      }
    };
  }
  if(typeof onWrong==="function"){
    var origWrong=onWrong;
    onWrong=function(timeout){
      var runScore=state.score, isBest=recordBest();
      origWrong(timeout);
      state.score=0; state.correct=0;
      var fb=document.getElementById("fbDetail");
      if(fb) fb.innerHTML+=" 이번 도전 <b>"+fmt(runScore)+"점</b>"+(isBest&&runScore>0?" 최고 기록이에요!":" (최고 "+fmt(state.bestScore)+"점)")+" 점수는 0점부터 다시 시작해요.";
      updateStats();
    };
  }
  if(typeof celebrate==="function"){
    var origCelebrate=celebrate;
    celebrate=function(){
      var isBest=recordBest();
      origCelebrate();
      var ct=document.getElementById("celebText");
      if(ct) ct.innerHTML+=(isBest?"<br />최고 기록이에요!":"<br />최고 기록은 "+fmt(state.bestScore)+"점이에요.");
      updateStats();
    };
  }
  if(typeof finish==="function"){
    var origFinish=finish;
    finish=function(title){
      origFinish(title);
      recordBest();
      updateStats();
    };
  }
  var origGoHome=goHome;
  ["backBtn","changeBtn"].forEach(function(bid){
    var btn=document.getElementById(bid);
    if(!btn) return;
    btn.addEventListener("click",function(e){
      if(history.state&&history.state.kkGame){
        e.preventDefault(); e.stopImmediatePropagation();
        history.back();
      }else{
        recordBest();
      }
    },true);
  });
  var again=document.getElementById("againBtn");
  if(again&&KK_SUBJECT!=="typing") again.addEventListener("click",function(){
    state.score=0; state.correct=0; updateStats();
  });
  window.addEventListener("popstate",function(e){
    var game=document.getElementById("game");
    if(e.state&&e.state.kkGame){
      if(game&&!game.classList.contains("on")){
        kkFromHistory=true;
        if(KK_SUBJECT==="eng"){
          var lv=null,un=null;
          LEVELS.forEach(function(l,i){ if(l.id===e.state.level){ lv=l; un=stages[i].filter(function(u){return u.name===e.state.unit;})[0]||stages[i][0]; } });
          if(lv&&un) startLevel(lv.id,un);
        }else{
          startLevel(e.state.level);
        }
      }
    }else if(game&&game.classList.contains("on")){
      recordBest();
      origGoHome();
    }
  });
  if(!(kkNickname()&&kkGrade())){
    var asked=false;
    try{ asked=sessionStorage.getItem("kk-nick-asked-home")==="1"; }catch(e){}
    if(!asked) setTimeout(function(){
      var game=document.getElementById("game");
      if(!game||!game.classList.contains("on")) askNickname(false,"home");
    },600);
  }
})();
