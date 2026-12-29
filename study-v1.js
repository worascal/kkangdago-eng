/*kk-coin-subject-half*/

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
/* kk-eng-conversation 2026-12-29: 학년·학기 → 회화 난이도 초급/중급/고급 */
var LEVELS=[
{ id:"beginner", name:"초급", color:"#f5a623",
  topics:"알파벳·파닉스·기본 단어부터 한마디 표현까지",
  example:"Can I borrow your pencil?",
  guide:"글자와 소리부터 시작해요. 알파벳과 파닉스, 색깔·동물 같은 기본 단어를 익힌 뒤 인사와 자기소개 같은 한마디 표현으로 이어져요.",
  alpha:"both",
  preItems:[
    X("파닉스 첫소리","apple(사과)의 첫 글자는?","","a",["d","g","m"],"apple는 'a' 소리로 시작해요.","apple"),
    X("파닉스 첫소리","bear(곰)의 첫 글자는?","","b",["e","h","p"],"bear는 'b' 소리로 시작해요.","bear"),
    X("파닉스 첫소리","cat(고양이)의 첫 글자는?","","c",["f","l","s"],"cat는 'c' 소리로 시작해요.","cat"),
    X("파닉스 첫소리","dog(개)의 첫 글자는?","","d",["g","m","t"],"dog는 'd' 소리로 시작해요.","dog"),
    X("파닉스 첫소리","egg(달걀)의 첫 글자는?","","e",["h","p","z"],"egg는 'e' 소리로 시작해요.","egg"),
    X("파닉스 첫소리","fish(물고기)의 첫 글자는?","","f",["l","s","a"],"fish는 'f' 소리로 시작해요.","fish"),
    X("파닉스 첫소리","goat(염소)의 첫 글자는?","","g",["m","t","b"],"goat는 'g' 소리로 시작해요.","goat"),
    X("파닉스 첫소리","hat(모자)의 첫 글자는?","","h",["p","z","c"],"hat는 'h' 소리로 시작해요.","hat"),
    X("파닉스 첫소리","lion(사자)의 첫 글자는?","","l",["s","a","d"],"lion는 'l' 소리로 시작해요.","lion"),
    X("파닉스 첫소리","moon(달)의 첫 글자는?","","m",["t","b","e"],"moon는 'm' 소리로 시작해요.","moon"),
    X("파닉스 첫소리","pig(돼지)의 첫 글자는?","","p",["z","c","f"],"pig는 'p' 소리로 시작해요.","pig"),
    X("파닉스 첫소리","sun(해)의 첫 글자는?","","s",["a","d","g"],"sun는 's' 소리로 시작해요.","sun"),
    X("파닉스 첫소리","tiger(호랑이)의 첫 글자는?","","t",["b","e","h"],"tiger는 't' 소리로 시작해요.","tiger"),
    X("파닉스 첫소리","zebra(얼룩말)의 첫 글자는?","","z",["c","f","l"],"zebra는 'z' 소리로 시작해요.","zebra"),
    X("파닉스 첫소리","'a' 소리로 시작하는 단어는?","","apple",["egg","hat","sun"],"사과를 뜻하는 단어예요.",""),
    X("파닉스 첫소리","'b' 소리로 시작하는 단어는?","","bear",["fish","lion","tiger"],"곰를 뜻하는 단어예요.",""),
    X("파닉스 첫소리","'c' 소리로 시작하는 단어는?","","cat",["goat","moon","zebra"],"고양이를 뜻하는 단어예요.",""),
    X("파닉스 첫소리","'d' 소리로 시작하는 단어는?","","dog",["hat","pig","apple"],"개를 뜻하는 단어예요.",""),
    X("파닉스 첫소리","'e' 소리로 시작하는 단어는?","","egg",["lion","sun","bear"],"달걀를 뜻하는 단어예요.",""),
    X("파닉스 첫소리","'f' 소리로 시작하는 단어는?","","fish",["moon","tiger","cat"],"물고기를 뜻하는 단어예요.",""),
    X("파닉스 첫소리","'g' 소리로 시작하는 단어는?","","goat",["pig","zebra","dog"],"염소를 뜻하는 단어예요.",""),
    X("파닉스 첫소리","'h' 소리로 시작하는 단어는?","","hat",["sun","apple","egg"],"모자를 뜻하는 단어예요.",""),
    X("파닉스 첫소리","'l' 소리로 시작하는 단어는?","","lion",["tiger","bear","fish"],"사자를 뜻하는 단어예요.",""),
    X("파닉스 첫소리","'m' 소리로 시작하는 단어는?","","moon",["zebra","cat","goat"],"달를 뜻하는 단어예요.",""),
    X("파닉스 짧은 단어","🐱 그림의 영어 단어는?","","cat",["hen","egg","cup"],"고양이를 뜻해요. 소리 내어 읽어보세요.","cat"),
    X("파닉스 짧은 단어","🐶 그림의 영어 단어는?","","dog",["fox","ant","bed"],"개를 뜻해요. 소리 내어 읽어보세요.","dog"),
    X("파닉스 짧은 단어","🐷 그림의 영어 단어는?","","pig",["bus","sun","fish"],"돼지를 뜻해요. 소리 내어 읽어보세요.","pig"),
    X("파닉스 짧은 단어","🐔 그림의 영어 단어는?","","hen",["egg","cup","bird"],"암탉를 뜻해요. 소리 내어 읽어보세요.","hen"),
    X("파닉스 짧은 단어","🦊 그림의 영어 단어는?","","fox",["ant","bed","frog"],"여우를 뜻해요. 소리 내어 읽어보세요.","fox"),
    X("파닉스 짧은 단어","🚌 그림의 영어 단어는?","","bus",["sun","fish","cat"],"버스를 뜻해요. 소리 내어 읽어보세요.","bus"),
    X("파닉스 짧은 단어","🥚 그림의 영어 단어는?","","egg",["cup","bird","dog"],"달걀를 뜻해요. 소리 내어 읽어보세요.","egg"),
    X("파닉스 짧은 단어","🐜 그림의 영어 단어는?","","ant",["bed","frog","pig"],"개미를 뜻해요. 소리 내어 읽어보세요.","ant"),
    X("파닉스 짧은 단어","☀️ 그림의 영어 단어는?","","sun",["fish","cat","hen"],"해를 뜻해요. 소리 내어 읽어보세요.","sun"),
    X("파닉스 짧은 단어","🥤 그림의 영어 단어는?","","cup",["bird","dog","fox"],"컵를 뜻해요. 소리 내어 읽어보세요.","cup"),
    X("파닉스 짧은 단어","🛏️ 그림의 영어 단어는?","","bed",["frog","pig","bus"],"침대를 뜻해요. 소리 내어 읽어보세요.","bed"),
    X("파닉스 짧은 단어","🐟 그림의 영어 단어는?","","fish",["cat","hen","egg"],"물고기를 뜻해요. 소리 내어 읽어보세요.","fish"),
    X("파닉스 짧은 단어","🐦 그림의 영어 단어는?","","bird",["dog","fox","ant"],"새를 뜻해요. 소리 내어 읽어보세요.","bird"),
    X("파닉스 짧은 단어","🐸 그림의 영어 단어는?","","frog",["pig","bus","sun"],"개구리를 뜻해요. 소리 내어 읽어보세요.","frog"),
    X("파닉스 짧은 단어","c_t 빈칸에 들어갈 글자는? (고양이)","","a",["e","i","o"],"cat라고 읽어요.","cat"),
    X("파닉스 짧은 단어","d_g 빈칸에 들어갈 글자는? (개)","","o",["a","e","i"],"dog라고 읽어요.","dog"),
    X("파닉스 짧은 단어","p_g 빈칸에 들어갈 글자는? (돼지)","","i",["a","e","o"],"pig라고 읽어요.","pig"),
    X("파닉스 짧은 단어","h_n 빈칸에 들어갈 글자는? (암탉)","","e",["a","i","o"],"hen라고 읽어요.","hen"),
    X("파닉스 짧은 단어","f_x 빈칸에 들어갈 글자는? (여우)","","o",["a","e","i"],"fox라고 읽어요.","fox"),
    X("파닉스 짧은 단어","b_s 빈칸에 들어갈 글자는? (버스)","","u",["a","e","i"],"bus라고 읽어요.","bus"),
    X("파닉스 짧은 단어","e_g 빈칸에 들어갈 글자는? (달걀)","","g",["a","e","i"],"egg라고 읽어요.","egg"),
    X("파닉스 짧은 단어","a_t 빈칸에 들어갈 글자는? (개미)","","n",["a","e","i"],"ant라고 읽어요.","ant"),
    X("파닉스 짧은 단어","s_n 빈칸에 들어갈 글자는? (해)","","u",["a","e","i"],"sun라고 읽어요.","sun"),
    X("파닉스 짧은 단어","c_p 빈칸에 들어갈 글자는? (컵)","","u",["a","e","i"],"cup라고 읽어요.","cup")
  ],
  banks:[{name:"색깔",label:"색깔 단어",pairs:COLORS},
         {name:"숫자",label:"숫자 단어",pairs:NUMBERS1.concat(NUMBERS2)},
         {name:"동물",label:"동물 단어",pairs:ANIMALS},
         {name:"과일·음식",label:"과일·음식 단어",pairs:FRUITS.concat(FOOD.slice(0,4))},
         {name:"몸",label:"몸 단어",pairs:BODY}],
  items:[
    X("인사하기","아침에 선생님을 만나 인사해요. 알맞은 영어 표현은?","","Good morning!",["Hello!","See you later!","Nice to meet you."],"아침 인사예요.","Good morning!"),
    X("인사하기","저녁에 이웃을 만나 인사해요. 알맞은 영어 표현은?","","Good evening!",["Goodbye!","I'm fine, thank you.","Nice to meet you, too."],"저녁 인사예요.","Good evening!"),
    X("인사하기","밤에 자기 전에 엄마에게 인사해요. 알맞은 영어 표현은?","","Good night!",["See you tomorrow!","I'm great!","Long time no see!"],"자기 전 인사예요.","Good night!"),
    X("인사하기","친구를 만나서 '안녕!'이라고 인사해요. 알맞은 영어 표현은?","","Hello!",["See you later!","Nice to meet you.","How have you been?"],"가장 기본 인사예요.","Hello!"),
    X("인사하기","친구와 헤어지며 '잘 가!'라고 말해요. 알맞은 영어 표현은?","","Goodbye!",["I'm fine, thank you.","Nice to meet you, too.","Have a nice day!"],"헤어질 때 써요.","Goodbye!"),
    X("인사하기","친구에게 '내일 보자!'라고 말해요. 알맞은 영어 표현은?","","See you tomorrow!",["I'm great!","Long time no see!","Good morning!"],"tomorrow는 내일이에요.","See you tomorrow!"),
    X("인사하기","친구에게 '나중에 보자!'라고 말해요. 알맞은 영어 표현은?","","See you later!",["Nice to meet you.","How have you been?","Good evening!"],"later는 나중이에요.","See you later!"),
    X("인사하기","A: How are you?  B: ___ (잘 지낸다고 답해요)","","I'm fine, thank you.",["Nice to meet you, too.","Have a nice day!","Good night!"],"fine은 잘 지낸다는 뜻이에요.","I'm fine, thank you."),
    X("인사하기","A: How are you?  B: ___ (아주 좋다고 답해요)","","I'm great!",["Long time no see!","Good morning!","Hello!"],"great는 아주 좋다는 뜻이에요.","I'm great!"),
    X("인사하기","처음 만난 친구에게 '만나서 반가워.'라고 말해요. 알맞은 영어 표현은?","","Nice to meet you.",["How have you been?","Good evening!","Goodbye!"],"처음 만날 때 써요.","Nice to meet you."),
    X("인사하기","A: Nice to meet you.  B: ___ (나도 반갑다고 답해요)","","Nice to meet you, too.",["Have a nice day!","Good night!","See you tomorrow!"],"too는 '도'라는 뜻이에요.","Nice to meet you, too."),
    X("인사하기","오랫동안 못 본 친구를 만나 '오랜만이야!'라고 말해요. 알맞은 영어 표현은?","","Long time no see!",["Good morning!","Hello!","See you later!"],"오랜만에 만날 때 써요.","Long time no see!"),
    X("인사하기","오랜만에 만난 친구에게 '그동안 어떻게 지냈어?'라고 물어요. 알맞은 영어 표현은?","","How have you been?",["Good evening!","Goodbye!","I'm fine, thank you."],"그동안의 안부를 물어요.","How have you been?"),
    X("인사하기","친구에게 '좋은 하루 보내!'라고 말해요. 알맞은 영어 표현은?","","Have a nice day!",["Good night!","See you tomorrow!","I'm great!"],"nice day는 좋은 하루예요.","Have a nice day!"),
    X("자기소개","새 친구에게 '이름이 뭐니?'라고 물어요. 알맞은 영어 표현은?","","What's your name?",["I'm eight years old.","What school do you go to?","I'm in the second grade."],"name은 이름이에요.","What's your name?"),
    X("자기소개","내 이름이 지민이라고 소개해요. 알맞은 영어 표현은?","","My name is Jimin.",["Where are you from?","I go to Happy Elementary School.","What color do you like?"],"My name is 뒤에 이름을 써요.","My name is Jimin."),
    X("자기소개","친구에게 '몇 살이니?'라고 물어요. 알맞은 영어 표현은?","","How old are you?",["I'm from Korea.","What grade are you in?","I like blue."],"old로 나이를 물어요.","How old are you?"),
    X("자기소개","내가 여덟 살이라고 말해요. 알맞은 영어 표현은?","","I'm eight years old.",["What school do you go to?","I'm in the second grade.","What animal do you like?"],"eight는 여덟이에요.","I'm eight years old."),
    X("자기소개","친구에게 '어디에서 왔니?'라고 물어요. 알맞은 영어 표현은?","","Where are you from?",["I go to Happy Elementary School.","What color do you like?","I like dogs."],"from은 '~에서'예요.","Where are you from?"),
    X("자기소개","내가 한국에서 왔다고 말해요. 알맞은 영어 표현은?","","I'm from Korea.",["What grade are you in?","I like blue.","What's your name?"],"Korea는 한국이에요.","I'm from Korea."),
    X("자기소개","친구에게 '어느 학교에 다니니?'라고 물어요. 알맞은 영어 표현은?","","What school do you go to?",["I'm in the second grade.","What animal do you like?","My name is Jimin."],"school은 학교예요.","What school do you go to?"),
    X("자기소개","내가 행복초등학교에 다닌다고 말해요. 알맞은 영어 표현은?","","I go to Happy Elementary School.",["What color do you like?","I like dogs.","How old are you?"],"elementary school은 초등학교예요.","I go to Happy Elementary School."),
    X("자기소개","친구에게 '몇 학년이니?'라고 물어요. 알맞은 영어 표현은?","","What grade are you in?",["I like blue.","What's your name?","I'm eight years old."],"grade는 학년이에요.","What grade are you in?"),
    X("자기소개","내가 2학년이라고 말해요. 알맞은 영어 표현은?","","I'm in the second grade.",["What animal do you like?","My name is Jimin.","Where are you from?"],"second는 두 번째예요.","I'm in the second grade."),
    X("자기소개","친구에게 '무슨 색을 좋아하니?'라고 물어요. 알맞은 영어 표현은?","","What color do you like?",["I like dogs.","How old are you?","I'm from Korea."],"color는 색이에요.","What color do you like?"),
    X("자기소개","내가 파란색을 좋아한다고 말해요. 알맞은 영어 표현은?","","I like blue.",["What's your name?","I'm eight years old.","What school do you go to?"],"blue는 파란색이에요.","I like blue."),
    X("자기소개","친구에게 '무슨 동물을 좋아하니?'라고 물어요. 알맞은 영어 표현은?","","What animal do you like?",["My name is Jimin.","Where are you from?","I go to Happy Elementary School."],"animal은 동물이에요.","What animal do you like?"),
    X("자기소개","내가 강아지를 좋아한다고 말해요. 알맞은 영어 표현은?","","I like dogs.",["How old are you?","I'm from Korea.","What grade are you in?"],"dog는 강아지예요.","I like dogs."),
    X("학용품 빌리기","친구에게 '연필을 빌려줄 수 있어?'라고 물어요. 알맞은 영어 표현은?","","Can I borrow your pencil?",["Can I borrow your scissors?","Sure, here you are.","Yes, I do."],"pencil은 연필이에요.","Can I borrow your pencil?"),
    X("학용품 빌리기","친구에게 '지우개를 빌려줄 수 있어?'라고 물어요. 알맞은 영어 표현은?","","Can I borrow your eraser?",["Can I borrow your glue?","Sorry, I'm using it.","No, I don't."],"eraser는 지우개예요.","Can I borrow your eraser?"),
    X("학용품 빌리기","친구에게 '자를 빌려줄 수 있어?'라고 물어요. 알맞은 영어 표현은?","","Can I borrow your ruler?",["Can I borrow your crayon?","Do you have a pencil?","Give me back my pencil, please."],"ruler는 자예요.","Can I borrow your ruler?"),
    X("학용품 빌리기","친구에게 '가위를 빌려줄 수 있어?'라고 물어요. 알맞은 영어 표현은?","","Can I borrow your scissors?",["Sure, here you are.","Yes, I do.","Can I use this pen?"],"scissors는 가위예요.","Can I borrow your scissors?"),
    X("학용품 빌리기","친구에게 '풀을 빌려줄 수 있어?'라고 물어요. 알맞은 영어 표현은?","","Can I borrow your glue?",["Sorry, I'm using it.","No, I don't.","Is this your eraser?"],"glue는 풀이에요.","Can I borrow your glue?"),
    X("학용품 빌리기","친구에게 '크레파스를 빌려줄 수 있어?'라고 물어요. 알맞은 영어 표현은?","","Can I borrow your crayon?",["Do you have a pencil?","Give me back my pencil, please.","Can I borrow your pencil?"],"crayon은 크레파스예요.","Can I borrow your crayon?"),
    X("학용품 빌리기","A: Can I borrow your pencil?  B: ___ (물론이지, 여기 있다고 답해요)","","Sure, here you are.",["Yes, I do.","Can I use this pen?","Can I borrow your eraser?"],"건네줄 때 써요.","Sure, here you are."),
    X("학용품 빌리기","A: Can I borrow your eraser?  B: ___ (미안, 지금 쓰고 있다고 답해요)","","Sorry, I'm using it.",["No, I don't.","Is this your eraser?","Can I borrow your ruler?"],"using은 쓰고 있다는 뜻이에요.","Sorry, I'm using it."),
    X("학용품 빌리기","친구에게 '연필 있어?'라고 물어요. 알맞은 영어 표현은?","","Do you have a pencil?",["Give me back my pencil, please.","Can I borrow your pencil?","Can I borrow your scissors?"],"have는 가지고 있다는 뜻이에요.","Do you have a pencil?"),
    X("학용품 빌리기","A: Do you have a ruler?  B: ___ (응, 있어라고 답해요)","","Yes, I do.",["Can I use this pen?","Can I borrow your eraser?","Can I borrow your glue?"],"긍정으로 답해요.","Yes, I do."),
    X("학용품 빌리기","A: Do you have a glue stick?  B: ___ (아니, 없어라고 답해요)","","No, I don't.",["Is this your eraser?","Can I borrow your ruler?","Can I borrow your crayon?"],"부정으로 답해요.","No, I don't."),
    X("학용품 빌리기","친구에게 빌려준 내 연필을 돌려달라고 말해요. 알맞은 영어 표현은?","","Give me back my pencil, please.",["Can I borrow your pencil?","Can I borrow your scissors?","Sure, here you are."],"give back은 돌려주다예요.","Give me back my pencil, please."),
    X("학용품 빌리기","책상 위 펜을 가리키며 '이 펜을 써도 돼?'라고 물어요. 알맞은 영어 표현은?","","Can I use this pen?",["Can I borrow your eraser?","Can I borrow your glue?","Sorry, I'm using it."],"use는 사용하다예요.","Can I use this pen?"),
    X("학용품 빌리기","지우개를 가리키며 친구에게 '이거 네 지우개니?'라고 물어요. 알맞은 영어 표현은?","","Is this your eraser?",["Can I borrow your ruler?","Can I borrow your crayon?","Do you have a pencil?"],"your는 너의라는 뜻이에요.","Is this your eraser?"),
    X("동작·장소","내가 학교에 간다고 말해요. 알맞은 영어 표현은?","","I go to school.",["I'm reading a book in the library.","I'm swimming in the pool.","Where are you going?"],"go to는 '~에 가다'예요.","I go to school."),
    X("동작·장소","내가 지금 집에 있다고 말해요. 알맞은 영어 표현은?","","I'm at home.",["I'm running on the playground.","I'm eating in the cafeteria.","I'm going to the bathroom."],"home은 집이에요.","I'm at home."),
    X("동작·장소","내가 공원에서 놀고 있다고 말해요. 알맞은 영어 표현은?","","I'm playing in the park.",["I'm studying in the classroom.","Where are you?","I'm sleeping in bed."],"park는 공원이에요.","I'm playing in the park."),
    X("동작·장소","내가 도서관에서 책을 읽고 있다고 말해요. 알맞은 영어 표현은?","","I'm reading a book in the library.",["I'm swimming in the pool.","Where are you going?","I'm watching TV in the living room."],"library는 도서관이에요.","I'm reading a book in the library."),
    X("동작·장소","내가 운동장에서 달리고 있다고 말해요. 알맞은 영어 표현은?","","I'm running on the playground.",["I'm eating in the cafeteria.","I'm going to the bathroom.","I'm cooking in the kitchen."],"playground는 운동장이에요.","I'm running on the playground."),
    X("동작·장소","내가 교실에서 공부하고 있다고 말해요. 알맞은 영어 표현은?","","I'm studying in the classroom.",["Where are you?","I'm sleeping in bed.","I go to school."],"classroom은 교실이에요.","I'm studying in the classroom."),
    X("동작·장소","내가 수영장에서 수영하고 있다고 말해요. 알맞은 영어 표현은?","","I'm swimming in the pool.",["Where are you going?","I'm watching TV in the living room.","I'm at home."],"pool은 수영장이에요.","I'm swimming in the pool."),
    X("동작·장소","내가 급식실에서 밥을 먹고 있다고 말해요. 알맞은 영어 표현은?","","I'm eating in the cafeteria.",["I'm going to the bathroom.","I'm cooking in the kitchen.","I'm playing in the park."],"cafeteria는 급식실이에요.","I'm eating in the cafeteria."),
    X("동작·장소","친구에게 '어디에 있어?'라고 물어요. 알맞은 영어 표현은?","","Where are you?",["I'm sleeping in bed.","I go to school.","I'm reading a book in the library."],"where는 어디예요.","Where are you?"),
    X("동작·장소","친구에게 '어디 가니?'라고 물어요. 알맞은 영어 표현은?","","Where are you going?",["I'm watching TV in the living room.","I'm at home.","I'm running on the playground."],"going은 가고 있다는 뜻이에요.","Where are you going?"),
    X("동작·장소","내가 화장실에 가고 있다고 말해요. 알맞은 영어 표현은?","","I'm going to the bathroom.",["I'm cooking in the kitchen.","I'm playing in the park.","I'm studying in the classroom."],"bathroom은 화장실이에요.","I'm going to the bathroom."),
    X("동작·장소","내가 침대에서 자고 있다고 말해요. 알맞은 영어 표현은?","","I'm sleeping in bed.",["I go to school.","I'm reading a book in the library.","I'm swimming in the pool."],"sleeping은 자고 있다는 뜻이에요.","I'm sleeping in bed."),
    X("동작·장소","내가 거실에서 TV를 보고 있다고 말해요. 알맞은 영어 표현은?","","I'm watching TV in the living room.",["I'm at home.","I'm running on the playground.","I'm eating in the cafeteria."],"living room은 거실이에요.","I'm watching TV in the living room."),
    X("동작·장소","내가 부엌에서 요리하고 있다고 말해요. 알맞은 영어 표현은?","","I'm cooking in the kitchen.",["I'm playing in the park.","I'm studying in the classroom.","Where are you?"],"kitchen은 부엌이에요.","I'm cooking in the kitchen."),
    X("기분 말하기","내 기분이 행복하다고 말해요. 알맞은 영어 표현은?","","I'm happy.",["I'm tired.","I'm scared.","I'm sick."],"happy는 행복한이에요.","I'm happy."),
    X("기분 말하기","내 기분이 슬프다고 말해요. 알맞은 영어 표현은?","","I'm sad.",["I'm hungry.","I'm excited.","How do you feel?"],"sad는 슬픈이에요.","I'm sad."),
    X("기분 말하기","내가 화가 났다고 말해요. 알맞은 영어 표현은?","","I'm angry.",["I'm thirsty.","I'm sleepy.","I'm okay."],"angry는 화난이에요.","I'm angry."),
    X("기분 말하기","내가 피곤하다고 말해요. 알맞은 영어 표현은?","","I'm tired.",["I'm scared.","I'm sick.","I'm bored."],"tired는 피곤한이에요.","I'm tired."),
    X("기분 말하기","내가 배고프다고 말해요. 알맞은 영어 표현은?","","I'm hungry.",["I'm excited.","How do you feel?","I'm shy."],"hungry는 배고픈이에요.","I'm hungry."),
    X("기분 말하기","내가 목마르다고 말해요. 알맞은 영어 표현은?","","I'm thirsty.",["I'm sleepy.","I'm okay.","I'm happy."],"thirsty는 목마른이에요.","I'm thirsty."),
    X("기분 말하기","내가 무섭다고 말해요. 알맞은 영어 표현은?","","I'm scared.",["I'm sick.","I'm bored.","I'm sad."],"scared는 무서운이에요.","I'm scared."),
    X("기분 말하기","내가 신난다고 말해요. 알맞은 영어 표현은?","","I'm excited.",["How do you feel?","I'm shy.","I'm angry."],"excited는 신난이에요.","I'm excited."),
    X("기분 말하기","내가 졸리다고 말해요. 알맞은 영어 표현은?","","I'm sleepy.",["I'm okay.","I'm happy.","I'm tired."],"sleepy는 졸린에요.","I'm sleepy."),
    X("기분 말하기","내가 아프다고 말해요. 알맞은 영어 표현은?","","I'm sick.",["I'm bored.","I'm sad.","I'm hungry."],"sick은 아픈이에요.","I'm sick."),
    X("기분 말하기","친구에게 '기분이 어때?'라고 물어요. 알맞은 영어 표현은?","","How do you feel?",["I'm shy.","I'm angry.","I'm thirsty."],"feel은 느끼다예요.","How do you feel?"),
    X("기분 말하기","A: How do you feel?  B: ___ (괜찮다고 답해요)","","I'm okay.",["I'm happy.","I'm tired.","I'm scared."],"okay는 괜찮다는 뜻이에요.","I'm okay."),
    X("기분 말하기","내가 심심하다고 말해요. 알맞은 영어 표현은?","","I'm bored.",["I'm sad.","I'm hungry.","I'm excited."],"bored는 심심한이에요.","I'm bored."),
    X("기분 말하기","내가 부끄럽다고 말해요. 알맞은 영어 표현은?","","I'm shy.",["I'm angry.","I'm thirsty.","I'm sleepy."],"shy는 부끄러운이에요.","I'm shy."),
    X("감사·사과","친구에게 '고마워.'라고 말해요. 알맞은 영어 표현은?","","Thank you.",["You're welcome.","Sorry, I'm late.","Excuse me."],"감사의 기본 표현이에요.","Thank you."),
    X("감사·사과","친구에게 '정말 고마워.'라고 말해요. 알맞은 영어 표현은?","","Thank you very much.",["I'm sorry.","It's okay.","Thank you for the gift."],"very much는 정말이라는 뜻이에요.","Thank you very much."),
    X("감사·사과","친구에게 '도와줘서 고마워.'라고 말해요. 알맞은 영어 표현은?","","Thank you for your help.",["I'm so sorry.","Don't worry.","It's my fault."],"help는 도움이에요.","Thank you for your help."),
    X("감사·사과","A: Thank you.  B: ___ (천만에라고 답해요)","","You're welcome.",["Sorry, I'm late.","Excuse me.","Please forgive me."],"감사 인사에 답해요.","You're welcome."),
    X("감사·사과","친구에게 '미안해.'라고 말해요. 알맞은 영어 표현은?","","I'm sorry.",["It's okay.","Thank you for the gift.","No problem."],"사과의 기본 표현이에요.","I'm sorry."),
    X("감사·사과","친구에게 '정말 미안해.'라고 말해요. 알맞은 영어 표현은?","","I'm so sorry.",["Don't worry.","It's my fault.","Thank you."],"so는 정말이라는 뜻이에요.","I'm so sorry."),
    X("감사·사과","늦게 도착해서 '늦어서 미안해.'라고 말해요. 알맞은 영어 표현은?","","Sorry, I'm late.",["Excuse me.","Please forgive me.","Thank you very much."],"late는 늦은이에요.","Sorry, I'm late."),
    X("감사·사과","A: I'm sorry.  B: ___ (괜찮아라고 답해요)","","It's okay.",["Thank you for the gift.","No problem.","Thank you for your help."],"사과를 받아줄 때 써요.","It's okay."),
    X("감사·사과","걱정하는 친구에게 '걱정 마.'라고 말해요. 알맞은 영어 표현은?","","Don't worry.",["It's my fault.","Thank you.","You're welcome."],"worry는 걱정하다예요.","Don't worry."),
    X("감사·사과","사람들 사이를 지나가며 '실례합니다.'라고 말해요. 알맞은 영어 표현은?","","Excuse me.",["Please forgive me.","Thank you very much.","I'm sorry."],"지나갈 때 써요.","Excuse me."),
    X("감사·사과","친구에게 '선물 고마워.'라고 말해요. 알맞은 영어 표현은?","","Thank you for the gift.",["No problem.","Thank you for your help.","I'm so sorry."],"gift는 선물이에요.","Thank you for the gift."),
    X("감사·사과","내 잘못을 인정하며 '내 잘못이야.'라고 말해요. 알맞은 영어 표현은?","","It's my fault.",["Thank you.","You're welcome.","Sorry, I'm late."],"fault는 잘못이에요.","It's my fault."),
    X("감사·사과","친구에게 '용서해 줘.'라고 말해요. 알맞은 영어 표현은?","","Please forgive me.",["Thank you very much.","I'm sorry.","It's okay."],"forgive는 용서하다예요.","Please forgive me."),
    X("감사·사과","A: I'm sorry.  B: ___ (문제없어라고 답해요)","","No problem.",["Thank you for your help.","I'm so sorry.","Don't worry."],"problem은 문제예요.","No problem.")
  ]},
{ id:"intermediate", name:"중급", color:"#2ec4a6",
  topics:"질문하고 대답하는 짧은 대화",
  example:"How much is it?",
  guide:"한마디를 넘어 질문과 대답이 오가는 짧은 대화를 연습해요. 날씨, 시간, 위치, 취미처럼 매일 쓰는 표현이에요.",
  items:[
    X("가족 소개","아빠를 가리키며 '이분은 우리 아빠예요'라고 소개하세요.","","This is my father.",["I have two sisters.","I have a baby sister.","My father is a doctor."],"father는 아빠예요.","This is my father."),
    X("가족 소개","엄마를 가리키며 '이분은 우리 엄마예요'라고 소개하세요.","","This is my mother.",["She is my grandmother.","My family has four people.","I love my family."],"mother는 엄마예요.","This is my mother."),
    X("가족 소개","A: Do you have a brother? B: ___ (형제인 남자 형제가 한 명 있다고 답하기)","","I have one brother.",["He is my grandfather.","My mother is a teacher.","This is my older brother."],"one은 하나예요.","I have one brother."),
    X("가족 소개","여자 형제가 두 명 있다고 말하세요.","","I have two sisters.",["I have a baby sister.","My father is a doctor.","My sister is ten years old."],"two는 둘이에요.","I have two sisters."),
    X("가족 소개","'그녀는 우리 할머니예요'라고 말하세요.","","She is my grandmother.",["My family has four people.","I love my family.","We live together."],"grandmother는 할머니예요.","She is my grandmother."),
    X("가족 소개","'그는 우리 할아버지예요'라고 말하세요.","","He is my grandfather.",["My mother is a teacher.","This is my older brother.","This is my father."],"grandfather는 할아버지예요.","He is my grandfather."),
    X("가족 소개","아기 여동생이 있다고 말하세요.","","I have a baby sister.",["My father is a doctor.","My sister is ten years old.","This is my mother."],"baby sister는 아기 여동생이에요.","I have a baby sister."),
    X("가족 소개","우리 가족은 네 명이라고 말하세요.","","My family has four people.",["I love my family.","We live together.","I have one brother."],"four는 넷이에요.","My family has four people."),
    X("가족 소개","엄마의 직업이 선생님이라고 말하세요.","","My mother is a teacher.",["This is my older brother.","This is my father.","I have two sisters."],"teacher는 선생님이에요.","My mother is a teacher."),
    X("가족 소개","아빠의 직업이 의사라고 말하세요.","","My father is a doctor.",["My sister is ten years old.","This is my mother.","She is my grandmother."],"doctor는 의사예요.","My father is a doctor."),
    X("가족 소개","나는 우리 가족을 사랑한다고 말하세요.","","I love my family.",["We live together.","I have one brother.","He is my grandfather."],"love는 사랑하다예요.","I love my family."),
    X("가족 소개","이 사람이 우리 형 또는 오빠라고 소개하세요.","","This is my older brother.",["This is my father.","I have two sisters.","I have a baby sister."],"older brother는 형, 오빠예요.","This is my older brother."),
    X("가족 소개","내 여자 형제는 열 살이라고 말하세요.","","My sister is ten years old.",["This is my mother.","She is my grandmother.","My family has four people."],"ten은 열이에요.","My sister is ten years old."),
    X("가족 소개","우리 가족은 함께 산다고 말하세요.","","We live together.",["I have one brother.","He is my grandfather.","My mother is a teacher."],"together는 함께예요.","We live together."),
    X("음식 주문하기","식당에서 피자를 원한다고 주문하세요.","","I want pizza, please.",["One hamburger, please.","No onions, please.","I am thirsty."],"pizza는 피자예요.","I want pizza, please."),
    X("음식 주문하기","물 좀 달라고 정중하게 부탁하세요.","","Can I have some water, please?",["Two apples, please.","It is delicious.","Can I have orange juice, please?"],"water는 물이에요.","Can I have some water, please?"),
    X("음식 주문하기","나는 치킨을 좋아한다고 말하세요.","","I like chicken.",["I want rice and soup.","I am hungry.","I don't like spicy food."],"like는 좋아하다예요.","I like chicken."),
    X("음식 주문하기","햄버거 하나를 주문하세요.","","One hamburger, please.",["No onions, please.","I am thirsty.","Here you are."],"one은 하나예요.","One hamburger, please."),
    X("음식 주문하기","사과 두 개를 주문하세요.","","Two apples, please.",["It is delicious.","Can I have orange juice, please?","More bread, please."],"two는 둘이에요.","Two apples, please."),
    X("음식 주문하기","밥과 국을 원한다고 주문하세요.","","I want rice and soup.",["I am hungry.","I don't like spicy food.","I want pizza, please."],"rice는 밥, soup는 국이에요.","I want rice and soup."),
    X("음식 주문하기","양파는 빼 달라고 부탁하세요.","","No onions, please.",["I am thirsty.","Here you are.","Can I have some water, please?"],"onion은 양파예요.","No onions, please."),
    X("음식 주문하기","음식을 먹고 맛있다고 말하세요.","","It is delicious.",["Can I have orange juice, please?","More bread, please.","I like chicken."],"delicious는 맛있어요.","It is delicious."),
    X("음식 주문하기","배가 고프다고 말하세요.","","I am hungry.",["I don't like spicy food.","I want pizza, please.","One hamburger, please."],"hungry는 배고파요.","I am hungry."),
    X("음식 주문하기","목이 마르다고 말하세요.","","I am thirsty.",["Here you are.","Can I have some water, please?","Two apples, please."],"thirsty는 목말라요.","I am thirsty."),
    X("음식 주문하기","오렌지 주스를 달라고 정중하게 부탁하세요.","","Can I have orange juice, please?",["More bread, please.","I like chicken.","I want rice and soup."],"orange juice는 오렌지 주스예요.","Can I have orange juice, please?"),
    X("음식 주문하기","매운 음식을 좋아하지 않는다고 말하세요.","","I don't like spicy food.",["I want pizza, please.","One hamburger, please.","No onions, please."],"spicy는 매워요.","I don't like spicy food."),
    X("음식 주문하기","점원이 음식을 건네며 '여기 있어요'라고 말하세요.","","Here you are.",["Can I have some water, please?","Two apples, please.","It is delicious."],"건넬 때 쓰는 말이에요.","Here you are."),
    X("음식 주문하기","빵을 더 달라고 부탁하세요.","","More bread, please.",["I like chicken.","I want rice and soup.","I am hungry."],"more는 더예요.","More bread, please."),
    X("날씨 묻기","A: ___ B: It is sunny. (오늘 날씨가 어떤지 묻기)","","How is the weather today?",["It is cloudy today.","It is cold.","It is cool."],"weather는 날씨예요.","How is the weather today?"),
    X("날씨 묻기","오늘 날씨가 화창하다고 말하세요.","","It is sunny today.",["It is snowy.","It is windy.","I need an umbrella."],"sunny는 화창해요.","It is sunny today."),
    X("날씨 묻기","지금 비가 내리고 있다고 말하세요.","","It is raining.",["It is hot.","It is warm.","I wear a coat today."],"rain은 비예요.","It is raining."),
    X("날씨 묻기","오늘 하늘이 구름으로 가득하다고 말하세요.","","It is cloudy today.",["It is cold.","It is cool.","The sky is clear."],"cloudy는 흐려요.","It is cloudy today."),
    X("날씨 묻기","눈이 내리는 날씨라고 말하세요.","","It is snowy.",["It is windy.","I need an umbrella.","It will rain tomorrow."],"snowy는 눈이 와요.","It is snowy."),
    X("날씨 묻기","날씨가 덥다고 말하세요.","","It is hot.",["It is warm.","I wear a coat today.","How is the weather today?"],"hot은 더워요.","It is hot."),
    X("날씨 묻기","날씨가 춥다고 말하세요.","","It is cold.",["It is cool.","The sky is clear.","It is sunny today."],"cold는 추워요.","It is cold."),
    X("날씨 묻기","바람이 많이 분다고 말하세요.","","It is windy.",["I need an umbrella.","It will rain tomorrow.","It is raining."],"windy는 바람이 불어요.","It is windy."),
    X("날씨 묻기","날씨가 따뜻하다고 말하세요.","","It is warm.",["I wear a coat today.","How is the weather today?","It is cloudy today."],"warm은 따뜻해요.","It is warm."),
    X("날씨 묻기","날씨가 시원하다고 말하세요.","","It is cool.",["The sky is clear.","It is sunny today.","It is snowy."],"cool은 시원해요.","It is cool."),
    X("날씨 묻기","비가 와서 우산이 필요하다고 말하세요.","","I need an umbrella.",["It will rain tomorrow.","It is raining.","It is hot."],"umbrella는 우산이에요.","I need an umbrella."),
    X("날씨 묻기","추운 날 코트를 입는다고 말하세요.","","I wear a coat today.",["How is the weather today?","It is cloudy today.","It is cold."],"coat는 코트예요.","I wear a coat today."),
    X("날씨 묻기","하늘이 맑다고 말하세요.","","The sky is clear.",["It is sunny today.","It is snowy.","It is windy."],"clear는 맑아요.","The sky is clear."),
    X("날씨 묻기","내일 비가 올 거라고 말하세요.","","It will rain tomorrow.",["It is raining.","It is hot.","It is warm."],"tomorrow는 내일이에요.","It will rain tomorrow."),
    X("요일·날짜","A: ___ B: Today is Monday. (오늘이 무슨 요일인지 묻기)","","What day is it today?",["Today is Wednesday.","Today is Saturday.","Yesterday was Sunday."],"day는 요일, 날이에요.","What day is it today?"),
    X("요일·날짜","오늘은 월요일이라고 말하세요.","","Today is Monday.",["Today is Thursday.","Today is Sunday.","My birthday is May 5th."],"Monday는 월요일이에요.","Today is Monday."),
    X("요일·날짜","오늘은 화요일이라고 말하세요.","","Today is Tuesday.",["Today is Friday.","Tomorrow is Friday.","It is January 1st."],"Tuesday는 화요일이에요.","Today is Tuesday."),
    X("요일·날짜","오늘은 수요일이라고 말하세요.","","Today is Wednesday.",["Today is Saturday.","Yesterday was Sunday.","Christmas is December 25th."],"Wednesday는 수요일이에요.","Today is Wednesday."),
    X("요일·날짜","오늘은 목요일이라고 말하세요.","","Today is Thursday.",["Today is Sunday.","My birthday is May 5th.","We have no school on Saturday."],"Thursday는 목요일이에요.","Today is Thursday."),
    X("요일·날짜","오늘은 금요일이라고 말하세요.","","Today is Friday.",["Tomorrow is Friday.","It is January 1st.","What day is it today?"],"Friday는 금요일이에요.","Today is Friday."),
    X("요일·날짜","오늘은 토요일이라고 말하세요.","","Today is Saturday.",["Yesterday was Sunday.","Christmas is December 25th.","Today is Monday."],"Saturday는 토요일이에요.","Today is Saturday."),
    X("요일·날짜","오늘은 일요일이라고 말하세요.","","Today is Sunday.",["My birthday is May 5th.","We have no school on Saturday.","Today is Tuesday."],"Sunday는 일요일이에요.","Today is Sunday."),
    X("요일·날짜","오늘이 목요일일 때 내일은 금요일이라고 말하세요.","","Tomorrow is Friday.",["It is January 1st.","What day is it today?","Today is Wednesday."],"tomorrow는 내일이에요.","Tomorrow is Friday."),
    X("요일·날짜","오늘이 월요일일 때 어제는 일요일이었다고 말하세요.","","Yesterday was Sunday.",["Christmas is December 25th.","Today is Monday.","Today is Thursday."],"yesterday는 어제예요.","Yesterday was Sunday."),
    X("요일·날짜","내 생일은 5월 5일이라고 말하세요.","","My birthday is May 5th.",["We have no school on Saturday.","Today is Tuesday.","Today is Friday."],"May는 5월이에요.","My birthday is May 5th."),
    X("요일·날짜","오늘 날짜가 1월 1일이라고 말하세요.","","It is January 1st.",["What day is it today?","Today is Wednesday.","Today is Saturday."],"January는 1월이에요.","It is January 1st."),
    X("요일·날짜","크리스마스는 12월 25일이라고 말하세요.","","Christmas is December 25th.",["Today is Monday.","Today is Thursday.","Today is Sunday."],"December는 12월이에요.","Christmas is December 25th."),
    X("요일·날짜","토요일에는 학교에 가지 않는다고 말하세요.","","We have no school on Saturday.",["Today is Tuesday.","Today is Friday.","Tomorrow is Friday."],"no school은 학교가 없어요.","We have no school on Saturday."),
    X("시간 묻기","A: ___ B: It is three o'clock. (지금 몇 시인지 묻기)","","What time is it?",["It is nine fifteen.","School starts at nine.","It is morning."],"time은 시간이에요.","What time is it?"),
    X("시간 묻기","지금 세 시 정각이라고 말하세요.","","It is three o'clock.",["It is twelve o'clock.","Lunch is at twelve thirty.","It is evening."],"three는 셋이에요.","It is three o'clock."),
    X("시간 묻기","지금 일곱 시 삼십 분이라고 말하세요.","","It is seven thirty.",["It is six forty-five.","The movie starts at two.","It is midnight."],"thirty는 삼십이에요.","It is seven thirty."),
    X("시간 묻기","지금 아홉 시 십오 분이라고 말하세요.","","It is nine fifteen.",["School starts at nine.","It is morning.","Hurry up, please."],"fifteen은 십오예요.","It is nine fifteen."),
    X("시간 묻기","지금 열두 시 정각이라고 말하세요.","","It is twelve o'clock.",["Lunch is at twelve thirty.","It is evening.","We are late."],"twelve는 열둘이에요.","It is twelve o'clock."),
    X("시간 묻기","지금 여섯 시 사십오 분이라고 말하세요.","","It is six forty-five.",["The movie starts at two.","It is midnight.","What time is it?"],"forty-five는 사십오예요.","It is six forty-five."),
    X("시간 묻기","학교는 아홉 시에 시작한다고 말하세요.","","School starts at nine.",["It is morning.","Hurry up, please.","It is three o'clock."],"start는 시작하다예요.","School starts at nine."),
    X("시간 묻기","점심시간은 열두 시 삼십 분이라고 말하세요.","","Lunch is at twelve thirty.",["It is evening.","We are late.","It is seven thirty."],"lunch는 점심이에요.","Lunch is at twelve thirty."),
    X("시간 묻기","영화는 두 시에 시작한다고 말하세요.","","The movie starts at two.",["It is midnight.","What time is it?","It is nine fifteen."],"movie는 영화예요.","The movie starts at two."),
    X("시간 묻기","지금은 아침이라고 말하세요.","","It is morning.",["Hurry up, please.","It is three o'clock.","It is twelve o'clock."],"morning은 아침이에요.","It is morning."),
    X("시간 묻기","지금은 저녁이라고 말하세요.","","It is evening.",["We are late.","It is seven thirty.","It is six forty-five."],"evening은 저녁이에요.","It is evening."),
    X("시간 묻기","지금은 자정이라고 말하세요.","","It is midnight.",["What time is it?","It is nine fifteen.","School starts at nine."],"midnight는 자정이에요.","It is midnight."),
    X("시간 묻기","늦을 것 같아 서둘러 달라고 부탁하세요.","","Hurry up, please.",["It is three o'clock.","It is twelve o'clock.","Lunch is at twelve thirty."],"hurry up은 서둘러요.","Hurry up, please."),
    X("시간 묻기","우리는 늦었다고 말하세요.","","We are late.",["It is seven thirty.","It is six forty-five.","The movie starts at two."],"late는 늦었어요.","We are late."),
    X("위치 묻기","화장실이 어디인지 물으세요.","","Where is the bathroom?",["It is under the chair.","Go straight.","It is over there."],"bathroom은 화장실이에요.","Where is the bathroom?"),
    X("위치 묻기","도서관이 어디인지 물으세요.","","Where is the library?",["It is in the box.","Turn left.","The park is near my house."],"library는 도서관이에요.","Where is the library?"),
    X("위치 묻기","책이 책상 위에 있다고 말하세요.","","It is on the desk.",["It is next to the school.","Turn right.","Where is my bag?"],"on은 위에예요.","It is on the desk."),
    X("위치 묻기","공이 의자 아래에 있다고 말하세요.","","It is under the chair.",["Go straight.","It is over there.","It is behind the door."],"under는 아래에예요.","It is under the chair."),
    X("위치 묻기","장난감이 상자 안에 있다고 말하세요.","","It is in the box.",["Turn left.","The park is near my house.","It is in front of the house."],"in은 안에예요.","It is in the box."),
    X("위치 묻기","공원이 학교 옆에 있다고 말하세요.","","It is next to the school.",["Turn right.","Where is my bag?","Where is the bathroom?"],"next to는 옆에예요.","It is next to the school."),
    X("위치 묻기","길을 안내하며 똑바로 가라고 말하세요.","","Go straight.",["It is over there.","It is behind the door.","Where is the library?"],"straight는 똑바로예요.","Go straight."),
    X("위치 묻기","길을 안내하며 왼쪽으로 돌라고 말하세요.","","Turn left.",["The park is near my house.","It is in front of the house.","It is on the desk."],"left는 왼쪽이에요.","Turn left."),
    X("위치 묻기","길을 안내하며 오른쪽으로 돌라고 말하세요.","","Turn right.",["Where is my bag?","Where is the bathroom?","It is under the chair."],"right는 오른쪽이에요.","Turn right."),
    X("위치 묻기","찾는 곳이 저쪽에 있다고 말하세요.","","It is over there.",["It is behind the door.","Where is the library?","It is in the box."],"over there는 저쪽이에요.","It is over there."),
    X("위치 묻기","공원이 우리 집 근처에 있다고 말하세요.","","The park is near my house.",["It is in front of the house.","It is on the desk.","It is next to the school."],"near는 근처예요.","The park is near my house."),
    X("위치 묻기","내 가방이 어디 있는지 물으세요.","","Where is my bag?",["Where is the bathroom?","It is under the chair.","Go straight."],"bag은 가방이에요.","Where is my bag?"),
    X("위치 묻기","우산이 문 뒤에 있다고 말하세요.","","It is behind the door.",["Where is the library?","It is in the box.","Turn left."],"behind는 뒤에예요.","It is behind the door."),
    X("위치 묻기","자전거가 집 앞에 있다고 말하세요.","","It is in front of the house.",["It is on the desk.","It is next to the school.","Turn right."],"in front of는 앞에예요.","It is in front of the house."),
    X("취미 말하기","나는 그림 그리기를 좋아한다고 말하세요.","","I like drawing.",["I like singing.","I like playing the piano.","My hobby is cooking."],"drawing은 그림 그리기예요.","I like drawing."),
    X("취미 말하기","나는 축구하기를 좋아한다고 말하세요.","","I like playing soccer.",["I like dancing.","I like riding a bike.","I play baseball on Sunday."],"soccer는 축구예요.","I like playing soccer."),
    X("취미 말하기","나는 책 읽기를 좋아한다고 말하세요.","","I like reading books.",["I like swimming.","My hobby is fishing.","I watch movies with my family."],"reading은 읽기예요.","I like reading books."),
    X("취미 말하기","나는 노래 부르기를 좋아한다고 말하세요.","","I like singing.",["I like playing the piano.","My hobby is cooking.","I like making robots."],"singing은 노래 부르기예요.","I like singing."),
    X("취미 말하기","나는 춤추기를 좋아한다고 말하세요.","","I like dancing.",["I like riding a bike.","I play baseball on Sunday.","I don't like running."],"dancing은 춤추기예요.","I like dancing."),
    X("취미 말하기","나는 수영하기를 좋아한다고 말하세요.","","I like swimming.",["My hobby is fishing.","I watch movies with my family.","I like drawing."],"swimming은 수영하기예요.","I like swimming."),
    X("취미 말하기","나는 피아노 치기를 좋아한다고 말하세요.","","I like playing the piano.",["My hobby is cooking.","I like making robots.","I like playing soccer."],"piano는 피아노예요.","I like playing the piano."),
    X("취미 말하기","나는 자전거 타기를 좋아한다고 말하세요.","","I like riding a bike.",["I play baseball on Sunday.","I don't like running.","I like reading books."],"bike는 자전거예요.","I like riding a bike."),
    X("취미 말하기","내 취미는 낚시라고 말하세요.","","My hobby is fishing.",["I watch movies with my family.","I like drawing.","I like singing."],"fishing은 낚시예요.","My hobby is fishing."),
    X("취미 말하기","내 취미는 요리라고 말하세요.","","My hobby is cooking.",["I like making robots.","I like playing soccer.","I like dancing."],"cooking은 요리예요.","My hobby is cooking."),
    X("취미 말하기","나는 일요일에 야구를 한다고 말하세요.","","I play baseball on Sunday.",["I don't like running.","I like reading books.","I like swimming."],"baseball은 야구예요.","I play baseball on Sunday."),
    X("취미 말하기","나는 가족과 영화를 본다고 말하세요.","","I watch movies with my family.",["I like drawing.","I like singing.","I like playing the piano."],"watch는 보다예요.","I watch movies with my family."),
    X("취미 말하기","나는 로봇 만들기를 좋아한다고 말하세요.","","I like making robots.",["I like playing soccer.","I like dancing.","I like riding a bike."],"robot은 로봇이에요.","I like making robots."),
    X("취미 말하기","나는 달리기를 좋아하지 않는다고 말하세요.","","I don't like running.",["I like reading books.","I like swimming.","My hobby is fishing."],"running은 달리기예요.","I don't like running."),
    X("할 수 있는 것","나는 수영할 수 있다고 말하세요.","","I can swim.",["I can sing well.","I can speak English.","Can you swim?"],"can은 할 수 있어요.","I can swim."),
    X("할 수 있는 것","나는 자전거를 탈 수 있다고 말하세요.","","I can ride a bike.",["I can run fast.","I can cook eggs.","Yes, I can."],"ride는 타다예요.","I can ride a bike."),
    X("할 수 있는 것","나는 피아노를 칠 수 있다고 말하세요.","","I can play the piano.",["I can jump high.","I cannot fly.","No, I cannot."],"play the piano는 피아노를 쳐요.","I can play the piano."),
    X("할 수 있는 것","나는 노래를 잘 부를 수 있다고 말하세요.","","I can sing well.",["I can speak English.","Can you swim?","I can draw a cat."],"well은 잘해요.","I can sing well."),
    X("할 수 있는 것","나는 빨리 달릴 수 있다고 말하세요.","","I can run fast.",["I can cook eggs.","Yes, I can.","I can count to one hundred."],"fast는 빠르게예요.","I can run fast."),
    X("할 수 있는 것","나는 높이 뛸 수 있다고 말하세요.","","I can jump high.",["I cannot fly.","No, I cannot.","I can swim."],"jump는 뛰다예요.","I can jump high."),
    X("할 수 있는 것","나는 영어로 말할 수 있다고 말하세요.","","I can speak English.",["Can you swim?","I can draw a cat.","I can ride a bike."],"speak는 말하다예요.","I can speak English."),
    X("할 수 있는 것","나는 달걀 요리를 할 수 있다고 말하세요.","","I can cook eggs.",["Yes, I can.","I can count to one hundred.","I can play the piano."],"egg는 달걀이에요.","I can cook eggs."),
    X("할 수 있는 것","나는 날 수 없다고 말하세요.","","I cannot fly.",["No, I cannot.","I can swim.","I can sing well."],"fly는 날다예요.","I cannot fly."),
    X("할 수 있는 것","상대방에게 수영할 수 있는지 물으세요.","","Can you swim?",["I can draw a cat.","I can ride a bike.","I can run fast."],"Can you는 할 수 있니예요.","Can you swim?"),
    X("할 수 있는 것","A: Can you play soccer? B: ___ (할 수 있다고 짧게 답하기)","","Yes, I can.",["I can count to one hundred.","I can play the piano.","I can jump high."],"Yes는 네예요.","Yes, I can."),
    X("할 수 있는 것","A: Can you fly? B: ___ (할 수 없다고 짧게 답하기)","","No, I cannot.",["I can swim.","I can sing well.","I can speak English."],"No는 아니요예요.","No, I cannot."),
    X("할 수 있는 것","나는 고양이를 그릴 수 있다고 말하세요.","","I can draw a cat.",["I can ride a bike.","I can run fast.","I can cook eggs."],"draw는 그리다예요.","I can draw a cat."),
    X("할 수 있는 것","나는 백까지 셀 수 있다고 말하세요.","","I can count to one hundred.",["I can play the piano.","I can jump high.","I cannot fly."],"count는 세다예요.","I can count to one hundred."),
    X("제안하기","축구하자고 제안하세요.","","Let's play soccer.",["Let's read a book.","How about pizza?","Why don't we watch a movie?"],"Let's는 하자예요.","Let's play soccer."),
    X("제안하기","공원에 가자고 제안하세요.","","Let's go to the park.",["Let's sing a song.","How about playing games?","That sounds good."],"park는 공원이에요.","Let's go to the park."),
    X("제안하기","함께 점심을 먹자고 제안하세요.","","Let's eat lunch together.",["Let's make a snowman.","Shall we go home?","Sorry, I can't."],"together는 함께예요.","Let's eat lunch together."),
    X("제안하기","책을 읽자고 제안하세요.","","Let's read a book.",["How about pizza?","Why don't we watch a movie?","Let's meet at three."],"read는 읽다예요.","Let's read a book."),
    X("제안하기","노래를 부르자고 제안하세요.","","Let's sing a song.",["How about playing games?","That sounds good.","Let's clean the classroom."],"song은 노래예요.","Let's sing a song."),
    X("제안하기","눈사람을 만들자고 제안하세요.","","Let's make a snowman.",["Shall we go home?","Sorry, I can't.","Let's play soccer."],"snowman은 눈사람이에요.","Let's make a snowman."),
    X("제안하기","피자는 어떠냐고 제안하세요.","","How about pizza?",["Why don't we watch a movie?","Let's meet at three.","Let's go to the park."],"How about은 어때예요.","How about pizza?"),
    X("제안하기","게임하는 건 어떠냐고 제안하세요.","","How about playing games?",["That sounds good.","Let's clean the classroom.","Let's eat lunch together."],"game은 게임이에요.","How about playing games?"),
    X("제안하기","집에 갈까 하고 제안하세요.","","Shall we go home?",["Sorry, I can't.","Let's play soccer.","Let's read a book."],"Shall we는 할까요예요.","Shall we go home?"),
    X("제안하기","영화 보는 게 어떠냐고 제안하세요.","","Why don't we watch a movie?",["Let's meet at three.","Let's go to the park.","Let's sing a song."],"movie는 영화예요.","Why don't we watch a movie?"),
    X("제안하기","제안을 듣고 좋은 생각이라고 동의하세요.","","That sounds good.",["Let's clean the classroom.","Let's eat lunch together.","Let's make a snowman."],"sounds good은 좋아요.","That sounds good."),
    X("제안하기","제안을 미안하지만 못 한다고 거절하세요.","","Sorry, I can't.",["Let's play soccer.","Let's read a book.","How about pizza?"],"sorry는 미안해요.","Sorry, I can't."),
    X("제안하기","세 시에 만나자고 제안하세요.","","Let's meet at three.",["Let's go to the park.","Let's sing a song.","How about playing games?"],"meet는 만나다예요.","Let's meet at three."),
    X("제안하기","교실을 청소하자고 제안하세요.","","Let's clean the classroom.",["Let's eat lunch together.","Let's make a snowman.","Shall we go home?"],"clean은 청소하다예요.","Let's clean the classroom."),
    X("하루 일과","나는 일곱 시에 일어난다고 말하세요.","","I get up at seven.",["I eat breakfast at eight.","I eat lunch with my friends.","I take a shower."],"get up은 일어나다예요.","I get up at seven."),
    X("하루 일과","나는 세수를 한다고 말하세요.","","I wash my face.",["I go to school at nine.","I play with my friends after school.","I eat dinner at six thirty."],"face는 얼굴이에요.","I wash my face."),
    X("하루 일과","나는 이를 닦는다고 말하세요.","","I brush my teeth.",["I study English at school.","I do my homework.","I read a book before bed."],"teeth는 이예요.","I brush my teeth."),
    X("하루 일과","나는 여덟 시에 아침을 먹는다고 말하세요.","","I eat breakfast at eight.",["I eat lunch with my friends.","I take a shower.","I go to bed at ten."],"breakfast는 아침 식사예요.","I eat breakfast at eight."),
    X("하루 일과","나는 아홉 시에 학교에 간다고 말하세요.","","I go to school at nine.",["I play with my friends after school.","I eat dinner at six thirty.","I watch TV in the evening."],"school은 학교예요.","I go to school at nine."),
    X("하루 일과","나는 학교에서 영어를 공부한다고 말하세요.","","I study English at school.",["I do my homework.","I read a book before bed.","I get up at seven."],"study는 공부하다예요.","I study English at school."),
    X("하루 일과","나는 친구들과 점심을 먹는다고 말하세요.","","I eat lunch with my friends.",["I take a shower.","I go to bed at ten.","I wash my face."],"friend는 친구예요.","I eat lunch with my friends."),
    X("하루 일과","나는 방과 후에 친구들과 논다고 말하세요.","","I play with my friends after school.",["I eat dinner at six thirty.","I watch TV in the evening.","I brush my teeth."],"after school은 방과 후예요.","I play with my friends after school."),
    X("하루 일과","나는 숙제를 한다고 말하세요.","","I do my homework.",["I read a book before bed.","I get up at seven.","I eat breakfast at eight."],"homework는 숙제예요.","I do my homework."),
    X("하루 일과","나는 샤워를 한다고 말하세요.","","I take a shower.",["I go to bed at ten.","I wash my face.","I go to school at nine."],"shower는 샤워예요.","I take a shower."),
    X("하루 일과","나는 여섯 시 삼십 분에 저녁을 먹는다고 말하세요.","","I eat dinner at six thirty.",["I watch TV in the evening.","I brush my teeth.","I study English at school."],"dinner는 저녁 식사예요.","I eat dinner at six thirty."),
    X("하루 일과","나는 자기 전에 책을 읽는다고 말하세요.","","I read a book before bed.",["I get up at seven.","I eat breakfast at eight.","I eat lunch with my friends."],"before bed는 자기 전이에요.","I read a book before bed."),
    X("하루 일과","나는 열 시에 잠자리에 든다고 말하세요.","","I go to bed at ten.",["I wash my face.","I go to school at nine.","I play with my friends after school."],"go to bed는 자러 가요.","I go to bed at ten."),
    X("하루 일과","나는 저녁에 텔레비전을 본다고 말하세요.","","I watch TV in the evening.",["I brush my teeth.","I study English at school.","I do my homework."],"evening은 저녁이에요.","I watch TV in the evening."),
    X("학교 과목","내가 가장 좋아하는 과목은 수학이라고 말하세요.","","My favorite subject is math.",["Art class is fun.","My Korean teacher is kind.","What is your favorite subject?"],"math는 수학이에요.","My favorite subject is math."),
    X("학교 과목","나는 영어 수업을 좋아한다고 말하세요.","","I like English class.",["Music class is on Friday.","History is interesting.","We draw pictures in art class."],"English는 영어예요.","I like English class."),
    X("학교 과목","우리는 오늘 과학을 배운다고 말하세요.","","We learn science today.",["We have PE today.","I study social studies.","We sing songs in music class."],"science는 과학이에요.","We learn science today."),
    X("학교 과목","미술 수업은 재미있다고 말하세요.","","Art class is fun.",["My Korean teacher is kind.","What is your favorite subject?","We run in PE class."],"art는 미술이에요.","Art class is fun."),
    X("학교 과목","음악 수업은 금요일에 있다고 말하세요.","","Music class is on Friday.",["History is interesting.","We draw pictures in art class.","I solve math problems."],"music은 음악이에요.","Music class is on Friday."),
    X("학교 과목","오늘 체육 수업이 있다고 말하세요.","","We have PE today.",["I study social studies.","We sing songs in music class.","My favorite subject is math."],"PE는 체육이에요.","We have PE today."),
    X("학교 과목","국어 선생님은 친절하다고 말하세요.","","My Korean teacher is kind.",["What is your favorite subject?","We run in PE class.","I like English class."],"kind는 친절해요.","My Korean teacher is kind."),
    X("학교 과목","역사는 흥미롭다고 말하세요.","","History is interesting.",["We draw pictures in art class.","I solve math problems.","We learn science today."],"history는 역사예요.","History is interesting."),
    X("학교 과목","나는 사회 과목을 공부한다고 말하세요.","","I study social studies.",["We sing songs in music class.","My favorite subject is math.","Art class is fun."],"social studies는 사회예요.","I study social studies."),
    X("학교 과목","상대방이 가장 좋아하는 과목이 무엇인지 물으세요.","","What is your favorite subject?",["We run in PE class.","I like English class.","Music class is on Friday."],"favorite은 가장 좋아하는이에요.","What is your favorite subject?"),
    X("학교 과목","우리는 미술 시간에 그림을 그린다고 말하세요.","","We draw pictures in art class.",["I solve math problems.","We learn science today.","We have PE today."],"picture는 그림이에요.","We draw pictures in art class."),
    X("학교 과목","우리는 음악 시간에 노래를 부른다고 말하세요.","","We sing songs in music class.",["My favorite subject is math.","Art class is fun.","My Korean teacher is kind."],"song은 노래예요.","We sing songs in music class."),
    X("학교 과목","우리는 체육 시간에 달린다고 말하세요.","","We run in PE class.",["I like English class.","Music class is on Friday.","History is interesting."],"run은 달리다예요.","We run in PE class."),
    X("학교 과목","나는 수학 문제를 푼다고 말하세요.","","I solve math problems.",["We learn science today.","We have PE today.","I study social studies."],"solve는 풀다예요.","I solve math problems."),
    X("물건 사기 기초","물건의 가격이 얼마인지 물으세요.","","How much is it?",["Can I buy this toy?","This is too expensive.","Here is the money."],"How much는 얼마예요.","How much is it?"),
    X("물건 사기 기초","가격이 오 달러라고 말하세요.","","It is five dollars.",["I want this red bag.","That is cheap.","Keep the change."],"five는 다섯이에요.","It is five dollars."),
    X("물건 사기 기초","가격이 십 달러라고 말하세요.","","It is ten dollars.",["Do you have a blue pen?","I will take it.","Can I try this on?"],"ten은 열이에요.","It is ten dollars."),
    X("물건 사기 기초","이 장난감을 사도 되는지 물으세요.","","Can I buy this toy?",["This is too expensive.","Here is the money.","I need new shoes."],"buy는 사다예요.","Can I buy this toy?"),
    X("물건 사기 기초","이 빨간 가방을 원한다고 말하세요.","","I want this red bag.",["That is cheap.","Keep the change.","Thank you, goodbye."],"red는 빨간색이에요.","I want this red bag."),
    X("물건 사기 기초","파란 펜이 있는지 물으세요.","","Do you have a blue pen?",["I will take it.","Can I try this on?","How much is it?"],"blue는 파란색이에요.","Do you have a blue pen?"),
    X("물건 사기 기초","이 물건이 너무 비싸다고 말하세요.","","This is too expensive.",["Here is the money.","I need new shoes.","It is five dollars."],"expensive는 비싸요.","This is too expensive."),
    X("물건 사기 기초","저 물건은 싸다고 말하세요.","","That is cheap.",["Keep the change.","Thank you, goodbye.","It is ten dollars."],"cheap은 싸요.","That is cheap."),
    X("물건 사기 기초","이것으로 사겠다고 말하세요.","","I will take it.",["Can I try this on?","How much is it?","Can I buy this toy?"],"take it은 이것으로 해요.","I will take it."),
    X("물건 사기 기초","돈을 건네며 여기 돈이 있다고 말하세요.","","Here is the money.",["I need new shoes.","It is five dollars.","I want this red bag."],"money는 돈이에요.","Here is the money."),
    X("물건 사기 기초","거스름돈은 가지라고 말하세요.","","Keep the change.",["Thank you, goodbye.","It is ten dollars.","Do you have a blue pen?"],"change는 거스름돈이에요.","Keep the change."),
    X("물건 사기 기초","옷을 입어 봐도 되는지 물으세요.","","Can I try this on?",["How much is it?","Can I buy this toy?","This is too expensive."],"try on은 입어 보다예요.","Can I try this on?"),
    X("물건 사기 기초","새 신발이 필요하다고 말하세요.","","I need new shoes.",["It is five dollars.","I want this red bag.","That is cheap."],"shoes는 신발이에요.","I need new shoes."),
    X("물건 사기 기초","가게를 나가며 감사 인사와 작별 인사를 함께 하세요.","","Thank you, goodbye.",["It is ten dollars.","Do you have a blue pen?","I will take it."],"goodbye는 작별 인사예요.","Thank you, goodbye.")
  ]},
{ id:"advanced", name:"고급", color:"#e5488c",
  topics:"식당·길 묻기·여행 같은 실생활 회화",
  example:"Go straight and turn left.",
  guide:"지난 일과 계획, 비교와 의견까지 말할 수 있어요. 식당, 가게, 병원, 공항 같은 실제 상황에서 쓰는 회화예요.",
  items:[
    X("지난 일 말하기","어제 공원에서 축구를 했다고 말할 때","","I played soccer in the park yesterday.",["I went to bed at ten last night.","I visited my grandmother last weekend.","I got a new bike for my birthday last week."],"played와 yesterday를 써요.","I played soccer in the park yesterday."),
    X("지난 일 말하기","A: What did you do last Sunday? B: ___ (도서관에서 책을 읽었다)","","I read a book at the library.",["Yes, it was really fun.","I went to the market.","It was great because I swam in the sea."],"read는 과거에도 read로 써요.","I read a book at the library."),
    X("지난 일 말하기","지난여름에 제주도에 갔다고 말할 때","","I went to Jeju Island last summer.",["I ate pizza with my friend for lunch yesterday.","I missed the bus this morning.","I finished all my homework yesterday."],"go의 과거형은 went예요.","I went to Jeju Island last summer."),
    X("지난 일 말하기","어젯밤 10시에 잤다고 말할 때","","I went to bed at ten last night.",["I visited my grandmother last weekend.","I got a new bike for my birthday last week.","I got up at six thirty."],"잠자리에 들다는 go to bed예요.","I went to bed at ten last night."),
    X("지난 일 말하기","A: Did you enjoy the movie? B: ___ (네, 정말 재미있었다)","","Yes, it was really fun.",["I went to the market.","It was great because I swam in the sea.","I stayed at home yesterday because it rained."],"영화가 재미있었다고 답해요.","Yes, it was really fun."),
    X("지난 일 말하기","어제 점심에 친구와 피자를 먹었다고 말할 때","","I ate pizza with my friend for lunch yesterday.",["I missed the bus this morning.","I finished all my homework yesterday.","I played soccer in the park yesterday."],"eat의 과거형은 ate예요.","I ate pizza with my friend for lunch yesterday."),
    X("지난 일 말하기","지난 주말에 할머니 댁을 방문했다고 말할 때","","I visited my grandmother last weekend.",["I got a new bike for my birthday last week.","I got up at six thirty.","I read a book at the library."],"visited와 last weekend를 써요.","I visited my grandmother last weekend."),
    X("지난 일 말하기","A: Where did you go yesterday? B: ___ (시장에 갔다)","","I went to the market.",["It was great because I swam in the sea.","I stayed at home yesterday because it rained.","I went to Jeju Island last summer."],"went to 뒤에 장소를 넣어요.","I went to the market."),
    X("지난 일 말하기","오늘 아침에 버스를 놓쳤다고 말할 때","","I missed the bus this morning.",["I finished all my homework yesterday.","I played soccer in the park yesterday.","I went to bed at ten last night."],"놓치다는 miss예요.","I missed the bus this morning."),
    X("지난 일 말하기","지난주 생일에 새 자전거를 받았다고 말할 때","","I got a new bike for my birthday last week.",["I got up at six thirty.","I read a book at the library.","Yes, it was really fun."],"get의 과거형은 got이에요.","I got a new bike for my birthday last week."),
    X("지난 일 말하기","A: How was your trip? B: ___ (멋졌고, 바다에서 수영했다)","","It was great because I swam in the sea.",["I stayed at home yesterday because it rained.","I went to Jeju Island last summer.","I ate pizza with my friend for lunch yesterday."],"swim의 과거형은 swam이에요.","It was great because I swam in the sea."),
    X("지난 일 말하기","어제 숙제를 다 했다고 말할 때","","I finished all my homework yesterday.",["I played soccer in the park yesterday.","I went to bed at ten last night.","I visited my grandmother last weekend."],"다 끝내다는 finish예요.","I finished all my homework yesterday."),
    X("지난 일 말하기","A: When did you get up this morning? B: ___ (6시 30분에 일어났다)","","I got up at six thirty.",["I read a book at the library.","Yes, it was really fun.","I went to the market."],"get up의 과거형은 got up이에요.","I got up at six thirty."),
    X("지난 일 말하기","어제 비가 와서 집에 있었다고 말할 때","","I stayed at home yesterday because it rained.",["I went to Jeju Island last summer.","I ate pizza with my friend for lunch yesterday.","I missed the bus this morning."],"집에 머물다는 stay at home이에요.","I stayed at home yesterday because it rained."),
    X("계획 말하기","내일 친구들과 영화를 볼 예정이라고 말할 때","","I am going to watch a movie with my friends tomorrow.",["I am going to learn how to swim this vacation.","I will go to a new school next year.","If it rains tomorrow, I will play games at home."],"be going to로 계획을 말해요.","I am going to watch a movie with my friends tomorrow."),
    X("계획 말하기","A: What are you going to do this weekend? B: ___ (가족과 등산을 갈 예정이다)","","I am going to go hiking with my family.",["No, I have a piano lesson.","Let's meet in front of the school at three.","I am going to visit my cousin."],"등산 가다는 go hiking이에요.","I am going to go hiking with my family."),
    X("계획 말하기","다음 주 시험을 위해 열심히 공부할 거라고 말할 때","","I will study hard for the test next week.",["I will go to bed early tonight.","I am going to clean my room this weekend.","I am going to travel to Busan next month."],"will 뒤에 동사를 써요.","I will study hard for the test next week."),
    X("계획 말하기","이번 방학에 수영을 배울 계획이라고 말할 때","","I am going to learn how to swim this vacation.",["I will go to a new school next year.","If it rains tomorrow, I will play games at home.","After I finish my homework, I will ride my bike."],"수영하는 법은 how to swim이에요.","I am going to learn how to swim this vacation."),
    X("계획 말하기","A: Are you free tomorrow afternoon? B: ___ (아니, 피아노 수업이 있다)","","No, I have a piano lesson.",["Let's meet in front of the school at three.","I am going to visit my cousin.","Of course, I will help you."],"수업이 있다는 have a lesson이에요.","No, I have a piano lesson."),
    X("계획 말하기","오늘 저녁에 일찍 잘 거라고 말할 때","","I will go to bed early tonight.",["I am going to clean my room this weekend.","I am going to travel to Busan next month.","I am going to watch a movie with my friends tomorrow."],"일찍은 early예요.","I will go to bed early tonight."),
    X("계획 말하기","내년에 새 학교에 갈 거라고 말할 때","","I will go to a new school next year.",["If it rains tomorrow, I will play games at home.","After I finish my homework, I will ride my bike.","I am going to go hiking with my family."],"내년은 next year예요.","I will go to a new school next year."),
    X("계획 말하기","A: What time will we meet? B: ___ (학교 앞에서 3시에 만나자)","","Let's meet in front of the school at three.",["I am going to visit my cousin.","Of course, I will help you.","I will study hard for the test next week."],"Let's로 제안해요.","Let's meet in front of the school at three."),
    X("계획 말하기","주말에 내 방을 청소할 거라고 말할 때","","I am going to clean my room this weekend.",["I am going to travel to Busan next month.","I am going to watch a movie with my friends tomorrow.","I am going to learn how to swim this vacation."],"청소하다는 clean이에요.","I am going to clean my room this weekend."),
    X("계획 말하기","내일 비가 오면 집에서 게임을 할 거라고 말할 때","","If it rains tomorrow, I will play games at home.",["After I finish my homework, I will ride my bike.","I am going to go hiking with my family.","No, I have a piano lesson."],"If로 조건을 말해요.","If it rains tomorrow, I will play games at home."),
    X("계획 말하기","A: Do you have any plans for Saturday? B: ___ (사촌을 방문할 예정이다)","","I am going to visit my cousin.",["Of course, I will help you.","I will study hard for the test next week.","I will go to bed early tonight."],"사촌은 cousin이에요.","I am going to visit my cousin."),
    X("계획 말하기","다음 달에 부산으로 여행을 갈 예정이라고 말할 때","","I am going to travel to Busan next month.",["I am going to watch a movie with my friends tomorrow.","I am going to learn how to swim this vacation.","I will go to a new school next year."],"다음 달은 next month예요.","I am going to travel to Busan next month."),
    X("계획 말하기","숙제를 끝낸 뒤에 자전거를 탈 거라고 말할 때","","After I finish my homework, I will ride my bike.",["I am going to go hiking with my family.","No, I have a piano lesson.","Let's meet in front of the school at three."],"After는 ~한 뒤에예요.","After I finish my homework, I will ride my bike."),
    X("계획 말하기","A: Will you help me tomorrow? B: ___ (물론, 도와줄게)","","Of course, I will help you.",["I will study hard for the test next week.","I will go to bed early tonight.","I am going to clean my room this weekend."],"물론은 Of course예요.","Of course, I will help you."),
    X("비교해서 말하기","코끼리가 말보다 크다고 말할 때","","An elephant is bigger than a horse.",["Today is colder than yesterday.","I think math is more difficult than English.","Seoul is bigger than Busan."],"비교할 때는 than을 써요.","An elephant is bigger than a horse."),
    X("비교해서 말하기","A: Which is faster, a bus or a train? B: ___ (기차가 버스보다 빠르다)","","A train is faster than a bus.",["Jisu is taller than Minho.","I like summer better than winter.","No, this bag is more expensive."],"빠르다는 fast, 비교형은 faster예요.","A train is faster than a bus."),
    X("비교해서 말하기","이 책이 저 책보다 재미있다고 말할 때","","This book is more interesting than that book.",["Apples are cheaper than bananas at this store.","My bag is heavier than yours.","A dog runs faster than a cat."],"긴 형용사는 more를 붙여요.","This book is more interesting than that book."),
    X("비교해서 말하기","오늘이 어제보다 춥다고 말할 때","","Today is colder than yesterday.",["I think math is more difficult than English.","Seoul is bigger than Busan.","This room is brighter than that room."],"춥다는 cold, 비교형은 colder예요.","Today is colder than yesterday."),
    X("비교해서 말하기","A: Who is taller, Minho or Jisu? B: ___ (지수가 민호보다 크다)","","Jisu is taller than Minho.",["I like summer better than winter.","No, this bag is more expensive.","That blue building is the tallest in this city."],"키가 크다는 tall이에요.","Jisu is taller than Minho."),
    X("비교해서 말하기","이 가게에서는 사과가 바나나보다 싸다고 말할 때","","Apples are cheaper than bananas at this store.",["My bag is heavier than yours.","A dog runs faster than a cat.","An elephant is bigger than a horse."],"싸다는 cheap, 비교형은 cheaper예요.","Apples are cheaper than bananas at this store."),
    X("비교해서 말하기","수학이 영어보다 어렵다고 생각한다고 말할 때","","I think math is more difficult than English.",["Seoul is bigger than Busan.","This room is brighter than that room.","A train is faster than a bus."],"어렵다는 difficult예요.","I think math is more difficult than English."),
    X("비교해서 말하기","A: Which do you like better, summer or winter? B: ___ (겨울보다 여름을 더 좋아한다)","","I like summer better than winter.",["No, this bag is more expensive.","That blue building is the tallest in this city.","This book is more interesting than that book."],"더 좋아한다는 like better예요.","I like summer better than winter."),
    X("비교해서 말하기","내 가방이 네 가방보다 무겁다고 말할 때","","My bag is heavier than yours.",["A dog runs faster than a cat.","An elephant is bigger than a horse.","Today is colder than yesterday."],"무겁다는 heavy, 비교형은 heavier예요.","My bag is heavier than yours."),
    X("비교해서 말하기","서울이 부산보다 크다고 말할 때","","Seoul is bigger than Busan.",["This room is brighter than that room.","A train is faster than a bus.","Jisu is taller than Minho."],"크다는 big, 비교형은 bigger예요.","Seoul is bigger than Busan."),
    X("비교해서 말하기","A: Is this bag cheaper than that one? B: ___ (아니, 이 가방이 더 비싸다)","","No, this bag is more expensive.",["That blue building is the tallest in this city.","This book is more interesting than that book.","Apples are cheaper than bananas at this store."],"비싸다는 expensive예요.","No, this bag is more expensive."),
    X("비교해서 말하기","개가 고양이보다 빨리 달린다고 말할 때","","A dog runs faster than a cat.",["An elephant is bigger than a horse.","Today is colder than yesterday.","I think math is more difficult than English."],"빨리 달리다는 run fast예요.","A dog runs faster than a cat."),
    X("비교해서 말하기","이 방이 저 방보다 밝다고 말할 때","","This room is brighter than that room.",["A train is faster than a bus.","Jisu is taller than Minho.","I like summer better than winter."],"밝다는 bright예요.","This room is brighter than that room."),
    X("비교해서 말하기","A: Which is the tallest building in this city? B: ___ (저 파란 건물이 가장 높다)","","That blue building is the tallest in this city.",["This book is more interesting than that book.","Apples are cheaper than bananas at this store.","My bag is heavier than yours."],"가장 높다는 the tallest예요.","That blue building is the tallest in this city."),
    X("길 묻기","은행이 어디에 있는지 정중하게 물을 때","","Excuse me, where is the bank?",["Yes, there is one behind the school.","Is it far from here to the bus stop?","Sure, follow me."],"Excuse me로 말을 시작해요.","Excuse me, where is the bank?"),
    X("길 묻기","A: Excuse me, how can I get to the station? B: ___ (곧장 가서 왼쪽으로 도세요)","","Go straight and turn left.",["Excuse me, where is the restroom?","It takes about ten minutes.","The pharmacy is on the corner."],"곧장은 go straight예요.","Go straight and turn left."),
    X("길 묻기","우체국이 도서관 옆에 있다고 알려줄 때","","The post office is next to the library.",["It is across the bridge on your right.","Turn right at the second street.","No, take bus number twelve."],"옆에는 next to예요.","The post office is next to the library."),
    X("길 묻기","A: Is there a park near here? B: ___ (네, 학교 뒤에 하나 있어요)","","Yes, there is one behind the school.",["Is it far from here to the bus stop?","Sure, follow me.","Cross the street at the crosswalk."],"뒤에는 behind예요.","Yes, there is one behind the school."),
    X("길 묻기","화장실이 어디에 있는지 물을 때","","Excuse me, where is the restroom?",["It takes about ten minutes.","The pharmacy is on the corner.","You can buy one at the ticket office over there."],"화장실은 restroom이에요.","Excuse me, where is the restroom?"),
    X("길 묻기","A: Where is the museum? B: ___ (다리를 건너 오른쪽에 있어요)","","It is across the bridge on your right.",["Turn right at the second street.","No, take bus number twelve.","Excuse me, where is the bank?"],"건너편은 across예요.","It is across the bridge on your right."),
    X("길 묻기","버스 정류장까지 먼지 물을 때","","Is it far from here to the bus stop?",["Sure, follow me.","Cross the street at the crosswalk.","Go straight and turn left."],"먼지는 Is it far로 물어요.","Is it far from here to the bus stop?"),
    X("길 묻기","A: How long does it take to walk to the market? B: ___ (약 10분 걸려요)","","It takes about ten minutes.",["The pharmacy is on the corner.","You can buy one at the ticket office over there.","The post office is next to the library."],"시간이 걸리다는 take예요.","It takes about ten minutes."),
    X("길 묻기","오른쪽 두 번째 길에서 돌라고 알려줄 때","","Turn right at the second street.",["No, take bus number twelve.","Excuse me, where is the bank?","Yes, there is one behind the school."],"두 번째는 second예요.","Turn right at the second street."),
    X("길 묻기","A: Can you show me the way to City Hall? B: ___ (물론이죠, 저를 따라오세요)","","Sure, follow me.",["Cross the street at the crosswalk.","Go straight and turn left.","Excuse me, where is the restroom?"],"따라오세요는 follow me예요.","Sure, follow me."),
    X("길 묻기","약국이 모퉁이에 있다고 알려줄 때","","The pharmacy is on the corner.",["You can buy one at the ticket office over there.","The post office is next to the library.","It is across the bridge on your right."],"모퉁이는 corner예요.","The pharmacy is on the corner."),
    X("길 묻기","A: Excuse me, is this the right bus to the zoo? B: ___ (아니요, 12번 버스를 타세요)","","No, take bus number twelve.",["Excuse me, where is the bank?","Yes, there is one behind the school.","Is it far from here to the bus stop?"],"버스를 타다는 take a bus예요.","No, take bus number twelve."),
    X("길 묻기","횡단보도를 건너라고 알려줄 때","","Cross the street at the crosswalk.",["Go straight and turn left.","Excuse me, where is the restroom?","It takes about ten minutes."],"횡단보도는 crosswalk예요.","Cross the street at the crosswalk."),
    X("길 묻기","A: Where can I buy a ticket? B: ___ (저기 매표소에서 살 수 있어요)","","You can buy one at the ticket office over there.",["The post office is next to the library.","It is across the bridge on your right.","Turn right at the second street."],"매표소는 ticket office예요.","You can buy one at the ticket office over there."),
    X("식당에서","메뉴판을 달라고 말할 때","","Can I have a menu, please?",["Orange juice, please.","Can I have the bill, please?","Just a moment, I am still choosing."],"Can I have로 달라고 해요.","Can I have a menu, please?"),
    X("식당에서","A: What would you like to order? B: ___ (치킨 샌드위치 하나 주세요)","","I would like a chicken sandwich, please.",["Is this food spicy?","For here, please.","Can you make it without meat?"],"I would like로 주문해요.","I would like a chicken sandwich, please."),
    X("식당에서","물 한 잔을 더 달라고 말할 때","","Can I have another glass of water, please?",["It is delicious, but a little salty.","Do you have a table for two?","Yes, ice cream, please."],"한 잔 더는 another glass예요.","Can I have another glass of water, please?"),
    X("식당에서","A: Would you like something to drink? B: ___ (오렌지 주스 주세요)","","Orange juice, please.",["Can I have the bill, please?","Just a moment, I am still choosing.","Can I have another fork, please?"],"음료 이름을 말하고 please를 붙여요.","Orange juice, please."),
    X("식당에서","이 음식이 매운지 물을 때","","Is this food spicy?",["For here, please.","Can you make it without meat?","Yes, of course."],"맵다는 spicy예요.","Is this food spicy?"),
    X("식당에서","A: How is the soup? B: ___ (맛있지만 조금 짜요)","","It is delicious, but a little salty.",["Do you have a table for two?","Yes, ice cream, please.","Can I have a menu, please?"],"짜다는 salty예요.","It is delicious, but a little salty."),
    X("식당에서","계산서를 달라고 말할 때","","Can I have the bill, please?",["Just a moment, I am still choosing.","Can I have another fork, please?","I would like a chicken sandwich, please."],"계산서는 bill이에요.","Can I have the bill, please?"),
    X("식당에서","A: For here or to go? B: ___ (여기서 먹을게요)","","For here, please.",["Can you make it without meat?","Yes, of course.","Can I have another glass of water, please?"],"여기서 먹는다는 for here예요.","For here, please."),
    X("식당에서","두 명 자리가 있는지 물을 때","","Do you have a table for two?",["Yes, ice cream, please.","Can I have a menu, please?","Orange juice, please."],"두 명 자리는 a table for two예요.","Do you have a table for two?"),
    X("식당에서","A: Are you ready to order? B: ___ (잠시만요, 아직 고르고 있어요)","","Just a moment, I am still choosing.",["Can I have another fork, please?","I would like a chicken sandwich, please.","Is this food spicy?"],"잠시만요는 Just a moment예요.","Just a moment, I am still choosing."),
    X("식당에서","고기 없이 만들 수 있는지 물을 때","","Can you make it without meat?",["Yes, of course.","Can I have another glass of water, please?","It is delicious, but a little salty."],"없이 만드는 것은 without이에요.","Can you make it without meat?"),
    X("식당에서","A: Would you like dessert? B: ___ (네, 아이스크림 주세요)","","Yes, ice cream, please.",["Can I have a menu, please?","Orange juice, please.","Can I have the bill, please?"],"후식은 dessert예요.","Yes, ice cream, please."),
    X("식당에서","포크 하나를 더 달라고 말할 때","","Can I have another fork, please?",["I would like a chicken sandwich, please.","Is this food spicy?","For here, please."],"하나 더는 another예요.","Can I have another fork, please?"),
    X("식당에서","A: Can I pay by card? B: ___ (네, 물론입니다)","","Yes, of course.",["Can I have another glass of water, please?","It is delicious, but a little salty.","Do you have a table for two?"],"카드로 내다는 pay by card예요.","Yes, of course."),
    X("가게에서","이 모자가 얼마인지 물을 때","","How much is this hat?",["I wear a medium.","I will take the blue one, please.","Here are twenty dollars."],"가격은 How much로 물어요.","How much is this hat?"),
    X("가게에서","A: Can I help you? B: ___ (그냥 둘러보고 있어요)","","I am just looking around.",["Can I try this on?","Sorry, we only have it in blue.","Please wrap it as a gift."],"둘러본다는 look around예요.","I am just looking around."),
    X("가게에서","더 작은 사이즈가 있는지 물을 때","","Do you have a smaller size?",["It looks great on you, and the color is pretty.","It is too expensive. Can you give me a discount?","No, thank you. I will put it in my bag."],"더 작은은 smaller예요.","Do you have a smaller size?"),
    X("가게에서","A: What size do you wear? B: ___ (미디엄을 입어요)","","I wear a medium.",["I will take the blue one, please.","Here are twenty dollars.","Can I have a receipt, please?"],"사이즈를 말할 때 wear를 써요.","I wear a medium."),
    X("가게에서","이 옷을 입어봐도 되는지 물을 때","","Can I try this on?",["Sorry, we only have it in blue.","Please wrap it as a gift.","Yes, you can if you have the receipt."],"입어본다는 try on이에요.","Can I try this on?"),
    X("가게에서","A: How does it look on me? B: ___ (잘 어울리고 색이 예뻐요)","","It looks great on you, and the color is pretty.",["It is too expensive. Can you give me a discount?","No, thank you. I will put it in my bag.","How much is this hat?"],"어울린다는 look great on you예요.","It looks great on you, and the color is pretty."),
    X("가게에서","파란색으로 달라고 말할 때","","I will take the blue one, please.",["Here are twenty dollars.","Can I have a receipt, please?","I am just looking around."],"이걸로 하겠다는 I will take예요.","I will take the blue one, please."),
    X("가게에서","A: Do you have this shirt in red? B: ___ (죄송해요, 파란색만 있어요)","","Sorry, we only have it in blue.",["Please wrap it as a gift.","Yes, you can if you have the receipt.","Do you have a smaller size?"],"색상은 in blue처럼 말해요.","Sorry, we only have it in blue."),
    X("가게에서","너무 비싸서 할인해 줄 수 있는지 물을 때","","It is too expensive. Can you give me a discount?",["No, thank you. I will put it in my bag.","How much is this hat?","I wear a medium."],"할인은 discount예요.","It is too expensive. Can you give me a discount?"),
    X("가게에서","A: That will be twenty dollars. B: ___ (여기 20달러 있어요)","","Here are twenty dollars.",["Can I have a receipt, please?","I am just looking around.","Can I try this on?"],"여기 있다는 Here are예요.","Here are twenty dollars."),
    X("가게에서","선물 포장을 해 달라고 말할 때","","Please wrap it as a gift.",["Yes, you can if you have the receipt.","Do you have a smaller size?","It looks great on you, and the color is pretty."],"포장하다는 wrap이에요.","Please wrap it as a gift."),
    X("가게에서","A: Would you like a bag? B: ___ (아니요, 괜찮아요. 제 가방에 넣을게요)","","No, thank you. I will put it in my bag.",["How much is this hat?","I wear a medium.","I will take the blue one, please."],"넣는다는 put in이에요.","No, thank you. I will put it in my bag."),
    X("가게에서","영수증을 달라고 말할 때","","Can I have a receipt, please?",["I am just looking around.","Can I try this on?","Sorry, we only have it in blue."],"영수증은 receipt예요.","Can I have a receipt, please?"),
    X("가게에서","A: Can I return this jacket? B: ___ (네, 영수증이 있으면 가능합니다)","","Yes, you can if you have the receipt.",["Do you have a smaller size?","It looks great on you, and the color is pretty.","It is too expensive. Can you give me a discount?"],"반품하다는 return이에요.","Yes, you can if you have the receipt."),
    X("전화·약속","전화로 지수와 통화할 수 있는지 물을 때","","Hello, can I speak to Jisu?",["Sorry, he is in a meeting now.","Can we move our meeting to Saturday?","It starts at ten in the morning."],"통화하겠다는 speak to예요.","Hello, can I speak to Jisu?"),
    X("전화·약속","A: Hello, this is Minho. B: ___ (안녕, 민호야. 나 지수야)","","Hi, Minho. This is Jisu.",["I will call you back later.","That is okay. Let us meet next time.","Please text me when you arrive."],"전화에서는 This is로 소개해요.","Hi, Minho. This is Jisu."),
    X("전화·약속","전화 상대에게 잠시 기다려 달라고 말할 때","","Please hold on a moment.",["How about four tomorrow afternoon?","Can you give me your phone number?","Yes, let us meet at the main gate at two."],"기다려 달라는 hold on이에요.","Please hold on a moment."),
    X("전화·약속","A: Can I speak to Mr. Kim? B: ___ (죄송해요, 지금 회의 중이에요)","","Sorry, he is in a meeting now.",["Can we move our meeting to Saturday?","It starts at ten in the morning.","Sorry, you have the wrong number."],"회의 중은 in a meeting이에요.","Sorry, he is in a meeting now."),
    X("전화·약속","나중에 다시 전화하겠다고 말할 때","","I will call you back later.",["That is okay. Let us meet next time.","Please text me when you arrive.","Okay, I will call you at five."],"다시 전화하다는 call back이에요.","I will call you back later."),
    X("전화·약속","A: When can we meet? B: ___ (내일 오후 4시에 어때요?)","","How about four tomorrow afternoon?",["Can you give me your phone number?","Yes, let us meet at the main gate at two.","Hello, can I speak to Jisu?"],"How about으로 제안해요.","How about four tomorrow afternoon?"),
    X("전화·약속","약속을 토요일로 바꿀 수 있는지 물을 때","","Can we move our meeting to Saturday?",["It starts at ten in the morning.","Sorry, you have the wrong number.","Hi, Minho. This is Jisu."],"약속을 옮기다는 move예요.","Can we move our meeting to Saturday?"),
    X("전화·약속","A: I am sorry, I cannot come today. B: ___ (괜찮아, 다음에 만나자)","","That is okay. Let us meet next time.",["Please text me when you arrive.","Okay, I will call you at five.","Please hold on a moment."],"다음에는 next time이에요.","That is okay. Let us meet next time."),
    X("전화·약속","친구에게 전화번호를 알려 달라고 말할 때","","Can you give me your phone number?",["Yes, let us meet at the main gate at two.","Hello, can I speak to Jisu?","Sorry, he is in a meeting now."],"전화번호는 phone number예요.","Can you give me your phone number?"),
    X("전화·약속","A: What time is our meeting? B: ___ (오전 10시에 시작해요)","","It starts at ten in the morning.",["Sorry, you have the wrong number.","Hi, Minho. This is Jisu.","I will call you back later."],"시작하다는 start예요.","It starts at ten in the morning."),
    X("전화·약속","도착하면 문자를 보내 달라고 말할 때","","Please text me when you arrive.",["Okay, I will call you at five.","Please hold on a moment.","How about four tomorrow afternoon?"],"문자 보내다는 text예요.","Please text me when you arrive."),
    X("전화·약속","A: Are we still meeting at the park? B: ___ (응, 2시에 정문에서 보자)","","Yes, let us meet at the main gate at two.",["Hello, can I speak to Jisu?","Sorry, he is in a meeting now.","Can we move our meeting to Saturday?"],"정문은 main gate예요.","Yes, let us meet at the main gate at two."),
    X("전화·약속","전화를 잘못 거셨다고 말할 때","","Sorry, you have the wrong number.",["Hi, Minho. This is Jisu.","I will call you back later.","That is okay. Let us meet next time."],"잘못 건 번호는 wrong number예요.","Sorry, you have the wrong number."),
    X("전화·약속","A: Please call me back after school. B: ___ (알겠어요, 5시에 전화할게요)","","Okay, I will call you at five.",["Please hold on a moment.","How about four tomorrow afternoon?","Can you give me your phone number?"],"몇 시에 전화할지 말해요.","Okay, I will call you at five."),
    X("아플 때·병원","머리가 아프다고 말할 때","","I have a headache.",["I have had a cough for two days.","I hurt my leg.","My shoulder hurts here."],"두통은 headache예요.","I have a headache."),
    X("아플 때·병원","A: What is wrong? B: ___ (배가 아파요)","","I have a stomachache.",["I have a toothache, so I need to see a dentist.","Okay, I will take it after meals.","Drink lots of water and get some rest."],"복통은 stomachache예요.","I have a stomachache."),
    X("아플 때·병원","열이 있다고 말할 때","","I have a fever.",["Yes, it is thirty-eight degrees.","I cannot go to school today because I am sick.","Yes, I feel much better now."],"열은 fever예요.","I have a fever."),
    X("아플 때·병원","A: How long have you had a cough? B: ___ (이틀째 기침하고 있어요)","","I have had a cough for two days.",["I hurt my leg.","My shoulder hurts here.","Can I buy cold medicine here?"],"기침은 cough예요.","I have had a cough for two days."),
    X("아플 때·병원","이가 아파서 치과에 가야 한다고 말할 때","","I have a toothache, so I need to see a dentist.",["Okay, I will take it after meals.","Drink lots of water and get some rest.","Okay, I will rest at home."],"치통은 toothache, 치과의사는 dentist예요.","I have a toothache, so I need to see a dentist."),
    X("아플 때·병원","A: Do you have a fever? B: ___ (네, 38도예요)","","Yes, it is thirty-eight degrees.",["I cannot go to school today because I am sick.","Yes, I feel much better now.","I have a headache."],"체온은 degrees로 말해요.","Yes, it is thirty-eight degrees."),
    X("아플 때·병원","다리를 다쳤다고 말할 때","","I hurt my leg.",["My shoulder hurts here.","Can I buy cold medicine here?","I have a stomachache."],"다치다는 hurt예요.","I hurt my leg."),
    X("아플 때·병원","A: Take this medicine twice a day. B: ___ (알겠어요, 식후에 먹을게요)","","Okay, I will take it after meals.",["Drink lots of water and get some rest.","Okay, I will rest at home.","I have a fever."],"약을 먹다는 take medicine이에요.","Okay, I will take it after meals."),
    X("아플 때·병원","아파서 오늘 학교에 갈 수 없다고 말할 때","","I cannot go to school today because I am sick.",["Yes, I feel much better now.","I have a headache.","I have had a cough for two days."],"아프다는 sick이에요.","I cannot go to school today because I am sick."),
    X("아플 때·병원","A: Where does it hurt? B: ___ (여기 어깨가 아파요)","","My shoulder hurts here.",["Can I buy cold medicine here?","I have a stomachache.","I have a toothache, so I need to see a dentist."],"어깨는 shoulder예요.","My shoulder hurts here."),
    X("아플 때·병원","아픈 친구에게 물을 많이 마시고 쉬라고 말할 때","","Drink lots of water and get some rest.",["Okay, I will rest at home.","I have a fever.","Yes, it is thirty-eight degrees."],"쉬라는 get some rest예요.","Drink lots of water and get some rest."),
    X("아플 때·병원","A: Are you feeling better now? B: ___ (네, 많이 나아졌어요)","","Yes, I feel much better now.",["I have a headache.","I have had a cough for two days.","I hurt my leg."],"나아졌다는 feel better예요.","Yes, I feel much better now."),
    X("아플 때·병원","약국에서 감기약을 살 수 있는지 물을 때","","Can I buy cold medicine here?",["I have a stomachache.","I have a toothache, so I need to see a dentist.","Okay, I will take it after meals."],"감기약은 cold medicine이에요.","Can I buy cold medicine here?"),
    X("아플 때·병원","A: You should stay in bed today. B: ___ (알겠어요, 집에서 쉴게요)","","Okay, I will rest at home.",["I have a fever.","Yes, it is thirty-eight degrees.","I cannot go to school today because I am sick."],"침대에 누워 쉬라는 stay in bed예요.","Okay, I will rest at home."),
    X("날씨·계절 이야기","오늘 날씨가 어떤지 물을 때","","How is the weather today?",["Yes, it will rain in the afternoon.","The wind is blowing hard today.","It is cloudy, and I think it will rain soon."],"날씨는 weather예요.","How is the weather today?"),
    X("날씨·계절 이야기","A: How is the weather today? B: ___ (맑고 따뜻해요)","","It is sunny and warm.",["It snows a lot in winter.","Yes, wear your coat.","Leaves turn red and yellow in fall."],"맑다는 sunny예요.","It is sunny and warm."),
    X("날씨·계절 이야기","내일 비가 올 거라고 말할 때","","It will rain tomorrow.",["Spring is my favorite because flowers bloom.","I like swimming at the beach in summer.","I make snowmen with my friends."],"비가 오다는 rain이에요.","It will rain tomorrow."),
    X("날씨·계절 이야기","A: Do I need an umbrella? B: ___ (네, 오후에 비가 올 거예요)","","Yes, it will rain in the afternoon.",["The wind is blowing hard today.","It is cloudy, and I think it will rain soon.","It is thirty degrees today."],"우산은 umbrella예요.","Yes, it will rain in the afternoon."),
    X("날씨·계절 이야기","겨울에는 눈이 많이 온다고 말할 때","","It snows a lot in winter.",["Yes, wear your coat.","Leaves turn red and yellow in fall.","No, it will be sunny."],"눈이 오다는 snow예요.","It snows a lot in winter."),
    X("날씨·계절 이야기","A: What is your favorite season? B: ___ (봄이 제일 좋고, 꽃이 피어요)","","Spring is my favorite because flowers bloom.",["I like swimming at the beach in summer.","I make snowmen with my friends.","How is the weather today?"],"꽃이 피다는 bloom이에요.","Spring is my favorite because flowers bloom."),
    X("날씨·계절 이야기","오늘 바람이 강하게 분다고 말할 때","","The wind is blowing hard today.",["It is cloudy, and I think it will rain soon.","It is thirty degrees today.","It is sunny and warm."],"바람이 불다는 blow예요.","The wind is blowing hard today."),
    X("날씨·계절 이야기","A: Is it cold outside? B: ___ (네, 코트를 입으세요)","","Yes, wear your coat.",["Leaves turn red and yellow in fall.","No, it will be sunny.","It will rain tomorrow."],"밖에 춥다는 cold outside예요.","Yes, wear your coat."),
    X("날씨·계절 이야기","여름에는 해변에서 수영하는 것을 좋아한다고 말할 때","","I like swimming at the beach in summer.",["I make snowmen with my friends.","How is the weather today?","Yes, it will rain in the afternoon."],"해변은 beach예요.","I like swimming at the beach in summer."),
    X("날씨·계절 이야기","A: Look at the sky! B: ___ (구름이 많고, 곧 비가 올 것 같아요)","","It is cloudy, and I think it will rain soon.",["It is thirty degrees today.","It is sunny and warm.","It snows a lot in winter."],"구름이 많다는 cloudy예요.","It is cloudy, and I think it will rain soon."),
    X("날씨·계절 이야기","가을에는 나뭇잎이 빨갛고 노랗게 변한다고 말할 때","","Leaves turn red and yellow in fall.",["No, it will be sunny.","It will rain tomorrow.","Spring is my favorite because flowers bloom."],"나뭇잎은 leaves예요.","Leaves turn red and yellow in fall."),
    X("날씨·계절 이야기","A: What do you do in winter? B: ___ (친구들과 눈사람을 만들어요)","","I make snowmen with my friends.",["How is the weather today?","Yes, it will rain in the afternoon.","The wind is blowing hard today."],"눈사람은 snowman이에요.","I make snowmen with my friends."),
    X("날씨·계절 이야기","오늘 기온이 30도라고 말할 때","","It is thirty degrees today.",["It is sunny and warm.","It snows a lot in winter.","Yes, wear your coat."],"기온은 degrees로 말해요.","It is thirty degrees today."),
    X("날씨·계절 이야기","A: Will it snow tomorrow? B: ___ (아니요, 맑을 거예요)","","No, it will be sunny.",["It will rain tomorrow.","Spring is my favorite because flowers bloom.","I like swimming at the beach in summer."],"맑을 거라는 will be sunny예요.","No, it will be sunny."),
    X("직업·꿈","장래에 선생님이 되고 싶다고 말할 때","","I want to be a teacher in the future.",["She is a nurse and works at a hospital.","My aunt is a teacher, and she teaches children every day.","My mother is my role model because she is kind and works hard."],"되고 싶다는 want to be예요.","I want to be a teacher in the future."),
    X("직업·꿈","A: What do you want to be in the future? B: ___ (의사가 되어 사람들을 돕고 싶어요)","","I want to be a doctor and help people.",["My dream is to be a soccer player.","No, I want to be a cook.","Police officers keep people safe."],"의사는 doctor예요.","I want to be a doctor and help people."),
    X("직업·꿈","아버지가 소방관이라고 말할 때","","My father is a firefighter.",["I want to learn about space.","I will study hard to become a good designer.","I want to be a vet who takes care of animals."],"소방관은 firefighter예요.","My father is a firefighter."),
    X("직업·꿈","A: What does your mother do? B: ___ (간호사이고 병원에서 일해요)","","She is a nurse and works at a hospital.",["My aunt is a teacher, and she teaches children every day.","My mother is my role model because she is kind and works hard.","He is a bus driver and starts work early in the morning."],"간호사는 nurse예요.","She is a nurse and works at a hospital."),
    X("직업·꿈","축구 선수가 되는 것이 꿈이라고 말할 때","","My dream is to be a soccer player.",["No, I want to be a cook.","Police officers keep people safe.","Yes, my dream is to be a cartoonist."],"꿈은 dream이에요.","My dream is to be a soccer player."),
    X("직업·꿈","A: Why do you want to be a scientist? B: ___ (우주에 대해 배우고 싶어요)","","I want to learn about space.",["I will study hard to become a good designer.","I want to be a vet who takes care of animals.","I want to be a teacher in the future."],"과학자는 scientist, 우주는 space예요.","I want to learn about space."),
    X("직업·꿈","선생님인 이모가 매일 아이들을 가르친다고 말할 때","","My aunt is a teacher, and she teaches children every day.",["My mother is my role model because she is kind and works hard.","He is a bus driver and starts work early in the morning.","I want to be a doctor and help people."],"가르치다는 teach예요.","My aunt is a teacher, and she teaches children every day."),
    X("직업·꿈","A: Do you want to be a singer? B: ___ (아니요, 요리사가 되고 싶어요)","","No, I want to be a cook.",["Police officers keep people safe.","Yes, my dream is to be a cartoonist.","My father is a firefighter."],"요리사는 cook이에요.","No, I want to be a cook."),
    X("직업·꿈","열심히 공부해서 좋은 디자이너가 될 거라고 말할 때","","I will study hard to become a good designer.",["I want to be a vet who takes care of animals.","I want to be a teacher in the future.","She is a nurse and works at a hospital."],"되다는 become이에요.","I will study hard to become a good designer."),
    X("직업·꿈","A: Who is your role model? B: ___ (어머니이고, 친절하고 열심히 일하세요)","","My mother is my role model because she is kind and works hard.",["He is a bus driver and starts work early in the morning.","I want to be a doctor and help people.","My dream is to be a soccer player."],"롤모델은 role model이에요.","My mother is my role model because she is kind and works hard."),
    X("직업·꿈","경찰관이 사람들을 안전하게 지킨다고 말할 때","","Police officers keep people safe.",["Yes, my dream is to be a cartoonist.","My father is a firefighter.","I want to learn about space."],"안전하게 지키다는 keep safe예요.","Police officers keep people safe."),
    X("직업·꿈","A: What is your dream job? B: ___ (동물들을 돌보는 수의사가 되고 싶어요)","","I want to be a vet who takes care of animals.",["I want to be a teacher in the future.","She is a nurse and works at a hospital.","My aunt is a teacher, and she teaches children every day."],"수의사는 vet, 돌본다는 take care of예요.","I want to be a vet who takes care of animals."),
    X("직업·꿈","그는 버스 운전사이고 아침 일찍 일을 시작한다고 말할 때","","He is a bus driver and starts work early in the morning.",["I want to be a doctor and help people.","My dream is to be a soccer player.","No, I want to be a cook."],"버스 운전사는 bus driver예요.","He is a bus driver and starts work early in the morning."),
    X("직업·꿈","A: Can you draw well? B: ___ (네, 만화가가 되는 것이 꿈이에요)","","Yes, my dream is to be a cartoonist.",["My father is a firefighter.","I want to learn about space.","I will study hard to become a good designer."],"만화가는 cartoonist예요.","Yes, my dream is to be a cartoonist."),
    X("의견 말하기","이 영화가 재미있다고 생각한다고 말할 때","","I think this movie is fun.",["Yes, I agree with you.","I think reading books is important.","They are convenient, but I cannot meet my friends."],"I think로 의견을 말해요.","I think this movie is fun."),
    X("의견 말하기","A: What do you think about school uniforms? B: ___ (좋다고 생각하고, 아침에 편해요)","","I think they are good because they are convenient in the morning.",["I do not agree with that plan because it is too expensive.","I think a little homework is necessary.","That sounds like a good idea."],"교복은 school uniforms예요.","I think they are good because they are convenient in the morning."),
    X("의견 말하기","내 생각에는 운동이 건강에 좋다고 말할 때","","In my opinion, exercise is good for your health.",["I think the second idea is better.","I think we should use less plastic.","Yes, it is important for the Earth."],"내 의견으로는 In my opinion이에요.","In my opinion, exercise is good for your health."),
    X("의견 말하기","A: Do you agree with me? B: ___ (네, 동의해요)","","Yes, I agree with you.",["I think reading books is important.","They are convenient, but I cannot meet my friends.","In my opinion, teamwork is the most important."],"동의하다는 agree예요.","Yes, I agree with you."),
    X("의견 말하기","그 계획에 동의하지 않는데, 이유가 너무 비싸서라고 말할 때","","I do not agree with that plan because it is too expensive.",["I think a little homework is necessary.","That sounds like a good idea.","I think the lyrics are beautiful."],"동의하지 않다는 do not agree예요.","I do not agree with that plan because it is too expensive."),
    X("의견 말하기","A: Which idea is better? B: ___ (두 번째 생각이 더 좋다고 생각해요)","","I think the second idea is better.",["I think we should use less plastic.","Yes, it is important for the Earth.","I think this movie is fun."],"두 번째는 second예요.","I think the second idea is better."),
    X("의견 말하기","책을 읽는 것이 중요하다고 생각한다고 말할 때","","I think reading books is important.",["They are convenient, but I cannot meet my friends.","In my opinion, teamwork is the most important.","I think they are good because they are convenient in the morning."],"중요하다는 important예요.","I think reading books is important."),
    X("의견 말하기","A: How do you feel about homework? B: ___ (조금은 필요하다고 생각해요)","","I think a little homework is necessary.",["That sounds like a good idea.","I think the lyrics are beautiful.","In my opinion, exercise is good for your health."],"필요하다는 necessary예요.","I think a little homework is necessary."),
    X("의견 말하기","플라스틱 사용을 줄여야 한다고 생각한다고 말할 때","","I think we should use less plastic.",["Yes, it is important for the Earth.","I think this movie is fun.","Yes, I agree with you."],"줄인다는 use less예요.","I think we should use less plastic."),
    X("의견 말하기","A: What is your opinion about online classes? B: ___ (편하지만 친구들을 만날 수 없어요)","","They are convenient, but I cannot meet my friends.",["In my opinion, teamwork is the most important.","I think they are good because they are convenient in the morning.","I do not agree with that plan because it is too expensive."],"편하다는 convenient예요.","They are convenient, but I cannot meet my friends."),
    X("의견 말하기","그것이 좋은 생각인 것 같다고 말할 때","","That sounds like a good idea.",["I think the lyrics are beautiful.","In my opinion, exercise is good for your health.","I think the second idea is better."],"좋은 생각 같다는 sounds like예요.","That sounds like a good idea."),
    X("의견 말하기","A: Do you think we should recycle more? B: ___ (네, 지구를 위해 중요해요)","","Yes, it is important for the Earth.",["I think this movie is fun.","Yes, I agree with you.","I think reading books is important."],"재활용하다는 recycle예요.","Yes, it is important for the Earth."),
    X("의견 말하기","내 의견으로는 팀워크가 가장 중요하다고 말할 때","","In my opinion, teamwork is the most important.",["I think they are good because they are convenient in the morning.","I do not agree with that plan because it is too expensive.","I think a little homework is necessary."],"가장 중요하다는 the most important예요.","In my opinion, teamwork is the most important."),
    X("의견 말하기","A: Why do you like this song? B: ___ (가사가 아름답다고 생각해요)","","I think the lyrics are beautiful.",["In my opinion, exercise is good for your health.","I think the second idea is better.","I think we should use less plastic."],"가사는 lyrics예요.","I think the lyrics are beautiful."),
    X("여행·공항 기초","공항에서 여권을 보여 달라고 말할 때","","Please show me your passport.",["It leaves at nine in the morning.","I would like a window seat, please.","Yes, I have a reservation under my name."],"여권은 passport예요.","Please show me your passport."),
    X("여행·공항 기초","A: Where are you going? B: ___ (일본 도쿄에 가요)","","I am going to Tokyo, Japan.",["Where can I pick up my baggage?","No, please sit down.","Can I take pictures here?"],"가는 곳을 말해요.","I am going to Tokyo, Japan."),
    X("여행·공항 기초","비행기 표를 예약했다고 말할 때","","I booked a plane ticket.",["Here it is.","How long does it take to get to the hotel by taxi?","It was comfortable, thank you."],"예약하다는 book이에요.","I booked a plane ticket."),
    X("여행·공항 기초","A: What time does the flight leave? B: ___ (오전 9시에 출발해요)","","It leaves at nine in the morning.",["I would like a window seat, please.","Yes, I have a reservation under my name.","I am lost. Please help me."],"출발하다는 leave예요.","It leaves at nine in the morning."),
    X("여행·공항 기초","짐을 어디서 찾을 수 있는지 물을 때","","Where can I pick up my baggage?",["No, please sit down.","Can I take pictures here?","I will come back next Sunday."],"짐은 baggage예요.","Where can I pick up my baggage?"),
    X("여행·공항 기초","A: Can I see your boarding pass? B: ___ (여기 있어요)","","Here it is.",["How long does it take to get to the hotel by taxi?","It was comfortable, thank you.","Please show me your passport."],"탑승권은 boarding pass예요.","Here it is."),
    X("여행·공항 기초","비행기에서 창가 자리를 달라고 말할 때","","I would like a window seat, please.",["Yes, I have a reservation under my name.","I am lost. Please help me.","I am going to Tokyo, Japan."],"창가 자리는 window seat예요.","I would like a window seat, please."),
    X("여행·공항 기초","A: Is this seat taken? B: ___ (아니요, 앉으세요)","","No, please sit down.",["Can I take pictures here?","I will come back next Sunday.","I booked a plane ticket."],"자리가 찼는지는 Is this seat taken으로 물어요.","No, please sit down."),
    X("여행·공항 기초","호텔까지 택시로 얼마나 걸리는지 물을 때","","How long does it take to get to the hotel by taxi?",["It was comfortable, thank you.","Please show me your passport.","It leaves at nine in the morning."],"택시로는 by taxi예요.","How long does it take to get to the hotel by taxi?"),
    X("여행·공항 기초","A: Do you have a reservation? B: ___ (네, 제 이름으로 예약했어요)","","Yes, I have a reservation under my name.",["I am lost. Please help me.","I am going to Tokyo, Japan.","Where can I pick up my baggage?"],"예약은 reservation이에요.","Yes, I have a reservation under my name."),
    X("여행·공항 기초","여기서 사진을 찍어도 되는지 물을 때","","Can I take pictures here?",["I will come back next Sunday.","I booked a plane ticket.","Here it is."],"사진을 찍다는 take pictures예요.","Can I take pictures here?"),
    X("여행·공항 기초","A: How was your flight? B: ___ (편안했어요, 감사합니다)","","It was comfortable, thank you.",["Please show me your passport.","It leaves at nine in the morning.","I would like a window seat, please."],"편안하다는 comfortable예요.","It was comfortable, thank you."),
    X("여행·공항 기초","여행지에서 길을 잃어서 도와 달라고 말할 때","","I am lost. Please help me.",["I am going to Tokyo, Japan.","Where can I pick up my baggage?","No, please sit down."],"길을 잃다는 be lost예요.","I am lost. Please help me."),
    X("여행·공항 기초","A: When will you come back? B: ___ (다음 주 일요일에 돌아올 거예요)","","I will come back next Sunday.",["I booked a plane ticket.","Here it is.","How long does it take to get to the hotel by taxi?"],"돌아오다는 come back이에요.","I will come back next Sunday.")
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
      out.push(X("알파벳 대문자·소문자",upper+"의 소문자는?","",lower,
        others.map(function(c){ return c.toLowerCase(); }),
        "알파벳 순서에서 "+neighbor+" "+(i>0?"다음":"앞")+"에 오는 글자예요.",upper));
    }else{
      out.push(X("알파벳 대문자·소문자",lower+"의 대문자는?","",upper,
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
    var others=[];shuffle(pairs.filter(function(_,j){ return j!==idx; })).forEach(function(p){if(others.length<3&&p[0]!==pair[0]&&p[1]!==pair[1]&&!others.some(function(o){return o[0]===p[0]||o[1]===p[1];}))others.push(p);});/*kk-choice-dedupe*/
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
  if(level.alpha==="both") pool=pool.concat(alphaQuestions("upper"),alphaQuestions("lower"));
  else if(level.alpha) pool=pool.concat(alphaQuestions(level.alpha));
  pool=pool.concat(level.preItems||[]);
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
  /* 난이도별 기본 시간: 초급·중급 30초, 고급은 문장이 길어 45초 */
  setTimeLimit(state.level.id==="advanced"?45:30);
  $("home").style.display="none";
  $("game").classList.add("on");
  $("levelTitle").innerHTML=(state.level.name||state.level.id)+" 단계<small>"+state.level.topics+"</small>";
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
  /* kk-eng-dialogue-lines: A: 질문 / B: 대답 빈칸 / (한국어 안내) 한 줄씩 */
  var dm=p.text.match(/^A:\s*(.+?)\s+B:\s*(.+?)\s*(\(.+\))?$/);
  if(dm&&(dm[1]==="___"||dm[2]==="___")){
    var esc=function(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;");};
    var line=function(who,body){return '<span class="dlg-line"><b class="dlg-who'+(who==="B"?" b":"")+'">'+who+'</b>'
      +(body==="___"?'<span class="dlg-blank">___</span>':esc(body))+'</span>';};
    qt.innerHTML=line("A",dm[1])+line("B",dm[2])
      +(dm[3]?'<span class="dlg-guide">'+esc(dm[3])+'</span>':"");
    var dlgLen=Math.max(dm[1].length,dm[2].length);
    qt.className="q-text dlg"+(dlgLen>38?" xlong":dlgLen>24?" long":"");
  }else{
    qt.textContent=p.text;
    qt.className="q-text"+(p.text.length>95?" xxlong":p.text.length>55?" xlong":p.text.length>26?" long":"");
  }
  $("qSub").textContent=p.sub||"";
  $("speakBtn").style.display=(p.say && "speechSynthesis" in window)?"":"none";
  $("fbMsg").textContent=""; $("fbMsg").className="msg";
  $("fbDetail").innerHTML=""; $("fbAction").innerHTML="";
  $("hintText").textContent=""; state.hintUsed=false; $("hintBtn").style.display="";
  renderChoices(p);
  startTimer();
}
/* kk-choice-reset 2026-12-27: 이전 선택 강조 잔류 방지 — 새 문제 렌더 시 hover 억제(마우스 이동 시 해제)+포커스 해제 */
function kkChoiceReset(host){if(!host)return;host.classList.add("kk-no-hover");var ae=document.activeElement;if(ae&&ae!==document.body&&host.contains(ae)&&ae.blur)ae.blur();if(!host.__kkHoverGuard){host.__kkHoverGuard=true;host.addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;host.classList.remove("kk-no-hover");});}}
function renderChoices(p){
  var options=shuffle([p.correct].concat(p.wrong.filter(function(w,i,a){return w!==p.correct&&a.indexOf(w)===i;})));/*kk-choice-dedupe*/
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
  var ratio=state.timeLimit===0?0:Math.max(0,Math.min(1,(state.deadline-Date.now())/((state.effLimit||state.timeLimit)*1000)));var speedBonus=Math.round(900*ratio*ratio);var streakBonus=(state.streak-1)*10;var gained=100+speedBonus+streakBonus;/*kk-bigscore*/ var extra=state.streak%3===0?" 3연속 보너스 코인!":"";if(state.streak%3===0&&state.streak<10){gained+=50;extra+=" 3연속 보너스 +50점!";}
  if(state.hintUsed){gained=Math.round(gained/2);extra+=" 힌트 사용으로 득점 1/2!";}/*kk-hint-half*/state.score+=gained;
  updateStats();
  soundGood();
  var card=$("qCard"); card.classList.remove("pop"); void card.offsetWidth; card.classList.add("pop");
  var praise=pick(["정답이에요!","맞혔어요!","완벽해요!","그렇죠!","멋져요!"]);
  $("fbMsg").textContent=praise+" +"+gained+"점 (기본 100 + 속도 보너스 "+speedBonus+(streakBonus?" + 연속 "+streakBonus:"")+")"+(state.hintUsed?" · 힌트 득점 1/2":"")+" · 지금 "+state.score+"점";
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
  $("celebText").innerHTML=(state.correct>=10?'<span class="meme-big">줴줴이야~</span>':'')+(state.level.name||state.level.id)+" 단계 10문제 중 <b>"+state.correct+"문제</b> 맞혔어요.<br />점수는 <b>"+state.score+"점</b>이에요.";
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
$("hintBtn").addEventListener("click",function(){state.hintUsed=true;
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
var KK_GRADE_RULE="none"; /* 회화 난이도: 전 학년 통합 순위 */ /* "grade" | "history" | "none" */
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
function kkGradeFilterFor(lv){ if(KK_GRADE_RULE==="none") return ""; var g=kkTopGradeFor(lv); return g?"&player_grade=eq."+g:""; }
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
      if(kkChallenge()&&state.score>before){ if(window.kkCoinEarn)window.kkCoinEarn(1); var fb=document.getElementById("fbDetail"); if(fb) fb.innerHTML+=" 위 학년 도전 보너스 코인!"; }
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
