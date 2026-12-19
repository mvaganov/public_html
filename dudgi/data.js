// [Word, [Categories], Translation, [Similar Sounding], [Conjugations (formal_present, informal_present, formal_past, informal_past, formal_future, informal_future)]]
const vocabData = [
  // Pronouns / Nouns
  ["저", ["pronoun"], "I", ["조", "처", "전"], null],
  ["사과", ["food", "noun"], "apple", ["사자", "사다", "과자"], null],
  ["물", ["drink", "noun"], "water", ["문", "풀", "불"], null],
  ["책", ["object", "noun"], "book", ["채", "창", "척"], null],
  ["학교", ["place", "noun"], "school", ["학생", "학원", "종교"], null],
  ["친구", ["person", "noun"], "friend", ["침구", "천구", "친척"], null],
  ["집", ["place", "noun"], "house", ["짐", "칩", "지"], null],
  ["밥", ["food", "noun"], "rice/meal", ["밤", "방", "발"], null],
  ["영화", ["media", "noun"], "movie", ["영어", "영하", "연가"], null],

  // Particles
  ["는", ["particle"], "topic particle", ["은", "를"], null],
  ["를", ["particle"], "object particle", ["을", "에"], null],
  ["을", ["particle"], "object particle", ["를", "에"], null],
  ["에", ["particle"], "location/time particle", ["의", "에서"], null],
  ["와", ["particle"], "with/and", ["과", "가"], null],

  // Verbs (formal_present, informal_present, formal_past, informal_past, formal_future, informal_future)
  ["먹다", ["verb", "verb_food"], "to eat", ["목다", "막다", "적다"], ["먹습니다", "먹어요", "먹었습니다", "먹었어요", "먹겠습니다", "먹을 거예요"]],
  ["마시다", ["verb", "verb_drink"], "to drink", ["맛있다", "만지다", "마치다"], ["마십니다", "마셔요", "마셨습니다", "마셨어요", "마시겠습니다", "마실 거예요"]],
  ["가다", ["verb", "verb_move"], "to go", ["자다", "사다", "타다"], ["갑니다", "가요", "갔습니다", "갔어요", "가겠습니다", "갈 거예요"]],
  ["읽다", ["verb", "verb_media"], "to read", ["입다", "있다", "잃다"], ["읽습니다", "읽어요", "읽었습니다", "읽었어요", "읽겠습니다", "읽을 거예요"]],
  ["보다", ["verb", "verb_media"], "to see/watch", ["보이다", "오다", "부다"], ["봅니다", "봐요", "봤습니다", "봤어요", "보겠습니다", "볼 거예요"]],

  // --- BATCH 0 ---
  // Food & Drink
  ["고기", ["food", "noun"], "meat", ["거기", "포기"], null],
  ["바나나", ["food", "noun"], "banana", ["바다", "나나"], null],
  ["채소", ["food", "noun"], "vegetables", ["청소", "취소"], null],
  ["케이크", ["food", "noun"], "cake", ["테이크"], null],
  ["주스", ["drink", "noun"], "juice", ["뉴스", "부스"], null],
  ["커피", ["drink", "noun"], "coffee", ["코피", "카피"], null],
  ["우유", ["drink", "noun"], "milk", ["이유", "여유"], null],

  // People & Professions
  ["아기", ["person", "noun"], "baby", ["여기", "저기"], null],
  ["어머니", ["person", "noun"], "mother", ["아주머니", "아버지"], null],
  ["아버지", ["person", "noun"], "father", ["할아버지", "어머니"], null],
  ["여자", ["person", "noun"], "woman", ["남자", "의자"], null],
  ["남자", ["person", "noun"], "man", ["여자", "감자"], null],
  ["학생", ["person", "profession", "noun"], "student", ["선생", "동생"], null],
  ["선생님", ["person", "profession", "noun"], "teacher", ["학생님", "선배님"], null],
  ["의사", ["person", "profession", "noun"], "doctor", ["인사", "회사"], null],
  ["배우", ["person", "profession", "noun"], "actor", ["매우", "새우"], null],

  // Places
  ["가게", ["place", "noun"], "store", ["고기", "가구"], null],
  ["바다", ["place", "noun"], "ocean", ["바닥", "바나나"], null],
  ["나라", ["place", "noun"], "country", ["나무", "나비"], null],
  ["병원", ["place", "noun"], "hospital", ["공원", "학원"], null],

  // Objects & Clothing
  ["가구", ["object", "noun"], "furniture", ["가게", "기구"], null],
  ["모자", ["object", "clothing", "noun"], "hat", ["모기", "여자"], null],
  ["바지", ["object", "clothing", "noun"], "pants", ["마지", "가지"], null],
  ["치마", ["object", "clothing", "noun"], "skirt", ["차마", "하마"], null],
  ["외투", ["object", "clothing", "noun"], "coat", ["투투", "오토"], null],
  ["의자", ["object", "noun"], "chair", ["여자", "의사"], null],
  ["시계", ["object", "noun"], "clock", ["세계", "기계"], null],

  // Action Verbs
  ["사다", ["verb", "verb_action"], "to buy", ["자다", "가다"], ["삽니다", "사요", "샀습니다", "샀어요", "사겠습니다", "살 거예요"]],
  ["입다", ["verb", "verb_action", "verb_clothing"], "to wear", ["있다", "읽다"], ["입습니다", "입어요", "입었습니다", "입었어요", "입겠습니다", "입을 거예요"]],
  ["듣다", ["verb", "verb_media"], "to listen", ["들다", "닫다"], ["듣습니다", "들어요", "들었습니다", "들었어요", "듣겠습니다", "들을 거예요"]],
  ["배우다", ["verb", "verb_action"], "to learn", ["채우다", "세우다"], ["배웁니다", "배워요", "배웠습니다", "배웠어요", "배우겠습니다", "배울 거예요"]],
  ["기다리다", ["verb", "verb_action"], "to wait", ["가리다", "기르다"], ["기다립니다", "기다려요", "기다렸습니다", "기다렸어요", "기다리겠습니다", "기다릴 거예요"]],
  ["만나다", ["verb", "verb_action", "verb_person"], "to meet", ["신나다", "끝나다"], ["만납니다", "만나요", "만났습니다", "만났어요", "만나겠습니다", "만날 거예요"]],

  // Descriptive Verbs / Adjectives
  ["크다", ["adjective", "descriptive"], "to be big", ["끄다", "쓰다"], ["큽니다", "커요", "컸습니다", "컸어요", "크겠습니다", "클 거예요"]],
  ["작다", ["adjective", "descriptive"], "to be small", ["적다", "잡다"], ["작습니다", "작아요", "작았습니다", "작았어요", "작겠습니다", "작을 거예요"]],
  ["많다", ["adjective", "descriptive"], "to be many", ["만다", "맞다"], ["많습니다", "많아요", "많았습니다", "많았어요", "많겠습니다", "많을 거예요"]],
  ["좋다", ["adjective", "descriptive"], "to be good", ["좁다", "주다"], ["좋습니다", "좋아요", "좋았습니다", "좋았어요", "좋겠습니다", "좋을 거예요"]],

  // --- BATCH 1 ---
  // Food & Drink
  ["고추", ["food", "noun"], "chilli pepper", ["후추", "구두"], null],
  ["후추", ["food", "noun"], "pepper", ["고추", "배우"], null],
  ["회", ["food", "noun"], "sliced raw fish", ["새", "뇌"], null],
  ["호두", ["food", "noun"], "walnut", ["구두", "모두"], null],
  ["과자", ["food", "noun"], "snack", ["가자", "사과"], null],
  ["김밥", ["food", "noun"], "kimbap", ["밥", "기차"], null],
  ["냉면", ["food", "noun"], "cold noodles", ["내일", "라면"], null],
  ["설렁탕", ["food", "noun"], "beef soup", ["사탕", "식당"], null],

  // People & Professions
  ["조카", ["person", "noun"], "nephew/niece", ["초코", "조용"], null],
  ["화가", ["person", "profession", "noun"], "artist", ["사과", "휴가"], null],
  ["웨이터", ["person", "profession", "noun"], "waiter", ["데이터", "버터"], null],
  ["아빠", ["person", "noun"], "dad", ["오빠", "바빠"], null],
  ["오빠", ["person", "noun"], "older brother (female speaker)", ["아빠", "이마"], null],
  ["아저씨", ["person", "noun"], "mister", ["어머니", "아버지"], null],
  ["관광객", ["person", "noun"], "tourist", ["학생", "관심"], null],
  ["경찰관", ["person", "profession", "noun"], "police officer", ["도서관", "박물관"], null],
  ["기자", ["person", "profession", "noun"], "journalist", ["가자", "과자"], null],
  ["은행원", ["person", "profession", "noun"], "bank clerk", ["회사원", "병원"], null],
  ["간호사", ["person", "profession", "noun"], "nurse", ["의사", "인사"], null],
  ["가수", ["person", "profession", "noun"], "singer", ["가구", "구두"], null],
  ["요리사", ["person", "profession", "noun"], "cook/chef", ["의사", "유리"], null],

  // Animals
  ["파리", ["animal", "noun"], "fly", ["다리", "머리"], null],
  ["여우", ["animal", "noun"], "fox", ["배우", "야구"], null],
  ["까치", ["animal", "noun"], "magpie", ["가치", "바지"], null],
  ["코끼리", ["animal", "noun"], "elephant", ["토끼", "꼬리"], null],
  ["꾀꼬리", ["animal", "noun"], "oriole", ["꼬리", "코끼리"], null],

  // Places
  ["지구", ["place", "noun"], "Earth", ["기구", "친구"], null],
  ["세계", ["place", "noun"], "world", ["시계", "가게"], null],
  ["교회", ["place", "noun"], "church", ["대회", "기회"], null],
  ["한국", ["place", "noun"], "Korea", ["외국", "미국"], null],
  ["부엌", ["place", "noun"], "kitchen", ["수업", "부부"], null],

  // Action Verbs
  ["따다", ["verb", "verb_action"], "to pick", ["타다", "사다"], ["땁니다", "따요", "땄습니다", "땄어요", "따겠습니다", "딸 거예요"]],
  ["끄다", ["verb", "verb_action"], "to turn off", ["크다", "쓰다"], ["끕니다", "꺼요", "껐습니다", "껐어요", "끄겠습니다", "끌 거예요"]],
  ["씻다", ["verb", "verb_action"], "to wash", ["입다", "있다"], ["씻습니다", "씻어요", "씻었습니다", "씻었어요", "씻겠습니다", "씻을 거예요"]],

  // Descriptive Verbs / Adjectives
  ["짜다", ["adjective", "descriptive"], "to be salty", ["자다", "차다"], ["짭니다", "짜요", "짰습니다", "짰어요", "짜겠습니다", "짤 거예요"]],
  ["빠르다", ["adjective", "descriptive"], "to be fast", ["바쁘다", "다르다"], ["빠릅니다", "빨라요", "빨랐습니다", "빨랐어요", "빠르겠습니다", "빠를 거예요"]],
  ["예쁘다", ["adjective", "descriptive"], "to be pretty", ["아프다", "바쁘다"], ["예쁩니다", "예뻐요", "예뻤습니다", "예뻤어요", "예쁘겠습니다", "예쁠 거예요"]],

  // --- BATCH 2 ---
  // Food, Drink, Animals
  ["차", ["drink", "noun", "vehicle"], "tea/car", ["책", "치마"], null],
  ["곰", ["animal", "noun"], "bear", ["공", "봄"], null],

  // Objects & Furniture
  ["옷", ["clothing", "object", "noun"], "clothes", ["오", "웃음"], null],
  ["텀블러", ["object", "noun"], "tumbler/thermos", ["컴퓨터", "볼펜"], null],
  ["볼펜", ["object", "noun"], "ball point pen", ["볼", "펜"], null],
  ["문", ["object", "noun"], "door", ["물", "눈"], null],
  ["창문", ["object", "noun"], "window", ["문", "방문"], null],
  ["책상", ["object", "noun", "furniture"], "desk", ["책", "식당"], null],
  ["지도", ["object", "noun"], "map", ["지구", "차도"], null],
  ["거울", ["object", "noun"], "mirror", ["겨울", "서울"], null],
  ["컴퓨터", ["object", "noun", "media"], "computer", ["텀블러", "텔레비전"], null],
  ["텔레비전", ["object", "noun", "media"], "television", ["컴퓨터", "전화"], null],
  ["공책", ["object", "noun"], "notebook", ["산책", "정책"], null],
  ["연필", ["object", "noun"], "pencil", ["볼펜", "필통"], null],
  ["지우개", ["object", "noun"], "eraser", ["찌개", "무지개"], null],
  ["돈", ["object", "noun"], "money", ["돌", "동"], null],
  ["지갑", ["object", "noun"], "wallet", ["장갑", "가방"], null],
  ["가방", ["object", "noun"], "bag", ["가장", "바람"], null],
  ["카드", ["object", "noun"], "card", ["가드", "차량"], null],
  ["침대", ["object", "noun", "furniture"], "bed", ["군대", "시대"], null],
  ["사진", ["object", "noun", "media"], "picture/photo", ["사전", "자전거"], null],
  ["신문", ["object", "noun", "media"], "newspaper", ["창문", "전문"], null],
  ["잡지", ["object", "noun", "media"], "magazine", ["바지", "휴지"], null],
  ["화장품", ["object", "noun"], "cosmetics", ["상품", "작품"], null],
  ["쓰레기", ["object", "noun"], "trash", ["기러기", "갈매기"], null],
  ["여권", ["object", "noun"], "passport", ["인권", "조건"], null],
  ["눈", ["object", "noun", "weather"], "eye/snow", ["문", "돈"], null],

  // Places
  ["교실", ["place", "noun"], "classroom", ["미용실", "사무실"], null],
  ["서점", ["place", "noun"], "bookstore", ["상점", "편의점"], null],
  ["식당", ["place", "noun"], "cafeteria", ["설렁탕", "가방"], null],
  ["은행", ["place", "noun"], "bank", ["유행", "여행"], null],
  ["기숙사", ["place", "noun"], "dormitory", ["기차", "수업"], null],
  ["도서관", ["place", "noun"], "library", ["체육관", "대사관"], null],
  ["사무실", ["place", "noun"], "office", ["미용실", "교실"], null],
  ["우체국", ["place", "noun"], "post office", ["미국", "한국"], null],
  ["편의점", ["place", "noun"], "convenience store", ["서점", "백화점"], null],
  ["사막", ["place", "noun"], "desert", ["음악", "수박"], null],

  // People & Professions
  ["동생", ["person", "noun"], "younger brother", ["선생", "학생"], null],
  ["축구선수", ["person", "profession", "noun"], "soccer athlete", ["교수", "선수"], null],
  ["대학원생", ["person", "profession", "noun"], "postgraduate student", ["대학생", "학생"], null],
  ["교수", ["person", "profession", "noun"], "professor", ["가수", "선수"], null],

  // Action Verbs
  ["끊다", ["verb", "verb_action"], "to cut/sever", ["끓다", "끝나다"], ["끊습니다", "끊어요", "끊었습니다", "끊었어요", "끊겠습니다", "끊을 거예요"]],
  ["긁다", ["verb", "verb_action"], "to scratch", ["읽다", "늙다"], ["긁습니다", "긁어요", "긁었습니다", "긁었어요", "긁겠습니다", "긁을 거예요"]],
  ["끓다", ["verb", "verb_action"], "to boil", ["끊다", "끌다"], ["끓습니다", "끓여요", "끓었습니다", "끓었어요", "끓겠습니다", "끓을 거예요"]],
  ["삶다", ["verb", "verb_action"], "to boil (food)", ["살다", "삼다"], ["삶습니다", "삶아요", "삶았습니다", "삶았어요", "삶겠습니다", "삶을 거예요"]],

  // Descriptive Verbs / Adjectives
  ["밝다", ["adjective", "descriptive"], "to be bright", ["맑다", "밟다"], ["밝습니다", "밝아요", "밝았습니다", "밝았어요", "밝겠습니다", "밝을 거예요"]],
  ["맑다", ["adjective", "descriptive"], "to be clear", ["밝다", "많다"], ["맑습니다", "맑아요", "맑았습니다", "맑았어요", "맑겠습니다", "맑을 거예요"]],
  ["짧다", ["adjective", "descriptive"], "to be short", ["얇다", "잡다"], ["짧습니다", "짧아요", "짧았습니다", "짧았어요", "짧겠습니다", "짧을 거예요"]],
  ["얇다", ["adjective", "descriptive"], "to be thin", ["짧다", "얕다"], ["얇습니다", "얇아요", "얇았습니다", "얇았어요", "얇겠습니다", "얇을 거예요"]],
  ["적다", ["adjective", "descriptive"], "to be few", ["작다", "먹다"], ["적습니다", "적어요", "적았습니다", "적었어요", "적겠습니다", "적을 거예요"]],
  ["덥다", ["adjective", "descriptive"], "to be hot (weather)", ["춥다", "돕다"], ["덥습니다", "더워요", "더웠습니다", "더웠어요", "덥겠습니다", "더울 거예요"]],
  ["춥다", ["adjective", "descriptive"], "to be cold (weather)", ["덥다", "춤"], ["춥습니다", "추워요", "추웠습니다", "추웠어요", "춥겠습니다", "추울 거예요"]],
  ["나쁘다", ["adjective", "descriptive"], "to be bad", ["예쁘다", "바쁘다"], ["나쁩니다", "나빠요", "나빴습니다", "나빴어요", "나쁘겠습니다", "나쁠 거예요"]],
  ["조용하다", ["adjective", "descriptive"], "to be quiet", ["중요하다", "피곤하다"], ["조용합니다", "조용해요", "조용했습니다", "조용했어요", "조용하겠습니다", "조용할 거예요"]],
  ["시끄럽다", ["adjective", "descriptive"], "to be loud", ["부끄럽다", "새롭다"], ["시끄럽습니다", "시끄러워요", "시끄러웠습니다", "시끄러웠어요", "시끄럽겠습니다", "시끄러울 거예요"]],
  ["피곤하다", ["adjective", "descriptive"], "to be tired", ["미안하다", "편안하다"], ["피곤합니다", "피곤해요", "피곤했습니다", "피곤했어요", "피곤하겠습니다", "피곤할 거예요"]],
  ["맛있다", ["adjective", "descriptive"], "to be delicious", ["멋있다", "마시다"], ["맛있습니다", "맛있어요", "맛있었습니다", "맛있었어요", "맛있겠습니다", "맛있을 거예요"]],

  // --- BATCH 3 ---
  // Places
  ["문구점", ["place", "noun"], "stationary store", ["편의점", "서점"], null],
  ["꽃집", ["place", "noun"], "flower shop", ["술집", "빵집"], null],
  ["노래방", ["place", "noun"], "song room (karaoke)", ["찜질방", "피시방"], null],
  ["찜질방", ["place", "noun"], "Korean style sauna", ["노래방", "피시방"], null],
  ["백화점", ["place", "noun"], "department store", ["편의점", "서점"], null],
  ["빵집", ["place", "noun"], "bakery", ["꽃집", "술집"], null],
  ["피시방", ["place", "noun"], "PC room", ["노래방", "찜질방"], null],
  ["고향", ["place", "noun"], "hometown", ["공장", "방향"], null],
  ["산", ["place", "noun"], "mountain", ["강", "상"], null],
  ["강", ["place", "noun"], "river", ["산", "방"], null],
  ["호수", ["place", "noun"], "lake", ["하수", "고수"], null],
  ["운하", ["place", "noun"], "canal", ["문화", "은하"], null],
  ["클럽", ["place", "noun"], "club", ["그룹", "수업"], null],
  ["절", ["place", "noun"], "temple", ["전", "점"], null],
  ["공장", ["place", "noun"], "factory", ["고향", "극장"], null],
  ["수영장", ["place", "noun"], "swimming pool", ["운동장", "주차장"], null],
  ["술집", ["place", "noun"], "bar", ["꽃집", "빵집"], null],

  // Food & Drink
  ["소금빵", ["food", "noun"], "salt bread", ["식빵", "호빵"], null],
  ["한식", ["food", "noun"], "Korean food", ["간식", "음식"], null],
  ["계란", ["food", "noun"], "egg", ["계단", "계산"], null],
  ["양파", ["food", "noun"], "onion", ["대파", "파"], null],
  ["버섯", ["food", "noun"], "mushroom", ["여섯", "다섯"], null],
  ["굴", ["food", "noun"], "oyster", ["귤", "물"], null],
  ["생선", ["food", "noun"], "live fish", ["생일", "생활"], null],
  ["물고기", ["animal", "noun", "food"], "fish", ["불고기", "쇠고기"], null],
  ["참치김밥", ["food", "noun"], "tuna kimbap", ["야채김밥", "김밥"], null],
  ["야채김밥", ["food", "noun"], "vegetable kimbap", ["참치김밥", "김밥"], null],

  // Animals
  ["거미", ["animal", "noun"], "spider", ["거리", "어미"], null],

  // Objects & Miscellaneous
  ["가족", ["person", "noun"], "family", ["가죽", "과목"], null],
  ["인형", ["object", "noun"], "doll/stuffed animal", ["인간", "인생"], null],
  ["운동", ["activity", "noun"], "exercise", ["행동", "감동"], null],
  ["게임", ["activity", "media", "noun"], "game", ["모임", "책임"], null],
  ["수영", ["activity", "noun"], "swimming", ["수업", "환영"], null],
  ["석유", ["object", "noun"], "petroleum", ["우유", "이유"], null],
  ["오토바이", ["vehicle", "noun"], "motorcycle", ["자전거", "버스"], null],
  ["이야기", ["media", "noun"], "story", ["아기", "여기"], null],
  ["공연", ["media", "noun"], "concert/performance", ["공원", "공장"], null],
  ["공기", ["object", "noun"], "air", ["고기", "경기"], null],

  // Action Verbs
  ["가르치다", ["verb", "verb_action"], "to teach", ["가리키다", "기다리다"], ["가르칩니다", "가르쳐요", "가르쳤습니다", "가르쳤어요", "가르치겠습니다", "가르칠 거예요"]],
  ["좋아하다", ["verb", "verb_action"], "to like", ["조용하다", "중요하다"], ["좋아합니다", "좋아해요", "좋아했습니다", "좋아했어요", "좋아하겠습니다", "좋아할 거예요"]],
  ["쉬다", ["verb", "verb_action"], "to take a rest", ["쉽다", "쉬다"], ["쉽니다", "쉬어요", "쉬었습니다", "쉬었어요", "쉬겠습니다", "쉴 거예요"]],
  ["식사하다", ["verb", "verb_action"], "to have a meal", ["세수하다", "시작하다"], ["식사합니다", "식사해요", "식사했습니다", "식사했어요", "식사하겠습니다", "식사할 거예요"]],

  // Descriptive Verbs / Adjectives
  ["넓다", ["adjective", "descriptive"], "to be wide", ["늙다", "넘다"], ["넓습니다", "넓어요", "넓었습니다", "넓었어요", "넓겠습니다", "넓을 거예요"]],
  ["아름답다", ["adjective", "descriptive"], "to be beautiful", ["아프다", "가볍다"], ["아름답습니다", "아름다워요", "아름다웠습니다", "아름다웠어요", "아름답겠습니다", "아름다울 거예요"]],
  ["바쁘다", ["adjective", "descriptive"], "to be busy", ["예쁘다", "나쁘다"], ["바쁩니다", "바빠요", "바빴습니다", "바빴어요", "바쁘겠습니다", "바쁠 거예요"]],
  ["한가하다", ["adjective", "descriptive"], "to be idle", ["건강하다", "피곤하다"], ["한가합니다", "한가해요", "한가했습니다", "한가했어요", "한가하겠습니다", "한가할 거예요"]],
  ["더럽다", ["adjective", "descriptive"], "to be dirty", ["두렵다", "어렵다"], ["더럽습니다", "더러워요", "더러웠습니다", "더러웠어요", "더럽겠습니다", "더러울 거예요"]],
  ["깨끗하다", ["adjective", "descriptive"], "to be clean", ["따뜻하다", "특별하다"], ["깨끗합니다", "깨끗해요", "깨끗했습니다", "깨끗했어요", "깨끗하겠습니다", "깨끗할 거예요"]],
  ["복잡하다", ["adjective", "descriptive"], "to be complicated", ["부족하다", "복습하다"], ["복잡합니다", "복잡해요", "복잡했습니다", "복잡했어요", "복잡하겠습니다", "복잡할 거예요"]],
  ["친절하다", ["adjective", "descriptive"], "to be kind", ["안전하다", "완전하다"], ["친절합니다", "친절해요", "친절했습니다", "친절했어요", "친절하겠습니다", "친절할 거예요"]],
  ["재미있다", ["adjective", "descriptive"], "to be interesting", ["맛있다", "멋있다"], ["재미있습니다", "재미있어요", "재미있었습니다", "재미있었어요", "재미있겠습니다", "재미있을 거예요"]],
  ["재미없다", ["adjective", "descriptive"], "to be boring", ["맛없다", "재미있다"], ["재미없습니다", "재미없어요", "재미없었습니다", "재미없었어요", "재미없겠습니다", "재미없을 거예요"]],
  ["특별하다", ["adjective", "descriptive"], "to be special", ["특이하다", "투명하다"], ["특별합니다", "특별해요", "특별했습니다", "특별했어요", "특별하겠습니다", "특별할 거예요"]],

  // --- BATCH 4 ---
  // Food & Drink
  ["과일", ["food", "noun"], "fruit", ["과자", "주일"], null],
  ["수박", ["food", "noun"], "watermelon", ["호박", "음악"], null],
  ["배", ["food", "noun", "vehicle"], "pear/boat/stomach", ["개", "새"], null],
  ["포도", ["food", "noun"], "grape", ["파도", "도로"], null],
  ["체리", ["food", "noun"], "cherry", ["머리", "허리"], null],
  ["초밥", ["food", "noun"], "sushi", ["김밥", "국밥"], null],
  ["녹차", ["drink", "noun"], "green tea", ["홍차", "기차"], null],
  ["유자차", ["drink", "noun"], "citron tea", ["자동차", "보리차"], null],
  ["음식", ["food", "noun"], "food", ["음악", "간식"], null],

  // Animals
  ["개", ["animal", "noun"], "dog", ["배", "새"], null],

  // Objects, Vehicles, and General Nouns
  ["지하철", ["vehicle", "noun"], "subway", ["기차", "자전거"], null],
  ["자전거", ["vehicle", "noun"], "bicycle", ["자동차", "오토바이"], null],
  ["선물", ["object", "noun"], "present", ["건물", "식물"], null],
  ["생일", ["noun", "time"], "birthday", ["생활", "생선"], null],
  ["주말", ["noun", "time"], "weekend", ["주변", "양말"], null],
  ["일요일", ["noun", "time"], "Sunday", ["월요일", "금요일"], null],

  // Action Verbs (ㄹ-irregular)
  ["놀다", ["verb", "verb_action"], "to play", ["날다", "늘다"], ["놉니다", "놀아요", "놀았습니다", "놀았어요", "놀겠습니다", "놀 거예요"]],
  ["살다", ["verb", "verb_action"], "to live", ["사다", "팔다"], ["삽니다", "살아요", "살았습니다", "살았어요", "살겠습니다", "살 거예요"]],
  ["열다", ["verb", "verb_action"], "to open", ["얼다", "닫다"], ["엽니다", "열아요", "열었습니다", "열었어요", "열겠습니다", "열 거예요"]],
  ["만들다", ["verb", "verb_action"], "to make", ["만지다", "흔들다"], ["만듭니다", "만들어요", "만들었습니다", "만들었어요", "만들겠습니다", "만들 거예요"]],
  
  // Other Action Verbs
  ["일어나다", ["verb", "verb_action"], "to wake up", ["태어나다", "일하다"], ["일어납니다", "일어나요", "일어났습니다", "일어났어요", "일어나겠습니다", "일어날 거예요"]],
  ["쇼핑하다", ["verb", "verb_action"], "to shop", ["수영하다", "식사하다"], ["쇼핑합니다", "쇼핑해요", "쇼핑했습니다", "쇼핑했어요", "쇼핑하겠습니다", "쇼핑할 거예요"]],
  ["운전하다", ["verb", "verb_action"], "to drive", ["안전하다", "완전하다"], ["운전합니다", "운전해요", "운전했습니다", "운전했어요", "운전하겠습니다", "운전할 거예요"]],
  ["주다", ["verb", "verb_action"], "to give", ["추다", "죽다"], ["줍니다", "줘요", "주었습니다", "주었어요", "주겠습니다", "줄 거예요"]],
  ["받다", ["verb", "verb_action"], "to receive", ["닫다", "걷다"], ["받습니다", "받아요", "받았습니다", "받았어요", "받겠습니다", "받을 거예요"]],

  // Descriptive Verbs / Adjectives (ㄹ-irregular, ㅂ-irregular, and regular)
  ["똑똑하다", ["adjective", "descriptive"], "to be smart", ["따뜻하다", "뚱뚱하다"], ["똑똑합니다", "똑똑해요", "똑똑했습니다", "똑똑했어요", "똑똑하겠습니다", "똑똑할 거예요"]],
  ["멀다", ["adjective", "descriptive"], "to be far", ["머리", "몰다"], ["멉니다", "멀어요", "멀았습니다", "멀았어요", "멀겠습니다", "멀 거예요"]],
  ["길다", ["adjective", "descriptive"], "to be long", ["걷다", "기다리다"], ["깁니다", "길어요", "길았습니다", "길았어요", "길겠습니다", "길 거예요"]],
  ["시다", ["adjective", "descriptive"], "to be sour", ["쉬다", "식다"], ["십니다", "셔요", "셨습니다", "셨어요", "시겠습니다", "실 거예요"]],
  ["달다", ["adjective", "descriptive"], "to be sweet", ["닫다", "다르다"], ["답니다", "달아요", "달았습니다", "달았어요", "달겠습니다", "달 거예요"]],
  ["맵다", ["adjective", "descriptive"], "to be spicy", ["밉다", "덥다"], ["맵습니다", "매워요", "매웠습니다", "매웠어요", "맵겠습니다", "매울 거예요"]],

  // --- BATCH 5 ---
  // Time
  ["월요일", ["noun", "time"], "Monday", ["일요일", "화요일"], null],
  ["화요일", ["noun", "time"], "Tuesday", ["수요일", "월요일"], null],
  ["수요일", ["noun", "time"], "Wednesday", ["목요일", "화요일"], null],
  ["목요일", ["noun", "time"], "Thursday", ["금요일", "수요일"], null],
  ["금요일", ["noun", "time"], "Friday", ["토요일", "목요일"], null],
  ["토요일", ["noun", "time"], "Saturday", ["일요일", "금요일"], null],
  ["밤", ["noun", "time"], "night", ["낮", "방"], null],
  ["낮", ["noun", "time"], "daytime", ["밤", "낫"], null],

  // Sports & Activities
  ["축구", ["sport", "activity", "noun"], "soccer", ["농구", "야구"], null],
  ["농구", ["sport", "activity", "noun"], "basketball", ["축구", "배구"], null],
  ["서핑", ["sport", "activity", "noun"], "surfing", ["쇼핑", "캠핑"], null],
  ["골프", ["sport", "activity", "noun"], "golf", ["캠프", "텐트"], null],
  ["탁구", ["sport", "activity", "noun"], "table tennis", ["야구", "축구"], null],
  ["스키", ["sport", "activity", "noun"], "skiing", ["스케이트", "스노보드"], null],
  ["스케이트", ["sport", "activity", "noun"], "ice skating", ["스키", "스노보드"], null],
  ["스노보드", ["sport", "activity", "noun"], "snowboarding", ["스키", "스케이트"], null],
  ["발레", ["sport", "activity", "noun"], "ballet", ["빨래", "벌레"], null],

  // Places, Objects & People
  ["미용실", ["place", "noun"], "beauty salon", ["사무실", "교실"], null],
  ["학원", ["place", "noun"], "academy", ["병원", "공원"], null],
  ["사장님", ["person", "noun"], "boss", ["선생님", "부장님"], null],
  ["종업원", ["person", "noun"], "employee", ["회사원", "은행원"], null],
  ["선글라스", ["object", "clothing", "noun"], "sunglasses", ["안경", "유리"], null],
  ["시험", ["object", "noun"], "test/exam", ["시간", "시계"], null],
  ["음악", ["media", "noun"], "music", ["음식", "사막"], null],

  // Action Verbs (ㄷ-irregular)
  ["걷다", ["verb", "verb_action"], "to walk", ["걸다", "닫다"], ["걷습니다", "걸어요", "걸었습니다", "걸었어요", "걷겠습니다", "걸을 거예요"]],
  ["묻다", ["verb", "verb_action"], "to ask", ["물다", "믿다"], ["묻습니다", "물어요", "물었습니다", "물었어요", "묻겠습니다", "물을 거예요"]],
  ["싣다", ["verb", "verb_action"], "to load", ["신다", "쉬다"], ["싣습니다", "실어요", "실었습니다", "실었어요", "싣겠습니다", "실을 거예요"]],
  
  // Action Verbs (Regular & 하다)
  ["끝나다", ["verb", "verb_action"], "to finish", ["떠나다", "만나다"], ["끝납니다", "끝나요", "끝났습니다", "끝났어요", "끝나겠습니다", "끝날 거예요"]],
  ["치다", ["verb", "verb_action"], "to hit/play", ["차다", "타다"], ["칩니다", "쳐요", "쳤습니다", "쳤어요", "치겠습니다", "칠 거예요"]],
  ["타다", ["verb", "verb_action"], "to ride", ["차다", "사다"], ["탑니다", "타요", "탔습니다", "탔어요", "타겠습니다", "탈 거예요"]],
  ["등산하다", ["verb", "verb_action"], "to climb a mountain", ["운동하다", "수영하다"], ["등산합니다", "등산해요", "등산했습니다", "등산했어요", "등산하겠습니다", "등산할 거예요"]],
  ["여행하다", ["verb", "verb_action"], "to travel", ["요리하다", "이야기하다"], ["여행합니다", "여행해요", "여행했습니다", "여행했어요", "여행하겠습니다", "여행할 거예요"]],
  ["청소하다", ["verb", "verb_action"], "to clean", ["취소하다", "식사하다"], ["청소합니다", "청소해요", "청소했습니다", "청소했어요", "청소하겠습니다", "청소할 거예요"]],
  ["빨래하다", ["verb", "verb_action"], "to do laundry", ["발레하다", "노래하다"], ["빨래합니다", "빨래해요", "빨래했습니다", "빨래했어요", "빨래하겠습니다", "빨래할 거예요"]],
  ["데이트하다", ["verb", "verb_action"], "to go on a date", ["다이어트하다", "운동하다"], ["데이트합니다", "데이트해요", "데이트했습니다", "데이트했어요", "데이트하겠습니다", "데이트할 거예요"]],
  ["돕다", ["verb", "verb_action"], "to help", ["덥다", "입다"], ["돕습니다", "도와요", "도왔습니다", "도왔어요", "돕겠습니다", "도울 거예요"]],

  // Descriptive Verbs / Adjectives
  ["어렵다", ["adjective", "descriptive"], "to be difficult", ["두렵다", "더럽다"], ["어렵습니다", "어려워요", "어려웠습니다", "어려웠어요", "어렵겠습니다", "어려울 거예요"]],
  ["쉽다", ["adjective", "descriptive"], "to be easy", ["쉬다", "싫다"], ["쉽습니다", "쉬워요", "쉬웠습니다", "쉬웠어요", "쉽겠습니다", "쉬울 거예요"]],
  ["귀엽다", ["adjective", "descriptive"], "to be cute", ["가볍다", "무겁다"], ["귀엽습니다", "귀여워요", "귀여웠습니다", "귀여웠어요", "귀엽겠습니다", "귀여울 거예요"]],
  ["좁다", ["adjective", "descriptive"], "to be narrow", ["춥다", "적다"], ["좁습니다", "좁아요", "좁았습니다", "좁았어요", "좁겠습니다", "좁을 거예요"]],
  ["심심하다", ["adjective", "descriptive"], "to be bored", ["조심하다", "피곤하다"], ["심심합니다", "심심해요", "심심했습니다", "심심했어요", "심심하겠습니다", "심심할 거예요"]],

  // --- BATCH 6 ---
  // Time
  ["여름", ["noun", "time"], "summer", ["겨울", "가을"], null],
  ["겨울", ["noun", "time"], "winter", ["여름", "거울"], null],
  ["방학", ["noun", "time"], "vacation", ["방향", "수학"], null],

  // Places
  ["놀이공원", ["place", "noun"], "amusement park", ["동물원", "공원"], null],
  ["극장", ["place", "noun"], "theatre", ["식당", "시장"], null],
  ["동물원", ["place", "noun"], "zoo", ["놀이공원", "공원"], null],
  ["미술관", ["place", "noun"], "art gallery", ["박물관", "도서관"], null],
  ["박물관", ["place", "noun"], "museum", ["미술관", "도서관"], null],

  // Objects & People
  ["일기", ["object", "noun"], "diary", ["딸기", "아기"], null],
  ["도자기", ["object", "noun"], "pottery", ["돼지고기", "소고기"], null],
  ["놀이기구", ["object", "noun"], "amusement rides", ["가구", "야구"], null],
  ["회전목마", ["object", "vehicle", "noun"], "carousel", ["자동차", "기차"], null],
  ["약속", ["object", "noun"], "appointment", ["가족", "목욕"], null],
  ["형님", ["person", "noun"], "older brother (formal)", ["선생님", "사장님"], null],

  // Activities
  ["스노클링", ["sport", "activity", "noun"], "snorkeling", ["쇼핑", "서핑"], null],
  ["미식축구", ["sport", "activity", "noun"], "American football", ["축구", "농구"], null],

  // Action Verbs
  ["낚시하다", ["verb", "verb_action"], "to fish", ["날씨", "택시"], ["낚시합니다", "낚시해요", "낚시했습니다", "낚시했어요", "낚시하겠습니다", "낚시할 거예요"]],
  ["깜빡하다", ["verb", "verb_action"], "to forget", ["깜짝", "시작하다"], ["깜빡합니다", "깜빡해요", "깜빡했습니다", "깜빡했어요", "깜빡하겠습니다", "깜빡할 거예요"]],
  ["빌리다", ["verb", "verb_action"], "to borrow", ["밀리다", "버리다"], ["빌립니다", "빌려요", "빌렸습니다", "빌렸어요", "빌리겠습니다", "빌릴 거예요"]],

  // Descriptive Verbs / Adjectives
  ["슬프다", ["adjective", "descriptive"], "to be sad", ["아프다", "예쁘다"], ["슬픕니다", "슬퍼요", "슬펐습니다", "슬펐어요", "슬프겠습니다", "슬플 거예요"]],
  ["비싸다", ["adjective", "descriptive"], "to be expensive", ["싸다", "바쁘다"], ["비쌉니다", "비싸요", "비쌌습니다", "비쌌어요", "비싸겠습니다", "비쌀 거예요"]],
  ["싸다", ["adjective", "descriptive"], "to be cheap", ["사다", "비싸다"], ["쌉니다", "싸요", "쌌습니다", "쌌어요", "싸겠습니다", "쌀 거예요"]],
  ["지루하다", ["adjective", "descriptive"], "to be boring", ["피곤하다", "중요하다"], ["지루합니다", "지루해요", "지루했습니다", "지루했어요", "지루하겠습니다", "지루할 거예요"]],
  ["무섭다", ["adjective", "descriptive"], "to be scary", ["무겁다", "귀엽다"], ["무섭습니다", "무서워요", "무서웠습니다", "무서웠어요", "무섭겠습니다", "무서울 거예요"]],
  ["잘생기다", ["adjective", "descriptive"], "to be handsome", ["못생기다", "재미있다"], ["잘생깁니다", "잘생겨요", "잘생겼습니다", "잘생겼어요", "잘생기겠습니다", "잘생길 거예요"]]
];

