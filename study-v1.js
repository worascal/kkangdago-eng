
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
    X("인사말","Goodbye의 뜻은?","","잘 가",["안녕","고마워","축하해"],"헤어질 때 하는 인사예요.","Goodbye"),
    X("인사말","Hi의 뜻은?","","안녕",["부탁해요","실례합니다","좋은 오후예요"],"친구에게 가볍게 하는 인사예요.","Hi"),
    X("인사말","Please의 뜻은?","","부탁해요",["실례합니다","좋은 오후예요","좋은 저녁이에요"],"무언가를 부탁할 때 붙이는 말이에요.","Please"),
    X("인사말","Excuse me의 뜻은?","","실례합니다",["좋은 오후예요","좋은 저녁이에요","또 봐"],"지나갈 때나 말을 걸 때 쓰는 말이에요.","Excuse me"),
    X("인사말","Good afternoon의 뜻은?","","좋은 오후예요",["좋은 저녁이에요","또 봐","어서 와"],"오후에 하는 인사예요.","Good afternoon"),
    X("인사말","Good evening의 뜻은?","","좋은 저녁이에요",["또 봐","어서 와","생일 축하해"],"저녁에 하는 인사예요.","Good evening"),
    X("인사말","See you의 뜻은?","","또 봐",["어서 와","생일 축하해","사랑해"],"헤어질 때 가볍게 하는 말이에요.","See you"),
    X("인사말","Welcome의 뜻은?","","어서 와",["생일 축하해","사랑해","나도 그래"],"집에 온 손님을 맞을 때 하는 말이에요.","Welcome"),
    X("인사말","Happy birthday의 뜻은?","","생일 축하해",["사랑해","나도 그래","대단해!"],"생일인 친구에게 하는 말이에요.","Happy birthday"),
    X("인사말","I love you의 뜻은?","","사랑해",["나도 그래","대단해!","잘 가"],"가족에게 마음을 전하는 말이에요.","I love you"),
    X("인사말","Me too의 뜻은?","","나도 그래",["대단해!","잘 가","잘했어"],"상대와 같을 때 하는 말이에요.","Me too"),
    X("인사말","Great!의 뜻은?","","대단해!",["잘 가","잘했어","안녕"],"잘했을 때 칭찬하는 말이에요.","Great!"),
    X("인사말","Bye의 뜻은?","","잘 가",["잘했어","안녕","부탁해요"],"Goodbye를 짧게 말한 거예요.","Bye"),
    X("인사말","Good job의 뜻은?","","잘했어",["안녕","부탁해요","실례합니다"],"일을 잘 마쳤을 때 하는 칭찬이에요.","Good job")
  ]},
{ id:"1-2", grade:1, sem:2, color:"#ff8a3d",
  topics:"알파벳 소문자 · 동물과 숫자 단어",
  example:"a의 대문자는?",
  guide:"소문자를 보고 대문자를 찾는 연습으로 알파벳 짝을 완성해요. 동물 이름과 숫자 one부터 ten까지, 그림과 함께 외우기 좋은 기초 단어를 다뤄요.",
  alpha:"lower",
  banks:[{name:"동물",label:"동물 단어",pairs:ANIMALS},{name:"숫자",label:"숫자 단어",pairs:NUMBERS1}],
  items:[
    X("인사말","Thank you의 뜻은?","","고마워",["미안해","안녕","잘 자"],"도움을 받았을 때 하는 말이에요.","Thank you"),
    X("인사말","'미안해'는 영어로?","","Sorry",["Hello","Please","Yes"],"사과할 때 쓰는 말이에요."),
    X("인사말","'안녕'은(는) 영어로?","","Hello",["Goodbye","Good morning","Good night"],"만났을 때 하는 인사예요."),
    X("인사말","'잘 가'은(는) 영어로?","","Goodbye",["Good morning","Good night","Happy birthday"],"헤어질 때 하는 인사예요."),
    X("인사말","'좋은 아침이야'은(는) 영어로?","","Good morning",["Good night","Happy birthday","I love you"],"아침에 하는 인사예요."),
    X("인사말","'잘 자'은(는) 영어로?","","Good night",["Happy birthday","I love you","Welcome"],"잠들기 전에 하는 인사예요."),
    X("인사말","'생일 축하해'은(는) 영어로?","","Happy birthday",["I love you","Welcome","See you"],"생일인 친구에게 하는 말이에요."),
    X("인사말","'사랑해'은(는) 영어로?","","I love you",["Welcome","See you","Good job"],"가족에게 마음을 전하는 말이에요."),
    X("인사말","'어서 와'은(는) 영어로?","","Welcome",["See you","Good job","Excuse me"],"손님을 맞을 때 하는 말이에요."),
    X("인사말","'또 봐'은(는) 영어로?","","See you",["Good job","Excuse me","Please"],"헤어질 때 가볍게 하는 말이에요."),
    X("인사말","'잘했어'은(는) 영어로?","","Good job",["Excuse me","Please","Great!"],"칭찬할 때 쓰는 말이에요."),
    X("인사말","'실례합니다'은(는) 영어로?","","Excuse me",["Please","Great!","Me too"],"지나갈 때 쓰는 말이에요."),
    X("인사말","'부탁해요'은(는) 영어로?","","Please",["Great!","Me too","Hello"],"부탁할 때 붙이는 말이에요."),
    X("인사말","'대단해!'은(는) 영어로?","","Great!",["Me too","Hello","Goodbye"],"놀랍거나 잘했을 때 하는 말이에요."),
    X("인사말","'나도 그래'은(는) 영어로?","","Me too",["Hello","Goodbye","Good morning"],"상대와 같을 때 하는 말이에요.")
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
    X("단어 뜻","No의 뜻은?","","아니",["네","좋아","맞아"],"부정할 때 쓰는 말이에요.","No"),
    X("인사말","아침에 선생님을 만나면?","","Good morning",["Good night","Goodbye","Nice to meet you"],"아침 인사예요."),
    X("인사말","밤에 잠들기 전 가족에게?","","Good night",["Goodbye","Nice to meet you","Thank you"],"밤 인사예요."),
    X("인사말","친구와 헤어질 때?","","Goodbye",["Nice to meet you","Thank you","Sorry"],"헤어질 때 하는 인사예요."),
    X("인사말","처음 만난 친구에게?","","Nice to meet you",["Thank you","Sorry","Happy birthday"],"처음 만났을 때 하는 말이에요."),
    X("인사말","도움을 받았을 때?","","Thank you",["Sorry","Happy birthday","Welcome"],"고마움을 전하는 말이에요."),
    X("인사말","실수로 친구 발을 밟았을 때?","","Sorry",["Happy birthday","Welcome","Good job"],"사과할 때 쓰는 말이에요."),
    X("인사말","생일인 친구에게?","","Happy birthday",["Welcome","Good job","Excuse me"],"생일을 축하하는 말이에요."),
    X("인사말","집에 온 손님을 맞을 때?","","Welcome",["Good job","Excuse me","Please"],"손님을 환영하는 말이에요."),
    X("인사말","친구가 잘했을 때 칭찬으로?","","Good job",["Excuse me","Please","Good afternoon"],"칭찬하는 말이에요."),
    X("인사말","사람들 사이를 지나갈 때?","","Excuse me",["Please","Good afternoon","Good evening"],"실례한다는 말이에요."),
    X("인사말","무언가를 부탁할 때 붙이는 말은?","","Please",["Good afternoon","Good evening","Good morning"],"부탁할 때 쓰는 말이에요."),
    X("인사말","오후에 만난 친구에게?","","Good afternoon",["Good evening","Good morning","Good night"],"오후 인사예요."),
    X("인사말","저녁에 만난 이웃에게?","","Good evening",["Good morning","Good night","Goodbye"],"저녁 인사예요."),
    X("단어 뜻","friend의 뜻은?","","친구",["학생","소년","소녀"],"함께 노는 사이예요.","friend"),
    X("단어 뜻","student의 뜻은?","","학생",["소년","소녀","남자"],"학교에서 공부하는 사람이에요.","student"),
    X("단어 뜻","boy의 뜻은?","","소년",["소녀","남자","여자"],"어린 남자아이예요.","boy"),
    X("단어 뜻","girl의 뜻은?","","소녀",["남자","여자","물"],"어린 여자아이예요.","girl"),
    X("단어 뜻","man의 뜻은?","","남자",["여자","물","태양"],"어른 남자예요.","man"),
    X("단어 뜻","woman의 뜻은?","","여자",["물","태양","달"],"어른 여자예요.","woman"),
    X("단어 뜻","water의 뜻은?","","물",["태양","달","별"],"목마를 때 마시는 거예요.","water"),
    X("단어 뜻","sun의 뜻은?","","태양",["달","별","나무"],"낮에 하늘에서 빛나요.","sun"),
    X("단어 뜻","moon의 뜻은?","","달",["별","나무","꽃"],"밤하늘에 떠요.","moon"),
    X("단어 뜻","star의 뜻은?","","별",["나무","꽃","새"],"밤하늘에서 반짝여요.","star"),
    X("단어 뜻","tree의 뜻은?","","나무",["꽃","새","친구"],"잎이 달리고 그늘을 만들어요.","tree"),
    X("단어 뜻","flower의 뜻은?","","꽃",["새","친구","학생"],"봄에 예쁘게 피어요.","flower"),
    X("단어 뜻","bird의 뜻은?","","새",["친구","학생","소년"],"하늘을 날아요.","bird")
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
    X("교실 영어","Close your eyes.의 뜻은?","","눈을 감아.",["눈을 떠.","입을 벌려.","귀를 막아."],"close는 '닫다, 감다'라는 뜻이에요.","Close your eyes."),
    X("문장 뜻","I am sad.의 뜻은?","","나는 슬퍼.",["이것은 고양이야.","이것은 내 책이야.","그녀는 내 친구야."],"sad는 '슬픈'이라는 뜻이에요.","I am sad."),
    X("문장 뜻","This is a cat.의 뜻은?","","이것은 고양이야.",["이것은 내 책이야.","그녀는 내 친구야.","그는 키가 커."],"This is는 '이것은 ~야'라는 뜻이에요.","This is a cat."),
    X("문장 뜻","This is my book.의 뜻은?","","이것은 내 책이야.",["그녀는 내 친구야.","그는 키가 커.","그것은 커."],"my는 '나의'라는 뜻이에요.","This is my book."),
    X("문장 뜻","She is my friend.의 뜻은?","","그녀는 내 친구야.",["그는 키가 커.","그것은 커.","그것은 작아."],"friend는 '친구'라는 뜻이에요.","She is my friend."),
    X("문장 뜻","He is tall.의 뜻은?","","그는 키가 커.",["그것은 커.","그것은 작아.","나는 새를 봐."],"tall은 '키 큰'이라는 뜻이에요.","He is tall."),
    X("문장 뜻","It is big.의 뜻은?","","그것은 커.",["그것은 작아.","나는 새를 봐.","그 고양이는 작아."],"big은 '큰'이라는 뜻이에요.","It is big."),
    X("문장 뜻","It is small.의 뜻은?","","그것은 작아.",["나는 새를 봐.","그 고양이는 작아.","내 가방은 빨간색이야."],"small은 '작은'이라는 뜻이에요.","It is small."),
    X("문장 뜻","I see a bird.의 뜻은?","","나는 새를 봐.",["그 고양이는 작아.","내 가방은 빨간색이야.","나는 연필이 있어."],"see는 '보이다, 보다'라는 뜻이에요.","I see a bird."),
    X("문장 뜻","The cat is small.의 뜻은?","","그 고양이는 작아.",["내 가방은 빨간색이야.","나는 연필이 있어.","나는 사과를 좋아해."],"small은 '작은'이라는 뜻이에요.","The cat is small."),
    X("문장 뜻","My bag is red.의 뜻은?","","내 가방은 빨간색이야.",["나는 연필이 있어.","나는 사과를 좋아해.","나를 봐."],"red는 '빨강'이라는 뜻이에요.","My bag is red."),
    X("문장 뜻","I have a pencil.의 뜻은?","","나는 연필이 있어.",["나는 사과를 좋아해.","나를 봐.","나는 슬퍼."],"have는 '가지고 있다'라는 뜻이에요.","I have a pencil."),
    X("문장 뜻","I like apples.의 뜻은?","","나는 사과를 좋아해.",["나를 봐.","나는 슬퍼.","이것은 고양이야."],"like는 '좋아하다'라는 뜻이에요.","I like apples."),
    X("문장 뜻","Look at me.의 뜻은?","","나를 봐.",["나는 슬퍼.","이것은 고양이야.","이것은 내 책이야."],"look at은 '~를 보다'라는 뜻이에요.","Look at me."),
    X("교실 영어","Listen carefully.의 뜻은?","","잘 들어.",["칠판을 봐.","손을 들어.","조용히 해."],"listen은 '듣다'라는 뜻이에요.","Listen carefully."),
    X("교실 영어","Look at the board.의 뜻은?","","칠판을 봐.",["손을 들어.","조용히 해.","이리 와."],"board는 '칠판'이라는 뜻이에요.","Look at the board."),
    X("교실 영어","Raise your hand.의 뜻은?","","손을 들어.",["조용히 해.","이리 와.","소리 내어 읽어."],"raise는 '들어 올리다'라는 뜻이에요.","Raise your hand."),
    X("교실 영어","Be quiet.의 뜻은?","","조용히 해.",["이리 와.","소리 내어 읽어.","네 이름을 써."],"quiet는 '조용한'이라는 뜻이에요.","Be quiet."),
    X("교실 영어","Come here.의 뜻은?","","이리 와.",["소리 내어 읽어.","네 이름을 써.","그림을 그려."],"here는 '여기'라는 뜻이에요.","Come here."),
    X("교실 영어","Read aloud.의 뜻은?","","소리 내어 읽어.",["네 이름을 써.","그림을 그려.","정리해."],"aloud는 '소리 내어'라는 뜻이에요.","Read aloud."),
    X("교실 영어","Write your name.의 뜻은?","","네 이름을 써.",["그림을 그려.","정리해.","줄을 서."],"write는 '쓰다'라는 뜻이에요.","Write your name."),
    X("교실 영어","Draw a picture.의 뜻은?","","그림을 그려.",["정리해.","줄을 서.","손을 내려."],"draw는 '그리다'라는 뜻이에요.","Draw a picture."),
    X("교실 영어","Clean up.의 뜻은?","","정리해.",["줄을 서.","손을 내려.","잘 들어."],"clean은 '깨끗하게 하다'라는 뜻이에요.","Clean up."),
    X("교실 영어","Line up.의 뜻은?","","줄을 서.",["손을 내려.","잘 들어.","칠판을 봐."],"line은 '줄'이라는 뜻이에요.","Line up."),
    X("교실 영어","Hands down.의 뜻은?","","손을 내려.",["잘 들어.","칠판을 봐.","손을 들어."],"down은 '아래로'라는 뜻이에요.","Hands down.")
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
    X("인사 표현","Thank you.에 대한 대답으로 알맞은 것은?","","You're welcome.",["I'm fine.","Goodbye.","Yes, I do."],"'천만에요'라는 뜻의 대답이에요."),
    X("요일 단어","Monday 다음 날은?","","Tuesday",["Sunday","Wednesday","Friday"],"월요일 다음은 화요일이에요."),
    X("인사 표현","I'm great.의 뜻은?","","아주 좋아.",["나는 행복해.","나는 슬퍼.","나는 피곤해."],"How are you?에 대한 대답이에요.","I'm great."),
    X("인사 표현","I'm happy.의 뜻은?","","나는 행복해.",["나는 슬퍼.","나는 피곤해.","나는 괜찮아."],"happy는 '행복한'이라는 뜻이에요.","I'm happy."),
    X("인사 표현","I'm sad.의 뜻은?","","나는 슬퍼.",["나는 피곤해.","나는 괜찮아.","내일 보자."],"sad는 '슬픈'이라는 뜻이에요.","I'm sad."),
    X("인사 표현","I'm tired.의 뜻은?","","나는 피곤해.",["나는 괜찮아.","내일 보자.","좋은 하루 보내."],"tired는 '피곤한'이라는 뜻이에요.","I'm tired."),
    X("인사 표현","I'm OK.의 뜻은?","","나는 괜찮아.",["내일 보자.","좋은 하루 보내.","새해 복 많이 받아!"],"안부를 물을 때 하는 대답이에요.","I'm OK."),
    X("인사 표현","See you tomorrow.의 뜻은?","","내일 보자.",["좋은 하루 보내.","새해 복 많이 받아!","메리 크리스마스!"],"tomorrow는 '내일'이라는 뜻이에요.","See you tomorrow."),
    X("인사 표현","Have a good day.의 뜻은?","","좋은 하루 보내.",["새해 복 많이 받아!","메리 크리스마스!","축하해!"],"헤어질 때 하는 따뜻한 인사예요.","Have a good day."),
    X("인사 표현","Happy New Year!의 뜻은?","","새해 복 많이 받아!",["메리 크리스마스!","축하해!","아주 좋아."],"새해에 하는 인사예요.","Happy New Year!"),
    X("인사 표현","Merry Christmas!의 뜻은?","","메리 크리스마스!",["축하해!","아주 좋아.","나는 행복해."],"크리스마스에 하는 인사예요.","Merry Christmas!"),
    X("인사 표현","Congratulations!의 뜻은?","","축하해!",["아주 좋아.","나는 행복해.","나는 슬퍼."],"좋은 일이 있을 때 하는 말이에요.","Congratulations!"),
    X("자기소개","I'm nine years old.의 뜻은?","","나는 아홉 살이야.",["나는 한국에서 왔어.","내 이름은 미나야.","나는 3학년이야."],"나이를 말하는 문장이에요.","I'm nine years old."),
    X("자기소개","I am from Korea.의 뜻은?","","나는 한국에서 왔어.",["내 이름은 미나야.","나는 3학년이야.","나는 음악을 좋아해."],"from은 '~에서'라는 뜻이에요.","I am from Korea."),
    X("자기소개","My name is Mina.의 뜻은?","","내 이름은 미나야.",["나는 3학년이야.","나는 음악을 좋아해.","나는 수영할 수 있어."],"name은 '이름'이라는 뜻이에요.","My name is Mina."),
    X("자기소개","I am in the third grade.의 뜻은?","","나는 3학년이야.",["나는 음악을 좋아해.","나는 수영할 수 있어.","내가 가장 좋아하는 색은 파랑이야."],"grade는 '학년'이라는 뜻이에요.","I am in the third grade."),
    X("자기소개","I like music.의 뜻은?","","나는 음악을 좋아해.",["나는 수영할 수 있어.","내가 가장 좋아하는 색은 파랑이야.","내가 가장 좋아하는 음식은 피자야."],"like는 '좋아하다'라는 뜻이에요.","I like music."),
    X("자기소개","I can swim.의 뜻은?","","나는 수영할 수 있어.",["내가 가장 좋아하는 색은 파랑이야.","내가 가장 좋아하는 음식은 피자야.","이쪽은 내 친구 진수야."],"can은 '~할 수 있다'라는 뜻이에요.","I can swim."),
    X("자기소개","My favorite color is blue.의 뜻은?","","내가 가장 좋아하는 색은 파랑이야.",["내가 가장 좋아하는 음식은 피자야.","이쪽은 내 친구 진수야.","나는 서울에 살아."],"favorite은 '가장 좋아하는'이라는 뜻이에요.","My favorite color is blue."),
    X("자기소개","My favorite food is pizza.의 뜻은?","","내가 가장 좋아하는 음식은 피자야.",["이쪽은 내 친구 진수야.","나는 서울에 살아.","나는 누나(언니)가 있어."],"food는 '음식'이라는 뜻이에요.","My favorite food is pizza."),
    X("자기소개","This is my friend Jinsu.의 뜻은?","","이쪽은 내 친구 진수야.",["나는 서울에 살아.","나는 누나(언니)가 있어.","나는 개를 키우고 있어."],"친구를 소개하는 문장이에요.","This is my friend Jinsu."),
    X("자기소개","I live in Seoul.의 뜻은?","","나는 서울에 살아.",["나는 누나(언니)가 있어.","나는 개를 키우고 있어.","나는 아홉 살이야."],"live는 '살다'라는 뜻이에요.","I live in Seoul."),
    X("자기소개","I have a sister.의 뜻은?","","나는 누나(언니)가 있어.",["나는 개를 키우고 있어.","나는 아홉 살이야.","나는 한국에서 왔어."],"sister는 '누나·언니'라는 뜻이에요.","I have a sister."),
    X("자기소개","I have a dog.의 뜻은?","","나는 개를 키우고 있어.",["나는 아홉 살이야.","나는 한국에서 왔어.","내 이름은 미나야."],"have는 '가지고 있다'라는 뜻이에요.","I have a dog."),
    X("빈칸 채우기","My name ___ Mina.","","is",["am","are","be"],"My name 뒤에는 is가 와요."),
    X("빈칸 채우기","I ___ ten years old.","","am",["is","are","be"],"I 뒤에는 am이 와요."),
    X("빈칸 채우기","She ___ my teacher.","","is",["am","are","be"],"She 뒤에는 is가 와요."),
    X("빈칸 채우기","He ___ from Canada.","","is",["am","are","be"],"He 뒤에는 is가 와요."),
    X("빈칸 채우기","How ___ are you?","나이를 물을 때","old",["fine","name","from"],"나이는 How old로 물어요."),
    X("빈칸 채우기","What's ___ name?","","your",["you","I","me"],"명사 name 앞에는 your가 와요."),
    X("빈칸 채우기","Where are you ___?","어디에서 왔는지 물을 때","from",["fine","old","name"],"출신지는 from으로 물어요."),
    X("빈칸 채우기","I ___ soccer.","축구를 좋아해요.","like",["am","is","name"],"like는 '좋아하다'라는 뜻이에요."),
    X("빈칸 채우기","My favorite color ___ blue.","","is",["am","are","be"],"color 뒤에는 is가 와요."),
    X("빈칸 채우기","I ___ in Seoul.","서울에 살아요.","live",["am","is","name"],"live는 '살다'라는 뜻이에요."),
    X("빈칸 채우기","This ___ my sister.","","is",["am","are","be"],"This 뒤에는 is가 와요."),
    X("빈칸 채우기","I ___ a dog.","개를 키우고 있어요.","have",["am","is","like"],"have는 '가지고 있다'라는 뜻이에요.")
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
    X("문장 순서","단어를 순서대로 배열한 문장은?","like / I / bananas","I like bananas.",["Like I bananas.","Bananas like I.","I bananas like."],"주어 I가 맨 앞에 와요."),
    X("빈칸 채우기","Do you like ___?","사과를 좋아하니?","apples",["apple","a apple","an apples"],"Do you like 뒤에는 복수형이 와요."),
    X("빈칸 채우기","I ___ like onions.","양파를 좋아하지 않아요.","don't",["doesn't","isn't","am not"],"I의 부정에는 don't를 써요."),
    X("빈칸 채우기","I want ___ banana.","바나나 하나를 원해요.","a",["an","many","much"],"banana 앞에는 a가 와요."),
    X("빈칸 채우기","I want ___ apple.","사과 하나를 원해요.","an",["a","many","much"],"apple은 모음 소리로 시작해서 an이 와요."),
    X("빈칸 채우기","This is ___ father.","이쪽은 우리 아버지예요.","my",["I","me","mine"],"명사 앞에는 my를 써요."),
    X("빈칸 채우기","She is ___ mother.","그녀는 우리 어머니예요.","my",["I","me","mine"],"명사 앞에는 my를 써요."),
    X("빈칸 채우기","How ___ brothers do you have?","형제가 몇 명인지 물을 때","many",["much","old","do"],"개수는 How many로 물어요."),
    X("빈칸 채우기","I have two ___.","형제가 두 명 있어요.","brothers",["brother","a brother","brotheres"],"두 명이니 복수형 brothers예요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / like / pizza","I like pizza.",["like I pizza.","I pizza like.","pizza like I."],"주어 I 다음에 like가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / don't like / onions","I don't like onions.",["don't like I onions.","I onions don't like.","onions don't like I."],"주어 I 다음에 don't like가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Do / you / like / dogs / ?","Do you like dogs?",["you Do like dogs?","Do dogs like you?","dogs like you Do?"],"Do로 시작하는 질문이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / want / a banana","I want a banana.",["want I a banana.","I a banana want.","a banana want I."],"주어 I 다음에 want가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","This / is / my mother","This is my mother.",["is This my mother.","This my mother is.","my mother is This."],"This is로 시작하는 문장이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","She / is / my sister","She is my sister.",["is She my sister.","She my sister is.","my sister is She."],"주어 She 다음에 is가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","He / is / my brother","He is my brother.",["is He my brother.","He my brother is.","my brother is He."],"주어 He 다음에 is가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / have / a sister","I have a sister.",["have I a sister.","I a sister have.","a sister have I."],"주어 I 다음에 have가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / love / my family","I love my family.",["love I my family.","I my family love.","my family love I."],"주어 I 다음에 love가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","What / do / you / want / ?","What do you want?",["do What you want?","What want you do?","want you do What?"],"What 다음에 do가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Who / is / she / ?","Who is she?",["is Who she?","Who she is?","she is Who?"],"Who로 시작하는 질문이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / like / rice","I like rice.",["like I rice.","I rice like.","rice like I."],"주어 I 다음에 like가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","She / is / my grandmother","She is my grandmother.",["is She my grandmother.","She my grandmother is.","my grandmother is She."],"주어 She 다음에 is가 와요."),
    X("가족 소개","Who is she?의 뜻은?","","그녀는 누구니?",["이쪽은 우리 아버지야.","이쪽은 우리 어머니야.","그는 우리 형(오빠·남동생)이야."],"who는 '누구'라는 뜻이에요.","Who is she?"),
    X("가족 소개","This is my father.의 뜻은?","","이쪽은 우리 아버지야.",["이쪽은 우리 어머니야.","그는 우리 형(오빠·남동생)이야.","그녀는 우리 누나(언니·여동생)야."],"father는 '아버지'라는 뜻이에요.","This is my father."),
    X("가족 소개","This is my mother.의 뜻은?","","이쪽은 우리 어머니야.",["그는 우리 형(오빠·남동생)이야.","그녀는 우리 누나(언니·여동생)야.","나는 형(오빠·남동생)이 있어."],"mother는 '어머니'라는 뜻이에요.","This is my mother."),
    X("가족 소개","He is my brother.의 뜻은?","","그는 우리 형(오빠·남동생)이야.",["그녀는 우리 누나(언니·여동생)야.","나는 형(오빠·남동생)이 있어.","나는 누나(언니·여동생)가 한 명 있어."],"brother는 '형·오빠·남동생'이라는 뜻이에요.","He is my brother."),
    X("가족 소개","She is my sister.의 뜻은?","","그녀는 우리 누나(언니·여동생)야.",["나는 형(오빠·남동생)이 있어.","나는 누나(언니·여동생)가 한 명 있어.","이쪽은 우리 가족이야."],"sister는 '누나·언니·여동생'이라는 뜻이에요.","She is my sister."),
    X("가족 소개","I have a brother.의 뜻은?","","나는 형(오빠·남동생)이 있어.",["나는 누나(언니·여동생)가 한 명 있어.","이쪽은 우리 가족이야.","나는 우리 가족을 사랑해."],"have는 '있다, 가지고 있다'라는 뜻이에요.","I have a brother."),
    X("가족 소개","I have one sister.의 뜻은?","","나는 누나(언니·여동생)가 한 명 있어.",["이쪽은 우리 가족이야.","나는 우리 가족을 사랑해.","우리 어머니는 친절하셔."],"have는 '있다, 가지고 있다'라는 뜻이에요.","I have one sister."),
    X("가족 소개","This is my family.의 뜻은?","","이쪽은 우리 가족이야.",["나는 우리 가족을 사랑해.","우리 어머니는 친절하셔.","우리 아버지는 키가 크셔."],"family는 '가족'이라는 뜻이에요.","This is my family."),
    X("가족 소개","I love my family.의 뜻은?","","나는 우리 가족을 사랑해.",["우리 어머니는 친절하셔.","우리 아버지는 키가 크셔.","자매가 몇 명 있니?"],"love는 '사랑하다'라는 뜻이에요.","I love my family."),
    X("가족 소개","My mother is kind.의 뜻은?","","우리 어머니는 친절하셔.",["우리 아버지는 키가 크셔.","자매가 몇 명 있니?","그녀는 우리 할머니야."],"kind는 '친절한'이라는 뜻이에요.","My mother is kind."),
    X("가족 소개","My father is tall.의 뜻은?","","우리 아버지는 키가 크셔.",["자매가 몇 명 있니?","그녀는 우리 할머니야.","그녀는 누구니?"],"tall은 '키 큰'이라는 뜻이에요.","My father is tall."),
    X("가족 소개","How many sisters do you have?의 뜻은?","","자매가 몇 명 있니?",["그녀는 우리 할머니야.","그녀는 누구니?","이쪽은 우리 아버지야."],"How many는 개수를 물을 때 써요.","How many sisters do you have?"),
    X("가족 소개","She is my grandmother.의 뜻은?","","그녀는 우리 할머니야.",["그녀는 누구니?","이쪽은 우리 아버지야.","이쪽은 우리 어머니야."],"grandmother는 '할머니'라는 뜻이에요.","She is my grandmother."),
    X("표현 뜻","I want a banana.의 뜻은?","","나는 바나나를 원해.",["나는 피자를 좋아해.","나는 양파를 좋아하지 않아.","너는 개를 좋아하니?"],"want는 '원하다'라는 뜻이에요.","I want a banana."),
    X("표현 뜻","I like pizza.의 뜻은?","","나는 피자를 좋아해.",["나는 양파를 좋아하지 않아.","너는 개를 좋아하니?","응, 좋아해."],"like는 '좋아하다'라는 뜻이에요.","I like pizza."),
    X("표현 뜻","I don't like onions.의 뜻은?","","나는 양파를 좋아하지 않아.",["너는 개를 좋아하니?","응, 좋아해.","아니, 좋아하지 않아."],"don't like는 '좋아하지 않다'라는 뜻이에요.","I don't like onions."),
    X("표현 뜻","Do you like dogs?의 뜻은?","","너는 개를 좋아하니?",["응, 좋아해.","아니, 좋아하지 않아.","여기 있어."],"Do you like ~?는 좋아하는지 묻는 말이에요.","Do you like dogs?"),
    X("표현 뜻","Yes, I do.의 뜻은?","","응, 좋아해.",["아니, 좋아하지 않아.","여기 있어.","마음껏 먹어."],"Do you like ~?에 대한 대답이에요.","Yes, I do."),
    X("표현 뜻","No, I don't.의 뜻은?","","아니, 좋아하지 않아.",["여기 있어.","마음껏 먹어.","그것은 무엇이니?"],"Do you like ~?에 대한 대답이에요.","No, I don't."),
    X("표현 뜻","Here you are.의 뜻은?","","여기 있어.",["마음껏 먹어.","그것은 무엇이니?","그것은 케이크야."],"물건을 건넬 때 하는 말이에요.","Here you are."),
    X("표현 뜻","Help yourself.의 뜻은?","","마음껏 먹어.",["그것은 무엇이니?","그것은 케이크야.","사과가 몇 개니?"],"음식을 권할 때 하는 말이에요.","Help yourself."),
    X("표현 뜻","What is it?의 뜻은?","","그것은 무엇이니?",["그것은 케이크야.","사과가 몇 개니?","나는 사과가 두 개 있어."],"what은 '무엇'이라는 뜻이에요.","What is it?"),
    X("표현 뜻","It's a cake.의 뜻은?","","그것은 케이크야.",["사과가 몇 개니?","나는 사과가 두 개 있어.","먹자."],"It's는 It is를 줄인 말이에요.","It's a cake."),
    X("표현 뜻","How many apples?의 뜻은?","","사과가 몇 개니?",["나는 사과가 두 개 있어.","먹자.","나는 배불러."],"How many는 개수를 물을 때 써요.","How many apples?"),
    X("표현 뜻","I have two apples.의 뜻은?","","나는 사과가 두 개 있어.",["먹자.","나는 배불러.","나는 바나나를 원해."],"two는 '둘'이라는 뜻이에요.","I have two apples."),
    X("표현 뜻","Let's eat.의 뜻은?","","먹자.",["나는 배불러.","나는 바나나를 원해.","나는 피자를 좋아해."],"Let's는 '~하자'라는 제안이에요.","Let's eat."),
    X("표현 뜻","I'm full.의 뜻은?","","나는 배불러.",["나는 바나나를 원해.","나는 피자를 좋아해.","나는 양파를 좋아하지 않아."],"full은 '배부른'이라는 뜻이에요.","I'm full.")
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
    X("문장 순서","단어를 순서대로 배열한 문장은?","is / Where / my pencil / ?","Where is my pencil?",["Where my pencil is?","Is where my pencil?","My pencil where is?"],"의문사는 맨 앞에 와요."),
    X("시간 표현","It's three o'clock.의 뜻은?","","3시야.",["5시야.","9시야.","12시야."],"o'clock은 정각을 말할 때 붙여요.","It's three o'clock."),
    X("시간 표현","It's five o'clock.의 뜻은?","","5시야.",["9시야.","12시야.","7시 30분이야."],"o'clock은 정각을 말할 때 붙여요.","It's five o'clock."),
    X("시간 표현","It's nine o'clock.의 뜻은?","","9시야.",["12시야.","7시 30분이야.","8시 30분이야."],"o'clock은 정각을 말할 때 붙여요.","It's nine o'clock."),
    X("시간 표현","It's twelve o'clock.의 뜻은?","","12시야.",["7시 30분이야.","8시 30분이야.","10시 30분이야."],"o'clock은 정각을 말할 때 붙여요.","It's twelve o'clock."),
    X("시간 표현","It's seven thirty.의 뜻은?","","7시 30분이야.",["8시 30분이야.","10시 30분이야.","6시 15분이야."],"thirty는 '30'이라는 뜻이에요.","It's seven thirty."),
    X("시간 표현","It's eight thirty.의 뜻은?","","8시 30분이야.",["10시 30분이야.","6시 15분이야.","4시 45분이야."],"thirty는 '30'이라는 뜻이에요.","It's eight thirty."),
    X("시간 표현","It's ten thirty.의 뜻은?","","10시 30분이야.",["6시 15분이야.","4시 45분이야.","점심 시간이야."],"thirty는 '30'이라는 뜻이에요.","It's ten thirty."),
    X("시간 표현","It's six fifteen.의 뜻은?","","6시 15분이야.",["4시 45분이야.","점심 시간이야.","저녁 시간이야."],"fifteen은 '15'라는 뜻이에요.","It's six fifteen."),
    X("시간 표현","It's four forty-five.의 뜻은?","","4시 45분이야.",["점심 시간이야.","저녁 시간이야.","갈 시간이야."],"forty-five는 '45'라는 뜻이에요.","It's four forty-five."),
    X("시간 표현","It's time for lunch.의 뜻은?","","점심 시간이야.",["저녁 시간이야.","갈 시간이야.","잘 시간이야."],"time for은 '~할 시간'이라는 뜻이에요.","It's time for lunch."),
    X("시간 표현","It's time for dinner.의 뜻은?","","저녁 시간이야.",["갈 시간이야.","잘 시간이야.","점심은 몇 시니?"],"time for은 '~할 시간'이라는 뜻이에요.","It's time for dinner."),
    X("시간 표현","It's time to go.의 뜻은?","","갈 시간이야.",["잘 시간이야.","점심은 몇 시니?","3시야."],"time to는 '~할 시간'이라는 뜻이에요.","It's time to go."),
    X("시간 표현","It's time to sleep.의 뜻은?","","잘 시간이야.",["점심은 몇 시니?","3시야.","5시야."],"time to는 '~할 시간'이라는 뜻이에요.","It's time to sleep."),
    X("시간 표현","What time is lunch?의 뜻은?","","점심은 몇 시니?",["3시야.","5시야.","9시야."],"time은 '시간'이라는 뜻이에요.","What time is lunch?"),
    X("빈칸 채우기","It's ___ o'clock.","2시예요.","two",["three","five","nine"],"둘은 two예요."),
    X("빈칸 채우기","It's ___ thirty.","6시 30분이에요.","six",["seven","eight","ten"],"여섯은 six예요."),
    X("빈칸 채우기","I have math ___ Monday.","월요일에 수학이 있어요.","on",["at","in","to"],"요일 앞에는 on을 써요."),
    X("빈칸 채우기","We have music ___ Friday.","금요일에 음악이 있어요.","on",["at","in","to"],"요일 앞에는 on을 써요."),
    X("빈칸 채우기","The book is ___ the desk.","책이 책상 위에 있어요.","on",["in","under","behind"],"위에 닿아 있을 때는 on을 써요."),
    X("빈칸 채우기","The cat is ___ the box.","고양이가 상자 안에 있어요.","in",["on","under","behind"],"안에 있을 때는 in을 써요."),
    X("빈칸 채우기","It's ___ today.","오늘은 맑아요.","sunny",["rainy","snowy","windy"],"맑은 날씨는 sunny예요."),
    X("위치 표현","Where is my pencil?의 뜻은?","","내 연필은 어디 있니?",["도서관은 어디 있니?","네 가방은 어디 있니?","그것은 책상 위에 있어."],"where는 '어디'라는 뜻이에요.","Where is my pencil?"),
    X("위치 표현","Where is the library?의 뜻은?","","도서관은 어디 있니?",["네 가방은 어디 있니?","그것은 책상 위에 있어.","그것은 가방 안에 있어."],"library는 '도서관'이라는 뜻이에요.","Where is the library?"),
    X("위치 표현","Where is your bag?의 뜻은?","","네 가방은 어디 있니?",["그것은 책상 위에 있어.","그것은 가방 안에 있어.","그것은 탁자 아래에 있어."],"where는 '어디'라는 뜻이에요.","Where is your bag?"),
    X("위치 표현","It's on the desk.의 뜻은?","","그것은 책상 위에 있어.",["그것은 가방 안에 있어.","그것은 탁자 아래에 있어.","그것은 문 뒤에 있어."],"on은 '위에'라는 뜻이에요.","It's on the desk."),
    X("위치 표현","It's in the bag.의 뜻은?","","그것은 가방 안에 있어.",["그것은 탁자 아래에 있어.","그것은 문 뒤에 있어.","그것은 의자 옆에 있어."],"in은 '안에'라는 뜻이에요.","It's in the bag."),
    X("위치 표현","It's under the table.의 뜻은?","","그것은 탁자 아래에 있어.",["그것은 문 뒤에 있어.","그것은 의자 옆에 있어.","그것은 학교 앞에 있어."],"under는 '아래에'라는 뜻이에요.","It's under the table."),
    X("위치 표현","It's behind the door.의 뜻은?","","그것은 문 뒤에 있어.",["그것은 의자 옆에 있어.","그것은 학교 앞에 있어.","책은 책상 위에 있어."],"behind는 '뒤에'라는 뜻이에요.","It's behind the door."),
    X("위치 표현","It's next to the chair.의 뜻은?","","그것은 의자 옆에 있어.",["그것은 학교 앞에 있어.","책은 책상 위에 있어.","고양이는 의자 아래에 있어."],"next to는 '옆에'라는 뜻이에요.","It's next to the chair."),
    X("위치 표현","It's in front of the school.의 뜻은?","","그것은 학교 앞에 있어.",["책은 책상 위에 있어.","고양이는 의자 아래에 있어.","내 가방은 문 뒤에 있어."],"in front of는 '앞에'라는 뜻이에요.","It's in front of the school."),
    X("위치 표현","The book is on the desk.의 뜻은?","","책은 책상 위에 있어.",["고양이는 의자 아래에 있어.","내 가방은 문 뒤에 있어.","은행은 빵집 옆에 있어."],"on은 '위에'라는 뜻이에요.","The book is on the desk."),
    X("위치 표현","The cat is under the chair.의 뜻은?","","고양이는 의자 아래에 있어.",["내 가방은 문 뒤에 있어.","은행은 빵집 옆에 있어.","곧장 가서 왼쪽으로 돌아."],"under는 '아래에'라는 뜻이에요.","The cat is under the chair."),
    X("위치 표현","My bag is behind the door.의 뜻은?","","내 가방은 문 뒤에 있어.",["은행은 빵집 옆에 있어.","곧장 가서 왼쪽으로 돌아.","내 연필은 어디 있니?"],"behind는 '뒤에'라는 뜻이에요.","My bag is behind the door."),
    X("위치 표현","The bank is next to the bakery.의 뜻은?","","은행은 빵집 옆에 있어.",["곧장 가서 왼쪽으로 돌아.","내 연필은 어디 있니?","도서관은 어디 있니?"],"next to는 '옆에'라는 뜻이에요.","The bank is next to the bakery."),
    X("위치 표현","Go straight and turn left.의 뜻은?","","곧장 가서 왼쪽으로 돌아.",["내 연필은 어디 있니?","도서관은 어디 있니?","네 가방은 어디 있니?"],"turn left는 '왼쪽으로 돌다'라는 뜻이에요.","Go straight and turn left."),
    X("날씨 표현","It's sunny today.의 뜻은?","","오늘은 맑아.",["오늘은 비가 와.","오늘은 흐려.","오늘은 눈이 와."],"sunny는 '맑은'이라는 뜻이에요.","It's sunny today."),
    X("날씨 표현","It's rainy today.의 뜻은?","","오늘은 비가 와.",["오늘은 흐려.","오늘은 눈이 와.","오늘은 바람이 불어."],"rainy는 '비 오는'이라는 뜻이에요.","It's rainy today."),
    X("날씨 표현","It's cloudy today.의 뜻은?","","오늘은 흐려.",["오늘은 눈이 와.","오늘은 바람이 불어.","오늘은 더워."],"cloudy는 '흐린'이라는 뜻이에요.","It's cloudy today."),
    X("날씨 표현","It's snowy today.의 뜻은?","","오늘은 눈이 와.",["오늘은 바람이 불어.","오늘은 더워.","오늘은 추워."],"snowy는 '눈 오는'이라는 뜻이에요.","It's snowy today."),
    X("날씨 표현","It's windy today.의 뜻은?","","오늘은 바람이 불어.",["오늘은 더워.","오늘은 추워.","오늘은 따뜻해."],"windy는 '바람 부는'이라는 뜻이에요.","It's windy today."),
    X("날씨 표현","It's hot today.의 뜻은?","","오늘은 더워.",["오늘은 추워.","오늘은 따뜻해.","우산을 가져가."],"hot은 '더운'이라는 뜻이에요.","It's hot today."),
    X("날씨 표현","It's cold today.의 뜻은?","","오늘은 추워.",["오늘은 따뜻해.","우산을 가져가.","코트를 입어."],"cold는 '추운'이라는 뜻이에요.","It's cold today."),
    X("날씨 표현","It's warm today.의 뜻은?","","오늘은 따뜻해.",["우산을 가져가.","코트를 입어.","모자를 써."],"warm은 '따뜻한'이라는 뜻이에요.","It's warm today."),
    X("날씨 표현","Take an umbrella.의 뜻은?","","우산을 가져가.",["코트를 입어.","모자를 써.","날씨가 좋은 날이야."],"umbrella는 '우산'이라는 뜻이에요.","Take an umbrella."),
    X("날씨 표현","Put on your coat.의 뜻은?","","코트를 입어.",["모자를 써.","날씨가 좋은 날이야.","날씨가 어때?"],"put on은 '입다'라는 뜻이에요.","Put on your coat."),
    X("날씨 표현","Wear your hat.의 뜻은?","","모자를 써.",["날씨가 좋은 날이야.","날씨가 어때?","내일은 비가 올 거야."],"wear는 '쓰다, 입다'라는 뜻이에요.","Wear your hat."),
    X("날씨 표현","It's a nice day.의 뜻은?","","날씨가 좋은 날이야.",["날씨가 어때?","내일은 비가 올 거야.","오늘은 맑아."],"nice는 '좋은'이라는 뜻이에요.","It's a nice day."),
    X("날씨 표현","How is the weather?의 뜻은?","","날씨가 어때?",["내일은 비가 올 거야.","오늘은 맑아.","오늘은 비가 와."],"weather는 '날씨'라는 뜻이에요.","How is the weather?"),
    X("날씨 표현","It will rain tomorrow.의 뜻은?","","내일은 비가 올 거야.",["오늘은 맑아.","오늘은 비가 와.","오늘은 흐려."],"tomorrow는 '내일'이라는 뜻이에요.","It will rain tomorrow."),
    X("요일 표현","Today is Monday.의 뜻은?","","오늘은 월요일이야.",["오늘은 화요일이야.","오늘은 수요일이야.","오늘은 목요일이야."],"Monday는 '월요일'이라는 뜻이에요.","Today is Monday."),
    X("요일 표현","Today is Tuesday.의 뜻은?","","오늘은 화요일이야.",["오늘은 수요일이야.","오늘은 목요일이야.","오늘은 금요일이야."],"Tuesday는 '화요일'이라는 뜻이에요.","Today is Tuesday."),
    X("요일 표현","Today is Wednesday.의 뜻은?","","오늘은 수요일이야.",["오늘은 목요일이야.","오늘은 금요일이야.","오늘은 토요일이야."],"Wednesday는 '수요일'이라는 뜻이에요.","Today is Wednesday."),
    X("요일 표현","Today is Thursday.의 뜻은?","","오늘은 목요일이야.",["오늘은 금요일이야.","오늘은 토요일이야.","오늘은 일요일이야."],"Thursday는 '목요일'이라는 뜻이에요.","Today is Thursday."),
    X("요일 표현","Today is Friday.의 뜻은?","","오늘은 금요일이야.",["오늘은 토요일이야.","오늘은 일요일이야.","나는 금요일에 음악이 있어."],"Friday는 '금요일'이라는 뜻이에요.","Today is Friday."),
    X("요일 표현","Today is Saturday.의 뜻은?","","오늘은 토요일이야.",["오늘은 일요일이야.","나는 금요일에 음악이 있어.","우리는 월요일에 수학이 있어."],"Saturday는 '토요일'이라는 뜻이에요.","Today is Saturday."),
    X("요일 표현","Today is Sunday.의 뜻은?","","오늘은 일요일이야.",["나는 금요일에 음악이 있어.","우리는 월요일에 수학이 있어.","나는 토요일에 도서관에 가."],"Sunday는 '일요일'이라는 뜻이에요.","Today is Sunday."),
    X("요일 표현","I have music on Friday.의 뜻은?","","나는 금요일에 음악이 있어.",["우리는 월요일에 수학이 있어.","나는 토요일에 도서관에 가.","오늘은 무슨 요일이니?"],"on Friday는 '금요일에'라는 뜻이에요.","I have music on Friday."),
    X("요일 표현","We have math on Monday.의 뜻은?","","우리는 월요일에 수학이 있어.",["나는 토요일에 도서관에 가.","오늘은 무슨 요일이니?","월요일에 보자."],"on Monday는 '월요일에'라는 뜻이에요.","We have math on Monday."),
    X("요일 표현","I go to the library on Saturday.의 뜻은?","","나는 토요일에 도서관에 가.",["오늘은 무슨 요일이니?","월요일에 보자.","나는 일요일에 축구를 해."],"on Saturday는 '토요일에'라는 뜻이에요.","I go to the library on Saturday."),
    X("요일 표현","What day is it?의 뜻은?","","오늘은 무슨 요일이니?",["월요일에 보자.","나는 일요일에 축구를 해.","학교는 월요일에 시작해."],"day는 '요일·날'이라는 뜻이에요.","What day is it?"),
    X("요일 표현","See you on Monday.의 뜻은?","","월요일에 보자.",["나는 일요일에 축구를 해.","학교는 월요일에 시작해.","오늘은 월요일이야."],"on Monday는 '월요일에'라는 뜻이에요.","See you on Monday."),
    X("요일 표현","I play soccer on Sunday.의 뜻은?","","나는 일요일에 축구를 해.",["학교는 월요일에 시작해.","오늘은 월요일이야.","오늘은 화요일이야."],"on Sunday는 '일요일에'라는 뜻이에요.","I play soccer on Sunday."),
    X("요일 표현","School starts on Monday.의 뜻은?","","학교는 월요일에 시작해.",["오늘은 월요일이야.","오늘은 화요일이야.","오늘은 수요일이야."],"starts는 '시작하다'라는 뜻이에요.","School starts on Monday."),
    X("표현 뜻","Don't touch.의 뜻은?","","만지지 마.",["소리치지 마.","조심해!","곧장 가."],"Don't는 '~하지 마'라는 뜻이에요.","Don't touch."),
    X("표현 뜻","Don't shout.의 뜻은?","","소리치지 마.",["조심해!","곧장 가.","왼쪽으로 돌아."],"shout는 '소리치다'라는 뜻이에요.","Don't shout."),
    X("표현 뜻","Watch out!의 뜻은?","","조심해!",["곧장 가.","왼쪽으로 돌아.","오른쪽으로 돌아."],"위험할 때 하는 말이에요.","Watch out!"),
    X("표현 뜻","Go straight.의 뜻은?","","곧장 가.",["왼쪽으로 돌아.","오른쪽으로 돌아.","멈춰."],"straight는 '곧장'이라는 뜻이에요.","Go straight."),
    X("표현 뜻","Turn left.의 뜻은?","","왼쪽으로 돌아.",["오른쪽으로 돌아.","멈춰.","기다려."],"left는 '왼쪽'이라는 뜻이에요.","Turn left."),
    X("표현 뜻","Turn right.의 뜻은?","","오른쪽으로 돌아.",["멈춰.","기다려.","서둘러."],"right는 '오른쪽'이라는 뜻이에요.","Turn right."),
    X("표현 뜻","Stop.의 뜻은?","","멈춰.",["기다려.","서둘러.","천천히 해."],"stop은 '멈추다'라는 뜻이에요.","Stop."),
    X("표현 뜻","Wait.의 뜻은?","","기다려.",["서둘러.","천천히 해.","손을 씻어."],"wait는 '기다리다'라는 뜻이에요.","Wait."),
    X("표현 뜻","Hurry up.의 뜻은?","","서둘러.",["천천히 해.","손을 씻어.","양치해."],"hurry는 '서두르다'라는 뜻이에요.","Hurry up."),
    X("표현 뜻","Slow down.의 뜻은?","","천천히 해.",["손을 씻어.","양치해.","신발을 신어."],"slow는 '느린'이라는 뜻이에요.","Slow down."),
    X("표현 뜻","Wash your hands.의 뜻은?","","손을 씻어.",["양치해.","신발을 신어.","만지지 마."],"wash는 '씻다'라는 뜻이에요.","Wash your hands."),
    X("표현 뜻","Brush your teeth.의 뜻은?","","양치해.",["신발을 신어.","만지지 마.","소리치지 마."],"brush는 '닦다'라는 뜻이에요.","Brush your teeth."),
    X("표현 뜻","Put on your shoes.의 뜻은?","","신발을 신어.",["만지지 마.","소리치지 마.","조심해!"],"put on은 '신다, 입다'라는 뜻이에요.","Put on your shoes."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Where / is / my bag / ?","Where is my bag?",["is Where my bag?","Where my bag is?","my bag is Where?"],"Where로 시작하는 질문이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Where / is / the library / ?","Where is the library?",["is Where the library?","Where the library is?","the library is Where?"],"Where로 시작하는 질문이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","What / time / is / it / ?","What time is it?",["time What is it?","What it is time?","it is time What?"],"What time으로 시작하는 질문이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","It / is / seven o'clock","It is seven o'clock.",["is It seven o'clock.","It seven o'clock is.","seven o'clock is It."],"주어 It 다음에 is가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","It / is / sunny / today","It is sunny today.",["is It sunny today.","It today sunny is.","today sunny is It."],"주어 It 다음에 is가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","It / is / rainy / today","It is rainy today.",["is It rainy today.","It today rainy is.","today rainy is It."],"주어 It 다음에 is가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Today / is / Monday","Today is Monday.",["is Today Monday.","Today Monday is.","Monday is Today."],"Today 다음에 is가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","The book / is / on the desk","The book is on the desk.",["is The book on the desk.","The book on the desk is.","on the desk is The book."],"주어 다음에 is가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","The cat / is / under the chair","The cat is under the chair.",["is The cat under the chair.","The cat under the chair is.","under the chair is The cat."],"주어 다음에 is가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","My bag / is / behind the door","My bag is behind the door.",["is My bag behind the door.","My bag behind the door is.","behind the door is My bag."],"주어 다음에 is가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / have / music / on Friday","I have music on Friday.",["have I music on Friday.","I on Friday music have.","on Friday music have I."],"주어 I 다음에 have가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","We / have / math / on Monday","We have math on Monday.",["have We math on Monday.","We on Monday math have.","on Monday math have We."],"주어 We 다음에 have가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Don't / run / in the hall","Don't run in the hall.",["run Don't in the hall.","Don't in the hall run.","in the hall run Don't."],"Don't로 시작하는 문장이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Turn / left / at the corner","Turn left at the corner.",["left Turn at the corner.","Turn at the corner left.","at the corner left Turn."],"동사 Turn으로 시작해요.")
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
    X("문장 순서","단어를 순서대로 배열한 문장은?","can / She / swim","She can swim.",["can She swim.","She swim can.","swim can She."],"주어 She 다음에 can이 와요."),
    X("can 표현","Can you run fast?의 뜻은?","","빨리 달릴 수 있니?",["높이 뛸 수 있니?","노래할 수 있니?","그림을 그릴 수 있니?"],"can은 '~할 수 있다'라는 뜻이에요.","Can you run fast?"),
    X("can 표현","Can you jump high?의 뜻은?","","높이 뛸 수 있니?",["노래할 수 있니?","그림을 그릴 수 있니?","영어를 읽을 수 있니?"],"jump는 '뛰다'라는 뜻이에요.","Can you jump high?"),
    X("can 표현","Can you sing?의 뜻은?","","노래할 수 있니?",["그림을 그릴 수 있니?","영어를 읽을 수 있니?","자전거를 탈 수 있니?"],"sing은 '노래하다'라는 뜻이에요.","Can you sing?"),
    X("can 표현","Can you draw?의 뜻은?","","그림을 그릴 수 있니?",["영어를 읽을 수 있니?","자전거를 탈 수 있니?","축구를 할 수 있니?"],"draw는 '그리다'라는 뜻이에요.","Can you draw?"),
    X("can 표현","Can you read English?의 뜻은?","","영어를 읽을 수 있니?",["자전거를 탈 수 있니?","축구를 할 수 있니?","피아노를 칠 수 있니?"],"read는 '읽다'라는 뜻이에요.","Can you read English?"),
    X("can 표현","Can you ride a bike?의 뜻은?","","자전거를 탈 수 있니?",["축구를 할 수 있니?","피아노를 칠 수 있니?","요리할 수 있니?"],"ride a bike는 '자전거를 타다'라는 뜻이에요.","Can you ride a bike?"),
    X("can 표현","Can you play soccer?의 뜻은?","","축구를 할 수 있니?",["피아노를 칠 수 있니?","요리할 수 있니?","스케이트를 탈 수 있니?"],"운동 앞에는 the를 붙이지 않아요.","Can you play soccer?"),
    X("can 표현","Can you play the piano?의 뜻은?","","피아노를 칠 수 있니?",["요리할 수 있니?","스케이트를 탈 수 있니?","영어로 말할 수 있니?"],"악기 앞에는 the를 붙여요.","Can you play the piano?"),
    X("can 표현","Can you cook?의 뜻은?","","요리할 수 있니?",["스케이트를 탈 수 있니?","영어로 말할 수 있니?","케이크를 만들 수 있니?"],"cook은 '요리하다'라는 뜻이에요.","Can you cook?"),
    X("can 표현","Can you skate?의 뜻은?","","스케이트를 탈 수 있니?",["영어로 말할 수 있니?","케이크를 만들 수 있니?","나무에 오를 수 있니?"],"skate는 '스케이트를 타다'라는 뜻이에요.","Can you skate?"),
    X("can 표현","Can you speak English?의 뜻은?","","영어로 말할 수 있니?",["케이크를 만들 수 있니?","나무에 오를 수 있니?","빨리 달릴 수 있니?"],"speak는 '말하다'라는 뜻이에요.","Can you speak English?"),
    X("can 표현","Can you make a cake?의 뜻은?","","케이크를 만들 수 있니?",["나무에 오를 수 있니?","빨리 달릴 수 있니?","높이 뛸 수 있니?"],"make는 '만들다'라는 뜻이에요.","Can you make a cake?"),
    X("can 표현","Can you climb a tree?의 뜻은?","","나무에 오를 수 있니?",["빨리 달릴 수 있니?","높이 뛸 수 있니?","노래할 수 있니?"],"climb은 '오르다'라는 뜻이에요.","Can you climb a tree?"),
    X("빈칸 채우기","I ___ my face.","세수해요.","wash",["brush","eat","do"],"wash my face가 '세수하다'예요."),
    X("빈칸 채우기","I ___ breakfast at 8.","8시에 아침을 먹어요.","eat",["wash","brush","do"],"eat breakfast가 '아침을 먹다'예요."),
    X("빈칸 채우기","I ___ to school at 9.","9시에 학교에 가요.","go",["get","wash","do"],"go to school이 '학교에 가다'예요."),
    X("빈칸 채우기","I ___ my homework.","숙제를 해요.","do",["wash","brush","eat"],"do homework가 '숙제를 하다'예요."),
    X("빈칸 채우기","I ___ TV after dinner.","저녁을 먹고 텔레비전을 봐요.","watch",["wash","brush","eat"],"watch TV가 '텔레비전을 보다'예요."),
    X("빈칸 채우기","I ___ to bed at 10.","10시에 자러 가요.","go",["get","wash","do"],"go to bed가 '자러 가다'예요."),
    X("빈칸 채우기","It's time for ___.","저녁 시간이에요.","dinner",["breakfast","lunch","morning"],"저녁은 dinner예요."),
    X("제안 표현","Let's swim.의 뜻은?","","수영하자.",["춤추자.","노래를 부르자.","야구하자."],"Let's는 '~하자'라는 제안이에요.","Let's swim."),
    X("제안 표현","Let's dance.의 뜻은?","","춤추자.",["노래를 부르자.","야구하자.","농구하자."],"dance는 '춤추다'라는 뜻이에요.","Let's dance."),
    X("제안 표현","Let's sing a song.의 뜻은?","","노래를 부르자.",["야구하자.","농구하자.","공원에 가자."],"song은 '노래'라는 뜻이에요.","Let's sing a song."),
    X("제안 표현","Let's play baseball.의 뜻은?","","야구하자.",["농구하자.","공원에 가자.","케이크를 만들자."],"baseball은 '야구'라는 뜻이에요.","Let's play baseball."),
    X("제안 표현","Let's play basketball.의 뜻은?","","농구하자.",["공원에 가자.","케이크를 만들자.","그림을 그리자."],"basketball은 '농구'라는 뜻이에요.","Let's play basketball."),
    X("제안 표현","Let's go to the park.의 뜻은?","","공원에 가자.",["케이크를 만들자.","그림을 그리자.","책을 읽자."],"park는 '공원'이라는 뜻이에요.","Let's go to the park."),
    X("제안 표현","Let's make a cake.의 뜻은?","","케이크를 만들자.",["그림을 그리자.","책을 읽자.","자전거를 타자."],"make는 '만들다'라는 뜻이에요.","Let's make a cake."),
    X("제안 표현","Let's draw a picture.의 뜻은?","","그림을 그리자.",["책을 읽자.","자전거를 타자.","점심을 먹자."],"picture는 '그림'이라는 뜻이에요.","Let's draw a picture."),
    X("제안 표현","Let's read a book.의 뜻은?","","책을 읽자.",["자전거를 타자.","점심을 먹자.","집에 가자."],"read는 '읽다'라는 뜻이에요.","Let's read a book."),
    X("제안 표현","Let's ride bikes.의 뜻은?","","자전거를 타자.",["점심을 먹자.","집에 가자.","좋아."],"bike는 '자전거'라는 뜻이에요.","Let's ride bikes."),
    X("제안 표현","Let's eat lunch.의 뜻은?","","점심을 먹자.",["집에 가자.","좋아.","미안, 못 해."],"lunch는 '점심'이라는 뜻이에요.","Let's eat lunch."),
    X("제안 표현","Let's go home.의 뜻은?","","집에 가자.",["좋아.","미안, 못 해.","수영하자."],"home은 '집'이라는 뜻이에요.","Let's go home."),
    X("제안 표현","Sounds good.의 뜻은?","","좋아.",["미안, 못 해.","수영하자.","춤추자."],"제안을 받아들일 때 하는 말이에요.","Sounds good."),
    X("제안 표현","Sorry, I can't.의 뜻은?","","미안, 못 해.",["수영하자.","춤추자.","노래를 부르자."],"제안을 거절할 때 하는 말이에요.","Sorry, I can't."),
    X("표현 뜻","I'm sick.의 뜻은?","","나는 아파.",["나는 감기에 걸렸어.","나는 열이 나.","나는 머리가 아파."],"sick은 '아픈'이라는 뜻이에요.","I'm sick."),
    X("표현 뜻","I have a cold.의 뜻은?","","나는 감기에 걸렸어.",["나는 열이 나.","나는 머리가 아파.","나는 배가 아파."],"cold는 여기서는 '감기'라는 뜻이에요.","I have a cold."),
    X("표현 뜻","I have a fever.의 뜻은?","","나는 열이 나.",["나는 머리가 아파.","나는 배가 아파.","쉬어."],"fever는 '열'이라는 뜻이에요.","I have a fever."),
    X("표현 뜻","I have a headache.의 뜻은?","","나는 머리가 아파.",["나는 배가 아파.","쉬어.","물 좀 마셔."],"headache는 '두통'이라는 뜻이에요.","I have a headache."),
    X("표현 뜻","I have a stomachache.의 뜻은?","","나는 배가 아파.",["쉬어.","물 좀 마셔.","자러 가."],"stomachache는 '복통'이라는 뜻이에요.","I have a stomachache."),
    X("표현 뜻","Take a rest.의 뜻은?","","쉬어.",["물 좀 마셔.","자러 가.","잘 시간이야."],"rest는 '휴식'이라는 뜻이에요.","Take a rest."),
    X("표현 뜻","Drink some water.의 뜻은?","","물 좀 마셔.",["자러 가.","잘 시간이야.","물론이지."],"drink는 '마시다'라는 뜻이에요.","Drink some water."),
    X("표현 뜻","Go to bed.의 뜻은?","","자러 가.",["잘 시간이야.","물론이지.","나는 오늘 행복해."],"bed는 '침대'라는 뜻이에요.","Go to bed."),
    X("표현 뜻","It's time for bed.의 뜻은?","","잘 시간이야.",["물론이지.","나는 오늘 행복해.","나는 오늘 슬퍼."],"time for은 '~할 시간'이라는 뜻이에요.","It's time for bed."),
    X("표현 뜻","Of course.의 뜻은?","","물론이지.",["나는 오늘 행복해.","나는 오늘 슬퍼.","나는 아파."],"부탁에 응할 때 하는 말이에요.","Of course."),
    X("표현 뜻","I'm happy today.의 뜻은?","","나는 오늘 행복해.",["나는 오늘 슬퍼.","나는 아파.","나는 감기에 걸렸어."],"happy는 '행복한'이라는 뜻이에요.","I'm happy today."),
    X("표현 뜻","I'm sad today.의 뜻은?","","나는 오늘 슬퍼.",["나는 아파.","나는 감기에 걸렸어.","나는 열이 나."],"sad는 '슬픈'이라는 뜻이에요.","I'm sad today."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / can / swim","I can swim.",["can I swim.","I swim can.","swim can I."],"주어 I 다음에 can이 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / can / ride a bike","I can ride a bike.",["can I ride a bike.","I ride a bike can.","ride a bike can I."],"주어 I 다음에 can이 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Can / you / sing / ?","Can you sing?",["you Can sing?","Can sing you?","sing you Can?"],"Can으로 시작하는 질문이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Can / you / help me / ?","Can you help me?",["you Can help me?","Can help me you?","help me you Can?"],"Can으로 시작하는 질문이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Let's / play / soccer","Let's play soccer.",["play Let's soccer.","Let's soccer play.","soccer play Let's."],"Let's 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Let's / go / to the park","Let's go to the park.",["go Let's to the park.","Let's to the park go.","to the park go Let's."],"Let's 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / get up / at seven","I get up at seven.",["get up I at seven.","I at seven get up.","at seven get up I."],"주어 I 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / brush / my teeth","I brush my teeth.",["brush I my teeth.","I my teeth brush.","my teeth brush I."],"주어 I 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / eat / breakfast / at eight","I eat breakfast at eight.",["eat I breakfast at eight.","I at eight breakfast eat.","at eight breakfast eat I."],"주어 I 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / go / to school / at nine","I go to school at nine.",["go I to school at nine.","I at nine to school go.","at nine to school go I."],"주어 I 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / do / my homework","I do my homework.",["do I my homework.","I my homework do.","my homework do I."],"주어 I 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / watch / TV / after dinner","I watch TV after dinner.",["watch I TV after dinner.","I after dinner TV watch.","after dinner TV watch I."],"주어 I 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","She / can / play the piano","She can play the piano.",["can She play the piano.","She play the piano can.","play the piano can She."],"주어 She 다음에 can이 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","He / can / run fast","He can run fast.",["can He run fast.","He run fast can.","run fast can He."],"주어 He 다음에 can이 와요.")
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
    X("빈칸 채우기","I want to be a ___.","선생님이 되고 싶어요.","teacher",["nurse","singer","driver"],"선생님은 teacher예요."),
    X("과거형","get의 과거형은?","","got",["geted","gets","getting"],"get → got으로 바뀌어요."),
    X("과거형","take의 과거형은?","","took",["taked","takes","taking"],"take → took으로 바뀌어요."),
    X("과거형","give의 과거형은?","","gave",["gived","gives","giving"],"give → gave로 바뀌어요."),
    X("빈칸 채우기","I ___ a movie last night.","","watched",["watch","watches","watching"],"last night(어젯밤)는 과거예요."),
    X("빈칸 채우기","She ___ a letter yesterday.","","wrote",["write","writes","writing"],"yesterday가 있으니 과거형이에요."),
    X("빈칸 채우기","We ___ to the zoo last Sunday.","","went",["go","goes","going"],"last Sunday(지난 일요일)는 과거예요."),
    X("빈칸 채우기","He ___ a bike yesterday.","","rode",["ride","rides","riding"],"ride의 과거형은 rode예요."),
    X("빈칸 채우기","They ___ lunch at school yesterday.","","ate",["eat","eats","eating"],"eat의 과거형은 ate예요."),
    X("빈칸 채우기","I ___ a present last week.","","got",["get","gets","getting"],"get의 과거형은 got이에요."),
    X("빈칸 채우기","She ___ a picture yesterday.","","drew",["draw","draws","drawing"],"draw의 과거형은 drew예요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / played / soccer / yesterday","I played soccer yesterday.",["played I soccer yesterday.","I yesterday soccer played.","yesterday soccer played I."],"주어 I 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","She / ate / an apple","She ate an apple.",["ate She an apple.","She an apple ate.","an apple ate She."],"주어 She 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","We / went / to the park","We went to the park.",["went We to the park.","We to the park went.","to the park went We."],"주어 We 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","He / watched / TV / last night","He watched TV last night.",["watched He TV last night.","He last night TV watched.","last night TV watched He."],"주어 He 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","They / visited / their grandmother","They visited their grandmother.",["visited They their grandmother.","They their grandmother visited.","their grandmother visited They."],"주어 They 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / read / a book / yesterday","I read a book yesterday.",["read I a book yesterday.","I yesterday a book read.","yesterday a book read I."],"주어 I 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","She / bought / a new bag","She bought a new bag.",["bought She a new bag.","She a new bag bought.","a new bag bought She."],"주어 She 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","We / saw / a movie","We saw a movie.",["saw We a movie.","We a movie saw.","a movie saw We."],"주어 We 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","He / made / a cake","He made a cake.",["made He a cake.","He a cake made.","a cake made He."],"주어 He 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / swam / in the pool","I swam in the pool.",["swam I in the pool.","I in the pool swam.","in the pool swam I."],"주어 I 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","She / ran / in the park","She ran in the park.",["ran She in the park.","She in the park ran.","in the park ran She."],"주어 She 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","They / studied / English / yesterday","They studied English yesterday.",["studied They English yesterday.","They yesterday English studied.","yesterday English studied They."],"주어 They 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / had / fun / yesterday","I had fun yesterday.",["had I fun yesterday.","I yesterday fun had.","yesterday fun had I."],"주어 I 다음에 동사가 와요.")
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
    X("문장 순서","단어를 순서대로 배열한 문장은?","to the beach / went / We / last summer","We went to the beach last summer.",["Went we to the beach last summer.","We to the beach went last summer.","Last summer beach we went to the."],"주어 We 다음에 동사 went가 와요."),
    X("과거 표현","What did you do last weekend?의 뜻은?","","지난 주말에 무엇을 했니?",["어제 어디에 갔니?","주말은 어땠니?","영화는 어땠니?"],"did가 들어가면 과거를 묻는 말이에요.","What did you do last weekend?"),
    X("과거 표현","Where did you go yesterday?의 뜻은?","","어제 어디에 갔니?",["주말은 어땠니?","영화는 어땠니?","재미있었니?"],"where는 '어디'라는 뜻이에요.","Where did you go yesterday?"),
    X("과거 표현","How was your weekend?의 뜻은?","","주말은 어땠니?",["영화는 어땠니?","재미있었니?","나는 캠핑을 갔어."],"was는 is의 과거형이에요.","How was your weekend?"),
    X("과거 표현","How was the movie?의 뜻은?","","영화는 어땠니?",["재미있었니?","나는 캠핑을 갔어.","나는 삼촌을 방문했어."],"movie는 '영화'라는 뜻이에요.","How was the movie?"),
    X("과거 표현","Did you have fun?의 뜻은?","","재미있었니?",["나는 캠핑을 갔어.","나는 삼촌을 방문했어.","재미있었어."],"Did로 시작하면 과거를 묻는 말이에요.","Did you have fun?"),
    X("과거 표현","I went camping.의 뜻은?","","나는 캠핑을 갔어.",["나는 삼촌을 방문했어.","재미있었어.","아주 좋았어."],"went는 go의 과거형이에요.","I went camping."),
    X("과거 표현","I visited my uncle.의 뜻은?","","나는 삼촌을 방문했어.",["재미있었어.","아주 좋았어.","나는 집에 있었어."],"visited는 visit의 과거형이에요.","I visited my uncle."),
    X("과거 표현","It was fun.의 뜻은?","","재미있었어.",["아주 좋았어.","나는 집에 있었어.","나는 친구들과 놀았어."],"fun은 '재미있는'이라는 뜻이에요.","It was fun."),
    X("과거 표현","It was great.의 뜻은?","","아주 좋았어.",["나는 집에 있었어.","나는 친구들과 놀았어.","우리는 해변에 갔어."],"great는 '아주 좋은'이라는 뜻이에요.","It was great."),
    X("과거 표현","I stayed home.의 뜻은?","","나는 집에 있었어.",["나는 친구들과 놀았어.","우리는 해변에 갔어.","그녀는 우리 집에 왔어."],"stayed는 stay의 과거형이에요.","I stayed home."),
    X("과거 표현","I played with my friends.의 뜻은?","","나는 친구들과 놀았어.",["우리는 해변에 갔어.","그녀는 우리 집에 왔어.","그는 나에게 선물을 줬어."],"played는 play의 과거형이에요.","I played with my friends."),
    X("과거 표현","We went to the beach.의 뜻은?","","우리는 해변에 갔어.",["그녀는 우리 집에 왔어.","그는 나에게 선물을 줬어.","지난 주말에 무엇을 했니?"],"beach는 '해변'이라는 뜻이에요.","We went to the beach."),
    X("과거 표현","She came to my house.의 뜻은?","","그녀는 우리 집에 왔어.",["그는 나에게 선물을 줬어.","지난 주말에 무엇을 했니?","어제 어디에 갔니?"],"came은 come의 과거형이에요.","She came to my house."),
    X("과거 표현","He gave me a present.의 뜻은?","","그는 나에게 선물을 줬어.",["지난 주말에 무엇을 했니?","어제 어디에 갔니?","주말은 어땠니?"],"gave는 give의 과거형이에요.","He gave me a present."),
    X("빈칸 채우기","I ___ to Jeju last summer.","","went",["go","goes","going"],"last summer(지난 여름)는 과거예요."),
    X("빈칸 채우기","She ___ a song yesterday.","","sang",["sing","sings","singing"],"sing의 과거형은 sang이에요."),
    X("빈칸 채우기","We ___ milk this morning.","","drank",["drink","drinks","drinking"],"drink의 과거형은 drank예요."),
    X("빈칸 채우기","He ___ early last night.","","slept",["sleep","sleeps","sleeping"],"sleep의 과거형은 slept예요."),
    X("빈칸 채우기","They ___ English yesterday.","","studied",["study","studies","studying"],"study는 y를 i로 바꾸고 -ed를 붙여요."),
    X("빈칸 채우기","I ___ my friend yesterday.","","met",["meet","meets","meeting"],"meet의 과거형은 met이에요."),
    X("빈칸 채우기","She ___ a letter last week.","","wrote",["write","writes","writing"],"write의 과거형은 wrote예요."),
    X("과거형","come의 과거형은?","","came",["comed","comes","coming"],"come → came으로 바뀌어요."),
    X("과거형","find의 과거형은?","","found",["finded","finds","finding"],"find → found로 바뀌어요."),
    X("과거형","say의 과거형은?","","said",["sayed","says","saying"],"say → said로 바뀌어요."),
    X("과거형","meet의 과거형은?","","met",["meeted","meets","meeting"],"meet → met으로 바뀌어요."),
    X("과거형","sit의 과거형은?","","sat",["sited","sits","sitting"],"sit → sat으로 바뀌어요."),
    X("과거형","stand의 과거형은?","","stood",["standed","stands","standing"],"stand → stood로 바뀌어요."),
    X("과거형","feel의 과거형은?","","felt",["feeled","feels","feeling"],"feel → felt로 바뀌어요."),
    X("문장 뜻","I was happy yesterday.의 뜻은?","","나는 어제 행복했어.",["그녀는 지난주에 바빴어.","그들은 어제 학교에 있었어.","우리는 행복했어."],"was는 am·is의 과거형이에요.","I was happy yesterday."),
    X("문장 뜻","She was busy last week.의 뜻은?","","그녀는 지난주에 바빴어.",["그들은 어제 학교에 있었어.","우리는 행복했어.","그는 어젯밤에 피곤했어."],"busy는 '바쁜'이라는 뜻이에요.","She was busy last week."),
    X("문장 뜻","They were at school yesterday.의 뜻은?","","그들은 어제 학교에 있었어.",["우리는 행복했어.","그는 어젯밤에 피곤했어.","나는 어제 피자를 먹었어."],"were는 are의 과거형이에요.","They were at school yesterday."),
    X("문장 뜻","We were happy.의 뜻은?","","우리는 행복했어.",["그는 어젯밤에 피곤했어.","나는 어제 피자를 먹었어.","그녀는 노래를 불렀어."],"were는 are의 과거형이에요.","We were happy."),
    X("문장 뜻","He was tired last night.의 뜻은?","","그는 어젯밤에 피곤했어.",["나는 어제 피자를 먹었어.","그녀는 노래를 불렀어.","우리는 지난 일요일에 축구를 했어."],"tired는 '피곤한'이라는 뜻이에요.","He was tired last night."),
    X("문장 뜻","I ate pizza yesterday.의 뜻은?","","나는 어제 피자를 먹었어.",["그녀는 노래를 불렀어.","우리는 지난 일요일에 축구를 했어.","그는 어제 책을 읽었어."],"ate는 eat의 과거형이에요.","I ate pizza yesterday."),
    X("문장 뜻","She sang a song.의 뜻은?","","그녀는 노래를 불렀어.",["우리는 지난 일요일에 축구를 했어.","그는 어제 책을 읽었어.","그들은 부산에 갔어."],"sang은 sing의 과거형이에요.","She sang a song."),
    X("문장 뜻","We played soccer last Sunday.의 뜻은?","","우리는 지난 일요일에 축구를 했어.",["그는 어제 책을 읽었어.","그들은 부산에 갔어.","나는 무지개를 봤어."],"played는 play의 과거형이에요.","We played soccer last Sunday."),
    X("문장 뜻","He read a book yesterday.의 뜻은?","","그는 어제 책을 읽었어.",["그들은 부산에 갔어.","나는 무지개를 봤어.","그녀는 새 원피스를 샀어."],"read는 과거형도 read로 써요.","He read a book yesterday."),
    X("문장 뜻","They went to Busan.의 뜻은?","","그들은 부산에 갔어.",["나는 무지개를 봤어.","그녀는 새 원피스를 샀어.","우리는 즐거운 시간을 보냈어."],"went는 go의 과거형이에요.","They went to Busan."),
    X("문장 뜻","I saw a rainbow.의 뜻은?","","나는 무지개를 봤어.",["그녀는 새 원피스를 샀어.","우리는 즐거운 시간을 보냈어.","어제는 맑았어."],"saw는 see의 과거형이에요.","I saw a rainbow."),
    X("문장 뜻","She bought a new dress.의 뜻은?","","그녀는 새 원피스를 샀어.",["우리는 즐거운 시간을 보냈어.","어제는 맑았어.","나는 어제 행복했어."],"bought는 buy의 과거형이에요.","She bought a new dress."),
    X("문장 뜻","We had a good time.의 뜻은?","","우리는 즐거운 시간을 보냈어.",["어제는 맑았어.","나는 어제 행복했어.","그녀는 지난주에 바빴어."],"had는 have의 과거형이에요.","We had a good time."),
    X("문장 뜻","It was sunny yesterday.의 뜻은?","","어제는 맑았어.",["나는 어제 행복했어.","그녀는 지난주에 바빴어.","그들은 어제 학교에 있었어."],"was는 is의 과거형이에요.","It was sunny yesterday."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / went / camping / last weekend","I went camping last weekend.",["went I camping last weekend.","I last weekend camping went.","last weekend camping went I."],"주어 I 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","She / visited / her grandmother","She visited her grandmother.",["visited She her grandmother.","She her grandmother visited.","her grandmother visited She."],"주어 She 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","We / played / baseball / yesterday","We played baseball yesterday.",["played We baseball yesterday.","We yesterday baseball played.","yesterday baseball played We."],"주어 We 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","He / ate / lunch / at school","He ate lunch at school.",["ate He lunch at school.","He at school lunch ate.","at school lunch ate He."],"주어 He 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","They / saw / a movie / last night","They saw a movie last night.",["saw They a movie last night.","They last night a movie saw.","last night a movie saw They."],"주어 They 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / was / happy / yesterday","I was happy yesterday.",["was I happy yesterday.","I yesterday happy was.","yesterday happy was I."],"주어 I 다음에 was가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","She / was / busy / last week","She was busy last week.",["was She busy last week.","She last week busy was.","last week busy was She."],"주어 She 다음에 was가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","We / were / at the park","We were at the park.",["were We at the park.","We at the park were.","at the park were We."],"주어 We 다음에 were가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Did / you / have / fun / ?","Did you have fun?",["you Did have fun?","Did fun have you?","fun have you Did?"],"Did로 시작하는 질문이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Where / did / you / go / ?","Where did you go?",["did Where you go?","Where go you did?","go you did Where?"],"Where 다음에 did가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","How / was / your weekend / ?","How was your weekend?",["was How your weekend?","How your weekend was?","your weekend was How?"],"How was로 시작하는 질문이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / stayed / home / yesterday","I stayed home yesterday.",["stayed I home yesterday.","I yesterday home stayed.","yesterday home stayed I."],"주어 I 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","He / gave / me / a present","He gave me a present.",["gave He me a present.","He a present me gave.","a present me gave He."],"주어 He 다음에 동사가 와요.")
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
    X("문장 순서","단어를 순서대로 배열한 문장은?","is / taller / than me / He","He is taller than me.",["Taller he is than me.","He than me is taller.","Than me he taller is."],"주어 He 다음에 is가 와요."),
    X("비교급","young의 비교급은?","","younger",["youngier","youngest","more young"],"비교급은 보통 -er를 붙여요."),
    X("비교급","old의 비교급은?","","older",["oldier","oldest","more old"],"비교급은 보통 -er를 붙여요."),
    X("비교급","strong의 비교급은?","","stronger",["strongier","strongest","more strong"],"비교급은 보통 -er를 붙여요."),
    X("비교급","easy의 비교급은?","","easier",["easyer","easiest","more easy"],"y를 i로 바꾸고 -er를 붙여요."),
    X("비교급","busy의 비교급은?","","busier",["busyer","busiest","more busy"],"y를 i로 바꾸고 -er를 붙여요."),
    X("비교급","beautiful의 비교급은?","","more beautiful",["beautifuler","beautifulest","most beautiful"],"긴 단어는 앞에 more를 붙여요."),
    X("최상급","tall의 최상급은?","","tallest",["taller","tallier","most tall"],"최상급은 보통 -est를 붙여요."),
    X("최상급","fast의 최상급은?","","fastest",["faster","fastier","most fast"],"최상급은 보통 -est를 붙여요."),
    X("최상급","small의 최상급은?","","smallest",["smaller","smallier","most small"],"최상급은 보통 -est를 붙여요."),
    X("최상급","long의 최상급은?","","longest",["longer","longier","most long"],"최상급은 보통 -est를 붙여요."),
    X("최상급","hot의 최상급은?","","hottest",["hotter","hotest","most hot"],"hot은 t를 하나 더 쓰고 -est를 붙여요."),
    X("최상급","happy의 최상급은?","","happiest",["happier","happyest","most happy"],"y를 i로 바꾸고 -est를 붙여요."),
    X("최상급","young의 최상급은?","","youngest",["younger","youngier","most young"],"최상급은 보통 -est를 붙여요."),
    X("최상급","old의 최상급은?","","oldest",["older","oldier","most old"],"최상급은 보통 -est를 붙여요."),
    X("최상급","strong의 최상급은?","","strongest",["stronger","strongier","most strong"],"최상급은 보통 -est를 붙여요."),
    X("최상급","easy의 최상급은?","","easiest",["easier","easyest","most easy"],"y를 i로 바꾸고 -est를 붙여요."),
    X("최상급","busy의 최상급은?","","busiest",["busier","busyest","most busy"],"y를 i로 바꾸고 -est를 붙여요."),
    X("최상급","beautiful의 최상급은?","","most beautiful",["beautifulest","more beautiful","beautifuler"],"긴 단어는 앞에 most를 붙여요."),
    X("최상급","bad의 최상급은?","","worst",["worse","baddest","most bad"],"bad → worse → worst 순서예요."),
    X("빈칸 채우기","A cheetah is ___ than a turtle.","","faster",["fast","fastest","more fast"],"than이 있으면 비교급을 써요."),
    X("빈칸 채우기","My brother is ___ than me.","형이 나보다 키가 커요.","taller",["tall","tallest","more tall"],"than이 있으면 비교급을 써요."),
    X("빈칸 채우기","Winter is ___ than fall.","","colder",["cold","coldest","more cold"],"than이 있으면 비교급을 써요."),
    X("빈칸 채우기","This book is ___ than that one.","이 책이 저 책보다 더 재미있어요.","more interesting",["interestinger","most interesting","interestingest"],"긴 단어는 more를 붙여요."),
    X("빈칸 채우기","He is the ___ in our class.","그는 우리 반에서 가장 키가 커요.","tallest",["taller","tall","more tall"],"the 뒤에는 최상급이 와요."),
    X("빈칸 채우기","She is the ___ runner in school.","그녀는 학교에서 가장 빠른 주자예요.","fastest",["faster","fast","more fast"],"the 뒤에는 최상급이 와요."),
    X("빈칸 채우기","Summer is the ___ season.","여름은 가장 더운 계절이에요.","hottest",["hotter","hot","more hot"],"the 뒤에는 최상급이 와요."),
    X("빈칸 채우기","I ___ study English tomorrow.","","will",["was","did","goes"],"tomorrow(내일)는 미래예요."),
    X("빈칸 채우기","We are going to ___ soccer this weekend.","","play",["plays","playing","played"],"be going to 뒤에는 동사 원형이 와요."),
    X("빈칸 채우기","It ___ be cold tomorrow.","내일은 추울 거예요.","will",["was","did","is yesterday"],"tomorrow(내일)는 미래예요."),
    X("미래 표현","I will go to Busan tomorrow.의 뜻은?","","나는 내일 부산에 갈 거야.",["그녀는 할머니를 방문할 거야.","우리는 내일 축구를 할 거야.","내일은 비가 올 거야."],"will은 미래를 나타내요.","I will go to Busan tomorrow."),
    X("미래 표현","She will visit her grandmother.의 뜻은?","","그녀는 할머니를 방문할 거야.",["우리는 내일 축구를 할 거야.","내일은 비가 올 거야.","나는 영어를 공부할 거야."],"will 뒤에는 동사 원형이 와요.","She will visit her grandmother."),
    X("미래 표현","We will play soccer tomorrow.의 뜻은?","","우리는 내일 축구를 할 거야.",["내일은 비가 올 거야.","나는 영어를 공부할 거야.","그는 자전거를 살 거야."],"tomorrow는 '내일'이라는 뜻이에요.","We will play soccer tomorrow."),
    X("미래 표현","It will snow tomorrow.의 뜻은?","","내일은 눈이 올 거야.",["나는 영어를 공부할 거야.","그는 자전거를 살 거야.","그들은 캠핑을 갈 거야."],"will은 미래를 나타내요.","It will snow tomorrow."),
    X("미래 표현","I am going to study English.의 뜻은?","","나는 영어를 공부할 거야.",["그는 자전거를 살 거야.","그들은 캠핑을 갈 거야.","내일 무엇을 할 거니?"],"be going to는 미래의 계획이에요.","I am going to study English."),
    X("미래 표현","He is going to buy a bike.의 뜻은?","","그는 자전거를 살 거야.",["그들은 캠핑을 갈 거야.","내일 무엇을 할 거니?","내가 도와줄게."],"be going to 뒤에는 동사 원형이 와요.","He is going to buy a bike."),
    X("미래 표현","They are going to go camping.의 뜻은?","","그들은 캠핑을 갈 거야.",["내일 무엇을 할 거니?","내가 도와줄게.","그녀는 의사가 될 거야."],"be going to는 미래의 계획이에요.","They are going to go camping."),
    X("미래 표현","What are you going to do tomorrow?의 뜻은?","","내일 무엇을 할 거니?",["내가 도와줄게.","그녀는 의사가 될 거야.","우리는 파티를 열 거야."],"be going to로 계획을 물어요.","What are you going to do tomorrow?"),
    X("미래 표현","I will help you.의 뜻은?","","내가 도와줄게.",["그녀는 의사가 될 거야.","우리는 파티를 열 거야.","그는 내일 올 거야."],"will은 미래를 나타내요.","I will help you."),
    X("미래 표현","She will be a doctor.의 뜻은?","","그녀는 의사가 될 거야.",["우리는 파티를 열 거야.","그는 내일 올 거야.","나는 내일 부산에 갈 거야."],"will be는 '~가 될 것이다'라는 뜻이에요.","She will be a doctor."),
    X("미래 표현","We will have a party.의 뜻은?","","우리는 파티를 열 거야.",["그는 내일 올 거야.","나는 내일 부산에 갈 거야.","그녀는 할머니를 방문할 거야."],"will 뒤에는 동사 원형이 와요.","We will have a party."),
    X("미래 표현","He will come tomorrow.의 뜻은?","","그는 내일 올 거야.",["나는 내일 부산에 갈 거야.","그녀는 할머니를 방문할 거야.","우리는 내일 축구를 할 거야."],"tomorrow는 '내일'이라는 뜻이에요.","He will come tomorrow."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","An elephant / is / bigger / than a mouse","An elephant is bigger than a mouse.",["is An elephant bigger than a mouse.","An elephant than a mouse bigger is.","than a mouse bigger is An elephant."],"주어 다음에 is가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","My brother / is / taller / than me","My brother is taller than me.",["is My brother taller than me.","My brother than me taller is.","than me taller is My brother."],"주어 다음에 is가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Winter / is / colder / than fall","Winter is colder than fall.",["is Winter colder than fall.","Winter than fall colder is.","than fall colder is Winter."],"주어 다음에 is가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","He / is / the tallest / in our class","He is the tallest in our class.",["is He the tallest in our class.","He in our class the tallest is.","in our class the tallest is He."],"주어 He 다음에 is가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","She / is / the fastest / runner","She is the fastest runner.",["is She the fastest runner.","She runner the fastest is.","runner the fastest is She."],"주어 She 다음에 is가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Summer / is / the hottest / season","Summer is the hottest season.",["is Summer the hottest season.","Summer season the hottest is.","season the hottest is Summer."],"주어 다음에 is가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / will / visit / my grandmother","I will visit my grandmother.",["visit will I my grandmother.","I my grandmother visit will.","my grandmother visit will I."],"주어 I 다음에 will이 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","She / will / study / English","She will study English.",["will She study English.","She English study will.","English study will She."],"주어 She 다음에 will이 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","We / will / play / soccer tomorrow","We will play soccer tomorrow.",["will We play soccer tomorrow.","We soccer tomorrow play will.","soccer tomorrow play will We."],"주어 We 다음에 will이 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / am going to / read a book","I am going to read a book.",["am going to I read a book.","I read a book am going to.","read a book am going to I."],"주어 I 다음에 am going to가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","He / is going to / buy a bike","He is going to buy a bike.",["is going to He buy a bike.","He buy a bike is going to.","buy a bike is going to He."],"주어 He 다음에 is going to가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","What / will / you / do tomorrow / ?","What will you do tomorrow?",["will What you do tomorrow?","What do tomorrow you will?","do tomorrow you will What?"],"What 다음에 will이 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Which / is / bigger / ?","Which is bigger?",["is Which bigger?","Which bigger is?","bigger is Which?"],"Which로 시작하는 질문이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","This bag / is / heavier / than that one","This bag is heavier than that one.",["is This bag heavier than that one.","This bag than that one heavier is.","than that one heavier is This bag."],"주어 다음에 is가 와요.")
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
    X("문장 순서","단어를 순서대로 배열한 문장은?","likes / She / apples","She likes apples.",["Likes she apples.","She apples likes.","apples likes She."],"주어 She 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","do / What / you want / ?","What do you want?",["What you do want?","want do What you?","You want what do?"],"What 다음에 do가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","is / There / a cat / under the table","There is a cat under the table.",["There a cat is under the table.","a cat is there under the table.","A cat there is under the table."],"There is로 시작하는 문장이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","goes / He / to school / by bus","He goes to school by bus.",["Goes he to school by bus.","He to school goes by bus.","By bus he to school goes."],"주어 He 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","your / What is / favorite subject / ?","What is your favorite subject?",["What your favorite subject is?","Is what your favorite subject?","Your favorite subject what is?"],"What is로 시작하는 질문이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","don't / I / like / spicy food","I don't like spicy food.",["like don't I spicy food.","I like don't spicy food.","I spicy food don't like."],"주어 I 다음에 don't가 와요."),
    X("be동사","It ___ sunny today.","","is",["am","are","be"],"It 뒤에는 is가 와요."),
    X("be동사","This ___ my book.","","is",["am","are","be"],"This 뒤에는 is가 와요."),
    X("be동사","That ___ your bag.","","is",["am","are","be"],"That 뒤에는 is가 와요."),
    X("be동사","___ you ready?","","Are",["Is","Am","Be"],"you에게 물을 때는 Are로 시작해요."),
    X("be동사","___ she your sister?","","Is",["Are","Am","Be"],"she에게 물을 때는 Is로 시작해요."),
    X("be동사","___ they students?","","Are",["Is","Am","Be"],"they에게 물을 때는 Are로 시작해요."),
    X("be동사","My name ___ Jinsu.","","is",["am","are","be"],"My name 뒤에는 is가 와요."),
    X("be동사","The cats ___ cute.","","are",["am","is","be"],"cats는 복수라 are가 와요."),
    X("be동사","Tom and Mina ___ friends.","","are",["am","is","be"],"두 사람이니 are가 와요."),
    X("동사 모양","She ___ English every day.","","studies",["study","studying","studied"],"She 뒤의 동사에는 -es가 붙어요."),
    X("동사 모양","He ___ his homework every day.","","does",["do","doing","did"],"He 뒤에서는 does를 써요."),
    X("동사 모양","She ___ a letter every week.","","writes",["write","writing","wrote"],"She 뒤의 동사에는 -s가 붙어요."),
    X("동사 모양","He ___ a bike to school.","","rides",["ride","riding","rode"],"He 뒤의 동사에는 -s가 붙어요."),
    X("동사 모양","She ___ songs well.","","sings",["sing","singing","sang"],"She 뒤의 동사에는 -s가 붙어요."),
    X("동사 모양","He ___ in the pool every Sunday.","","swims",["swim","swimming","swam"],"He 뒤의 동사에는 -s가 붙어요."),
    X("동사 모양","I ___ soccer every day.","","play",["plays","playing","played"],"I 뒤의 동사에는 -s를 붙이지 않아요."),
    X("동사 모양","They ___ soccer every day.","","play",["plays","playing","played"],"They 뒤의 동사에는 -s를 붙이지 않아요."),
    X("동사 모양","We ___ English every day.","","study",["studies","studying","studied"],"We 뒤의 동사에는 -s를 붙이지 않아요."),
    X("동사 모양","You ___ TV every evening.","","watch",["watches","watching","watched"],"You 뒤의 동사에는 -es를 붙이지 않아요."),
    X("부정문","I ___ like coffee.","","don't",["doesn't","isn't","am not"],"I의 부정에는 don't를 써요."),
    X("부정문","You ___ like coffee.","","don't",["doesn't","isn't","aren't"],"You의 부정에는 don't를 써요."),
    X("부정문","We ___ like coffee.","","don't",["doesn't","isn't","am not"],"We의 부정에는 don't를 써요."),
    X("부정문","They ___ like coffee.","","don't",["doesn't","isn't","am not"],"They의 부정에는 don't를 써요."),
    X("부정문","He ___ like coffee.","","doesn't",["don't","isn't","aren't"],"He의 부정에는 doesn't를 써요."),
    X("부정문","She ___ play soccer.","","doesn't",["don't","isn't","am not"],"She의 부정에는 doesn't를 써요."),
    X("부정문","He ___ watch TV.","","doesn't",["don't","isn't","aren't"],"He의 부정에는 doesn't를 써요."),
    X("부정문","I ___ a teacher.","나는 선생님이 아니에요.","am not",["isn't","aren't","don't"],"I am의 부정은 am not이에요."),
    X("부정문","She ___ my sister.","그녀는 우리 누나가 아니에요.","isn't",["aren't","am not","don't"],"is의 부정은 isn't예요."),
    X("부정문","He ___ tall.","그는 키가 크지 않아요.","isn't",["aren't","am not","doesn't"],"is의 부정은 isn't예요."),
    X("부정문","They ___ students.","그들은 학생이 아니에요.","aren't",["isn't","am not","don't"],"are의 부정은 aren't예요."),
    X("부정문","We ___ ready.","우리는 준비가 안 됐어요.","aren't",["isn't","am not","doesn't"],"are의 부정은 aren't예요."),
    X("부정문","You ___ late.","너는 늦지 않았어.","aren't",["isn't","am not","don't"],"are의 부정은 aren't예요."),
    X("의문문","___ you like pizza?","","Do",["Does","Is","Are"],"you에게 물을 때는 Do로 시작해요."),
    X("의문문","___ they play soccer?","","Do",["Does","Is","Are"],"they에게 물을 때는 Do로 시작해요."),
    X("의문문","___ he like pizza?","","Does",["Do","Is","Are"],"he에게 물을 때는 Does로 시작해요."),
    X("의문문","___ she play the piano?","","Does",["Do","Is","Are"],"she에게 물을 때는 Does로 시작해요."),
    X("의문문","___ you a student?","","Are",["Is","Do","Does"],"you에게 물을 때는 Are로 시작해요."),
    X("의문문","___ she your friend?","","Is",["Are","Do","Does"],"she에게 물을 때는 Is로 시작해요."),
    X("의문문","___ they happy?","","Are",["Is","Do","Does"],"they에게 물을 때는 Are로 시작해요."),
    X("의문문","___ you swim?","수영할 수 있니?","Can",["Do","Does","Is"],"할 수 있는지 물을 때는 Can으로 시작해요."),
    X("의문문","___ you go to school yesterday?","어제 학교에 갔니?","Did",["Do","Does","Are"],"과거를 물을 때는 Did로 시작해요."),
    X("의문문","___ you help me tomorrow?","내일 도와줄 거니?","Will",["Do","Does","Is"],"미래를 물을 때는 Will로 시작해요."),
    X("의문문","___ he a teacher?","","Is",["Are","Do","Does"],"he에게 물을 때는 Is로 시작해요."),
    X("의문문","___ we late?","","Are",["Is","Do","Does"],"we에게 물을 때는 Are로 시작해요."),
    X("의문문","___ it sunny today?","","Is",["Are","Do","Does"],"it에게 물을 때는 Is로 시작해요."),
    X("빈칸 채우기","There ___ a cat under the table.","","is",["are","am","be"],"고양이가 한 마리니 is를 써요."),
    X("빈칸 채우기","There ___ three cats under the table.","","are",["is","am","be"],"고양이가 세 마리니 are를 써요."),
    X("빈칸 채우기","I have ___ apple.","","an",["a","many","much"],"apple은 모음 소리로 시작해서 an이 와요."),
    X("빈칸 채우기","I have ___ banana.","","a",["an","many","much"],"banana 앞에는 a가 와요."),
    X("빈칸 채우기","She is ___ doctor.","그녀는 의사예요.","a",["an","many","much"],"직업 앞에는 a가 와요."),
    X("빈칸 채우기","He is ___ English teacher.","그는 영어 선생님이에요.","an",["a","many","much"],"English는 모음 소리로 시작해서 an이 와요."),
    X("빈칸 채우기","___ is my book.","이것은 내 책이에요. (가까이 있어요)","This",["That","These","Those"],"가까이 있는 하나는 This예요."),
    X("빈칸 채우기","___ is your bag.","저것은 네 가방이에요. (멀리 있어요)","That",["This","These","Those"],"멀리 있는 하나는 That이에요."),
    X("빈칸 채우기","___ are my shoes.","이것들은 내 신발이에요. (가까이 있어요)","These",["This","That","Those"],"가까이 있는 여럿은 These예요."),
    X("빈칸 채우기","___ are your books.","저것들은 네 책이에요. (멀리 있어요)","Those",["This","That","These"],"멀리 있는 여럿은 Those예요."),
    X("빈칸 채우기","I like ___ song.","나는 이 노래를 좋아해요.","this",["these","those","they"],"song은 하나라 this가 와요."),
    X("빈칸 채우기","Please help ___.","나를 도와주세요.","me",["I","my","mine"],"동사 뒤에는 me가 와요."),
    X("빈칸 채우기","I know ___.","나는 그를 알아요.","him",["he","his","her"],"동사 뒤에는 him이 와요."),
    X("전치사","I go to school ___ bus.","버스로 학교에 가요.","by",["at","on","in"],"교통수단 앞에는 by를 써요."),
    X("전치사","She is ___ Korea.","그녀는 한국 출신이에요.","from",["at","on","to"],"출신지 앞에는 from을 써요."),
    X("전치사","I play soccer ___ my friends.","친구들과 축구를 해요.","with",["at","on","in"],"'~와 함께'는 with예요."),
    X("전치사","This present is ___ you.","이 선물은 너를 위한 거야.","for",["at","on","in"],"'~를 위한'은 for예요."),
    X("전치사","Wash your hands ___ lunch.","점심 전에 손을 씻어.","before",["after","at","on"],"'~전에'는 before예요."),
    X("전치사","Brush your teeth ___ lunch.","점심 후에 양치해.","after",["before","at","on"],"'~후에'는 after예요."),
    X("전치사","The cat is ___ the table.","고양이가 탁자 아래에 있어요.","under",["on","in","at"],"'아래에'는 under예요."),
    X("전치사","The bank is ___ the bakery.","은행이 빵집 옆에 있어요.","next to",["on","in","at"],"'옆에'는 next to예요."),
    X("전치사","The park is ___ the school.","공원이 학교 앞에 있어요.","in front of",["on","in","at"],"'앞에'는 in front of예요."),
    X("전치사","I was born ___ May.","나는 5월에 태어났어요.","in",["at","on","to"],"월 앞에는 in을 써요."),
    X("전치사","My birthday is ___ May 5.","내 생일은 5월 5일이에요.","on",["at","in","to"],"날짜 앞에는 on을 써요."),
    X("의문사","___ old are you?","나이를 물을 때","How",["What","Where","When"],"나이는 How old로 물어요."),
    X("의문사","___ is this bag?","누구의 가방인지 물을 때","Whose",["What","Where","When"],"누구의 것인지는 Whose로 물어요."),
    X("의문사","___ season do you like?","어느 계절을 좋아하는지 물을 때","Which",["What","Where","Who"],"선택을 물을 때는 Which예요."),
    X("의문사","___ time is it?","시간을 물을 때","What",["Where","When","Who"],"시간은 What time으로 물어요."),
    X("의문사","___ color do you like?","좋아하는 색을 물을 때","What",["Where","When","How"],"색은 What color로 물어요."),
    X("의문사","___ day is it today?","요일을 물을 때","What",["Where","When","How"],"요일은 What day로 물어요."),
    X("의문사","___ do you go to school?","학교에 어떻게 가는지 물을 때","How",["What","Where","When"],"방법은 How로 물어요."),
    X("의문사","___ are you today?","오늘 기분이 어떤지 물을 때","How",["What","Where","When"],"상태는 How로 물어요."),
    X("소유격","This is ___ book. 네 책이에요.","","your",["you","yours","me"],"명사 앞에는 your를 써요."),
    X("소유격","That is ___ bag. 그의 가방이에요.","","his",["he","him","her"],"명사 앞에는 his를 써요."),
    X("소유격","This is ___ house. 우리 집이에요.","","our",["we","us","ours"],"명사 앞에는 our를 써요."),
    X("소유격","That is ___ school. 그들의 학교예요.","","their",["they","them","theirs"],"명사 앞에는 their를 써요."),
    X("소유격","The dog wagged ___ tail.","개가 꼬리를 흔들었어요.","its",["it","it's","their"],"명사 앞에는 its를 써요."),
    X("소유격","This book is ___. 내 것이에요.","","mine",["my","I","me"],"뒤에 명사가 없을 때는 mine이에요."),
    X("소유격","That bag is ___. 네 것이에요.","","yours",["your","you","me"],"뒤에 명사가 없을 때는 yours예요."),
    X("소유격","This house is ___. 우리 것이에요.","","ours",["our","we","us"],"뒤에 명사가 없을 때는 ours예요."),
    X("소유격","That school is ___. 그들의 것이에요.","","theirs",["their","they","them"],"뒤에 명사가 없을 때는 theirs예요."),
    X("소유격","This pen is ___. 그녀의 것이에요.","","hers",["her","she","him"],"뒤에 명사가 없을 때는 hers예요."),
    X("소유격","___ name is Mina. 그녀의 이름은 미나예요.","","Her",["She","Hers","Him"],"명사 앞에는 Her를 써요."),
    X("소유격","___ favorite food is pizza. 내가 가장 좋아하는 음식은 피자예요.","","My",["I","Me","Mine"],"명사 앞에는 My를 써요."),
    X("소유격","___ father is a teacher. 그의 아버지는 선생님이에요.","","His",["He","Him","Her"],"명사 앞에는 His를 써요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","She / likes / music","She likes music.",["likes She music.","She music likes.","music likes She."],"주어 She 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","He / plays / baseball / on Sundays","He plays baseball on Sundays.",["plays He baseball on Sundays.","He on Sundays baseball plays.","on Sundays baseball plays He."],"주어 He 다음에 동사가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","I / don't like / coffee","I don't like coffee.",["don't like I coffee.","I coffee don't like.","coffee don't like I."],"주어 I 다음에 don't like가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","She / doesn't like / coffee","She doesn't like coffee.",["doesn't like She coffee.","She coffee doesn't like.","coffee doesn't like She."],"주어 She 다음에 doesn't like가 와요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Do / you / like / pizza / ?","Do you like pizza?",["you Do like pizza?","Do pizza like you?","pizza like you Do?"],"Do로 시작하는 질문이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Does / she / like / pizza / ?","Does she like pizza?",["she Does like pizza?","Does pizza like she?","pizza like she Does?"],"Does로 시작하는 질문이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","There / are / two books / on the desk","There are two books on the desk.",["are There two books on the desk.","There on the desk two books are.","on the desk two books are There."],"There are로 시작하는 문장이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","This / is / my book","This is my book.",["is This my book.","This my book is.","my book is This."],"This is로 시작하는 문장이에요."),
    X("문장 순서","단어를 순서대로 배열한 문장은?","Where / is / the station / ?","Where is the station?",["is Where the station?","Where the station is?","the station is Where?"],"Where로 시작하는 질문이에요.")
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
  current:null, lastText:"", sound:true, bestStreak:0, queue:[]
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
/* 퀴즈 스크롤 잠금: 게임 화면이 열려 있는 동안 배경 스크롤 고정 */
function kkSetScrollLock(on){
  document.documentElement.classList.toggle("kk-scroll-lock",!!on);
  document.body.classList.toggle("kk-scroll-lock",!!on);
  if(on){ var g=$("game"); if(g) g.scrollTop=0; }
}
function startLevel(id,unit){
  state.level={...LEVELS.find(l=>l.id===id),topics:unit.name,gens:unit.gens};
  state.pool=buildPool(state.level).filter(q=>q.label===unit.name);
  state.score=0; state.streak=0; state.correct=0; state.total=0; state.bestStreak=0; state.lastText=""; state.queue=[];
  /* 학년별 기본 시간: 1~4학년 30초, 5~6학년은 문장을 읽어야 해서 45초 */
  setTimeLimit(state.level.grade>=5?45:30);
  $("home").style.display="none";
  $("game").classList.add("on");
  $("levelTitle").innerHTML=state.level.id+" 단계<small>"+state.level.topics+"</small>";
  document.documentElement.style.setProperty("--c",state.level.color);
  $("qLabel").style.background=state.level.color;
  window.scrollTo(0,0);
  kkSetScrollLock(true);
  updateStats();
  nextProblem();
}
function goHome(){
  stopTimer();
  if("speechSynthesis" in window) window.speechSynthesis.cancel();
  $("overlay").classList.remove("on");
  $("game").classList.remove("on");
  kkSetScrollLock(false);
  $("home").style.display="";
  window.scrollTo(0,0);
}
function updateStats(){
  $("scoreV").textContent=fmt(state.score);
  $("streakV").textContent=state.total;
  $("correctV").textContent=state.correct;
  var dots="";
  for(var i=0;i<10;i++) dots+='<i class="'+(i<state.total?"fill":"")+'"></i>';
  $("streakDots").innerHTML=dots;
}
function nextProblem(){
  /* 셔플 큐: 단원 문제를 섞어 한 바퀴 다 돌 때까지 반복 없음.
     재셔플할 때는 직전 문제가 첫 문제로 다시 나오지 않게 뒤로 민다. */
  if(!state.queue.length){
    state.queue=shuffle(state.pool);
    if(state.queue.length>1 && state.queue[0].text+"|"+state.queue[0].sub===state.lastText){
      for(var i=1;i<state.queue.length;i++){
        if(state.queue[i].text+"|"+state.queue[i].sub!==state.lastText){
          var t=state.queue[0]; state.queue[0]=state.queue[i]; state.queue[i]=t;
          break;
        }
      }
    }
  }
  var p=state.queue.shift();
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
/* kk-choice-reset 2026-12-27: 이전 선택 강조 잔류 방지 — 새 문제 렌더 시 hover 억제(마우스 이동 시 해제)+포커스 해제 */
function kkChoiceReset(host){if(!host)return;host.classList.add("kk-no-hover");var ae=document.activeElement;if(ae&&ae!==document.body&&host.contains(ae)&&ae.blur)ae.blur();if(!host.__kkHoverGuard){host.__kkHoverGuard=true;host.addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;host.classList.remove("kk-no-hover");});}}
function renderChoices(p){
  var options=shuffle([p.correct].concat(p.wrong));
  var long=options.some(function(o){ return o.length>18; });
  var host=$("choices");
  host.className="choices"+(long?" long":"");
  host.innerHTML=options.map(function(o,i){
    return '<button type="button" class="choice" data-value="'+o.replace(/"/g,"&quot;")+'">'+
      '<span class="no">'+(i+1)+'</span><span>'+o+'</span></button>';
  }).join("");
  kkChoiceReset(host);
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
  if(btn&&btn.blur)btn.blur();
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
  if(window.kkCoinEarn)window.kkCoinEarn(1+(state.streak%3===0?2:0)+(state.total>=10&&state.correct>=10?10:0));
  state.bestStreak=Math.max(state.bestStreak,state.streak);
  var ratio=state.timeLimit===0?0:Math.max(0,Math.min(1,(state.deadline-Date.now())/((state.effLimit||state.timeLimit)*1000)));var speedBonus=Math.round(900*ratio*ratio);var streakBonus=(state.streak-1)*10;var gained=100+speedBonus+streakBonus;/*kk-bigscore*/ var extra=state.streak%3===0?" 3연속 보너스 코인 +2개!":"";if(state.streak%3===0&&state.streak<10){gained+=50;extra+=" 3연속 보너스 +50점!";}
  state.score+=gained;
  updateStats();
  soundGood();
  var card=$("qCard"); card.classList.remove("pop"); void card.offsetWidth; card.classList.add("pop");
  var praise=pick(["정답이에요!","맞혔어요!","완벽해요!","그렇죠!","멋져요!"]);
  $("fbMsg").textContent=praise+" +"+gained+"점 (기본 100 + 속도 보너스 "+speedBonus+(streakBonus?" + 연속 "+streakBonus:"")+") · 지금 "+state.score+"점";
  $("fbMsg").className="msg good";
  $("fbDetail").innerHTML=state.total>=10?"10문제 완료!":("연속 <b>"+state.streak+"문제</b>째 맞히는 중이에요."+extra);
  $("hintBtn").style.display="none"; $("hintText").textContent="";
  if(state.total>=10){ setTimeout(celebrate,700); }
  else setTimeout(nextProblem,1100);
}
function onWrong(timeout){
  state.streak=0;
  updateStats();
  soundBad();
  var card=$("qCard"); card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
  $("fbMsg").textContent=(timeout?"시간이 다 됐어요":"아쉬워요")+" L을 가져가~~ 줴줴이야~";
  $("fbMsg").className="msg bad";
  $("fbDetail").innerHTML="정답은 <b>"+state.current.correct+"</b>이에요. 점수는 그대로예요. 다음 문제로 이어져요."+
    (state.current.hint?"<br />"+state.current.hint:"");
  $("hintBtn").style.display="none"; $("hintText").textContent="";
  $("fbAction").innerHTML='<button type="button" class="next-btn" id="nextBtn">'+(state.total>=10?"결과 보기":"다음 문제 →")+'</button>';
  $("nextBtn").addEventListener("click",function(){if(state.total>=10)celebrate();else nextProblem();});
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
  $("celebText").innerHTML=(state.correct>=10?'<span class="meme-big">줴줴이야~</span>':'')+state.level.id+" 단계 10문제 중 <b>"+state.correct+"문제</b> 맞혔어요.<br />점수는 <b>"+state.score+"점</b>이에요.";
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
  state.streak=0; state.score=0; state.correct=0; state.total=0; updateStats(); nextProblem();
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
  if(state.level&&(state.total>=10||state.completed>=10)&&state.score>state.bestScore){
    state.bestScore=state.score;
    try{ localStorage.setItem(state.bestKey,String(state.bestScore)); }catch(e){}
    maybeSubmitScore();
    return true;
  }
  return false;
}

/* ---- 닉네임 표시 + 최고점수 + 단원 목록 점수 (2026-12-26, 최고 기준 2026-12-27) ----
   최고점수는 내 학년 기록 기준으로 본다: 자기 학년 단원은 "이 단원 1위",
   다른 학년 단원(연습/도전)은 "내 학년 기록 중 최고". 학년 미설정이면 단원 학년 기준.
   공식 순위(fetchRank)는 자기 학년 단원만이라 그대로 둔다. */
var kkTop=null, kkTopKey="", kkUnitTops={}, kkUnitTopsGen=0;
function kkUnitName(){ return (typeof kkUnit==="function")?kkUnit():(state.level?state.level.topics:""); }
function kkLevelGrade(lv){ return lv?(lv.grade||parseInt(lv.id,10)||0):0; }
function kkTopGradeFor(lv){ var mine=kkGrade(); return mine?mine:kkLevelGrade(lv); }
function kkGradeName(g){ return g===7?"성인":g+"학년"; }
function kkTopLabelFor(lv){
  var mine=kkGrade(), lg=kkLevelGrade(lv);
  return (mine&&lg&&mine!==lg)?kkGradeName(mine)+" 기록 중 최고":"이 단원 1위";
}
function kkUnitTopLabelFor(lv){
  var mine=kkGrade(), lg=kkLevelGrade(lv);
  return (mine&&lg&&mine!==lg)?kkGradeName(mine)+" 최고":"1위";
}
function kkGradeFilterFor(lv){ var g=kkTopGradeFor(lv); return g?"&player_grade=eq."+g:""; }
function kkTopKeyFor(){ return state.level?kkRankKey()+"|g"+kkTopGradeFor(state.level):""; }
function kkTopLine(){
  if(!state.level) return "";
  var label=kkTopLabelFor(state.level);
  if(kkTopKey!==kkTopKeyFor()||kkTop===null)
    return '<div class="rank-line rank-top">👑 '+label+' 불러오는 중…</div>';
  if(kkTop.error) return "";
  if(kkTop.empty) return '<div class="rank-line rank-top">👑 '+label+' 기록 없음</div>';
  return '<div class="rank-line rank-top">👑 '+label+' <b>'+fmt(kkTop.score)+'점</b> ('+kkEsc(kkTop.nickname)+')</div>';
}
function fetchTop(){
  if(!state.level) return Promise.resolve();
  var key=kkTopKeyFor(), levelId=state.level.id, unitName=kkUnitName();
  var base="subject=eq."+KK_SUBJECT+"&level=eq."+encodeURIComponent(state.level.id)
    +"&unit=eq."+encodeURIComponent(kkUnitName())+kkGradeFilterFor(state.level);
  return sbFetch("scores?select=nickname,score&"+base+"&order=score.desc,streak.desc,updated_at.asc&limit=1")
    .then(function(r){ return r.ok?r.json():Promise.reject(new Error("top")); })
    .then(function(rows){
      if(kkTopKeyFor()!==key) return;
      kkTop=(rows&&rows[0])?{nickname:rows[0].nickname,score:rows[0].score}:{empty:true};
      kkTopKey=key;
      if(kkTop.empty) delete kkUnitTops[levelId+"|"+unitName];
      else kkUnitTops[levelId+"|"+unitName]={nickname:kkTop.nickname,score:kkTop.score};
      renderBanner();
    })
    .catch(function(){ if(kkTopKeyFor()===key){ kkTop={error:true}; kkTopKey=key; renderBanner(); } });
}
function kkMyBestFor(levelId,unitName){
  var k=(KK_SUBJECT==="math"?"kk-best-math-":"kk-best-"+KK_SUBJECT+"-")+levelId+"-"+unitName;
  try{ return Number(localStorage.getItem(k))||0; }catch(e){ return 0; }
}
function kkPaintUnitRanks(){
  var btns=document.querySelectorAll(".challenge");
  Array.prototype.forEach.call(btns,function(btn){
    try{
      var lv=null, unitName="";
      if(btn.getAttribute("data-term")!==null && typeof stages!=="undefined"){
        var ti=Number(btn.getAttribute("data-term"));
        lv=LEVELS[ti]; unitName=stages[ti][Number(btn.getAttribute("data-unit"))].name;
      }else if(btn.getAttribute("data-level")){
        var lid=btn.getAttribute("data-level");
        lv=LEVELS.filter(function(l){ return l.id===lid; })[0];
        unitName=btn.getAttribute("data-unit")||"";
      }
      if(!lv||!unitName) return;
      var row=btn.closest?btn.closest(".unit"):null;
      var span=row?row.querySelector("span"):null;
      if(!span) return;
      var mine=kkMyBestFor(lv.id,unitName);
      var top=kkUnitTops[lv.id+"|"+unitName];
      var parts=[];
      if(mine>0) parts.push("내 최고 "+fmt(mine)+"점");
      if(top) parts.push(kkUnitTopLabelFor(lv)+" "+fmt(top.score)+"점 ("+top.nickname+")");
      var em=span.querySelector(".unit-rank");
      if(!parts.length){ if(em) em.remove(); return; }
      if(!em){ em=document.createElement("em"); em.className="unit-rank"; span.appendChild(em); }
      em.textContent=parts.join(" · ");
    }catch(e){}
  });
}
function kkLoadUnitTops(){
  if(typeof LEVELS==="undefined") return;
  var gen=++kkUnitTopsGen;
  LEVELS.forEach(function(lv){
    var base="subject=eq."+KK_SUBJECT+"&level=eq."+encodeURIComponent(lv.id)+kkGradeFilterFor(lv);
    sbFetch("scores?select=unit,nickname,score&"+base+"&order=score.desc,streak.desc&limit=100")
      .then(function(r){ return r.ok?r.json():[]; })
      .then(function(rows){
        if(gen!==kkUnitTopsGen) return;
        (rows||[]).forEach(function(r){
          var k=lv.id+"|"+r.unit;
          if(!kkUnitTops[k]) kkUnitTops[k]={nickname:r.nickname,score:r.score};
        });
        kkPaintUnitRanks();
      }).catch(function(){});
  });
}
(function(){
  var st=document.createElement("style");
  st.textContent=".best-banner{overflow-wrap:break-word;word-break:keep-all}"
    +".best-banner .rank-nick{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:10px;font-size:clamp(15px,4.2vw,18px);line-height:1.3;margin-bottom:1px;overflow-wrap:anywhere}"
    +".best-banner .rank-top{opacity:.92}"
    +".best-banner .rank-btn{white-space:nowrap}"
    +".unit span{flex-wrap:wrap}"
    +".unit .unit-rank{flex-basis:100%;font-style:normal;font-size:12px;font-weight:600;color:#667998;line-height:1.35;overflow-wrap:anywhere}";
  document.head.appendChild(st);
  setTimeout(function(){ kkPaintUnitRanks(); kkLoadUnitTops(); },0);
  ["backBtn","changeBtn"].forEach(function(bid){
    var b=document.getElementById(bid);
    if(b) b.addEventListener("click",function(){ setTimeout(kkPaintUnitRanks,80); });
  });
  window.addEventListener("popstate",function(){ setTimeout(kkPaintUnitRanks,80); });
})();

function renderBanner(){
  var banner=document.getElementById("bestBanner"); if(!banner) return;
  var best=Math.max(state.bestScore||0,state.score||0);
  var line1=best>0?"🏆 내 최고점수 <b>"+fmt(best)+"점</b>":"🏆 내 최고점수 기록 없음";var rankLine="";
  var line2="";
  if(kkPractice()){
    line2=kkChallenge()?"도전 모드예요. 점수는 같고 코인 보너스가 붙어요. 순위는 자기 학년 단계에서만 올라가요":"연습 모드예요. 순위는 자기 학년 단계에서만 올라가요";
  }else if(state.rank && state.rankKey===kkRankKey()){
    rankLine="🎖️ <b>"+state.rank.rank+"위</b> / 전체 "+fmt(Math.max(state.rank.total,state.rank.rank))+"명";
    if(state.rank.nextScore!=null)
      line2="⬆️ "+(state.rank.rank-1)+"위 "+kkEsc(state.rank.nextName)+"("+fmt(state.rank.nextScore)+"점)까지 <b>"+fmt(state.rank.nextScore-state.bestScore+10)+"점</b> 남았어요";
    else if(state.rank.total>1) line2="👑 현재 1등이에요. 기록을 지켜보세요!";
    else line2="👑 이 단계 첫 기록이에요!";
  }else if(!kkNickname()){
    line2='<button type="button" class="rank-btn" onclick="askNickname(true)">닉네임 정하고 내 순위 보기</button>';
  }else if(!state.bestScore){
    line2="";
  }else{
    line2="순위 불러오는 중…";
  }
  var nickLine=kkNickname()?'<button type="button" class="kk-nick-btn" onclick="askNickname(true)" aria-label="닉네임 바꾸기" title="닉네임 바꾸기">👤 <b>'+kkEsc(kkNickname())+'</b> 님 <span aria-hidden="true">✏️</span></button>':'<button type="button" class="kk-nick-btn" onclick="askNickname(true)" aria-label="닉네임 정하기" title="닉네임 정하기">👤 닉네임 정하기 <span aria-hidden="true">✏️</span></button>';
  banner.innerHTML='<div class="kk-banner-col kk-banner-left"><span class="rank-main">'+line1+'</span>'+(rankLine?'<span class="rank-rank">'+rankLine+'</span>':"")+((kkTopLine()).replace("이 단원 1위","1위").replace("이 단계 1위","1위").replace(" · 내 기록이에요"," · 내 기록"))+'</div><div class="kk-banner-col kk-banner-right">'+nickLine+(window.kkCoinChipHTML?window.kkCoinChipHTML():"")+'</div>'+(line2&&line2.indexOf("닉네임 정하고")<0?'<div class="rank-line kk-banner-foot">'+line2+"</div>":"");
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
  }).then(function(){ fetchTop(); return fetchRank(); }).catch(function(){});
}
function syncRank(){
  if(!state.level) return;
  fetchTop();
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
  wrap.innerHTML='<div class="nick-card"><div class="nick-title">닉네임을 정해주세요</div><p class="kk-privacy-notice" style="margin:8px 0 12px;color:#555;font-size:14px;line-height:1.5">닉네임·학년·점수는 서버에 저장돼 순위표에 보여요. 실명은 쓰지 마세요. 보호자와 함께 정해주세요. 정하지 않으면 브라우저에만 저장돼요.</p>'+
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
        kkUnitTops={}; kkTop=null; kkTopKey="";
        kkLoadUnitTops(); kkPaintUnitRanks();
        if(state.bestScore>0) submitScore();
        else { if(state.level) fetchTop(); renderBanner(); }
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
    banner.innerHTML="🏆 최고점수 기록 없음";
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
    state.rank=null; state.rankKey=""; kkTop=null; kkTopKey="";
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
      if(kkChallenge()&&state.score>before){ if(window.kkCoinEarn)window.kkCoinEarn(1); var fb=document.getElementById("fbDetail"); if(fb) fb.innerHTML+=" 위 학년 도전 보너스 코인 +1개!"; }
    };
  }
  if(typeof onWrong==="function"){
    var origWrong=onWrong;
    onWrong=function(timeout){
      var runScore=state.score, isBest=recordBest();
      origWrong(timeout);
      state.score=0; state.correct=0;
      var fb=document.getElementById("fbDetail");
      if(fb) fb.innerHTML+=" 지금 <b>"+state.score+"점</b> · "+state.total+" / 10문제예요.";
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
  if(again&&KK_SUBJECT!=="typing") again.addEventListener("click",function(){ state.score=0; state.correct=0; state.total=0; state.streak=0; updateStats(); });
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

/* kk-bigscore 2026-12-27 */
