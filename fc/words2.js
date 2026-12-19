const CORE_NOUNS_1 = `
# Core Nouns (High Frequency)
사람:person:"""#F1
Meaning: person, human
Example:
사람이 많아요.
There are many people."""
남자:man, male:"""#F1
Example:
그 남자는 키가 커요.
That man is tall."""
여자:woman, female:"""#F1
Example:
여자가 노래해요.
The woman sings."""
아이:child, kid:"""#F1
Example:
아이가 울어요.
The child is crying."""
아기:baby:"""#F1
Example:
아기가 자고 있어요.
The baby is sleeping."""
친구:friend:"""#F1
Example:
친구를 만나요.
I meet a friend."""
가족:family:"""#F1
Example:
가족과 함께 살아요.
I live with my family."""
어머니:mother:"""#F1
Example:
어머니가 요리해요.
My mother cooks."""
아버지:father:"""#F1
Example:
아버지가 일해요.
My father works."""
누나:older sister (male speaker):"""#F2
Example:
누나가 도와줘요.
My older sister helps me."""
동생:younger sibling:"""#F1
Example:
동생이 학교에 가요.
My younger sibling goes to school."""
이름:name:"""#F1
Example:
이름이 뭐예요?
What is your name?"""
나라:country:"""#F1
Example:
한국은 아름다운 나라예요.
Korea is a beautiful country."""
한국:Korea:"""#F1
Example:
한국에 살아요.
I live in Korea."""
세계:world:"""#F2
Hanja: 世界 (world + boundary)
Example:
세계가 넓어요.
The world is wide."""
지구:earth (planet):"""#F2
Hanja: 地球 (earth + sphere)
Example:
지구는 둥글어요.
The Earth is round."""
학교:school:"""#F1
Hanja: 學校 (study + building)
Example:
학교에 가요.
I go to school."""
교실:classroom:"""#F1
Hanja: 敎室 (teach + room)
Example:
교실이 조용해요.
The classroom is quiet."""
학생:student:"""#F1
Hanja: 學生 (study + person)
Example:
학생이 많아요.
There are many students."""
선생님:teacher:"""#F1
Example:
선생님이 설명해요.
The teacher explains."""
교수:professor:"""#F2
Example:
교수가 강의해요.
The professor lectures."""
직업:job, occupation:"""#F1
Hanja: 職業 (duty + work)
Example:
직업이 뭐예요?
What is your job?"""
회사원:office worker:"""#F1
Hanja: 會社員 (company + member)
Example:
회사원이에요.
I am an office worker."""
의사:doctor:"""#F1
Hanja: 醫師 (medicine + professional)
Example:
의사를 만나요.
I meet a doctor."""
간호사:nurse:"""#F1
Example:
간호사가 친절해요.
The nurse is kind."""
경찰관:police officer:"""#F2
Hanja: 警察官
Example:
경찰관이 도와줘요.
The police officer helps."""
가수:singer:"""#F2
Example:
가수가 노래해요.
The singer sings."""
화가:artist (painter):"""#F2
Example:
화가가 그림을 그려요.
The artist paints a picture."""
기자:journalist:"""#F2
Example:
기자가 질문해요.
The journalist asks questions."""
은행:bank:"""#F1
Hanja: 銀行 (silver + institution)
Example:
은행에 가요.
I go to the bank."""
병원:hospital:"""#F1
Hanja: 病院 (illness + institution)
Example:
병원에 갑니다.
I go to the hospital."""
가게:store, shop:"""#F1
Example:
가게가 작아요.
The shop is small."""
식당:restaurant:"""#F1
Hanja: 食堂 (eat + hall)
Example:
식당에서 먹어요.
I eat at a restaurant."""
카페:cafe:"""#F1
Example:
카페에서 커피를 마셔요.
I drink coffee at a cafe."""
도서관:library:"""#F1
Hanja: 圖書館 (books + building)
Example:
도서관에서 공부해요.
I study at the library."""
사무실:office:"""#F1
Example:
사무실에서 일해요.
I work in an office."""
우체국:post office:"""#F2
Hanja: 郵遞局
Example:
우체국에 가요.
I go to the post office."""
기숙사:dormitory:"""#F2
Example:
기숙사에 살아요.
I live in a dormitory."""
편의점:convenience store:"""#F1
Example:
편의점에서 물을 사요.
I buy water at a convenience store."""
백화점:department store:"""#F2
Example:
백화점이 커요.
The department store is big."""
서점:bookstore:"""#F2
Example:
서점에서 책을 사요.
I buy a book at the bookstore."""
`;