const sentences = [
  {
    id: 1,
    template: "{cat:pronoun:p1}{particle:은/는} {cat:food:f1}{particle:을/를} {cat:verb_food}.",
    translations: {
      present: "{p1} eat {f1}.",
      past: "{p1} ate {f1}.",
      future: "{p1} will eat {f1}."
    }
  },
  {
    id: 2,
    template: "{cat:pronoun:p1}{particle:은/는} {cat:drink:d1}{particle:을/를} {cat:verb_drink}.",
    translations: {
      present: "{p1} drink {d1}.",
      past: "{p1} drank {d1}.",
      future: "{p1} will drink {d1}."
    }
  },
  {
    id: 3,
    template: "{cat:person:p1}{particle:은/는} {cat:place:pl1}{particle:에} {cat:verb_move}.",
    translations: {
      present: "The {p1} goes to the {pl1}.",
      past: "The {p1} went to the {pl1}.",
      future: "The {p1} will go to the {pl1}."
    }
  },
  {
    id: 4,
    template: "{cat:pronoun:p1}{particle:은/는} {cat:media:m1}{particle:을/를} {cat:verb_media}.",
    translations: {
      present: "{p1} consume {m1}.",
      past: "{p1} consumed {m1}.",
      future: "{p1} will consume {m1}."
    }
  },
  {
    id: 5,
    template: "{cat:person:p1}{particle:이/가} {cat:clothing:c1}{particle:을/를} {verb:사다}.",
    translations: {
      present: "The {p1} buys {c1}.",
      past: "The {p1} bought {c1}.",
      future: "The {p1} will buy {c1}."
    }
  },
  {
    id: 6,
    template: "{cat:pronoun:p1}{particle:은/는} {cat:clothing:c1}{particle:을/를} {verb:입다}.",
    translations: {
      present: "{p1} wear {c1}.",
      past: "{p1} wore {c1}.",
      future: "{p1} will wear {c1}."
    }
  },
  {
    id: 7,
    template: "{cat:place:pl1}{particle:이/가} 아주 {cat:descriptive:adj1}.",
    translations: {
      present: "The {pl1} is very {adj1}.",
      past: "The {pl1} was very {adj1}.",
      future: "The {pl1} will be very {adj1}."
    }
  },
  {
    id: 8,
    template: "{cat:pronoun:p1}{particle:은/는} {cat:place:pl1}{particle:에}서 {cat:person:p2}{particle:을/를} {verb:만나다}.",
    translations: {
      present: "{p1} meet {p2} at the {pl1}.",
      past: "{p1} met {p2} at the {pl1}.",
      future: "{p1} will meet {p2} at the {pl1}."
    }
  },
  {
    id: 9,
    template: "{cat:animal:a1}{particle:은/는} 아주 {cat:descriptive:adj1}.",
    translations: {
      present: "The {a1} is very {adj1}.",
      past: "The {a1} was very {adj1}.",
      future: "The {a1} will be very {adj1}."
    }
  },
  {
    id: 10,
    template: "{cat:profession:p1}{particle:이/가} {cat:food:f1}{particle:을/를} {verb:먹다}.",
    translations: {
      present: "The {p1} eat {f1}.",
      past: "The {p1} ate {f1}.",
      future: "The {p1} will eat {f1}."
    }
  },
  {
    id: 11,
    template: "{cat:person:p1}{particle:은/는} {cat:place:pl1}{particle:에}서 {cat:object:o1}{particle:을/를} {verb:씻다}.",
    translations: {
      present: "The {p1} wash {o1} at the {pl1}.",
      past: "The {p1} washed {o1} at the {pl1}.",
      future: "The {p1} will wash {o1} at the {pl1}."
    }
  },
  {
    id: 12,
    template: "{cat:profession:p1}{particle:은/는} {cat:object:o1}{particle:을/를} {verb:긁다}.",
    translations: {
      present: "The {p1} scratch {o1}.",
      past: "The {p1} scratched {o1}.",
      future: "The {p1} will scratch {o1}."
    }
  },
  {
    id: 13,
    template: "{cat:place:pl1}{particle:은/는} {cat:descriptive:adj1}.",
    translations: {
      present: "The {pl1} is {adj1}.",
      past: "The {pl1} was {adj1}.",
      future: "The {pl1} will be {adj1}."
    }
  },
  {
    id: 14,
    template: "{cat:pronoun:p1}{particle:은/는} {cat:place:pl1}{particle:에}서 {cat:drink:d1}{particle:을/를} {verb:끓다}.",
    translations: {
      present: "{p1} boil {d1} at the {pl1}.",
      past: "{p1} boiled {d1} at the {pl1}.",
      future: "{p1} will boil {d1} at the {pl1}."
    }
  },
  {
    id: 15,
    template: "{cat:person:p1}{particle:은/는} {cat:activity:a1}{particle:을/를} {verb:좋아하다}.",
    translations: {
      present: "{p1} like {a1}.",
      past: "{p1} liked {a1}.",
      future: "{p1} will like {a1}."
    }
  },
  {
    id: 16,
    template: "{cat:person:p1}{particle:은/는} {cat:place:pl1}{particle:에}서 {verb:쉬다}.",
    translations: {
      present: "The {p1} take a rest at the {pl1}.",
      past: "The {p1} took a rest at the {pl1}.",
      future: "The {p1} will take a rest at the {pl1}."
    }
  },
  {
    id: 17,
    template: "{cat:pronoun:p1}{particle:은/는} {cat:place:pl1}{particle:에}서 {cat:media:m1}{particle:을/를} {verb:보다}.",
    translations: {
      present: "{p1} watch {m1} at the {pl1}.",
      past: "{p1} watched {m1} at the {pl1}.",
      future: "{p1} will watch {m1} at the {pl1}."
    }
  },
  {
    id: 18,
    template: "{cat:profession:p1}{particle:이/가} {cat:vehicle:v1}{particle:을/를} {verb:운전하다}.",
    translations: {
      present: "The {p1} drive {v1}.",
      past: "The {p1} drove {v1}.",
      future: "The {p1} will drive {v1}."
    }
  },
  {
    id: 19,
    template: "{cat:person:p1}{particle:은/는} {cat:food:f1}{particle:을/를} {verb:만들다}.",
    translations: {
      present: "{p1} make {f1}.",
      past: "{p1} made {f1}.",
      future: "{p1} will make {f1}."
    }
  },
  {
    id: 20,
    template: "{cat:pronoun:p1}{particle:은/는} {cat:place:pl1}{particle:에}서 {verb:걷다}.",
    translations: {
      present: "{p1} walk at the {pl1}.",
      past: "{p1} walked at the {pl1}.",
      future: "{p1} will walk at the {pl1}."
    }
  },
  {
    id: 21,
    template: "{cat:person:p1}{particle:이/가} {cat:sport:s1}{particle:을/를} {verb:치다}.",
    translations: {
      present: "The {p1} play {s1}.",
      past: "The {p1} played {s1}.",
      future: "The {p1} will play {s1}."
    }
  },
  {
    id: 22,
    template: "{cat:person:p1}{particle:이/가} {cat:place:pl1}{particle:에}서 {cat:object:o1}{particle:을/를} {verb:빌리다}.",
    translations: {
      present: "The {p1} borrow {o1} at the {pl1}.",
      past: "The {p1} borrowed {o1} at the {pl1}.",
      future: "The {p1} will borrow {o1} at the {pl1}."
    }
  }
];

// Helper for distractors (called by app.js)
function getSimilarWord(word) {
  if (typeof vocabulary !== 'undefined') {
    const entry = vocabulary[word];
    if (entry && entry.similar_sounding && entry.similar_sounding.length > 0) {
      const idx = Math.floor(Math.random() * entry.similar_sounding.length);
      return entry.similar_sounding[idx];
    }
  }
  return word; // fallback
}