const CORE_NOUNS_2 = `
# Core Nouns (Objects, Body, Everyday Items)
머리:head; hair:"""#F1
Example:
머리가 아파요.
My head hurts."""
이마:forehead:"""#F2
Example:
이마에 땀이 나요.
There is sweat on the forehead."""
코:nose:"""#F1
Example:
코가 커요.
The nose is big."""
귀:ear:"""#F1
Example:
귀가 아파요.
My ear hurts."""
눈:eye; snow:"""#F1
Example:
눈이 와요.
It is snowing."""
입:mouth:"""#F1
Example:
입을 열어요.
Open your mouth."""
피부:skin:"""#F1
Example:
피부가 좋아요.
The skin is good."""
허리:waist:"""#F2
Example:
허리가 아파요.
My waist hurts."""
무릎:knee:"""#F2
Example:
무릎을 다쳤어요.
I injured my knee."""
손:hand:"""#F1
Example:
손을 씻어요.
I wash my hands."""
발:foot:"""#F1
Example:
발이 아파요.
My foot hurts."""
옷:clothes:"""#F1
Example:
옷을 입어요.
I wear clothes."""
바지:pants:"""#F1
Example:
바지를 입어요.
I wear pants."""
치마:skirt:"""#F1
Example:
치마를 입어요.
I wear a skirt."""
모자:hat:"""#F1
Example:
모자를 써요.
I wear a hat."""
신발:shoes:"""#F1
Example:
신발을 신어요.
I wear shoes."""
구두:dress shoes:"""#F2
Example:
구두를 신어요.
I wear dress shoes."""
부츠:boots:"""#F2
Example:
부츠를 신어요.
I wear boots."""
외투:coat:"""#F2
Example:
외투를 입어요.
I wear a coat."""
가방:bag:"""#F1
Example:
가방을 들어요.
I carry a bag."""
지갑:wallet:"""#F1
Example:
지갑을 잃어버렸어요.
I lost my wallet."""
돈:money:"""#F1
Example:
돈이 필요해요.
I need money."""
책:book:"""#F1
Example:
책을 읽어요.
I read a book."""
공책:notebook:"""#F1
Example:
공책에 써요.
I write in a notebook."""
연필:pencil:"""#F1
Example:
연필로 써요.
I write with a pencil."""
볼펜:ballpoint pen:"""#F1
Example:
볼펜을 사용해요.
I use a pen."""
지우개:eraser:"""#F1
Example:
지우개로 지워요.
I erase with an eraser."""
필통:pencil case:"""#F2
Example:
필통을 열어요.
I open the pencil case."""
책상:desk:"""#F1
Example:
책상 위에 있어요.
It is on the desk."""
의자:chair:"""#F1
Example:
의자에 앉아요.
I sit on a chair."""
문:door:"""#F1
Example:
문을 열어요.
I open the door."""
창문:window:"""#F1
Example:
창문을 닫아요.
I close the window."""
거울:mirror:"""#F2
Example:
거울을 봐요.
I look in the mirror."""
침대:bed:"""#F1
Example:
침대에서 자요.
I sleep in the bed."""
방:room:"""#F1
Example:
방이 넓어요.
The room is spacious."""
부엌:kitchen:"""#F1
Example:
부엌에서 요리해요.
I cook in the kitchen."""
냉장고:refrigerator:"""#F1
Example:
냉장고를 열어요.
I open the refrigerator."""
텔레비전:television:"""#F1
Example:
텔레비전을 봐요.
I watch TV."""
컴퓨터:computer:"""#F1
Example:
컴퓨터를 사용해요.
I use a computer."""
카메라:camera:"""#F1
Example:
사진을 찍어요.
I take a picture."""
라디오:radio:"""#F2
Example:
라디오를 들어요.
I listen to the radio."""
시계:clock; watch:"""#F1
Example:
시계를 봐요.
I check the time."""
달력:calendar:"""#F2
Example:
달력을 봐요.
I look at the calendar."""
사진:photo:"""#F1
Example:
사진을 찍어요.
I take a photo."""
지도:map:"""#F1
Example:
지도를 봐요.
I look at the map."""
휴대전화:mobile phone:"""#F1
Example:
휴대전화를 사용해요.
I use a mobile phone."""
전화번호:phone number:"""#F1
Example:
전화번호를 적어요.
I write down the phone number."""
휴지:tissue; toilet paper:"""#F1
Example:
휴지를 사용해요.
I use tissue."""
비누:soap:"""#F2
Example:
비누로 씻어요.
I wash with soap."""
수건:towel:"""#F2
Example:
수건으로 닦아요.
I dry with a towel."""
꽃:flower:"""#F1
Example:
꽃이 예뻐요.
The flowers are pretty."""
꽃병:flower vase:"""#F2
Example:
꽃병에 꽃이 있어요.
There are flowers in the vase."""
나무:tree:"""#F1
Example:
나무가 커요.
The tree is big."""
하늘:sky:"""#F1
Example:
하늘이 맑아요.
The sky is clear."""
바다:sea; ocean:"""#F1
Example:
바다가 아름다워요.
The sea is beautiful."""
강:river:"""#F1
Example:
강이 길어요.
The river is long."""
산:mountain:"""#F1
Example:
산에 가요.
I go to the mountain."""
공기:air:"""#F2
Example:
공기가 좋아요.
The air is good."""
햇볕:sunlight:"""#F2
Example:
햇볕이 따뜻해요.
The sunlight is warm."""
`;
const FOOD_1 = `
# Food (Core + Korean Staples)
음식:food:"""#F1 #TOPIK1
Meaning: general term for food
Example:
음식을 먹어요.
I eat food."""
밥:cooked rice; meal:"""#F1 #TOPIK1
Meaning: staple food; also means a meal
Example:
밥을 먹어요.
I eat a meal."""
물:water:"""#F1 #TOPIK1
Example:
물을 마셔요.
I drink water."""
우유:milk:"""#F1 #TOPIK1
Example:
우유를 마셔요.
I drink milk."""
커피:coffee:"""#F1 #TOPIK1
Example:
커피를 마셔요.
I drink coffee."""
차:tea; car:"""#F1 #TOPIK1
Meaning: beverage tea; also means car (context-dependent)
Example:
차를 마셔요.
I drink tea."""
주스:juice:"""#F1 #TOPIK1
Example:
주스를 마셔요.
I drink juice."""
과일:fruit:"""#F1 #TOPIK1
Example:
과일을 먹어요.
I eat fruit."""
사과:apple:"""#F1 #TOPIK1
Example:
사과를 먹어요.
I eat an apple."""
바나나:banana:"""#F1 #TOPIK1
Example:
바나나를 먹어요.
I eat a banana."""
포도:grape:"""#F2 #TOPIK1
Example:
포도를 먹어요.
I eat grapes."""
수박:watermelon:"""#F2 #TOPIK1
Example:
수박이 달아요.
Watermelon is sweet."""
채소:vegetables:"""#F1 #TOPIK1
Hanja: 菜蔬 (greens + vegetables)
Example:
채소를 먹어요.
I eat vegetables."""
고기:meat:"""#F1 #TOPIK1
Example:
고기를 먹어요.
I eat meat."""
생선:fish (as food):"""#F1 #TOPIK1
Hanja: 生鮮 (fresh + fish)
Example:
생선을 먹어요.
I eat fish."""
물고기:fish (animal):"""#F1 #TOPIK1
Example:
물고기가 헤엄쳐요.
The fish swims."""
계란:egg:"""#F1 #TOPIK1
Example:
계란을 먹어요.
I eat eggs."""
두부:tofu:"""#F1 #TOPIK2
Example:
두부를 먹어요.
I eat tofu."""
김밥:kimbap:"""#F1 #TOPIK1
Meaning: rice roll with fillings
Example:
김밥을 먹어요.
I eat kimbap."""
참치김밥:tuna kimbap:"""#F2 #TOPIK2
Example:
참치김밥을 좋아해요.
I like tuna kimbap."""
야채김밥:vegetable kimbap:"""#F2 #TOPIK2
Example:
야채김밥을 먹어요.
I eat vegetable kimbap."""
냉면:cold noodles:"""#F1 #TOPIK2
Example:
냉면을 먹어요.
I eat cold noodles."""
설렁탕:ox bone soup:"""#F2 #TOPIK3
Example:
설렁탕을 먹어요.
I eat seolleongtang."""
빵:bread:"""#F1 #TOPIK1
Example:
빵을 먹어요.
I eat bread."""
소금빵:salt bread:"""#F3 #TOPIK3
Meaning: trendy Korean-style buttery salted bread
Example:
소금빵이 맛있어요.
Salt bread is delicious."""
케이크:cake:"""#F1 #TOPIK1
Example:
케이크를 먹어요.
I eat cake."""
과자:snack; sweets:"""#F1 #TOPIK1
Example:
과자를 먹어요.
I eat snacks."""
초밥:sushi:"""#F1 #TOPIK1
Example:
초밥을 먹어요.
I eat sushi."""
회:sliced raw fish (sashimi):"""#F2 #TOPIK2
Example:
회를 먹어요.
I eat raw fish."""
술:alcohol:"""#F1 #TOPIK1
Example:
술을 마셔요.
I drink alcohol."""
맥주:beer:"""#F1 #TOPIK1
Example:
맥주를 마셔요.
I drink beer."""
소주:soju:"""#F1 #TOPIK1
Example:
소주를 마셔요.
I drink soju."""
녹차:green tea:"""#F2 #TOPIK1
Example:
녹차를 마셔요.
I drink green tea."""
유자차:citron tea:"""#F2 #TOPIK2
Example:
유자차를 마셔요.
I drink citron tea."""
후추:black pepper (spice):"""#F2 #TOPIK2
Example:
후추를 넣어요.
I add pepper."""
고추:chili pepper:"""#F1 #TOPIK1
Example:
고추가 매워요.
The chili pepper is spicy."""
양파:onion:"""#F1 #TOPIK1
Example:
양파를 썰어요.
I cut an onion."""
버섯:mushroom:"""#F1 #TOPIK1
Example:
버섯을 먹어요.
I eat mushrooms."""
굴:oyster; cave:"""#F2 #TOPIK2
Meaning: seafood oyster; also means cave (context-dependent)
Example:
굴을 먹어요.
I eat oysters."""
`;

const VERBS_1 = `
# Verbs (Core)
가다:to go:"""#F1 #TOPIK1
## Conjugation
Present: 가요
Past: 갔어요
Future: 갈 거예요
Formal: 갑니다
Example:
학교에 가요.
I go to school."""
오다:to come:"""#F1 #TOPIK1
## Conjugation
Present: 와요
Past: 왔어요
Future: 올 거예요
Formal: 옵니다
Example:
집에 와요.
I come home."""
먹다:to eat:"""#F1 #TOPIK1
## Conjugation
Present: 먹어요
Past: 먹었어요
Future: 먹을 거예요
Formal: 먹습니다
Example:
밥을 먹어요.
I eat rice."""
마시다:to drink:"""#F1 #TOPIK1
## Conjugation
Present: 마셔요
Past: 마셨어요
Future: 마실 거예요
Formal: 마십니다
Example:
물을 마셔요.
I drink water."""
보다:to see; watch:"""#F1 #TOPIK1
## Conjugation
Present: 봐요
Past: 봤어요
Future: 볼 거예요
Formal: 봅니다
Example:
영화를 봐요.
I watch a movie."""
읽다:to read:"""#F1 #TOPIK1
## Conjugation
Present: 읽어요
Past: 읽었어요
Future: 읽을 거예요
Formal: 읽습니다
Example:
책을 읽어요.
I read a book."""
쓰다:to write; to use:"""#F1 #TOPIK1
## Conjugation
Present: 써요
Past: 썼어요
Future: 쓸 거예요
Formal: 씁니다
Example:
편지를 써요.
I write a letter."""
사다:to buy:"""#F1 #TOPIK1
## Conjugation
Present: 사요
Past: 샀어요
Future: 살 거예요
Formal: 삽니다
Example:
물건을 사요.
I buy something."""
입다:to wear (clothes):"""#F1 #TOPIK1
## Conjugation
Present: 입어요
Past: 입었어요
Future: 입을 거예요
Formal: 입습니다
Example:
옷을 입어요.
I wear clothes."""
만나다:to meet:"""#F1 #TOPIK1
## Conjugation
Present: 만나요
Past: 만났어요
Future: 만날 거예요
Formal: 만납니다
Example:
친구를 만나요.
I meet a friend."""
배우다:to learn:"""#F1 #TOPIK1
## Conjugation
Present: 배워요
Past: 배웠어요
Future: 배울 거예요
Formal: 배웁니다
Example:
한국어를 배워요.
I learn Korean."""
가르치다:to teach:"""#F1 #TOPIK2
## Conjugation
Present: 가르쳐요
Past: 가르쳤어요
Future: 가르칠 거예요
Formal: 가르칩니다
Example:
학생을 가르쳐요.
I teach students."""
기다리다:to wait:"""#F1 #TOPIK1
## Conjugation
Present: 기다려요
Past: 기다렸어요
Future: 기다릴 거예요
Formal: 기다립니다
Example:
버스를 기다려요.
I wait for the bus."""
하다:to do:"""#F1 #TOPIK1
## Conjugation
Present: 해요
Past: 했어요
Future: 할 거예요
Formal: 합니다
Example:
공부해요.
I study."""
좋아하다:to like:"""#F1 #TOPIK1
## Conjugation
Present: 좋아해요
Past: 좋아했어요
Future: 좋아할 거예요
Formal: 좋아합니다
Example:
음식을 좋아해요.
I like food."""
듣다:to listen:"""#F1 #TOPIK1 #irregular-ㄷ
## Conjugation
Present: 들어요 (**듣 → 들**)
Past: 들었어요 (**듣 → 들**)
Future: 들을 거예요
Formal: 듣습니다
Note:
ㄷ changes to ㄹ before a vowel.
Example:
음악을 들어요.
I listen to music."""
걷다:to walk:"""#F1 #TOPIK2 #irregular-ㄷ
## Conjugation
Present: 걸어요 (**걷 → 걸**)
Past: 걸었어요 (**걷 → 걸**)
Future: 걸을 거예요
Formal: 걷습니다
Note:
ㄷ changes to ㄹ before a vowel.
Example:
공원을 걸어요.
I walk in the park."""
묻다:to ask:"""#F1 #TOPIK2 #irregular-ㄷ
## Conjugation
Present: 물어요 (**묻 → 물**)
Past: 물었어요 (**묻 → 물**)
Future: 물을 거예요
Formal: 묻습니다
Example:
질문을 물어요.
I ask a question."""
닫다:to close:"""#F1 #TOPIK1
## Conjugation
Present: 닫아요
Past: 닫았어요
Future: 닫을 거예요
Formal: 닫습니다
Example:
문을 닫아요.
I close the door."""
열다:to open:"""#F1 #TOPIK1
## Conjugation
Present: 열어요
Past: 열었어요
Future: 열 거예요
Formal: 엽니다
Example:
문을 열어요.
I open the door."""
살다:to live:"""#F1 #TOPIK1
## Conjugation
Present: 살아요
Past: 살았어요
Future: 살 거예요
Formal: 삽니다
Example:
서울에 살아요.
I live in Seoul."""
일하다:to work:"""#F1 #TOPIK1
## Conjugation
Present: 일해요
Past: 일했어요
Future: 일할 거예요
Formal: 일합니다
Example:
회사에서 일해요.
I work at a company."""
쉬다:to rest:"""#F1 #TOPIK1
## Conjugation
Present: 쉬어요
Past: 쉬었어요
Future: 쉴 거예요
Formal: 쉽니다
Example:
집에서 쉬어요.
I rest at home."""
놀다:to play; hang out:"""#F1 #TOPIK1
## Conjugation
Present: 놀아요
Past: 놀았어요
Future: 놀 거예요
Formal: 놉니다
Example:
친구와 놀아요.
I hang out with a friend."""
운동하다:to exercise:"""#F1 #TOPIK1
## Conjugation
Present: 운동해요
Past: 운동했어요
Future: 운동할 거예요
Formal: 운동합니다
Example:
매일 운동해요.
I exercise every day."""
`;
const VERBS_2 = `
# Verbs (Irregular + Daily Use)
주다:to give:"""#F1 #TOPIK1
## Conjugation
Present: 줘요
Past: 줬어요
Future: 줄 거예요
Formal: 줍니다
Example:
선물을 줘요.
I give a gift."""
받다:to receive:"""#F1 #TOPIK1
## Conjugation
Present: 받아요
Past: 받았어요
Future: 받을 거예요
Formal: 받습니다
Example:
선물을 받아요.
I receive a gift."""
빌리다:to borrow:"""#F1 #TOPIK1
## Conjugation
Present: 빌려요
Past: 빌렸어요
Future: 빌릴 거예요
Formal: 빌립니다
Example:
책을 빌려요.
I borrow a book."""
만들다:to make:"""#F1 #TOPIK1
## Conjugation
Present: 만들어요
Past: 만들었어요
Future: 만들 거예요
Formal: 만듭니다
Example:
음식을 만들어요.
I make food."""
알다:to know:"""#F1 #TOPIK1
## Conjugation
Present: 알아요
Past: 알았어요
Future: 알 거예요
Formal: 압니다
Example:
그 사람을 알아요.
I know that person."""
모르다:to not know:"""#F1 #TOPIK1 #irregular-르
Pattern: 르 → ㄹㄹ + 라/러 (모르다 → 몰라요)
## Conjugation
Present: 몰라요 (**모르 → 몰라**)
Past: 몰랐어요 (**모르 → 몰랐**)
Future: 모를 거예요
Formal: 모릅니다
Example:
몰라요.
I don't know."""
돕다:to help:"""#F2 #TOPIK2 #irregular-ㅂ
Pattern: ㅂ → 우/오 before a vowel (돕다 → 도와요)
## Conjugation
Present: 도와요 (**돕 → 도와**)
Past: 도왔어요 (**돕 → 도왔**)
Future: 도울 거예요
Formal: 돕습니다
Example:
친구를 도와요.
I help a friend."""
춥다:to be cold (weather):"""#F1 #TOPIK1 #irregular-ㅂ
Pattern: ㅂ → 우/오 before a vowel (춥다 → 추워요)
## Conjugation
Present: 추워요 (**춥 → 추워**)
Past: 추웠어요 (**춥 → 추웠**)
Future: 추울 거예요
Formal: 춥습니다
Example:
오늘 추워요.
It is cold today."""
덥다:to be hot (weather):"""#F1 #TOPIK1 #irregular-ㅂ
Pattern: ㅂ → 우/오 before a vowel (덥다 → 더워요)
## Conjugation
Present: 더워요 (**덥 → 더워**)
Past: 더웠어요 (**덥 → 더웠**)
Future: 더울 거예요
Formal: 덥습니다
Example:
오늘 더워요.
It is hot today."""
고맙다:to be thankful:"""#F1 #TOPIK1 #irregular-ㅂ
Pattern: ㅂ → 우/오 before a vowel (고맙다 → 고마워요)
## Conjugation
Present: 고마워요 (**고맙 → 고마워**)
Past: 고마웠어요 (**고맙 → 고마웠**)
Future: 고마울 거예요
Formal: 고맙습니다
Example:
정말 고마워요.
Thank you very much."""
아프다:to be sick; hurt:"""#F1 #TOPIK1
## Conjugation
Present: 아파요
Past: 아팠어요
Future: 아플 거예요
Formal: 아픕니다
Example:
배가 아파요.
My stomach hurts."""
배고프다:to be hungry:"""#F1 #TOPIK1
## Conjugation
Present: 배고파요
Past: 배고팠어요
Future: 배고플 거예요
Formal: 배고픕니다
Example:
배고파요.
I am hungry."""
피곤하다:to be tired:"""#F1 #TOPIK1
## Conjugation
Present: 피곤해요
Past: 피곤했어요
Future: 피곤할 거예요
Formal: 피곤합니다
Example:
오늘 피곤해요.
I am tired today."""
좋다:to be good:"""#F1 #TOPIK1
## Conjugation
Present: 좋아요
Past: 좋았어요
Future: 좋을 거예요
Formal: 좋습니다
Example:
날씨가 좋아요.
The weather is good."""
나쁘다:to be bad:"""#F1 #TOPIK1
## Conjugation
Present: 나빠요
Past: 나빴어요
Future: 나쁠 거예요
Formal: 나쁩니다
Example:
기분이 나빠요.
The mood is bad."""
크다:to be big:"""#F1 #TOPIK1
## Conjugation
Present: 커요
Past: 컸어요
Future: 클 거예요
Formal: 큽니다
Example:
집이 커요.
The house is big."""
작다:to be small:"""#F1 #TOPIK1
## Conjugation
Present: 작아요
Past: 작았어요
Future: 작을 거예요
Formal: 작습니다
Example:
방이 작아요.
The room is small."""
많다:to be many:"""#F1 #TOPIK1
## Conjugation
Present: 많아요
Past: 많았어요
Future: 많을 거예요
Formal: 많습니다
Example:
사람이 많아요.
There are many people."""
적다:to be few:"""#F1 #TOPIK1
## Conjugation
Present: 적어요
Past: 적었어요
Future: 적을 거예요
Formal: 적습니다
Example:
시간이 적어요.
There is little time."""
`;
const VERBS_3 = `
# Verbs (Movement, Interaction, Daily Use)
타다:to ride; to get on:"""#F1 #TOPIK1
## Conjugation
Present: 타요
Past: 탔어요
Future: 탈 거예요
Formal: 탑니다
Example:
버스를 타요.
I ride the bus."""
내리다:to get off; descend:"""#F1 #TOPIK1
## Conjugation
Present: 내려요
Past: 내렸어요
Future: 내릴 거예요
Formal: 내립니다
Example:
지하철에서 내려요.
I get off the subway."""
앉다:to sit:"""#F1 #TOPIK1
## Conjugation
Present: 앉아요
Past: 앉았어요
Future: 앉을 거예요
Formal: 앉습니다
Example:
의자에 앉아요.
I sit on a chair."""
서다:to stand:"""#F1 #TOPIK1
## Conjugation
Present: 서요
Past: 섰어요
Future: 설 거예요
Formal: 섭니다
Example:
여기에 서요.
I stand here."""
걷다:to walk:"""#F1 #TOPIK2 #irregular-ㄷ
Pattern: ㄷ → ㄹ before a vowel (걷다 → 걸어요)
## Conjugation
Present: 걸어요 (**걷 → 걸**)
Past: 걸었어요 (**걷 → 걸었**)
Future: 걸을 거예요
Formal: 걷습니다
Example:
길을 걸어요.
I walk on the road."""
달리다:to run:"""#F1 #TOPIK1
## Conjugation
Present: 달려요
Past: 달렸어요
Future: 달릴 거예요
Formal: 달립니다
Example:
공원에서 달려요.
I run in the park."""
들어가다:to go in; enter:"""#F1 #TOPIK1
## Conjugation
Present: 들어가요
Past: 들어갔어요
Future: 들어갈 거예요
Formal: 들어갑니다
Example:
집에 들어가요.
I go into the house."""
나가다:to go out:"""#F1 #TOPIK1
## Conjugation
Present: 나가요
Past: 나갔어요
Future: 나갈 거예요
Formal: 나갑니다
Example:
밖에 나가요.
I go outside."""
올라가다:to go up:"""#F1 #TOPIK1
## Conjugation
Present: 올라가요
Past: 올라갔어요
Future: 올라갈 거예요
Formal: 올라갑니다
Example:
계단을 올라가요.
I go up the stairs."""
내려가다:to go down:"""#F1 #TOPIK1
## Conjugation
Present: 내려가요
Past: 내려갔어요
Future: 내려갈 거예요
Formal: 내려갑니다
Example:
산을 내려가요.
I go down the mountain."""
돌아가다:to return; go back:"""#F1 #TOPIK1
## Conjugation
Present: 돌아가요
Past: 돌아갔어요
Future: 돌아갈 거예요
Formal: 돌아갑니다
Example:
집에 돌아가요.
I return home."""
들어오다:to come in:"""#F1 #TOPIK1
## Conjugation
Present: 들어와요
Past: 들어왔어요
Future: 들어올 거예요
Formal: 들어옵니다
Example:
방에 들어와요.
I come into the room."""
나오다:to come out:"""#F1 #TOPIK1
## Conjugation
Present: 나와요
Past: 나왔어요
Future: 나올 거예요
Formal: 나옵니다
Example:
밖으로 나와요.
I come outside."""
만들다:to make:"""#F1 #TOPIK1
## Conjugation
Present: 만들어요
Past: 만들었어요
Future: 만들 거예요
Formal: 만듭니다
Example:
음식을 만들어요.
I make food."""
쓰다:to write; use; wear (hat/glasses):"""#F1 #TOPIK1
## Conjugation
Present: 써요
Past: 썼어요
Future: 쓸 거예요
Formal: 씁니다
Example:
모자를 써요.
I wear a hat."""
열다:to open:"""#F1 #TOPIK1
## Conjugation
Present: 열어요
Past: 열었어요
Future: 열 거예요
Formal: 엽니다
Example:
문을 열어요.
I open the door."""
닫다:to close:"""#F1 #TOPIK1
## Conjugation
Present: 닫아요
Past: 닫았어요
Future: 닫을 거예요
Formal: 닫습니다
Example:
창문을 닫아요.
I close the window."""
켜다:to turn on:"""#F1 #TOPIK1
## Conjugation
Present: 켜요
Past: 켰어요
Future: 켤 거예요
Formal: 켭니다
Example:
불을 켜요.
I turn on the light."""
끄다:to turn off:"""#F1 #TOPIK1
## Conjugation
Present: 꺼요
Past: 껐어요
Future: 끌 거예요
Formal: 끕니다
Example:
불을 꺼요.
I turn off the light."""
잡다:to grab; catch:"""#F1 #TOPIK1
## Conjugation
Present: 잡아요
Past: 잡았어요
Future: 잡을 거예요
Formal: 잡습니다
Example:
손을 잡아요.
I hold hands."""
놓다:to put down; release:"""#F1 #TOPIK1
## Conjugation
Present: 놓아요
Past: 놓았어요
Future: 놓을 거예요
Formal: 놓습니다
Example:
책을 놓아요.
I put down the book."""
`;
const VERBS_4 = `
# Verbs (Speech, Thinking, Interaction)
말하다:to speak; say:"""#F1 #TOPIK1
## Conjugation
Present: 말해요
Past: 말했어요
Future: 말할 거예요
Formal: 말합니다
Example:
한국어로 말해요.
I speak in Korean."""
이야기하다:to talk; tell (a story):"""#F1 #TOPIK1
## Conjugation
Present: 이야기해요
Past: 이야기했어요
Future: 이야기할 거예요
Formal: 이야기합니다
Example:
친구와 이야기해요.
I talk with a friend."""
듣다:to listen:"""#F1 #TOPIK1 #irregular-ㄷ
Pattern: ㄷ → ㄹ before a vowel (듣다 → 들어요)
## Conjugation
Present: 들어요 (**듣 → 들**)
Past: 들었어요 (**듣 → 들었**)
Future: 들을 거예요
Formal: 듣습니다
Example:
선생님 말을 들어요.
I listen to the teacher."""
묻다:to ask:"""#F1 #TOPIK2 #irregular-ㄷ
Pattern: ㄷ → ㄹ before a vowel (묻다 → 물어요)
## Conjugation
Present: 물어요 (**묻 → 물**)
Past: 물었어요 (**묻 → 물었**)
Future: 물을 거예요
Formal: 묻습니다
Example:
질문을 물어요.
I ask a question."""
대답하다:to answer:"""#F1 #TOPIK1
## Conjugation
Present: 대답해요
Past: 대답했어요
Future: 대답할 거예요
Formal: 대답합니다
Example:
질문에 대답해요.
I answer the question."""
설명하다:to explain:"""#F1 #TOPIK2
## Conjugation
Present: 설명해요
Past: 설명했어요
Future: 설명할 거예요
Formal: 설명합니다
Example:
문제를 설명해요.
I explain the problem."""
질문하다:to ask a question:"""#F1 #TOPIK1
## Conjugation
Present: 질문해요
Past: 질문했어요
Future: 질문할 거예요
Formal: 질문합니다
Example:
선생님께 질문해요.
I ask the teacher a question."""
부탁하다:to request; ask a favor:"""#F1 #TOPIK2
## Conjugation
Present: 부탁해요
Past: 부탁했어요
Future: 부탁할 거예요
Formal: 부탁합니다
Example:
도움을 부탁해요.
I ask for help."""
대화하다:to have a conversation:"""#F1 #TOPIK2
## Conjugation
Present: 대화해요
Past: 대화했어요
Future: 대화할 거예요
Formal: 대화합니다
Example:
친구와 대화해요.
I have a conversation with a friend."""
생각하다:to think:"""#F1 #TOPIK1
## Conjugation
Present: 생각해요
Past: 생각했어요
Future: 생각할 거예요
Formal: 생각합니다
Example:
그것을 생각해요.
I think about that."""
알다:to know:"""#F1 #TOPIK1
## Conjugation
Present: 알아요
Past: 알았어요
Future: 알 거예요
Formal: 압니다
Example:
그 사실을 알아요.
I know that fact."""
모르다:to not know:"""#F1 #TOPIK1 #irregular-르
Pattern: 르 → ㄹㄹ + 라/러 (모르다 → 몰라요)
## Conjugation
Present: 몰라요 (**모르 → 몰라**)
Past: 몰랐어요 (**모르 → 몰랐**)
Future: 모를 거예요
Formal: 모릅니다
Example:
잘 몰라요.
I don’t really know."""
기억하다:to remember:"""#F1 #TOPIK2
## Conjugation
Present: 기억해요
Past: 기억했어요
Future: 기억할 거예요
Formal: 기억합니다
Example:
그 날을 기억해요.
I remember that day."""
잊다:to forget:"""#F1 #TOPIK1
## Conjugation
Present: 잊어요
Past: 잊었어요
Future: 잊을 거예요
Formal: 잊습니다
Example:
약속을 잊어요.
I forget the promise."""
이해하다:to understand:"""#F1 #TOPIK1
## Conjugation
Present: 이해해요
Past: 이해했어요
Future: 이해할 거예요
Formal: 이해합니다
Example:
설명을 이해해요.
I understand the explanation."""
배우다:to learn:"""#F1 #TOPIK1
## Conjugation
Present: 배워요
Past: 배웠어요
Future: 배울 거예요
Formal: 배웁니다
Example:
한국어를 배워요.
I learn Korean."""
가르치다:to teach:"""#F1 #TOPIK2
## Conjugation
Present: 가르쳐요
Past: 가르쳤어요
Future: 가르칠 거예요
Formal: 가르칩니다
Example:
학생을 가르쳐요.
I teach students."""
연습하다:to practice:"""#F1 #TOPIK1
## Conjugation
Present: 연습해요
Past: 연습했어요
Future: 연습할 거예요
Formal: 연습합니다
Example:
발음을 연습해요.
I practice pronunciation."""
`;
const ADJECTIVES_1 = `
# Adjectives (Descriptive Verbs Core)
예쁘다:to be pretty:"""#F1 #TOPIK1
## Conjugation
Present: 예뻐요
Past: 예뻤어요
Future: 예쁠 거예요
Formal: 예쁩니다
Example:
꽃이 예뻐요.
The flower is pretty."""
아름답다:to be beautiful:"""#F1 #TOPIK1 #irregular-ㅂ
Pattern: ㅂ → 우/오 before a vowel (아름답다 → 아름다워요)
## Conjugation
Present: 아름다워요 (**아름답 → 아름다워**)
Past: 아름다웠어요 (**아름답 → 아름다웠**)
Future: 아름다울 거예요
Formal: 아름답습니다
Example:
경치가 아름다워요.
The scenery is beautiful."""
빠르다:to be fast:"""#F1 #TOPIK1 #irregular-르
Pattern: 르 → ㄹㄹ + 라/러 (빠르다 → 빨라요)
## Conjugation
Present: 빨라요 (**빠르 → 빨라**)
Past: 빨랐어요 (**빠르 → 빨랐**)
Future: 빠를 거예요
Formal: 빠릅니다
Example:
차가 빨라요.
The car is fast."""
느리다:to be slow:"""#F1 #TOPIK1
## Conjugation
Present: 느려요
Past: 느렸어요
Future: 느릴 거예요
Formal: 느립니다
Example:
속도가 느려요.
The speed is slow."""
크다:to be big:"""#F1 #TOPIK1
## Conjugation
Present: 커요
Past: 컸어요
Future: 클 거예요
Formal: 큽니다
Example:
집이 커요.
The house is big."""
작다:to be small:"""#F1 #TOPIK1
## Conjugation
Present: 작아요
Past: 작았어요
Future: 작을 거예요
Formal: 작습니다
Example:
방이 작아요.
The room is small."""
많다:to be many:"""#F1 #TOPIK1
## Conjugation
Present: 많아요
Past: 많았어요
Future: 많을 거예요
Formal: 많습니다
Example:
사람이 많아요.
There are many people."""
적다:to be few:"""#F1 #TOPIK1
## Conjugation
Present: 적어요
Past: 적었어요
Future: 적을 거예요
Formal: 적습니다
Example:
시간이 적어요.
There is little time."""
덥다:to be hot (weather):"""#F1 #TOPIK1 #irregular-ㅂ
Pattern: ㅂ → 우/오 before a vowel (덥다 → 더워요)
## Conjugation
Present: 더워요 (**덥 → 더워**)
Past: 더웠어요 (**덥 → 더웠**)
Future: 더울 거예요
Formal: 덥습니다
Example:
오늘 더워요.
It is hot today."""
춥다:to be cold (weather):"""#F1 #TOPIK1 #irregular-ㅂ
Pattern: ㅂ → 우/오 before a vowel (춥다 → 추워요)
## Conjugation
Present: 추워요 (**춥 → 추워**)
Past: 추웠어요 (**춥 → 추웠**)
Future: 추울 거예요
Formal: 춥습니다
Example:
겨울은 추워요.
Winter is cold."""
좋다:to be good:"""#F1 #TOPIK1
## Conjugation
Present: 좋아요
Past: 좋았어요
Future: 좋을 거예요
Formal: 좋습니다
Example:
기분이 좋아요.
The mood is good."""
나쁘다:to be bad:"""#F1 #TOPIK1
## Conjugation
Present: 나빠요
Past: 나빴어요
Future: 나쁠 거예요
Formal: 나쁩니다
Example:
날씨가 나빠요.
The weather is bad."""
맛있다:to be delicious:"""#F1 #TOPIK1
## Conjugation
Present: 맛있어요
Past: 맛있었어요
Future: 맛있을 거예요
Formal: 맛있습니다
Example:
음식이 맛있어요.
The food is delicious."""
재미있다:to be interesting:"""#F1 #TOPIK1
## Conjugation
Present: 재미있어요
Past: 재미있었어요
Future: 재미있을 거예요
Formal: 재미있습니다
Example:
영화가 재미있어요.
The movie is interesting."""
재미없다:to be boring:"""#F1 #TOPIK1
## Conjugation
Present: 재미없어요
Past: 재미없었어요
Future: 재미없을 거예요
Formal: 재미없습니다
Example:
수업이 재미없어요.
The class is boring."""
피곤하다:to be tired:"""#F1 #TOPIK1
## Conjugation
Present: 피곤해요
Past: 피곤했어요
Future: 피곤할 거예요
Formal: 피곤합니다
Example:
오늘 피곤해요.
I am tired today."""
바쁘다:to be busy:"""#F1 #TOPIK1
## Conjugation
Present: 바빠요
Past: 바빴어요
Future: 바쁠 거예요
Formal: 바쁩니다
Example:
요즘 바빠요.
I am busy these days."""
한가하다:to be free; not busy:"""#F1 #TOPIK1
## Conjugation
Present: 한가해요
Past: 한가했어요
Future: 한가할 거예요
Formal: 한가합니다
Example:
오늘 한가해요.
I am free today."""
깨끗하다:to be clean:"""#F1 #TOPIK1
## Conjugation
Present: 깨끗해요
Past: 깨끗했어요
Future: 깨끗할 거예요
Formal: 깨끗합니다
Example:
방이 깨끗해요.
The room is clean."""
더럽다:to be dirty:"""#F1 #TOPIK1
## Conjugation
Present: 더러워요
Past: 더러웠어요
Future: 더러울 거예요
Formal: 더럽습니다
Example:
길이 더러워요.
The street is dirty."""
시끄럽다:to be loud:"""#F1 #TOPIK1 #irregular-ㅂ
Pattern: ㅂ → 우/오 before a vowel (시끄럽다 → 시끄러워요)
## Conjugation
Present: 시끄러워요 (**시끄럽 → 시끄러워**)
Past: 시끄러웠어요 (**시끄럽 → 시끄러웠**)
Future: 시끄러울 거예요
Formal: 시끄럽습니다
Example:
소리가 시끄러워요.
The sound is loud."""
조용하다:to be quiet:"""#F1 #TOPIK1
## Conjugation
Present: 조용해요
Past: 조용했어요
Future: 조용할 거예요
Formal: 조용합니다
Example:
도서관이 조용해요.
The library is quiet."""
`;
const GRAMMAR_1 = `
# Grammar (Core Particles & Connectors)
은/는:topic marker particle:"""#F1 #TOPIK1
Meaning: marks the topic; contrast or general statement
Usage:
저는 학생이에요.
I am a student.
Notes:
은: after consonant
는: after vowel"""
이/가:subject marker particle:"""#F1 #TOPIK1
Meaning: marks the subject; introduces new information
Usage:
고양이가 있어요.
There is a cat.
Notes:
이: after consonant
가: after vowel"""
을/를:object marker particle:"""#F1 #TOPIK1
Meaning: marks the object of a verb
Usage:
책을 읽어요.
I read a book.
Notes:
을: after consonant
를: after vowel"""
에:location/time particle:"""#F1 #TOPIK1
Meaning: location (destination) or time
Usage:
학교에 가요.
I go to school.
세 시에 만나요.
We meet at 3 o'clock."""
에서:location of action particle:"""#F1 #TOPIK1
Meaning: where an action takes place
Usage:
학교에서 공부해요.
I study at school."""
의:possession particle:"""#F1 #TOPIK1
Meaning: indicates possession (like 'of')
Usage:
친구의 책
friend's book"""
와/과:and (noun connector):"""#F1 #TOPIK1
Meaning: connects nouns (formal)
Usage:
친구와 나
me and my friend
Notes:
와: after vowel
과: after consonant"""
하고:and (casual connector):"""#F1 #TOPIK1
Meaning: connects nouns (casual speech)
Usage:
친구하고 영화 봐요.
I watch a movie with a friend."""
그리고:and; then:"""#F1 #TOPIK1
Meaning: connects sentences
Usage:
밥을 먹어요. 그리고 공부해요.
I eat, and then I study."""
하지만:but; however:"""#F1 #TOPIK1
Meaning: contrast between sentences
Usage:
좋아요. 하지만 비싸요.
It is good, but expensive."""
그래서:so; therefore:"""#F1 #TOPIK1
Meaning: cause → result
Usage:
비가 와요. 그래서 집에 있어요.
It rains, so I stay home."""
또는:or (formal):"""#F2 #TOPIK2
Meaning: choice between options
Usage:
커피 또는 차
coffee or tea"""
아니면:or; if not:"""#F1 #TOPIK1
Meaning: alternative (casual/common)
Usage:
커피 아니면 차
coffee or tea"""
도:also; too:"""#F1 #TOPIK1
Meaning: adds inclusion
Usage:
저도 가요.
I go too."""
만:only; just:"""#F1 #TOPIK1
Meaning: limits scope
Usage:
물만 마셔요.
I only drink water."""
부터:from (starting point):"""#F1 #TOPIK1
Meaning: starting point in time/place
Usage:
지금부터 시작해요.
We start now."""
까지:until; to:"""#F1 #TOPIK1
Meaning: endpoint in time/place
Usage:
여기까지 와요.
Come up to here."""
부터...까지:from...to:"""#F1 #TOPIK1
Meaning: range expression
Usage:
아침부터 저녁까지 공부해요.
I study from morning to evening."""
`;
const TIME_1 = `
# Time (Core)
시간:time:"""#F1 #TOPIK1
Example:
시간이 없어요.
I don’t have time."""
지금:now:"""#F1 #TOPIK1
Example:
지금 가요.
I go now."""
오늘:today:"""#F1 #TOPIK1
Example:
오늘 바빠요.
I am busy today."""
어제:yesterday:"""#F1 #TOPIK1
Example:
어제 만났어요.
I met yesterday."""
내일:tomorrow:"""#F1 #TOPIK1
Example:
내일 가요.
I go tomorrow."""
아침:morning:"""#F1 #TOPIK1
Example:
아침에 먹어요.
I eat in the morning."""
점심:lunch; midday:"""#F1 #TOPIK1
Example:
점심을 먹어요.
I eat lunch."""
저녁:dinner; evening:"""#F1 #TOPIK1
Example:
저녁에 만나요.
We meet in the evening."""
밤:night:"""#F1 #TOPIK1
Example:
밤에 자요.
I sleep at night."""
주:week:"""#F1 #TOPIK1
Example:
이번 주에 바빠요.
I am busy this week."""
월:month:"""#F1 #TOPIK1
Example:
다음 달에 가요.
I go next month."""
년:year:"""#F1 #TOPIK1
Example:
올해는 좋아요.
This year is good."""
요일:day of the week:"""#F1 #TOPIK1
Example:
무슨 요일이에요?
What day is it?"""
일요일:Sunday:"""#F1 #TOPIK1
Example:
일요일에 쉬어요.
I rest on Sunday."""
월요일:Monday:"""#F1 #TOPIK1
Example:
월요일에 일해요.
I work on Monday."""
화요일:Tuesday:"""#F1 #TOPIK1
Example:
화요일에 만나요.
We meet on Tuesday."""
수요일:Wednesday:"""#F1 #TOPIK1
Example:
수요일에 공부해요.
I study on Wednesday."""
목요일:Thursday:"""#F1 #TOPIK1
Example:
목요일에 운동해요.
I exercise on Thursday."""
금요일:Friday:"""#F1 #TOPIK1
Example:
금요일에 만나요.
We meet on Friday."""
토요일:Saturday:"""#F1 #TOPIK1
Example:
토요일에 놀아요.
I hang out on Saturday."""
하루:one day:"""#F1 #TOPIK1
Example:
하루 종일 공부해요.
I study all day."""
이틀:two days:"""#F2 #TOPIK2
Example:
이틀 동안 쉬어요.
I rest for two days."""
매일:every day:"""#F1 #TOPIK1
Example:
매일 운동해요.
I exercise every day."""
항상:always:"""#F1 #TOPIK1
Example:
항상 바빠요.
I am always busy."""
자주:often:"""#F1 #TOPIK1
Example:
자주 만나요.
We meet often."""
가끔:sometimes:"""#F1 #TOPIK1
Example:
가끔 가요.
I sometimes go."""
거의:almost:"""#F1 #TOPIK1
Example:
거의 끝났어요.
It is almost finished."""
전:before; ago:"""#F1 #TOPIK1
Example:
한 시간 전에 갔어요.
I went an hour ago."""
후:after; later:"""#F1 #TOPIK1
Example:
식사 후에 만나요.
We meet after the meal."""
시:hour (clock):"""#F1 #TOPIK1
Example:
세 시에 만나요.
We meet at 3 o’clock."""
분:minute:"""#F1 #TOPIK1
Example:
십 분 기다려요.
I wait 10 minutes."""
초:second:"""#F2 #TOPIK2
Example:
몇 초 걸려요.
It takes a few seconds."""
반:half:"""#F1 #TOPIK1
Example:
세 시 반이에요.
It is 3:30."""
정각:on the hour:"""#F2 #TOPIK2
Example:
다섯 시 정각이에요.
It is exactly 5:00."""
쯤:around; about (time):"""#F1 #TOPIK1
Example:
세 시쯤 만나요.
We meet around 3."""
부터:from (time):"""#F1 #TOPIK1
Example:
아침부터 일해요.
I work from morning."""
까지:until (time):"""#F1 #TOPIK1
Example:
저녁까지 공부해요.
I study until evening."""
`;

dataSources.push(mkSrc('core_nouns_1', CORE_NOUNS_1, false));
dataSources.push(mkSrc('core_nouns_2', CORE_NOUNS_2, false));
dataSources.push(mkSrc('food_1', FOOD_1, false));
dataSources.push(mkSrc('verbs_1', VERBS_1, false));
dataSources.push(mkSrc('verbs_2', VERBS_2, false));
dataSources.push(mkSrc('verbs_3', VERBS_3, false));
dataSources.push(mkSrc('verbs_4', VERBS_4, false));
dataSources.push(mkSrc('adjectives_1', ADJECTIVES_1, false));
dataSources.push(mkSrc('grammar_1', GRAMMAR_1, false));
dataSources.push(mkSrc('time_1', TIME_1, false));

renderSources();