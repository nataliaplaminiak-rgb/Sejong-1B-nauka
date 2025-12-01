
import { Word, GrammarPoint, QuizQuestion, ReadingPassage } from './types';

export const VOCABULARY_DATA: Word[] = [
  // --- Chapter 1: Food (음식) ---
  { id: '1-1', korean: '음식', meaning: 'jedzenie', exampleKorean: '저는 한국 음식을 좋아해요.', category: '01. Jedzenie' },
  { id: '1-2', korean: '김치찌개', meaning: 'gulasz kimchi', exampleKorean: '저는 김치찌개를 좋아해요.', category: '01. Jedzenie' },
  { id: '1-3', korean: '된장찌개', meaning: 'gulasz z pasty sojowej', exampleKorean: '제 친구는 된장찌개를 좋아해요.', category: '01. Jedzenie' },
  { id: '1-4', korean: '냉면', meaning: 'zimny makaron (naengmyeon)', exampleKorean: '여름에 냉면을 자주 먹어요.', category: '01. Jedzenie' },
  { id: '1-5', korean: '볶음밥', meaning: 'smażony ryż', exampleKorean: '친구하고 볶음밥을 만들었어요.', category: '01. Jedzenie' },
  { id: '1-6', korean: '잡채', meaning: 'japchae (makaron ze słodkich ziemniaków)', exampleKorean: '어제 잡채를 먹었어요.', category: '01. Jedzenie' },
  { id: '1-7', korean: '떡볶이', meaning: 'tteokbokki (ostre ciastka ryżowe)', exampleKorean: '저는 떡볶이를 못 먹어요.', category: '01. Jedzenie' },
  { id: '1-8', korean: '주문하다', meaning: 'zamawiać', exampleKorean: '우리 비빔밥하고 김치찌개를 주문해요.', category: '01. Jedzenie' },
  { id: '1-9', korean: '선물', meaning: 'prezent', exampleKorean: '생일에 무슨 선물을 받았어요?', category: '01. Jedzenie' },
  { id: '1-10', korean: '받다', meaning: 'dostać, otrzymać', exampleKorean: '무슨 선물을 받고 싶어요?', category: '01. Jedzenie' },
  { id: '1-11', korean: '가장', meaning: 'najbardziej', exampleKorean: '저는 된장찌개를 가장 좋아해요.', category: '01. Jedzenie' },
  { id: '1-12', korean: '맛', meaning: 'smak', exampleKorean: '김치찌개 맛은 어때요?', category: '01. Jedzenie' },
  { id: '1-13', korean: '맵다', meaning: 'ostry (smak)', exampleKorean: '떡볶이는 매워요.', category: '01. Jedzenie' },
  { id: '1-14', korean: '짜다', meaning: 'słony', exampleKorean: '이 국은 조금 짜요.', category: '01. Jedzenie' },
  { id: '1-15', korean: '싱겁다', meaning: 'mdły, bez smaku', exampleKorean: '음식이 싱거워요.', category: '01. Jedzenie' },
  { id: '1-16', korean: '달다', meaning: 'słodki', exampleKorean: '초콜릿은 달아요.', category: '01. Jedzenie' },
  { id: '1-17', korean: '쓰다', meaning: 'gorzki', exampleKorean: '약이 써요.', category: '01. Jedzenie' },
  { id: '1-18', korean: '시다', meaning: 'kwaśny', exampleKorean: '레몬이 셔요.', category: '01. Jedzenie' },

  // --- Chapter 2: Hobby (취미) ---
  { id: '2-1', korean: '취미', meaning: 'hobby', exampleKorean: '취미가 뭐예요?', category: '02. Hobby' },
  { id: '2-2', korean: '그림', meaning: 'obraz, rysunek', exampleKorean: '그림을 그려요.', category: '02. Hobby' },
  { id: '2-3', korean: '그리다', meaning: 'rysować', exampleKorean: '그림을 그려요.', category: '02. Hobby' },
  { id: '2-4', korean: '노래', meaning: 'piosenka', exampleKorean: '노래를 들어요.', category: '02. Hobby' },
  { id: '2-5', korean: '기타', meaning: 'gitara', exampleKorean: '기타를 쳐요.', category: '02. Hobby' },
  { id: '2-6', korean: '신문', meaning: 'gazeta', exampleKorean: '신문을 읽어요.', category: '02. Hobby' },
  { id: '2-7', korean: '빌리다', meaning: 'pożyczać (od kogoś)', exampleKorean: '책을 빌리러 도서관에 가요.', category: '02. Hobby' },
  { id: '2-8', korean: '헬스클럽', meaning: 'siłownia', exampleKorean: '운동을 하러 헬스클럽에 가요.', category: '02. Hobby' },
  { id: '2-9', korean: '은행', meaning: 'bank', exampleKorean: '은행에 왜 가요?', category: '02. Hobby' },
  { id: '2-10', korean: '돈을 찾다', meaning: 'wypłacać pieniądze', exampleKorean: '돈을 찾으러 은행에 가요.', category: '02. Hobby' },
  { id: '2-11', korean: '사무실', meaning: 'biuro', exampleKorean: '세종학당 사무실에 선생님을 만나러 가요.', category: '02. Hobby' },
  { id: '2-12', korean: '독서', meaning: 'czytanie (książek)', exampleKorean: '저는 독서를 좋아해요.', category: '02. Hobby' },
  { id: '2-13', korean: '근처', meaning: 'pobliże, okolica', exampleKorean: '수영을 하러 집 근처 수영장에 가요.', category: '02. Hobby' },

  // --- Chapter 3: Shopping (쇼핑) ---
  { id: '3-1', korean: '옷차림', meaning: 'strój, ubiór', exampleKorean: '오늘 옷차림이 어때요?', category: '03. Zakupy' },
  { id: '3-2', korean: '티셔츠', meaning: 'koszulka (t-shirt)', exampleKorean: '티셔츠를 사고 싶어요.', category: '03. Zakupy' },
  { id: '3-3', korean: '청바지', meaning: 'dżinsy', exampleKorean: '청바지를 샀어요.', category: '03. Zakupy' },
  { id: '3-4', korean: '치마', meaning: 'spódnica', exampleKorean: '치마가 예뻐요.', category: '03. Zakupy' },
  { id: '3-5', korean: '정장', meaning: 'garnitur/garsonka', exampleKorean: '정장을 입었어요.', category: '03. Zakupy' },
  { id: '3-6', korean: '운동복', meaning: 'strój sportowy', exampleKorean: '운동복이 편해요.', category: '03. Zakupy' },
  { id: '3-7', korean: '매다', meaning: 'wiązać (krawat)', exampleKorean: '넥타이를 매요.', category: '03. Zakupy' },
  { id: '3-8', korean: '입다', meaning: 'zakładać (ubranie)', exampleKorean: '티셔츠를 입어요.', category: '03. Zakupy' },
  { id: '3-9', korean: '쓰다', meaning: 'zakładać (nakrycie głowy/okulary)', exampleKorean: '모자를 써요.', category: '03. Zakupy' },
  { id: '3-10', korean: '신다', meaning: 'zakładać (buty/skarpetki)', exampleKorean: '구두를 신어요.', category: '03. Zakupy' },
  { id: '3-11', korean: '바지', meaning: 'spodnie', exampleKorean: '바지를 사고 싶어요.', category: '03. Zakupy' },
  { id: '3-12', korean: '기차역', meaning: 'stacja kolejowa', exampleKorean: '친구가 와서 기차역에 가요.', category: '03. Zakupy' },
  { id: '3-13', korean: '결혼식', meaning: 'ślub/wesele', exampleKorean: '친구 결혼식이 있어서 정장을 샀어요.', category: '03. Zakupy' },
  { id: '3-14', korean: '이유', meaning: 'powód', exampleKorean: '좋아하는 이유가 뭐예요?', category: '03. Zakupy' },
  { id: '3-15', korean: '싸다', meaning: 'tani', exampleKorean: '신발이 싸요.', category: '03. Zakupy' },

  // --- Chapter 4: Adjectives/Features (특징) ---
  { id: '4-1', korean: '크다', meaning: 'duży', exampleKorean: '수박이 커요.', category: '04. Cechy' },
  { id: '4-2', korean: '작다', meaning: 'mały', exampleKorean: '사과가 작아요.', category: '04. Cechy' },
  { id: '4-3', korean: '넓다', meaning: 'szeroki, przestronny', exampleKorean: '집이 넓어요.', category: '04. Cechy' },
  { id: '4-4', korean: '좁다', meaning: 'wąski, ciasny', exampleKorean: '방이 좁아요.', category: '04. Cechy' },
  { id: '4-5', korean: '높다', meaning: 'wysoki', exampleKorean: '하늘이 높아요.', category: '04. Cechy' },
  { id: '4-6', korean: '낮다', meaning: 'niski', exampleKorean: '산이 낮아요.', category: '04. Cechy' },
  { id: '4-7', korean: '길다', meaning: 'długi', exampleKorean: '치마가 길어요.', category: '04. Cechy' },
  { id: '4-8', korean: '짧다', meaning: 'krótki', exampleKorean: '바지가 짧아요.', category: '04. Cechy' },
  { id: '4-9', korean: '비싸다', meaning: 'drogi', exampleKorean: '가방이 비싸요.', category: '04. Cechy' },
  { id: '4-10', korean: '편하다', meaning: 'wygodny', exampleKorean: '옷이 편해요.', category: '04. Cechy' },
  { id: '4-11', korean: '불편하다', meaning: 'niewygodny', exampleKorean: '의자가 불편해요.', category: '04. Cechy' },
  { id: '4-12', korean: '귀엽다', meaning: 'uroczy', exampleKorean: '귀여운 고양이를 보고 있어요.', category: '04. Cechy' },
  { id: '4-13', korean: '점원', meaning: 'ekspedient', exampleKorean: '점원과 유진 씨는 무슨 이야기를 할까요?', category: '04. Cechy' },
  { id: '4-14', korean: '손님', meaning: 'klient, gość', exampleKorean: '손님, 어떠세요?', category: '04. Cechy' },

  // --- Chapter 5: Directions/Location (방향/위치) ---
  { id: '5-1', korean: '방향', meaning: 'kierunek', exampleKorean: '이 방향으로 가세요.', category: '05. Kierunki' },
  { id: '5-2', korean: '올라가다', meaning: 'iść w górę', exampleKorean: '2층으로 올라가세요.', category: '05. Kierunki' },
  { id: '5-3', korean: '내려가다', meaning: 'schodzić w dół', exampleKorean: '지하 1층으로 내려가세요.', category: '05. Kierunki' },
  { id: '5-4', korean: '나가다', meaning: 'wychodzić', exampleKorean: '밖으로 나가세요.', category: '05. Kierunki' },
  { id: '5-5', korean: '들어가다', meaning: 'wchodzić (do środka)', exampleKorean: '안으로 들어가세요.', category: '05. Kierunki' },
  { id: '5-6', korean: '똑바로', meaning: 'prosto', exampleKorean: '왼쪽으로 똑바로 가세요.', category: '05. Kierunki' },
  { id: '5-7', korean: '돌아가다', meaning: 'wracać/zawracać', exampleKorean: '뒤로 돌아가세요.', category: '05. Kierunki' },
  { id: '5-8', korean: '건너가다', meaning: 'przechodzić przez (np. ulicę)', exampleKorean: '은행 앞에서 건너가세요.', category: '05. Kierunki' },
  { id: '5-9', korean: '주차장', meaning: 'parking', exampleKorean: '주차장이 건물 뒤에 있어요.', category: '05. Kierunki' },
  { id: '5-10', korean: '건물', meaning: 'budynek', exampleKorean: '이 건물 지하에 주차장이 있어요.', category: '05. Kierunki' },
  { id: '5-11', korean: '걸리다', meaning: 'trwać (o czasie)', exampleKorean: '시간이 얼마나 걸려요?', category: '05. Kierunki' },
  { id: '5-12', korean: '저쪽', meaning: 'tamta strona', exampleKorean: '교실은 저쪽에 있어요.', category: '05. Kierunki' },
  { id: '5-13', korean: '엘리베이터', meaning: 'winda', exampleKorean: '엘리베이터는 왼쪽에 있어요.', category: '05. Kierunki' },
  { id: '5-14', korean: '약국', meaning: 'apteka', exampleKorean: '약국 옆에 우리 집이 있어요.', category: '05. Kierunki' },
  { id: '5-15', korean: '지도', meaning: 'mapa', exampleKorean: '지도를 보고 길을 찾아 보세요.', category: '05. Kierunki' },

  // --- Chapter 6: Transportation (교통) ---
  { id: '6-1', korean: '교통수단', meaning: 'środek transportu', exampleKorean: '여러분이 자주 타는 교통수단은 뭐예요?', category: '06. Transport' },
  { id: '6-2', korean: '우체국', meaning: 'poczta', exampleKorean: '은행은 우체국 옆에 있어요.', category: '06. Transport' },
  { id: '6-3', korean: '오토바이', meaning: 'motocykl', exampleKorean: '집에 오토바이를 타고 가요.', category: '06. Transport' },
  { id: '6-4', korean: '택시', meaning: 'taksówka', exampleKorean: '백화점에 택시를 타고 갔어요.', category: '06. Transport' },
  { id: '6-5', korean: '기차', meaning: 'pociąg', exampleKorean: '부산에 기차를 타고 갈까요?', category: '06. Transport' },
  { id: '6-6', korean: '지하철', meaning: 'metro', exampleKorean: '학교에 지하철을 타고 가요.', category: '06. Transport' },
  { id: '6-7', korean: '비행기', meaning: 'samolot', exampleKorean: '비행기를 타고 가세요.', category: '06. Transport' },
  { id: '6-8', korean: '갈아타다', meaning: 'przesiadać się', exampleKorean: '버스로 갈아타요.', category: '06. Transport' },
  { id: '6-9', korean: '내리다', meaning: 'wysiadać', exampleKorean: '택시에서 내려요.', category: '06. Transport' },
  { id: '6-10', korean: '가깝다', meaning: 'bliski', exampleKorean: '집에서 회사까지 가까워요.', category: '06. Transport' },
  { id: '6-11', korean: '멀다', meaning: 'daleki', exampleKorean: '세종학당은 집에서 멀어요.', category: '06. Transport' },
  { id: '6-12', korean: '정류장', meaning: 'przystanek', exampleKorean: '버스 정류장에서 호텔까지 어떻게 가요?', category: '06. Transport' },
  { id: '6-13', korean: '미술관', meaning: 'muzeum sztuki', exampleKorean: '오늘 오후에 미술관에 갈까요?', category: '06. Transport' },

  // --- Chapter 7: Travel (여행) ---
  { id: '7-1', korean: '산', meaning: 'góra', exampleKorean: '산이 높아요.', category: '07. Podróże' },
  { id: '7-2', korean: '섬', meaning: 'wyspa', exampleKorean: '섬이 멀어요.', category: '07. Podróże' },
  { id: '7-3', korean: '도시', meaning: 'miasto', exampleKorean: '도시가 커요.', category: '07. Podróże' },
  { id: '7-4', korean: '호수', meaning: 'jezioro', exampleKorean: '호수가 아름다워요.', category: '07. Podróże' },
  { id: '7-5', korean: '여권', meaning: 'paszport', exampleKorean: '여권을 만들어요.', category: '07. Podróże' },
  { id: '7-6', korean: '수영복', meaning: 'strój kąpielowy', exampleKorean: '수영복을 사요.', category: '07. Podróże' },
  { id: '7-7', korean: '구경', meaning: 'zwiedzanie', exampleKorean: '구경을 해요.', category: '07. Podróże' },
  { id: '7-8', korean: '맛집', meaning: 'słynna restauracja', exampleKorean: '맛집에 가요.', category: '07. Podróże' },
  { id: '7-9', korean: '휴가', meaning: 'urlop/wakacje', exampleKorean: '이번 휴가에 여행을 가려고 해요.', category: '07. Podróże' },
  { id: '7-10', korean: '선글라스', meaning: 'okulary przeciwsłoneczne', exampleKorean: '선글라스를 샀어요.', category: '07. Podróże' },
  { id: '7-11', korean: '준비하다', meaning: 'przygotowywać', exampleKorean: '수영복을 준비해요.', category: '07. Podróże' },
  { id: '7-12', korean: '빨리', meaning: 'szybko', exampleKorean: '빨리 여행을 가고 싶어요.', category: '07. Podróże' },

  // --- Chapter 8: Experience (경험) ---
  { id: '8-1', korean: '경험', meaning: 'doświadczenie', exampleKorean: '친구와 여행 경험을 이야기해요.', category: '08. Doświadczenia' },
  { id: '8-2', korean: '거리', meaning: 'ulica', exampleKorean: '거리 구경을 해요.', category: '08. Doświadczenia' },
  { id: '8-3', korean: '축제', meaning: 'festiwal', exampleKorean: '축제에 가요.', category: '08. Doświadczenia' },
  { id: '8-4', korean: '전통 시장', meaning: 'tradycyjny rynek', exampleKorean: '전통 시장에 가요.', category: '08. Doświadczenia' },
  { id: '8-5', korean: '새롭다', meaning: 'nowy', exampleKorean: '새로운 음식을 먹어요.', category: '08. Doświadczenia' },
  { id: '8-6', korean: '공연', meaning: 'występ/spektakl', exampleKorean: '거리 공연을 봐요.', category: '08. Doświadczenia' },
  { id: '8-7', korean: '삼계탕', meaning: 'samgyetang (zupa z kurczaka i żeń-szenia)', exampleKorean: '삼계탕을 먹어요.', category: '08. Doświadczenia' },
  { id: '8-8', korean: '멋있다', meaning: 'fajny, stylowy', exampleKorean: '가수들이 아주 멋있었어요.', category: '08. Doświadczenia' },
  { id: '8-9', korean: '설거지', meaning: 'zmywanie naczyń', exampleKorean: '저녁을 먹은 후에 설거지를 할 거예요.', category: '08. Doświadczenia' },
  { id: '8-10', korean: '샤워하다', meaning: 'brać prysznic', exampleKorean: '책을 읽은 후에 샤워할 거예요.', category: '08. Doświadczenia' },
  { id: '8-11', korean: '다녀오다', meaning: 'wrócić (z podróży/miejsca)', exampleKorean: '여행 잘 다녀왔어요?', category: '08. Doświadczenia' },
  { id: '8-12', korean: '유명하다', meaning: 'sławny', exampleKorean: '유명한 맛집을 찾았어요.', category: '08. Doświadczenia' },

  // --- Chapter 9: Body/Health (신체/건강) ---
  { id: '9-1', korean: '신체', meaning: 'ciało', exampleKorean: '신체가 건강해요.', category: '09. Zdrowie' },
  { id: '9-2', korean: '눈', meaning: 'oko', exampleKorean: '눈이 커요.', category: '09. Zdrowie' },
  { id: '9-3', korean: '귀', meaning: 'ucho', exampleKorean: '귀가 작아요.', category: '09. Zdrowie' },
  { id: '9-4', korean: '코', meaning: 'nos', exampleKorean: '코가 아파요.', category: '09. Zdrowie' },
  { id: '9-5', korean: '입', meaning: 'usta', exampleKorean: '입이 커요.', category: '09. Zdrowie' },
  { id: '9-6', korean: '목', meaning: 'szyja/gardło', exampleKorean: '목이 아파요.', category: '09. Zdrowie' },
  { id: '9-7', korean: '배', meaning: 'brzuch', exampleKorean: '배가 아파요.', category: '09. Zdrowie' },
  { id: '9-8', korean: '팔', meaning: 'ramię', exampleKorean: '팔이 짧아요.', category: '09. Zdrowie' },
  { id: '9-9', korean: '다리', meaning: 'noga', exampleKorean: '다리가 길어요.', category: '09. Zdrowie' },
  { id: '9-10', korean: '감기', meaning: 'przeziębienie', exampleKorean: '감기에 걸렸어요.', category: '09. Zdrowie' },
  { id: '9-11', korean: '아프다', meaning: 'boleć', exampleKorean: '머리가 아파요.', category: '09. Zdrowie' },
  { id: '9-12', korean: '열이 나다', meaning: 'mieć gorączkę', exampleKorean: '열이 나요.', category: '09. Zdrowie' },
  { id: '9-13', korean: '기침', meaning: 'kaszel', exampleKorean: '기침을 해요.', category: '09. Zdrowie' },
  { id: '9-14', korean: '힘들다', meaning: 'trudny, męczący', exampleKorean: '테니스는 힘들지만 재미있어요.', category: '09. Zdrowie' },
  { id: '9-15', korean: '드시다', meaning: 'jeść/pić (honoratywne)', exampleKorean: '따뜻한 물을 자주 드세요.', category: '09. Zdrowie' },

  // --- Chapter 10: Healthy Life (건강한 생활) ---
  { id: '10-1', korean: '건강하다', meaning: 'być zdrowym', exampleKorean: '여러분은 건강을 위해 무엇을 해요?', category: '10. Zdrowe życie' },
  { id: '10-2', korean: '생활', meaning: 'życie (codzienne)', exampleKorean: '건강한 생활을 하고 있어요?', category: '10. Zdrowe życie' },
  { id: '10-3', korean: '꼭', meaning: 'koniecznie/zawsze', exampleKorean: '아침을 꼭 먹어요.', category: '10. Zdrowe życie' },
  { id: '10-4', korean: '웃다', meaning: 'śmiać się', exampleKorean: '자주 웃어요.', category: '10. Zdrowe życie' },
  { id: '10-5', korean: '지키다', meaning: 'przestrzegać/dotrzymywać', exampleKorean: '식사 시간을 잘 지켜요.', category: '10. Zdrowe życie' },
  { id: '10-6', korean: '가끔', meaning: 'czasami', exampleKorean: '가끔 공원에서 자전거를 타요.', category: '10. Zdrowe życie' },
  { id: '10-7', korean: '퇴근', meaning: 'wyjście z pracy', exampleKorean: '퇴근 후에 운동을 해요.', category: '10. Zdrowe życie' },
  { id: '10-8', korean: '요가', meaning: 'joga', exampleKorean: '집에서 요가를 해요.', category: '10. Zdrowe życie' },
  { id: '10-9', korean: '대학교', meaning: 'uniwersytet', exampleKorean: '대학교를 졸업하기 전에 뭘 하고 싶어요?', category: '10. Zdrowe życie' },
  { id: '10-10', korean: '졸업하다', meaning: 'ukończyć szkołę', exampleKorean: '대학교를 졸업하기 전에 친구들하고 여행을 가고 싶어요.', category: '10. Zdrowe życie' },
  { id: '10-11', korean: '팝콘', meaning: 'popcorn', exampleKorean: '영화를 보기 전에 팝콘을 살까요?', category: '10. Zdrowe życie' },
  { id: '10-12', korean: '해외여행', meaning: 'podróż zagraniczna', exampleKorean: '해외여행을 가기 전에 여권을 만들어요.', category: '10. Zdrowe życie' },
  { id: '10-13', korean: '초대하다', meaning: 'zapraszać', exampleKorean: '결혼식에 친구를 초대해요.', category: '10. Zdrowe życie' },
  { id: '10-14', korean: '샐러드', meaning: 'sałatka', exampleKorean: '샐러드를 만들어서 먹어요.', category: '10. Zdrowe życie' },
  { id: '10-15', korean: '제일', meaning: 'najbardziej/najpierw', exampleKorean: '아침에 일어나서 제일 먼저 물을 마셔요.', category: '10. Zdrowe życie' },
  { id: '10-16', korean: '습관', meaning: 'nawyk', exampleKorean: '어떤 좋은 생활 습관이 있어요?', category: '10. Zdrowe życie' },
  { id: '10-17', korean: '일찍', meaning: 'wcześnie', exampleKorean: '저는 아침에 일찍 일어나요.', category: '10. Zdrowe życie' },
  { id: '10-18', korean: '매일', meaning: 'codziennie', exampleKorean: '매일 운동해요.', category: '10. Zdrowe życie' },
  { id: '10-19', korean: '자주', meaning: 'często', exampleKorean: '물을 자주 마셔요.', category: '10. Zdrowe życie' },
  { id: '10-20', korean: '식사', meaning: 'posiłek', exampleKorean: '식사 시간을 잘 지켜요.', category: '10. Zdrowe życie' },

  // --- Chapter 11: Meetings (모임) ---
  { id: '11-1', korean: '모임', meaning: 'spotkanie', exampleKorean: '반 모임을 준비해요.', category: '11. Spotkania' },
  { id: '11-2', korean: '정하다', meaning: 'ustalać/decydować', exampleKorean: '시간을 정해요.', category: '11. Spotkania' },
  { id: '11-3', korean: '예약하다', meaning: 'rezerwować', exampleKorean: '장소를 예약해요.', category: '11. Spotkania' },
  { id: '11-4', korean: '연락', meaning: 'kontakt', exampleKorean: '연락을 해요.', category: '11. Spotkania' },
  { id: '11-5', korean: '모이다', meaning: 'gromadzić się', exampleKorean: '주노 씨 집에서 모일까요?', category: '11. Spotkania' },
  { id: '11-6', korean: '결혼', meaning: 'małżeństwo', exampleKorean: '결혼을 축하해요.', category: '11. Spotkania' },
  { id: '11-7', korean: '축하', meaning: 'gratulacje', exampleKorean: '생일 축하 파티는 어디에서 할까요?', category: '11. Spotkania' },
  { id: '11-8', korean: '초대장', meaning: 'zaproszenie', exampleKorean: '안나 씨가 초대장을 썼어요.', category: '11. Spotkania' },
  { id: '11-9', korean: '함께', meaning: 'razem', exampleKorean: '친구들하고 함께 케이크를 먹었어요.', category: '11. Spotkania' },
  { id: '11-10', korean: '부르다', meaning: 'śpiewać/wołać', exampleKorean: '한국 노래를 부릅니다.', category: '11. Spotkania' },
  { id: '11-11', korean: '춤', meaning: 'taniec', exampleKorean: '춤도 배울 수 있습니다.', category: '11. Spotkania' },

  // --- Chapter 12: Gifts (선물) ---
  { id: '12-1', korean: '졸업식', meaning: 'ceremonia ukończenia szkoły', exampleKorean: '동생 졸업식에 시계를 줄 거예요.', category: '12. Prezenty' },
  { id: '12-2', korean: '어버이날', meaning: 'Dzień Rodziców', exampleKorean: '어버이날에 꽃을 선물했어요.', category: '12. Prezenty' },
  { id: '12-3', korean: '어린이날', meaning: 'Dzień Dziecka', exampleKorean: '어린이날에 게임기를 주고 싶어요.', category: '12. Prezenty' },
  { id: '12-4', korean: '명절', meaning: 'święto narodowe', exampleKorean: '명절 선물을 준비했어요.', category: '12. Prezenty' },
  { id: '12-5', korean: '최근', meaning: 'ostatnio', exampleKorean: '최근에 무슨 선물을 받았어요?', category: '12. Prezenty' },
  { id: '12-6', korean: '지갑', meaning: 'portfel', exampleKorean: '졸업식에 지갑을 받았어요.', category: '12. Prezenty' },
  { id: '12-7', korean: '보내다', meaning: 'wysyłać', exampleKorean: '형한테 사진을 보내고 있어요.', category: '12. Prezenty' },
  { id: '12-8', korean: '편지', meaning: 'list', exampleKorean: '친구에게 편지를 보낼 거예요.', category: '12. Prezenty' },
  { id: '12-9', korean: '인형', meaning: 'lalka/pluszak', exampleKorean: '수지 씨는 인형을 좋아해요.', category: '12. Prezenty' },
  { id: '12-10', korean: '고등학교', meaning: 'liceum', exampleKorean: '동생이 고등학교에 다녀요.', category: '12. Prezenty' },
  { id: '12-11', korean: '입학식', meaning: 'ceremonia rozpoczęcia szkoły', exampleKorean: '내일이 동생 입학식이에요.', category: '12. Prezenty' },
];

export const GRAMMAR_DATA: GrammarPoint[] = [
  // Ch 1
  {
    id: 'g1-1',
    chapter: 1,
    title: '무슨',
    meaning: 'Jaki / Który (przed rzeczownikiem)',
    form: '무슨 + Rzeczownik',
    examples: [
      '무슨 계절을 좋아해요? (Jaką porę roku lubisz?)',
      '무슨 음식을 자주 먹어요? (Jakie jedzenie często jesz?)'
    ],
    explanation: 'Służy do pytania o konkretny rodzaj rzeczownika.'
  },
  {
    id: 'g1-2',
    chapter: 1,
    title: '못',
    meaning: 'Nie móc / Nie potrafić',
    form: '못 + Czasownik',
    examples: [
      '혼자 밥을 못 먹어요. (Nie mogę jeść sam.)',
      '매운 음식을 못 먹어요. (Nie mogę jeść ostrego jedzenia.)'
    ],
    explanation: 'Wyraża brak możliwości lub umiejętności wykonania czynności.'
  },
  // Ch 2
  {
    id: 'g2-1',
    chapter: 2,
    title: '-(으)러 가다',
    meaning: 'Iść w celu zrobienia czegoś',
    form: 'Spółgłoska: -으러 가다 | Samogłoska/ㄹ: -러 가다',
    examples: [
      '돈을 찾으러 은행에 가요. (Idę do banku wypłacić pieniądze.)',
      '책을 빌리러 도서관에 가요. (Idę do biblioteki wypożyczyć książkę.)'
    ],
    explanation: 'Używane z czasownikami ruchu (가다, 오다, 다니다) do wyrażenia celu przemieszczania się.'
  },
  {
    id: 'g2-2',
    chapter: 2,
    title: '도',
    meaning: 'Też / Również',
    form: 'Rzeczownik + 도',
    examples: [
      '저는 축구를 좋아해요. 테니스도 좋아해요. (Lubię piłkę nożną. Tenis też lubię.)',
      '사과를 사요. 그리고 바나나도 사요. (Kupuję jabłka. I kupuję też banany.)'
    ],
    explanation: 'Zastępuje partykuły tematu (은/는) lub dopełnienia (을/를), wskazując na dodanie czegoś do wymienionej wcześniej rzeczy.'
  },
  // Ch 3
  {
    id: 'g3-1',
    chapter: 3,
    title: '-아서/어서 (Powód)',
    meaning: 'Ponieważ / Więc',
    form: 'Samogłoska ㅏ,ㅗ -> -아서 | Inne -> -어서 | 하다 -> 해서',
    examples: [
      '비가 와서 수영을 못 해요. (Pada, więc nie mogę pływać.)',
      '배가 아파서 병원에 갔어요. (Bolał mnie brzuch, więc poszedłem do szpitala.)'
    ],
    explanation: 'Łączy dwa zdania, gdzie pierwsze jest przyczyną drugiego.'
  },
  {
    id: 'g3-2',
    chapter: 3,
    title: '-(으)ㄹ 거예요',
    meaning: 'Czas przyszły / Przypuszczenie',
    form: 'Spółgłoska: -을 거예요 | Samogłoska/ㄹ: -ㄹ 거예요',
    examples: [
      '저녁에 한국 음식을 먹을 거예요. (Wieczorem zjem koreańskie jedzenie.)',
      '내일 신발을 살 거예요. (Jutro kupię buty.)'
    ],
    explanation: 'Wyraża plany na przyszłość lub prawdopodobieństwo.'
  },
  // Ch 4
  {
    id: 'g4-1',
    chapter: 4,
    title: '-(으)ㄴ',
    meaning: 'Modyfikator rzeczownika (Przymiotnik)',
    form: 'Spółgłoska: -은 | Samogłoska/ㄹ: -ㄴ (ㄹ znika)',
    examples: [
      '넓은 침대가 있어요. (Jest szerokie łóżko.)',
      '작은 우산을 사고 싶어요. (Chcę kupić mały parasol.)',
      '예쁜 꽃이 있어요. (Jest ładny kwiat.)'
    ],
    explanation: 'Zmienia przymiotnik w przydawkę, która opisuje rzeczownik stojący za nią.'
  },
  {
    id: 'g4-2',
    chapter: 4,
    title: '-습니다/ㅂ니다, -습니까?/ㅂ니까?',
    meaning: 'Styl formalny (Końcówka zdania)',
    form: 'Spółgłoska: -습니다 | Samogłoska/ㄹ: -ㅂ니다',
    examples: [
      '책을 읽습니다. (Czytam książkę.)',
      '긴 바지가 있습니까? (Czy są długie spodnie?)'
    ],
    explanation: 'Bardzo uprzejmy i oficjalny styl wypowiedzi, używany w wiadomościach, wojsku, czy oficjalnych wystąpieniach.'
  },
  // Ch 5
  {
    id: 'g5-1',
    chapter: 5,
    title: '의문사 (Zaimki pytające)',
    meaning: 'Kto, Gdzie, Co, Kiedy...',
    form: '누구, 어디, 무엇, 언제, 얼마, 몇, 왜',
    examples: [
      '무엇을 좋아해요? (Co lubisz?)',
      '어디에서 해요? (Gdzie to robisz?)',
      '얼마나 배웠어요? (Jak długo się uczyłeś?)'
    ],
    explanation: 'Słowa służące do zadawania pytań szczegółowych.'
  },
  {
    id: 'g5-2',
    chapter: 5,
    title: '(으)로',
    meaning: 'Kierunek (W stronę / Do)',
    form: 'Spółgłoska: -으로 | Samogłoska/ㄹ: -로',
    examples: [
      '오른쪽으로 가세요. (Proszę iść w prawo.)',
      '2층으로 올라가세요. (Proszę wejść na 2 piętro.)'
    ],
    explanation: 'Wskazuje kierunek ruchu.'
  },
  // Ch 6
  {
    id: 'g6-1',
    chapter: 6,
    title: '에서 ... 까지',
    meaning: 'Od ... Do (Miejsca)',
    form: 'Miejsce A + 에서 ... Miejsce B + 까지',
    examples: [
      '집에서 학교까지 어떻게 가요? (Jak dojść z domu do szkoły?)',
      '여기에서 회사까지 멀어요. (Stąd do firmy jest daleko.)'
    ],
    explanation: 'Określa punkt początkowy i końcowy przemieszczania się.'
  },
  {
    id: 'g6-2',
    chapter: 6,
    title: '-아/어요 (Sugestia)',
    meaning: 'Zróbmy... / Może...?',
    form: 'Standardowa koniugacja czasu teraźniejszego użyta jako propozycja.',
    examples: [
      '영화를 봐요. (Obejrzyjmy film.)',
      '같이 점심을 먹어요. (Zjedzmy razem obiad.)',
      '공항에 어떻게 갈까요? 택시를 타고 가요. (Jak pojedziemy na lotnisko? Jedźmy taksówką.)'
    ],
    explanation: 'Używane do proponowania wspólnej czynności.'
  },
  // Ch 7
  {
    id: 'g7-1',
    chapter: 7,
    title: '-(으)려고 하다',
    meaning: 'Zamierzać / Planować',
    form: 'Spółgłoska: -으려고 하다 | Samogłoska/ㄹ: -려고 하다',
    examples: [
      '책을 많이 읽으려고 해요. (Zamierzam dużo czytać.)',
      '이번 휴가에 여행을 가려고 해요. (W ten urlop zamierzam pojechać na wycieczkę.)'
    ],
    explanation: 'Wyraża intencję lub plan zrobienia czegoś.'
  },
  {
    id: 'g7-2',
    chapter: 7,
    title: '-고',
    meaning: 'I (Łącznik zdań)',
    form: 'Temat czasownika/przymiotnika + 고',
    examples: [
      '수지는 텔레비전을 보고 마리는 요리해요. (Suji ogląda TV, a Marie gotuje.)',
      '음식이 맛있고 싸요. (Jedzenie jest smaczne i tanie.)'
    ],
    explanation: 'Służy do wymieniania czynności lub cech w jednym zdaniu.'
  },
  // Ch 8
  {
    id: 'g8-1',
    chapter: 8,
    title: '-(으)ㄴ 후에',
    meaning: 'Po (zrobieniu czegoś)',
    form: 'Spółgłoska: -은 후에 | Samogłoska/ㄹ: -ㄴ 후에',
    examples: [
      '밥을 먹은 후에 물을 마셔요. (Piję wodę po jedzeniu.)',
      '숙제를 한 후에 친구를 만나요. (Spotykam się z przyjacielem po odrobieniu pracy domowej.)'
    ],
    explanation: 'Wskazuje, że jedna czynność następuje po zakończeniu drugiej.'
  },
  {
    id: 'g8-2',
    chapter: 8,
    title: '보다',
    meaning: 'Niż (Porównanie)',
    form: 'Rzeczownik + 보다',
    examples: [
      '수영보다 축구를 더 좋아해요. (Lubię piłkę nożną bardziej niż pływanie.)',
      '버스보다 지하철이 더 빨라요. (Metro jest szybsze niż autobus.)'
    ],
    explanation: 'Używane do porównywania dwóch rzeczy. Dołączane do obiektu, do którego się porównujemy.'
  },
  // Ch 9
  {
    id: 'g9-1',
    chapter: 9,
    title: '-지만',
    meaning: 'Ale / Lecz',
    form: 'Temat czasownika/przymiotnika + 지만',
    examples: [
      '맛있지만 좀 비싸요. (Smaczne, ale trochę drogie.)',
      '한국어 공부는 어렵지만 재미있어요. (Nauka koreańskiego jest trudna, ale ciekawa.)'
    ],
    explanation: 'Łączy dwa zdania o przeciwstawnym znaczeniu.'
  },
  {
    id: 'g9-2',
    chapter: 9,
    title: '-아야/어야 되다',
    meaning: 'Musieć',
    form: 'ㅏ,ㅗ -> -아야 되다 | Inne -> -어야 되다 | 하다 -> 해야 되다',
    examples: [
      '단어를 외워야 돼요. (Muszę uczyć się słówek.)',
      '지금 집에 가야 돼요. (Muszę teraz iść do domu.)'
    ],
    explanation: 'Wyraża obowiązek lub konieczność.'
  },
  // Ch 10
  {
    id: 'g10-1',
    chapter: 10,
    title: '-기 전에',
    meaning: 'Przed (zrobieniem czegoś)',
    form: 'Temat czasownika + 기 전에',
    examples: [
      '저녁을 먹기 전에 손을 씻어요. (Myję ręce przed kolacją.)',
      '자기 전에 책을 읽어요. (Czytam książkę przed snem.)'
    ],
    explanation: 'Wskazuje, że czynność dzieje się wcześniej niż inna.'
  },
  {
    id: 'g10-2',
    chapter: 10,
    title: '-아서/어서 (Kolejność)',
    meaning: 'I wtedy / A potem (Sekwencja)',
    form: 'Koniugacja jak przy "Powód" (-아서/어서/해서)',
    examples: [
      '공원에 가서 산책을 해요. (Idę do parku, a potem spaceruję.)',
      '친구를 만나서 영화를 봐요. (Spotykam przyjaciela i oglądamy film.)'
    ],
    explanation: 'Wskazuje na kolejność zdarzeń, które są ze sobą powiązane.'
  },
  // Ch 11
  {
    id: 'g11-1',
    chapter: 11,
    title: '-(으)ㄹ 수 있다/없다',
    meaning: 'Móc/Potrafić (lub nie)',
    form: 'Spółgłoska: -을 수 있다 | Samogłoska/ㄹ: -ㄹ 수 있다',
    examples: [
      '한국어를 읽을 수 있어요. (Potrafię czytać po koreańsku.)',
      '지금 전화를 받을 수 없어요. (Nie mogę teraz odebrać telefonu.)'
    ],
    explanation: 'Wyraża umiejętność lub możliwość wykonania czynności.'
  },
  {
    id: 'g11-2',
    chapter: 11,
    title: '-고 있다',
    meaning: 'Być w trakcie (Continuous)',
    form: 'Temat czasownika + 고 있다',
    examples: [
      '음악을 듣고 있어요. (Słucham teraz muzyki.)',
      '친구가 밥을 먹고 있어요. (Przyjaciel właśnie je obiad.)'
    ],
    explanation: 'Wyraża czynność trwającą w danym momencie.'
  },
  // Ch 12
  {
    id: 'g12-1',
    chapter: 12,
    title: '에게, 한테',
    meaning: 'Do kogoś / Dla kogoś',
    form: 'Rzeczownik (osoba/zwierzę) + 에게/한테',
    examples: [
      '친구에게 편지를 써요. (Piszę list do przyjaciela.)',
      '동생한테 선물을 줬어요. (Dałem prezent młodszemu rodzeństwu.)'
    ],
    explanation: 'Wskazuje odbiorcę czynności. "한테" jest bardziej potoczne.'
  },
  {
    id: 'g12-2',
    chapter: 12,
    title: '-(으)니까',
    meaning: 'Ponieważ / Bo (Subiektywny powód)',
    form: 'Spółgłoska: -으니까 | Samogłoska/ㄹ: -니까',
    examples: [
      '날씨가 좋으니까 산책을 해요. (Ponieważ pogoda jest ładna, idźmy na spacer.)',
      '배가 고프니까 밥을 먹어요. (Jesteśmy głodni, więc zjedzmy.)'
    ],
    explanation: 'Podaje powód. Często używane w zdaniach proponujących lub rozkazujących (w przeciwieństwie do -아서/어서).'
  }
];

export const QUIZ_DATA: QuizQuestion[] = [
  // --- Chapter 1: Food ---
  { id: 'q-ch1-1', chapter: 1, type: 'grammar', format: 'standard', question: '____ 음식을 좋아해요?', options: ['무슨', '무엇', '어디', '누구'], correctAnswer: '무슨', explanation: 'Przed rzeczownikiem (음식) używamy "무슨" (jaki/który).' },
  { id: 'q-ch1-2', chapter: 1, type: 'grammar', format: 'standard', question: '저는 김치를 ____ 먹어요.', options: ['안', '못', '무슨', '도'], correctAnswer: '못', explanation: '"못" oznacza "nie móc" (brak możliwości). "안" to zwykłe zaprzeczenie.' },
  { id: 'q-ch1-3', chapter: 1, type: 'grammar', format: 'standard', question: '____ 계절을 싫어해요?', options: ['무슨', '언제', '어디', '얼마나'], correctAnswer: '무슨', explanation: 'Używamy "무슨" do pytania o rodzaj (jaka pora roku).' },
  { id: 'q-ch1-4', chapter: 1, type: 'vocabulary', format: 'standard', question: 'Jak jest "ostry" (smak) po koreańsku?', options: ['맵다', '달다', '짜다', '시다'], correctAnswer: '맵다', explanation: '맵다 = Ostry.' },
  { id: 'q-ch1-5', chapter: 1, type: 'sentence', format: 'scramble', question: 'Ułóż: "Nie mogę jeść ostrych rzeczy."', options: ['매운', '것을', '못', '먹어요'], correctAnswer: '매운 것을 못 먹어요', explanation: 'Obiekt + 못 + Czasownik.' },
  { id: 'q-ch1-6', chapter: 1, type: 'grammar', format: 'standard', question: 'Poprawna forma: 가다 (iść) -> Nie mogę iść.', options: ['안 가요', '못 가요', '가요 못', '가못요'], correctAnswer: '못 가요', explanation: 'Zaprzeczenie "못" stawiamy bezpośrednio przed czasownikiem.' },
  { id: 'q-ch1-7', chapter: 1, type: 'sentence', format: 'scramble', question: 'Ułóż: "Nie mogę pływać" (używając 수영하다)', options: ['수영을', '못', '해요'], correctAnswer: '수영을 못 해요', explanation: 'W czasownikach "Rzeczownik + 하다" (np. 수영하다), "못" wstawiamy między rzeczownik a "해요".' },
  { id: 'q-ch1-8', chapter: 1, type: 'vocabulary', format: 'standard', question: '"된장찌개" to:', options: ['Gulasz sojowy', 'Zupa kimchi', 'Ryż smażony', 'Makaron'], correctAnswer: 'Gulasz sojowy', explanation: '된장찌개 = Gulasz z pasty sojowej.' },
  { id: 'q-ch1-9', chapter: 1, type: 'grammar', format: 'standard', question: '____ 노래를 들어요?', options: ['무슨', '어디', '누구', '왜'], correctAnswer: '무슨', explanation: 'Jakiej piosenki słuchasz?' },
  { id: 'q-ch1-10', chapter: 1, type: 'vocabulary', format: 'standard', question: 'Przeciwieństwo "달다" (słodki)?', options: ['쓰다', '맵다', '짜다', '싱겁다'], correctAnswer: '쓰다', explanation: 'Słodki (달다) - Gorzki (쓰다).' },
  { id: 'q-ch1-11', chapter: 1, type: 'vocabulary', format: 'standard', question: 'Co oznacza "싱겁다"?', options: ['Mdły/Bez smaku', 'Ostry', 'Kwaśny', 'Słony'], correctAnswer: 'Mdły/Bez smaku', explanation: '싱겁다 = Mdły, mało słony.' },
  { id: 'q-ch1-12', chapter: 1, type: 'grammar', format: 'standard', question: 'Czy mogę zapytać: "무엇 음식을 좋아해요?"', options: ['Nie, powinno być 무슨', 'Tak, to poprawne', 'Tylko w mowie potocznej', 'Zależy od intonacji'], correctAnswer: 'Nie, powinno być 무슨', explanation: 'Przed rzeczownikiem zawsze używamy "무슨". "무엇" występuje samodzielnie.' },
  { id: 'q-ch1-13', chapter: 1, type: 'vocabulary', format: 'standard', question: '"맛있다" oznacza:', options: ['Smaczny', 'Niesmaczny', 'Drogi', 'Tani'], correctAnswer: 'Smaczny', explanation: '맛있다 = Smaczny (dosł. smak jest).' },
  { id: 'q-ch1-14', chapter: 1, type: 'vocabulary', format: 'standard', question: '"주문하다" to:', options: ['Zamawiać', 'Płacić', 'Jeść', 'Gotować'], correctAnswer: 'Zamawiać', explanation: '주문하다 = Zamawiać.' },
  { id: 'q-ch1-15', chapter: 1, type: 'sentence', format: 'scramble', question: 'Ułóż: "Lubię bulgogi."', options: ['저는', '불고기를', '좋아해요'], correctAnswer: '저는 불고기를 좋아해요', explanation: 'Podmiot (저는) + Obiekt (불고기를) + Czasownik (좋아해요).' },
  { id: 'q-ch1-16', chapter: 1, type: 'grammar', format: 'standard', question: '요리를 ____ 해요. (Nie potrafię gotować)', options: ['못', '안', '무슨', '도'], correctAnswer: '못', explanation: 'Brak umiejętności = 못.' },
  { id: 'q-ch1-17', chapter: 1, type: 'vocabulary', format: 'standard', question: 'Słowo oznaczające "Słony":', options: ['짜다', '차다', '싸다', '자다'], correctAnswer: '짜다', explanation: '짜다 = Słony.' },
  { id: 'q-ch1-18', chapter: 1, type: 'sentence', format: 'scramble', question: 'Ułóż: "Jaki jest smak?"', options: ['맛이', '어때요?'], correctAnswer: '맛이 어때요?', explanation: 'Smak (맛이) + Jaki jest (어때요?).' },
  { id: 'q-ch1-19', chapter: 1, type: 'vocabulary', format: 'standard', question: '"냉면" zazwyczaj jemy:', options: ['Latem', 'Zimą', 'Na śniadanie', 'Gdy jesteśmy chorzy'], correctAnswer: 'Latem', explanation: 'Zimny makaron (냉면) jest popularny latem.' },
  { id: 'q-ch1-20', chapter: 1, type: 'grammar', format: 'standard', question: '저는 김밥을 ____ 좋아해요. (Najbardziej)', options: ['가장', '아주', '정말', '너무'], correctAnswer: '가장', explanation: '가장 = Najbardziej (superlatyw).' },

  // --- Chapter 2: Hobby ---
  { id: 'q-ch2-1', chapter: 2, type: 'grammar', format: 'standard', question: '돈을 찾으러 ____에 가요.', options: ['은행', '도서관', '공원', '식당'], correctAnswer: '은행', explanation: 'Pieniądze (돈) wypłacamy w banku (은행).' },
  { id: 'q-ch2-2', chapter: 2, type: 'grammar', format: 'standard', question: '책을 ____ 도서관에 가요.', options: ['빌리러', '빌리', '빌려서', '빌리고'], correctAnswer: '빌리러', explanation: '-(으)러 가다 wyraża cel ruchu (iść, żeby wypożyczyć).' },
  { id: 'q-ch2-3', chapter: 2, type: 'sentence', format: 'scramble', question: 'Ułóż: "Idę do biblioteki czytać książki."', options: ['책을', '읽으러', '도서관에', '가요'], correctAnswer: '책을 읽으러 도서관에 가요', explanation: 'Cel (읽으러) + Miejsce (도서관에) + Ruch (가요).' },
  { id: 'q-ch2-4', chapter: 2, type: 'grammar', format: 'standard', question: '사과가 있어요. 배____ 있어요.', options: ['도', '가', '는', '를'], correctAnswer: '도', explanation: '"도" oznacza "też" (Są jabłka. Są też gruszki).' },
  { id: 'q-ch2-5', chapter: 2, type: 'vocabulary', format: 'standard', question: 'Co oznacza "등산"?', options: ['Wspinaczka górska', 'Pływanie', 'Czytanie', 'Gotowanie'], correctAnswer: 'Wspinaczka górska', explanation: '등산 = Wspinaczka/Chodzenie po górach.' },
  { id: 'q-ch2-6', chapter: 2, type: 'grammar', format: 'standard', question: 'Poprawna forma: 운동하다 (ćwiczyć) + (으)러 가다', options: ['운동하러 가요', '운동으러 가요', '운동러 가요', '운동가러 가요'], correctAnswer: '운동하러 가요', explanation: 'Czasowniki kończące się samogłoską przyjmują -러 가다.' },
  { id: 'q-ch2-7', chapter: 2, type: 'sentence', format: 'scramble', question: 'Ułóż: "Mój przyjaciel też lubi tenisa."', options: ['제 친구도', '테니스를', '좋아해요'], correctAnswer: '제 친구도 테니스를 좋아해요', explanation: 'Podmiot + 도 (też) + Dopełnienie + Czasownik.' },
  { id: 'q-ch2-8', chapter: 2, type: 'vocabulary', format: 'standard', question: 'Miejscem, gdzie ćwiczymy jest:', options: ['헬스클럽', '도서관', '은행', '우체국'], correctAnswer: '헬스클럽', explanation: '헬스클럽 = Siłownia (Health Club).' },
  { id: 'q-ch2-9', chapter: 2, type: 'grammar', format: 'standard', question: '저____ 학생이에요.', options: ['도', '는', '가', '를'], correctAnswer: '도', explanation: 'Kontekst: Ja też jestem studentem (po tym jak ktoś inny to powiedział).' },
  { id: 'q-ch2-10', chapter: 2, type: 'vocabulary', format: 'standard', question: 'Co to "독서"?', options: ['Czytanie', 'Pisanie', 'Słuchanie', 'Mówienie'], correctAnswer: 'Czytanie', explanation: '독서 = Czytanie książek.' },
  { id: 'q-ch2-11', chapter: 2, type: 'vocabulary', format: 'standard', question: '"그림을 그리다" oznacza:', options: ['Rysować obrazek', 'Oglądać obrazek', 'Kupować obrazek', 'Wieszać obrazek'], correctAnswer: 'Rysować obrazek', explanation: '그리다 = Rysować.' },
  { id: 'q-ch2-12', chapter: 2, type: 'grammar', format: 'standard', question: '친구를 ____ 식당에 가요.', options: ['만나러', '만나으러', '만날러', '만나려고'], correctAnswer: '만나러', explanation: 'Cel ruchu: 만나다 (kończy się na samogłoskę) + 러 가다.' },
  { id: 'q-ch2-13', chapter: 2, type: 'vocabulary', format: 'standard', question: 'Grać na gitarze to: 기타를 ____.', options: ['치다', '하다', '놀다', '부르다'], correctAnswer: '치다', explanation: 'Dla instrumentów strunowych/klawiszowych używamy 치다.' },
  { id: 'q-ch2-14', chapter: 2, type: 'sentence', format: 'scramble', question: 'Ułóż: "Idę do parku robić zdjęcia."', options: ['사진을', '찍으러', '공원에', '가요'], correctAnswer: '사진을 찍으러 공원에 가요', explanation: '찍다 (robić zdjęcia) + 으러 (spółgłoska).' },
  { id: 'q-ch2-15', chapter: 2, type: 'vocabulary', format: 'standard', question: '"근처" oznacza:', options: ['Pobliże/Okolica', 'Daleko', 'Centrum', 'Wieś'], correctAnswer: 'Pobliże/Okolica', explanation: '근처 = Blisko, sąsiedztwo.' },
  { id: 'q-ch2-16', chapter: 2, type: 'grammar', format: 'standard', question: '듣다 (słuchać) + (으)러 가다 -> ____ 가요.', options: ['들으러', '듣으러', '듣러', '들러'], correctAnswer: '들으러', explanation: '듣다 jest nieregularne (ㄷ -> ㄹ) przed samogłoską.' },
  { id: 'q-ch2-17', chapter: 2, type: 'vocabulary', format: 'standard', question: '"신문" to:', options: ['Gazeta', 'Książka', 'List', 'Menu'], correctAnswer: 'Gazeta', explanation: '신문 = Gazeta.' },
  { id: 'q-ch2-18', chapter: 2, type: 'sentence', format: 'scramble', question: 'Ułóż: "Moja siostra też uczy się koreańskiego."', options: ['언니도', '한국어를', '배워요'], correctAnswer: '언니도 한국어를 배워요', explanation: 'Podmiot + 도 + Dopełnienie + Czasownik.' },
  { id: 'q-ch2-19', chapter: 2, type: 'grammar', format: 'standard', question: '밥을 ____ 식당에 가요.', options: ['먹으러', '먹러', '먹가러', '먹으려고'], correctAnswer: '먹으러', explanation: '먹다 (spółgłoska) + 으러 가다.' },
  { id: 'q-ch2-20', chapter: 2, type: 'vocabulary', format: 'standard', question: '"영화 감상" to hobby polegające na:', options: ['Oglądaniu filmów', 'Kręceniu filmów', 'Krytyce filmów', 'Sprzedaży filmów'], correctAnswer: 'Oglądaniu filmów', explanation: '영화 (film) + 감상 (docenianie/oglądanie).' },

  // --- Chapter 3: Shopping ---
  { id: 'q-ch3-1', chapter: 3, type: 'grammar', format: 'standard', question: '비가 ____ 등산을 안 가요.', options: ['와서', '오고', '오면', '오니까'], correctAnswer: '와서', explanation: '-아서/어서 podaje powód (Ponieważ pada deszcz...).' },
  { id: 'q-ch3-2', chapter: 3, type: 'grammar', format: 'standard', question: '내일 쇼핑을 ____ 거예요.', options: ['할', '하', '한', '해서'], correctAnswer: '할', explanation: '-(으)ㄹ 거예요 to czas przyszły. 하 -> 할.' },
  { id: 'q-ch3-3', chapter: 3, type: 'vocabulary', format: 'standard', question: 'Jak powiesz "nosić spodnie"?', options: ['바지를 입다', '바지를 신다', '바지를 쓰다', '바지를 하다'], correctAnswer: '바지를 입다', explanation: '입다 używamy do ubrań zakładanych na tułów/nogi.' },
  { id: 'q-ch3-4', chapter: 3, type: 'sentence', format: 'scramble', question: 'Ułóż: "Buty są małe, więc nie kupuję."', options: ['구두가', '작아서', '안 사요'], correctAnswer: '구두가 작아서 안 사요', explanation: 'Powód (małe) + Skutek (nie kupuję).' },
  { id: 'q-ch3-5', chapter: 3, type: 'grammar', format: 'standard', question: '먹다 (jeść) w czasie przyszłym:', options: ['먹을 거예요', '먹를 거예요', '먹 거예요', '먹갈 거예요'], correctAnswer: '먹을 거예요', explanation: 'Spółgłoska (먹) + 을 거예요.' },
  { id: 'q-ch3-6', chapter: 3, type: 'vocabulary', format: 'standard', question: '"모자를 ____" (zakładać czapkę)', options: ['쓰다', '입다', '신다', '끼다'], correctAnswer: '쓰다', explanation: '쓰다 używamy do nakryć głowy i okularów.' },
  { id: 'q-ch3-7', chapter: 3, type: 'grammar', format: 'standard', question: '돈이 ____ 옷을 못 사요.', options: ['없어서', '없고', '없는', '없지만'], correctAnswer: '없어서', explanation: 'Nie mam pieniędzy (powód), więc nie kupię.' },
  { id: 'q-ch3-8', chapter: 3, type: 'sentence', format: 'scramble', question: 'Ułóż: "W przyszłym tygodniu pojadę w podróż."', options: ['다음 주에', '여행을', '갈 거예요'], correctAnswer: '다음 주에 여행을 갈 거예요', explanation: 'Czas + Obiekt + Czasownik przyszły.' },
  { id: 'q-ch3-9', chapter: 3, type: 'vocabulary', format: 'standard', question: 'Co oznacza "운동복"?', options: ['Strój sportowy', 'Garnitur', 'Sukienka', 'Piżama'], correctAnswer: 'Strój sportowy', explanation: '운동복 = Ubranie do ćwiczeń.' },
  { id: 'q-ch3-10', chapter: 3, type: 'vocabulary', format: 'standard', question: '"신다" używamy z:', options: ['양말 (skarpetki)', '장갑 (rękawiczki)', '안경 (okulary)', '바지 (spodnie)'], correctAnswer: '양말 (skarpetki)', explanation: '신다 używamy do obuwia i skarpetek.' },
  { id: 'q-ch3-11', chapter: 3, type: 'grammar', format: 'standard', question: '가다 (iść) -> ____ (Powód: poszedłem, więc...)', options: ['가서', '가어서', '가아서', '가고'], correctAnswer: '가서', explanation: '가다 + 아서 -> 가서 (skrócona forma).' },
  { id: 'q-ch3-12', chapter: 3, type: 'vocabulary', format: 'standard', question: '"정장" to:', options: ['Garnitur/Garsonka', 'Dżinsy', 'Piżama', 'Strój kąpielowy'], correctAnswer: 'Garnitur/Garsonka', explanation: '정장 = Formalny strój.' },
  { id: 'q-ch3-13', chapter: 3, type: 'sentence', format: 'scramble', question: 'Ułóż: "Jestem zajęty, więc nie mogę się spotkać."', options: ['바빠서', '못', '만나요'], correctAnswer: '바빠서 못 만나요', explanation: 'Powód (바빠서) + Przeczenie (못) + Czasownik.' },
  { id: 'q-ch3-14', chapter: 3, type: 'grammar', format: 'standard', question: '살다 (mieszkać) + (으)ㄹ 거예요 -> ____', options: ['살 거예요', '살을 거예요', '사을 거예요', '사는 거예요'], correctAnswer: '살 거예요', explanation: 'ㄹ irregular: ㄹ + ㄹ (przyszłe) -> jedno ㄹ zostaje.' },
  { id: 'q-ch3-15', chapter: 3, type: 'vocabulary', format: 'standard', question: 'Krawat ("넥타이") się:', options: ['매다 (wiąże)', '입다 (zakłada)', '쓰다 (zakłada)', '하다 (robi)'], correctAnswer: '매다 (wiąże)', explanation: '넥타이를 매다.' },
  { id: 'q-ch3-16', chapter: 3, type: 'grammar', format: 'standard', question: '듣다 (słuchać) -> ____ (Powód)', options: ['들어서', '듣어서', '들어', '듣고'], correctAnswer: '들어서', explanation: 'ㄷ irregular: ㄷ -> ㄹ przed samogłoską.' },
  { id: 'q-ch3-17', chapter: 3, type: 'vocabulary', format: 'standard', question: '"치마" to:', options: ['Spódnica', 'Spodnie', 'Koszula', 'Czapka'], correctAnswer: 'Spódnica', explanation: '치마 = Spódnica.' },
  { id: 'q-ch3-18', chapter: 3, type: 'sentence', format: 'scramble', question: 'Ułóż: "Jutro będę odpoczywać w domu."', options: ['내일', '집에서', '쉴 거예요'], correctAnswer: '내일 집에서 쉴 거예요', explanation: 'Czas + Miejsce + Przyszłość.' },
  { id: 'q-ch3-19', chapter: 3, type: 'vocabulary', format: 'standard', question: '"결혼식" oznacza:', options: ['Ślub/Wesele', 'Pogrzeb', 'Urodziny', 'Rozwód'], correctAnswer: 'Ślub/Wesele', explanation: '결혼식 = Ceremonia ślubna.' },
  { id: 'q-ch3-20', chapter: 3, type: 'grammar', format: 'standard', question: '좋다 (dobry) -> ____ (Powód)', options: ['좋아서', '좋어서', '좋해서', '좋고'], correctAnswer: '좋아서', explanation: 'Samogłoska ㅗ + 아서 -> 좋아서.' },

  // --- Chapter 4: Adjectives ---
  { id: 'q-ch4-1', chapter: 4, type: 'grammar', format: 'standard', question: '____ 가방이 있어요.', options: ['작은', '작는', '작은는', '작'], correctAnswer: '작은', explanation: 'Przymiotnik 작다 + (으)ㄴ -> 작은.' },
  { id: 'q-ch4-2', chapter: 4, type: 'grammar', format: 'standard', question: 'Forma oficjalna: 가다 -> ____', options: ['갑니다', '갔습니다', '가습니다', '가입니다'], correctAnswer: '갑니다', explanation: 'Samogłoska + ㅂ니다 -> 갑니다.' },
  { id: 'q-ch4-3', chapter: 4, type: 'vocabulary', format: 'standard', question: 'Przeciwieństwo "싸다" (tani)?', options: ['비싸다', '높다', '낮다', '멀다'], correctAnswer: '비싸다', explanation: '비싸다 = Drogi.' },
  { id: 'q-ch4-4', chapter: 4, type: 'sentence', format: 'scramble', question: 'Ułóż: "Chcę kupić ładne ubranie."', options: ['예쁜', '옷을', '사고 싶어요'], correctAnswer: '예쁜 옷을 사고 싶어요', explanation: 'Przymiotnik (예쁜) + Rzeczownik (옷) + Chcę kupić.' },
  { id: 'q-ch4-5', chapter: 4, type: 'grammar', format: 'standard', question: '길다 (długi) + (으)ㄴ -> ____ 치마', options: ['긴', '길은', '길는', '기은'], correctAnswer: '긴', explanation: 'Nieregularne ㄹ: 길다 -> ㄹ znika -> 긴.' },
  { id: 'q-ch4-6', chapter: 4, type: 'grammar', format: 'standard', question: 'Forma oficjalna pytająca: 먹다 -> ____', options: ['먹습니까?', '먹ㅂ니까?', '먹십니까?', '먹읍니까?'], correctAnswer: '먹습니까?', explanation: 'Spółgłoska + 습니까? -> 먹습니까?' },
  { id: 'q-ch4-7', chapter: 4, type: 'vocabulary', format: 'standard', question: 'Co oznacza "불편하다"?', options: ['Niewygodny', 'Wygodny', 'Łatwy', 'Trudny'], correctAnswer: 'Niewygodny', explanation: '불편하다 = Niewygodny.' },
  { id: 'q-ch4-8', chapter: 4, type: 'grammar', format: 'standard', question: '크다 (duży) -> ____ 수박', options: ['큰', '크은', '큰은', '크는'], correctAnswer: '큰', explanation: 'Samogłoska + ㄴ -> 큰.' },
  { id: 'q-ch4-9', chapter: 4, type: 'sentence', format: 'scramble', question: 'Ułóż: "Czy są szerokie spodnie?" (Styl formalny)', options: ['넓은', '바지가', '있습니까?'], correctAnswer: '넓은 바지가 있습니까?', explanation: '넓은 (szeroki) + 바지 + Formalne pytanie.' },
  { id: 'q-ch4-10', chapter: 4, type: 'vocabulary', format: 'standard', question: '"점원" to:', options: ['Ekspedient', 'Klient', 'Szef', 'Nauczyciel'], correctAnswer: 'Ekspedient', explanation: '점원 = Sprzedawca/Ekspedient.' },
  { id: 'q-ch4-11', chapter: 4, type: 'vocabulary', format: 'standard', question: 'Przeciwieństwo "높다" (wysoki):', options: ['낮다', '작다', '넓다', '길다'], correctAnswer: '낮다', explanation: '낮다 = Niski.' },
  { id: 'q-ch4-12', chapter: 4, type: 'grammar', format: 'standard', question: '살다 (mieszkać) + ㅂ니다 -> ____', options: ['삽니다', '살습니다', '살읍니다', '사입니다'], correctAnswer: '삽니다', explanation: 'ㄹ irregular: ㄹ znika przed ㅂ/ㄴ/ㅅ -> 삽니다.' },
  { id: 'q-ch4-13', chapter: 4, type: 'vocabulary', format: 'standard', question: '"귀엽다" oznacza:', options: ['Uroczy', 'Brzydki', 'Straszny', 'Wielki'], correctAnswer: 'Uroczy', explanation: '귀엽다 = Uroczy/Słodki.' },
  { id: 'q-ch4-14', chapter: 4, type: 'sentence', format: 'scramble', question: 'Ułóż: "Słucham muzyki." (Styl formalny)', options: ['음악을', '듣습니다'], correctAnswer: '음악을 듣습니다', explanation: '듣다 + 습니다 -> 듣습니다.' },
  { id: 'q-ch4-15', chapter: 4, type: 'grammar', format: 'standard', question: '멀다 (daleki) + (으)ㄴ -> ____ 집', options: ['먼', '멀은', '멀는', '머은'], correctAnswer: '먼', explanation: 'ㄹ irregular: ㄹ znika + ㄴ -> 먼.' },
  { id: 'q-ch4-16', chapter: 4, type: 'grammar', format: 'standard', question: '좋다 (dobry) -> ____ 사람', options: ['좋은', '좋는', '좋', '좋ㄴ'], correctAnswer: '좋은', explanation: 'Spółgłoska + 은 -> 좋은.' },
  { id: 'q-ch4-17', chapter: 4, type: 'vocabulary', format: 'standard', question: '"짧다" to:', options: ['Krótki', 'Długi', 'Szeroki', 'Wąski'], correctAnswer: 'Krótki', explanation: '짧다 = Krótki.' },
  { id: 'q-ch4-18', chapter: 4, type: 'sentence', format: 'scramble', question: 'Ułóż: "Proszę usiąść tutaj." (Styl formalny)', options: ['여기에', '앉으십시오'], correctAnswer: '여기에 앉으십시오', explanation: 'Formalny rozkaz (으)십시오.' },
  { id: 'q-ch4-19', chapter: 4, type: 'grammar', format: 'standard', question: '만들다 (robić) + ㅂ니다 -> ____', options: ['만듭니다', '만들습니다', '만들읍니다', '만들입니다'], correctAnswer: '만듭니다', explanation: 'ㄹ znika -> 만듭니다.' },
  { id: 'q-ch4-20', chapter: 4, type: 'vocabulary', format: 'standard', question: '"좁다" oznacza:', options: ['Wąski/Ciasny', 'Szeroki', 'Duży', 'Wysoki'], correctAnswer: 'Wąski/Ciasny', explanation: '좁다 = Wąski.' },

  // --- Chapter 5: Directions ---
  { id: 'q-ch5-1', chapter: 5, type: 'grammar', format: 'standard', question: '오른쪽____ 가세요.', options: ['으로', '로', '에', '에서'], correctAnswer: '으로', explanation: '오른쪽 kończy się spółgłoską (ㄱ), więc dodajemy 으로.' },
  { id: 'q-ch5-2', chapter: 5, type: 'grammar', format: 'standard', question: '위____ 올라가세요.', options: ['로', '으로', '에', '에서'], correctAnswer: '로', explanation: '위 kończy się samogłoską, więc dodajemy 로.' },
  { id: 'q-ch5-3', chapter: 5, type: 'grammar', format: 'standard', question: '____ 걸려요? (Ile czasu zajmuje?)', options: ['얼마나', '어디', '누구', '무엇'], correctAnswer: '얼마나', explanation: '얼마나 걸려요? = Jak długo to trwa?' },
  { id: 'q-ch5-4', chapter: 5, type: 'vocabulary', format: 'standard', question: '"내려가다" oznacza:', options: ['Schodzić', 'Wchodzić', 'Wychodzić', 'Wracać'], correctAnswer: 'Schodzić', explanation: '내려가다 = Iść w dół.' },
  { id: 'q-ch5-5', chapter: 5, type: 'sentence', format: 'scramble', question: 'Ułóż: "Proszę iść prosto w tamtą stronę."', options: ['저쪽으로', '똑바로', '가세요'], correctAnswer: '저쪽으로 똑바로 가세요', explanation: 'Kierunek + Przysłówek + Rozkaz.' },
  { id: 'q-ch5-6', chapter: 5, type: 'grammar', format: 'standard', question: '지하철____ 가세요. (Proszę jechać metrem)', options: ['로', '으로', '에', '을'], correctAnswer: '로', explanation: '지하철 kończy się na ㄹ, co jest wyjątkiem i przyjmuje 로 (nie 으로).' },
  { id: 'q-ch5-7', chapter: 5, type: 'vocabulary', format: 'standard', question: '"약국" to:', options: ['Apteka', 'Poczta', 'Bank', 'Szkoła'], correctAnswer: 'Apteka', explanation: '약국 = Apteka.' },
  { id: 'q-ch5-8', chapter: 5, type: 'grammar', format: 'standard', question: '____에 살아요? (Gdzie mieszkasz?)', options: ['어디', '누구', '무엇', '언제'], correctAnswer: '어디', explanation: '어디 = Gdzie.' },
  { id: 'q-ch5-9', chapter: 5, type: 'sentence', format: 'scramble', question: 'Ułóż: "Parking jest za budynkiem."', options: ['주차장이', '건물', '뒤에', '있어요'], correctAnswer: '주차장이 건물 뒤에 있어요', explanation: 'Podmiot + Miejsce + Pozycja + Jest.' },
  { id: 'q-ch5-10', chapter: 5, type: 'vocabulary', format: 'standard', question: '"건너가다" oznacza:', options: ['Przechodzić (przez ulicę)', 'Wchodzić', 'Wychodzić', 'Wracać'], correctAnswer: 'Przechodzić (przez ulicę)', explanation: '건너가다 = Przejść na drugą stronę.' },
  { id: 'q-ch5-11', chapter: 5, type: 'grammar', format: 'standard', question: '어떻게 ____? (Jak tam dojść?)', options: ['가요', '봐요', '먹어요', '해요'], correctAnswer: '가요', explanation: '어떻게 가요? = Jak (tam) iść?' },
  { id: 'q-ch5-12', chapter: 5, type: 'vocabulary', format: 'standard', question: '"똑바로" znaczy:', options: ['Prosto', 'W lewo', 'W prawo', 'Do tyłu'], correctAnswer: 'Prosto', explanation: '똑바로 = Prosto (kierunek).' },
  { id: 'q-ch5-13', chapter: 5, type: 'sentence', format: 'scramble', question: 'Ułóż: "Proszę wyjść na zewnątrz."', options: ['밖으로', '나가세요'], correctAnswer: '밖으로 나가세요', explanation: 'Na zewnątrz (밖으로) + Wyjdź (나가세요).' },
  { id: 'q-ch5-14', chapter: 5, type: 'grammar', format: 'standard', question: '교실____ 들어가세요.', options: ['로', '으로', '에', '에서'], correctAnswer: '로', explanation: '교실 (klasa) kończy się na ㄹ -> 로.' },
  { id: 'q-ch5-15', chapter: 5, type: 'vocabulary', format: 'standard', question: '"저쪽" to:', options: ['Tamta strona', 'Ta strona', 'Góra', 'Dół'], correctAnswer: 'Tamta strona', explanation: '저쪽 = Tam (kierunek).' },
  { id: 'q-ch5-16', chapter: 5, type: 'grammar', format: 'standard', question: '사무실이 ____ 층이에요?', options: ['몇', '무슨', '어디', '누구'], correctAnswer: '몇', explanation: 'Pytanie o liczbę (piętro) -> 몇.' },
  { id: 'q-ch5-17', chapter: 5, type: 'vocabulary', format: 'standard', question: '"올라가다" to przeciwieństwo:', options: ['내려가다', '들어가다', '나가다', '돌아가다'], correctAnswer: '내려가다', explanation: '올라가다 (Wchodzić) <-> 내려가다 (Schodzić).' },
  { id: 'q-ch5-18', chapter: 5, type: 'sentence', format: 'scramble', question: 'Ułóż: "Gdzie jest winda?"', options: ['엘리베이터가', '어디에', '있어요?'], correctAnswer: '엘리베이터가 어디에 있어요?', explanation: 'Podmiot + Gdzie + Jest.' },
  { id: 'q-ch5-19', chapter: 5, type: 'vocabulary', format: 'standard', question: '"지도" to:', options: ['Mapa', 'Ziemia', 'Droga', 'Znak'], correctAnswer: 'Mapa', explanation: '지도 = Mapa.' },
  { id: 'q-ch5-20', chapter: 5, type: 'grammar', format: 'standard', question: '1층____ 내려가세요.', options: ['으로', '로', '에', '에서'], correctAnswer: '으로', explanation: '1층 (piętro 1) kończy się na ㅇ (spółgłoska) -> 으로.' },

  // --- Chapter 6: Transportation ---
  { id: 'q-ch6-1', chapter: 6, type: 'grammar', format: 'standard', question: '집____ 학교____ 멀어요.', options: ['에서 / 까지', '부터 / 까지', '에 / 로', '이 / 가'], correctAnswer: '에서 / 까지', explanation: '에서 (od) ... 까지 (do) używamy przy miejscach.' },
  { id: 'q-ch6-2', chapter: 6, type: 'grammar', format: 'standard', question: '같이 점심을 ____. (Zjedzmy razem obiad - sugestia)', options: ['먹어요', '먹으세요', '먹습니다', '먹었어요'], correctAnswer: '먹어요', explanation: 'Końcówka -아/어요 w tonie zachęcającym oznacza "zróbmy".' },
  { id: 'q-ch6-3', chapter: 6, type: 'vocabulary', format: 'standard', question: 'Co oznacza "갈아타다"?', options: ['Przesiadać się', 'Wsiadać', 'Wysiadać', 'Jechać'], correctAnswer: 'Przesiadać się', explanation: '갈아타다 = Przesiadać się.' },
  { id: 'q-ch6-4', chapter: 6, type: 'sentence', format: 'scramble', question: 'Ułóż: "Jak długo trwa podróż z domu do firmy?"', options: ['집에서', '회사까지', '얼마나', '걸려요?'], correctAnswer: '집에서 회사까지 얼마나 걸려요?', explanation: 'Od + Do + Ile + Trwa.' },
  { id: 'q-ch6-5', chapter: 6, type: 'vocabulary', format: 'standard', question: '"가깝다" to:', options: ['Blisko', 'Daleko', 'Szybko', 'Wolno'], correctAnswer: 'Blisko', explanation: '가깝다 = Blisko.' },
  { id: 'q-ch6-6', chapter: 6, type: 'grammar', format: 'standard', question: '버스를 ____ 가요.', options: ['타고', '타서', '타면', '타'], correctAnswer: '타고', explanation: '타고 가다 = Jechać (wsiąść i jechać).' },
  { id: 'q-ch6-7', chapter: 6, type: 'vocabulary', format: 'standard', question: 'Środek transportu "기차" to:', options: ['Pociąg', 'Samolot', 'Rower', 'Statek'], correctAnswer: 'Pociąg', explanation: '기차 = Pociąg.' },
  { id: 'q-ch6-8', chapter: 6, type: 'sentence', format: 'scramble', question: 'Ułóż: "Obejrzyjmy razem film."', options: ['같이', '영화를', '봐요'], correctAnswer: '같이 영화를 봐요', explanation: 'Razem + Film + Obejrzyjmy (sugestia).' },
  { id: 'q-ch6-9', chapter: 6, type: 'grammar', format: 'standard', question: '택시에서 ____.', options: ['내려요', '타요', '가요', '와요'], correctAnswer: '내려요', explanation: 'Z taksówki się wysiada (내리다).' },
  { id: 'q-ch6-10', chapter: 6, type: 'grammar', format: 'standard', question: '서울____ 부산____ 기차를 타고 가요.', options: ['에서 / 까지', '부터 / 까지', '로 / 으로', '에 / 에서'], correctAnswer: '에서 / 까지', explanation: 'Od Seulu do Pusan.' },
  { id: 'q-ch6-11', chapter: 6, type: 'vocabulary', format: 'standard', question: '"멀다" to przeciwieństwo:', options: ['가깝다', '길다', '높다', '크다'], correctAnswer: '가깝다', explanation: '멀다 (Daleko) <-> 가깝다 (Blisko).' },
  { id: 'q-ch6-12', chapter: 6, type: 'grammar', format: 'standard', question: '우리 내일 ____? (Spotkamy się? - Propozycja)', options: ['만날까요?', '만납니까?', '만나요?', '만났어요?'], correctAnswer: '만날까요?', explanation: '-(으)ㄹ까요? to typowa forma propozycji/pytania o zdanie.' },
  { id: 'q-ch6-13', chapter: 6, type: 'sentence', format: 'scramble', question: 'Ułóż: "Z domu do szkoły jadę autobusem."', options: ['집에서', '학교까지', '버스를', '타고 가요'], correctAnswer: '집에서 학교까지 버스를 타고 가요', explanation: 'Od...Do + Środek transportu + Jadę.' },
  { id: 'q-ch6-14', chapter: 6, type: 'vocabulary', format: 'standard', question: '"비행기" to:', options: ['Samolot', 'Pociąg', 'Statek', 'Auto'], correctAnswer: 'Samolot', explanation: '비행기 = Samolot.' },
  { id: 'q-ch6-15', chapter: 6, type: 'grammar', format: 'standard', question: '3시까지 ____. (Proszę przyjść)', options: ['오세요', '와요', '옵니다', '왔어요'], correctAnswer: '오세요', explanation: '-(으)세요 = Proszę zrobić (rozkaz/prośba).' },
  { id: 'q-ch6-16', chapter: 6, type: 'vocabulary', format: 'standard', question: '"지하철" oznacza:', options: ['Metro', 'Pociąg', 'Autobus', 'Taksówka'], correctAnswer: 'Metro', explanation: '지하철 = Metro.' },
  { id: 'q-ch6-17', chapter: 6, type: 'grammar', format: 'standard', question: '부산까지 기차로 3시간 ____.', options: ['걸려요', '가요', '있어요', '해요'], correctAnswer: '걸려요', explanation: 'Czas + 걸리다 (Trwać/Zajmować).' },
  { id: 'q-ch6-18', chapter: 6, type: 'sentence', format: 'scramble', question: 'Ułóż: "Jak jedziesz do Korei?"', options: ['한국에', '어떻게', '가요?'], correctAnswer: '한국에 어떻게 가요?', explanation: 'Miejsce + Jak + Jedziesz.' },
  { id: 'q-ch6-19', chapter: 6, type: 'vocabulary', format: 'standard', question: '"오토바이" to:', options: ['Motocykl', 'Rower', 'Samochód', 'Wrotki'], correctAnswer: 'Motocykl', explanation: '오토바이 = Motocykl.' },
  { id: 'q-ch6-20', chapter: 6, type: 'grammar', format: 'standard', question: '시간이 ____ 걸려요? (Ile)', options: ['얼마나', '누가', '어디', '왜'], correctAnswer: '얼마나', explanation: 'Pytanie o ilość czasu: 얼마나.' },

  // --- Chapter 7: Travel Plans ---
  { id: 'q-ch7-1', chapter: 7, type: 'grammar', format: 'standard', question: '한국에 ____ 해요. (Planuję pojechać)', options: ['가려고', '가러', '가면', '가고'], correctAnswer: '가려고', explanation: '-(으)려고 하다 wyraża zamiar/plan.' },
  { id: 'q-ch7-2', chapter: 7, type: 'grammar', format: 'standard', question: '밥을 ____ 싶어요. (Chcę jeść)', options: ['먹고', '먹으려고', '먹러', '먹어서'], correctAnswer: '먹고', explanation: '-고 싶다 wyraża chęć.' },
  { id: 'q-ch7-3', chapter: 7, type: 'grammar', format: 'standard', question: '싸____ 맛있어요. (Tanie i smaczne)', options: ['고', '서', '지만', '면'], correctAnswer: '고', explanation: '-고 łączy dwie cechy (tani I smaczny).' },
  { id: 'q-ch7-4', chapter: 7, type: 'vocabulary', format: 'standard', question: '"여행을 준비하다" oznacza:', options: ['Przygotowywać podróż', 'Iść na wycieczkę', 'Wracać z podróży', 'Lubi podróże'], correctAnswer: 'Przygotowywać podróż', explanation: '준비하다 = Przygotowywać.' },
  { id: 'q-ch7-5', chapter: 7, type: 'sentence', format: 'scramble', question: 'Ułóż: "Zamierzam kupić aparat."', options: ['카메라를', '사려고', '해요'], correctAnswer: '카메라를 사려고 해요', explanation: 'Obiekt + Zamiar (사려고 하다).' },
  { id: 'q-ch7-6', chapter: 7, type: 'grammar', format: 'standard', question: '만들다 (robić) + (으)려고 하다 -> ____ 해요.', options: ['만들려고', '만드려고', '만들으려고', '만들고'], correctAnswer: '만들려고', explanation: 'Czasowniki na ㄹ przyjmują -려고 (ㄹ nie znika, ale nie dodajemy 으).' },
  { id: 'q-ch7-7', chapter: 7, type: 'vocabulary', format: 'standard', question: '"맛집" to:', options: ['Słynna restauracja', 'Drogie miejsce', 'Dom', 'Szkoła'], correctAnswer: 'Słynna restauracja', explanation: '맛집 = Restauracja znana z dobrego jedzenia.' },
  { id: 'q-ch7-8', chapter: 7, type: 'grammar', format: 'standard', question: '수영도 ____ 친구도 만나요.', options: ['하고', '해서', '하면', '하지만'], correctAnswer: '하고', explanation: '-고 łączy czynności (Pływam I spotykam przyjaciół).' },
  { id: 'q-ch7-9', chapter: 7, type: 'sentence', format: 'scramble', question: 'Ułóż: "W te wakacje pojadę w góry." (Plan)', options: ['이번', '휴가에', '산에', '가려고 해요'], correctAnswer: '이번 휴가에 산에 가려고 해요', explanation: 'Czas + Miejsce + Plan.' },
  { id: 'q-ch7-10', chapter: 7, type: 'vocabulary', format: 'standard', question: 'Co oznacza "여권"?', options: ['Paszport', 'Bilet', 'Mapa', 'Pieniądze'], correctAnswer: 'Paszport', explanation: '여권 = Paszport.' },
  { id: 'q-ch7-11', chapter: 7, type: 'vocabulary', format: 'standard', question: '"도시" to:', options: ['Miasto', 'Wieś', 'Góra', 'Morze'], correctAnswer: 'Miasto', explanation: '도시 = Miasto.' },
  { id: 'q-ch7-12', chapter: 7, type: 'grammar', format: 'standard', question: '제주도에 가서 바다를 ____.', options: ['볼 거예요', '봤어요', '봐요', '봅니다'], correctAnswer: '볼 거예요', explanation: 'Plan na przyszłość (Zobacze/Będę oglądać).' },
  { id: 'q-ch7-13', chapter: 7, type: 'vocabulary', format: 'standard', question: '"섬" oznacza:', options: ['Wyspa', 'Las', 'Jezioro', 'Rzeka'], correctAnswer: 'Wyspa', explanation: '섬 = Wyspa.' },
  { id: 'q-ch7-14', chapter: 7, type: 'grammar', format: 'standard', question: '듣다 -> 음악을 ____ 해요. (Zamierzam słuchać)', options: ['들으려고', '듣으려고', '들려고', '듣려고'], correctAnswer: '들으려고', explanation: 'ㄷ irregular: ㄷ -> ㄹ + 으려고.' },
  { id: 'q-ch7-15', chapter: 7, type: 'sentence', format: 'scramble', question: 'Ułóż: "Przyjaciel jest miły i ładny."', options: ['친구가', '친절하고', '예뻐요'], correctAnswer: '친구가 친절하고 예뻐요', explanation: 'Cecha 1 + 고 + Cecha 2.' },
  { id: 'q-ch7-16', chapter: 7, type: 'vocabulary', format: 'standard', question: '"호수" to:', options: ['Jezioro', 'Rzeka', 'Basen', 'Wanna'], correctAnswer: 'Jezioro', explanation: '호수 = Jezioro.' },
  { id: 'q-ch7-17', chapter: 7, type: 'grammar', format: 'standard', question: '책을 ____ 자요. (Czytam i śpię - kolejność/lista)', options: ['읽고', '읽어서', '읽으면', '읽지만'], correctAnswer: '읽고', explanation: '-고 jako proste łączenie czynności.' },
  { id: 'q-ch7-18', chapter: 7, type: 'sentence', format: 'scramble', question: 'Ułóż: "Muszę zrobić paszport."', options: ['여권을', '만들어야', '돼요'], correctAnswer: '여권을 만들어야 돼요', explanation: 'Obiekt + Musieć.' },
  { id: 'q-ch7-19', chapter: 7, type: 'vocabulary', format: 'standard', question: '"휴가" to:', options: ['Urlop/Wakacje', 'Praca', 'Szkoła', 'Choroba'], correctAnswer: 'Urlop/Wakacje', explanation: '휴가 = Urlop.' },
  { id: 'q-ch7-20', chapter: 7, type: 'grammar', format: 'standard', question: '놀다 (bawić się) + (으)려고 하다 -> ____ 해요.', options: ['놀려고', '노려고', '놀으려고', '놀고'], correctAnswer: '놀려고', explanation: 'Czasowniki na ㄹ + 려고.' },

  // --- Chapter 8: Experience ---
  { id: 'q-ch8-1', chapter: 8, type: 'grammar', format: 'standard', question: '밥을 ____ 후에 약을 먹어요.', options: ['먹은', '먹는', '먹을', '먹던'], correctAnswer: '먹은', explanation: 'Czynność przeszła/zakończona przed kolejną: -(으)ㄴ 후에.' },
  { id: 'q-ch8-2', chapter: 8, type: 'grammar', format: 'standard', question: '수박이 사과____ 커요. (Arbuz jest większy niż jabłko)', options: ['보다', '처럼', '만큼', '도'], correctAnswer: '보다', explanation: 'Rzeczownik + 보다 = Niż Rzeczownik.' },
  { id: 'q-ch8-3', chapter: 8, type: 'vocabulary', format: 'standard', question: '"경험" to:', options: ['Doświadczenie', 'Plan', 'Podróż', 'Hobby'], correctAnswer: 'Doświadczenie', explanation: '경험 = Doświadczenie.' },
  { id: 'q-ch8-4', chapter: 8, type: 'sentence', format: 'scramble', question: 'Ułóż: "Lubię lato bardziej niż zimę."', options: ['겨울보다', '여름을', '더', '좋아해요'], correctAnswer: '겨울보다 여름을 더 좋아해요', explanation: 'Niż zima (겨울보다) lato (여름을) bardziej (더) lubię.' },
  { id: 'q-ch8-5', chapter: 8, type: 'grammar', format: 'standard', question: '운동을 ____ 후에 샤워해요. (hada verb)', options: ['한', '하는', '할', '하은'], correctAnswer: '한', explanation: '하다 -> 한 후에.' },
  { id: 'q-ch8-6', chapter: 8, type: 'grammar', format: 'standard', question: '지하철이 버스보다 더 ____.', options: ['빨라요', '빨리요', '빠름', '빠르러요'], correctAnswer: '빨라요', explanation: 'Metro jest szybsze (빠르다 -> 빨라요).' },
  { id: 'q-ch8-7', chapter: 8, type: 'vocabulary', format: 'standard', question: '"유명하다" oznacza:', options: ['Sławny', 'Mądry', 'Cichy', 'Duży'], correctAnswer: 'Sławny', explanation: '유명하다 = Sławny/Znany.' },
  { id: 'q-ch8-8', chapter: 8, type: 'grammar', format: 'standard', question: '만들다 (robić) + -(으)ㄴ 후에 -> ____ 후에', options: ['만든', '만들은', '만들은', '만들ㄴ'], correctAnswer: '만든', explanation: 'ㄹ irregular: ㄹ znika + ㄴ -> 만든.' },
  { id: 'q-ch8-9', chapter: 8, type: 'sentence', format: 'scramble', question: 'Ułóż: "Spotkam się z przyjacielem po zrobieniu pracy domowej."', options: ['숙제를', '한 후에', '친구를', '만나요'], correctAnswer: '숙제를 한 후에 친구를 만나요', explanation: 'Akcja 1 + 한 후에 + Akcja 2.' },
  { id: 'q-ch8-10', chapter: 8, type: 'vocabulary', format: 'standard', question: 'Co robimy na "축제" (festiwal)?', options: ['구경해요 (zwiedzamy)', '자요 (śpimy)', '일해요 (pracujemy)', '숙제해요 (odrabiamy lekcje)'], correctAnswer: '구경해요 (zwiedzamy)', explanation: 'Na festiwalu zazwyczaj się zwiedza/ogląda.' },
  { id: 'q-ch8-11', chapter: 8, type: 'vocabulary', format: 'standard', question: '"작년" oznacza:', options: ['Zeszły rok', 'Przyszły rok', 'W tym roku', 'Jutro'], correctAnswer: 'Zeszły rok', explanation: '작년 = Zeszły rok.' },
  { id: 'q-ch8-12', chapter: 8, type: 'grammar', format: 'standard', question: '책을 ____ 후에 잤어요.', options: ['읽은', '읽는', '읽을', '읽고'], correctAnswer: '읽은', explanation: '읽다 (spółgłoska) + 은 후에.' },
  { id: 'q-ch8-13', chapter: 8, type: 'sentence', format: 'scramble', question: 'Ułóż: "Samochód jest droższy niż rower."', options: ['자전거보다', '차가', '더', '비싸요'], correctAnswer: '자전거보다 차가 더 비싸요', explanation: 'Niż rower (자전거보다) auto (차가) bardziej (더) drogie.' },
  { id: 'q-ch8-14', chapter: 8, type: 'vocabulary', format: 'standard', question: '"다녀오다" to:', options: ['Wrócić (z podróży)', 'Wyjechać', 'Iść', 'Zostać'], correctAnswer: 'Wrócić (z podróży)', explanation: '다녀오다 = Być i wrócić (wrócić z).' },
  { id: 'q-ch8-15', chapter: 8, type: 'grammar', format: 'standard', question: '한국이 제 고향____ 추워요. (Bardziej niż)', options: ['보다', '만큼', '처럼', '도'], correctAnswer: '보다', explanation: 'Niż moje rodzinne miasto (고향보다).' },
  { id: 'q-ch8-16', chapter: 8, type: 'vocabulary', format: 'standard', question: '"전통 시장" to:', options: ['Tradycyjny rynek', 'Supermarket', 'Dom towarowy', 'Sklep całodobowy'], correctAnswer: 'Tradycyjny rynek', explanation: '전통 = Tradycyjny, 시장 = Rynek.' },
  { id: 'q-ch8-17', chapter: 8, type: 'grammar', format: 'standard', question: '영화를 ____ 후에 밥을 먹었어요.', options: ['본', '보는', '보은', '봐'], correctAnswer: '본', explanation: '보다 (samogłoska) + ㄴ 후에 -> 본 후에.' },
  { id: 'q-ch8-18', chapter: 8, type: 'sentence', format: 'scramble', question: 'Ułóż: "Po zakończeniu zajęć idę do domu."', options: ['수업이', '끝난 후에', '집에', '가요'], correctAnswer: '수업이 끝난 후에 집에 가요', explanation: 'Lekcja się kończy (끝나다 -> 끝난) + Po + Do domu + Idę.' },
  { id: 'q-ch8-19', chapter: 8, type: 'vocabulary', format: 'standard', question: '"거리 공연" to:', options: ['Występ uliczny', 'Koncert w hali', 'Film', 'Lekcja'], correctAnswer: 'Występ uliczny', explanation: '거리 = Ulica, 공연 = Występ.' },
  { id: 'q-ch8-20', chapter: 8, type: 'grammar', format: 'standard', question: '듣다 -> 음악을 ____ 후에', options: ['들은', '듣은', '듣는', '들'], correctAnswer: '들은', explanation: 'ㄷ irregular: ㄷ -> ㄹ + 은 후에.' },

  // --- Chapter 9: Health ---
  { id: 'q-ch9-1', chapter: 9, type: 'grammar', format: 'standard', question: '약이 ____ 몸에 좋아요. (Gorzkie, ale dobre)', options: ['쓰지만', '써서', '쓰고', '쓰면'], correctAnswer: '쓰지만', explanation: '-지만 wyraża kontrast (Gorzki, ALE...).' },
  { id: 'q-ch9-2', chapter: 9, type: 'grammar', format: 'standard', question: '집에 일찍 ____ 돼요. (Muszę iść)', options: ['가야', '가서', '가면', '가고'], correctAnswer: '가야', explanation: '-아야/어야 되다 = Musieć.' },
  { id: 'q-ch9-3', chapter: 9, type: 'vocabulary', format: 'standard', question: '"열이 나다" to:', options: ['Mieć gorączkę', 'Kaszleć', 'Mieć katar', 'Boleć głowa'], correctAnswer: 'Mieć gorączkę', explanation: '열이 나다 = Gorączka wychodzi/jest.' },
  { id: 'q-ch9-4', chapter: 9, type: 'sentence', format: 'scramble', question: 'Ułóż: "Musisz brać lekarstwa."', options: ['약을', '먹어야', '돼요'], correctAnswer: '약을 먹어야 돼요', explanation: 'W koreańskim leki się "je" (먹다). Obiekt + Musieć.' },
  { id: 'q-ch9-5', chapter: 9, type: 'grammar', format: 'standard', question: '한국어는 ____ 재미있어요. (Trudny, ale ciekawy)', options: ['어렵지만', '어려워서', '어렵고', '어려우면'], correctAnswer: '어렵지만', explanation: '어렵다 (trudny) + 지만 -> 어렵지만.' },
  { id: 'q-ch9-6', chapter: 9, type: 'vocabulary', format: 'standard', question: 'Gdy boli gardło ("목이 아파요"), co robimy?', options: ['따뜻한 물을 마셔요', '아이스크림을 먹어요', '말을 많이 해요', '운동을 해요'], correctAnswer: '따뜻한 물을 마셔요', explanation: 'Pijemy ciepłą wodę.' },
  { id: 'q-ch9-7', chapter: 9, type: 'grammar', format: 'standard', question: '먹다 -> ____ 돼요. (Muszę zjeść)', options: ['먹어야', '먹아야', '먹여야', '먹야'], correctAnswer: '먹어야', explanation: 'Samogłoska ㅓ -> -어야 되다.' },
  { id: 'q-ch9-8', chapter: 9, type: 'sentence', format: 'scramble', question: 'Ułóż: "Jedzenie jest ostre, ale smaczne."', options: ['음식이', '맵지만', '맛있어요'], correctAnswer: '음식이 맵지만 맛있어요', explanation: '맵다 + 지만 -> 맵지만.' },
  { id: 'q-ch9-9', chapter: 9, type: 'vocabulary', format: 'standard', question: '"감기에 걸리다" oznacza:', options: ['Przeziębić się', 'Złamać nogę', 'Być zdrowym', 'Mieć operację'], correctAnswer: 'Przeziębić się', explanation: '감기에 걸리다 = Złapać przeziębienie.' },
  { id: 'q-ch9-10', chapter: 9, type: 'grammar', format: 'standard', question: '길다 (długi) + 지만 -> ____', options: ['길지만', '길이지만', '기지만', '길어서'], correctAnswer: '길지만', explanation: 'Temat + 지만 (bez zmian).' },
  { id: 'q-ch9-11', chapter: 9, type: 'vocabulary', format: 'standard', question: '"푹 쉬다" oznacza:', options: ['Dobrze odpocząć', 'Ciężko pracować', 'Mało spać', 'Szybko biegać'], correctAnswer: 'Dobrze odpocząć', explanation: '푹 = Całkowicie/Dobrze, 쉬다 = Odpoczywać.' },
  { id: 'q-ch9-12', chapter: 9, type: 'grammar', format: 'standard', question: '하다 -> ____ 돼요. (Muszę zrobić)', options: ['해야', '하야', '해요', '하서'], correctAnswer: '해야', explanation: '하다 -> 해야 되다.' },
  { id: 'q-ch9-13', chapter: 9, type: 'sentence', format: 'scramble', question: 'Ułóż: "Głowa mnie boli i mam katar."', options: ['머리가', '아프고', '콧물이', '나요'], correctAnswer: '머리가 아프고 콧물이 나요', explanation: 'Objaw 1 + 고 + Objaw 2.' },
  { id: 'q-ch9-14', chapter: 9, type: 'vocabulary', format: 'standard', question: 'Co oznacza "배가 아파요"?', options: ['Boli mnie brzuch', 'Boli mnie noga', 'Boli mnie ręka', 'Boli mnie ucho'], correctAnswer: 'Boli mnie brzuch', explanation: '배 = Brzuch.' },
  { id: 'q-ch9-15', chapter: 9, type: 'grammar', format: 'standard', question: '살다 -> ____ 돼요. (Muszę mieszkać)', options: ['살아야', '살어야', '사는', '살고'], correctAnswer: '살아야', explanation: 'ㅏ -> 아야 되다.' },
  { id: 'q-ch9-16', chapter: 9, type: 'vocabulary', format: 'standard', question: '"기침을 하다" to:', options: ['Kaszleć', 'Kichać', 'Ziewać', 'Chrapać'], correctAnswer: 'Kaszleć', explanation: '기침 = Kaszel.' },
  { id: 'q-ch9-17', chapter: 9, type: 'grammar', format: 'standard', question: '작지만 ____. (Mały, ale ładny)', options: ['예뻐요', '예뻐서', '예쁘고', '예쁘면'], correctAnswer: '예뻐요', explanation: 'Kontrast: Mały ale ładny.' },
  { id: 'q-ch9-18', chapter: 9, type: 'sentence', format: 'scramble', question: 'Ułóż: "Musisz pić dużo wody."', options: ['물을', '많이', '마셔야', '돼요'], correctAnswer: '물을 많이 마셔야 돼요', explanation: 'Woda + Dużo + Pić (musieć).' },
  { id: 'q-ch9-19', chapter: 9, type: 'vocabulary', format: 'standard', question: '"진찰을 받다" to:', options: ['Mieć badanie lekarskie', 'Dostać prezent', 'Kupić lek', 'Iść do domu'], correctAnswer: 'Mieć badanie lekarskie', explanation: '진찰 = Badanie lekarskie.' },
  { id: 'q-ch9-20', chapter: 9, type: 'grammar', format: 'standard', question: '바쁘다 -> ____ 돼요. (Muszę być zajęty - rzadkie, ale gramatycznie: Muszę się spieszyć/być zajętym)', options: ['바빠야', '바뻐야', '바쁘야', '바쁘어야'], correctAnswer: '바빠야', explanation: '으 irregular: 으 znika -> 바빠야.' },

  // --- Chapter 10: Habits ---
  { id: 'q-ch10-1', chapter: 10, type: 'grammar', format: 'standard', question: '자기 ____ 이를 닦아요.', options: ['전에', '후에', '때', '면서'], correctAnswer: '전에', explanation: '-기 전에 = Przed (zrobieniem czegoś).' },
  { id: 'q-ch10-2', chapter: 10, type: 'grammar', format: 'standard', question: '친구를 ____ 영화를 봤어요. (Spotkałem i obejrzałem - kolejność)', options: ['만나서', '만나고', '만나지만', '만나면'], correctAnswer: '만나서', explanation: '-아서/어서 używane do ścisłej sekwencji zdarzeń (spotkałem się, żeby...).' },
  { id: 'q-ch10-3', chapter: 10, type: 'sentence', format: 'scramble', question: 'Ułóż: "Myję ręce przed jedzeniem."', options: ['밥을', '먹기 전에', '손을', '씻어요'], correctAnswer: '밥을 먹기 전에 손을 씻어요', explanation: 'Czynność 2 + przed + Czynność 1.' },
  { id: 'q-ch10-4', chapter: 10, type: 'vocabulary', format: 'standard', question: '"일찍 일어나다" to:', options: ['Wcześnie wstawać', 'Późno spać', 'Dużo jeść', 'Szybko biegać'], correctAnswer: 'Wcześnie wstawać', explanation: '일찍 = Wcześnie, 일어나다 = Wstawać.' },
  { id: 'q-ch10-5', chapter: 10, type: 'grammar', format: 'standard', question: '만들다 -> 만들기 ____', options: ['전에', '후에', '때', '서'], correctAnswer: '전에', explanation: 'Temat + 기 전에.' },
  { id: 'q-ch10-6', chapter: 10, type: 'grammar', format: 'standard', question: '공원에 ____ 산책했어요.', options: ['가서', '가고', '가지만', '오서'], correctAnswer: '가서', explanation: 'Poszedłem do parku I TAM spacerowałem (sekwencja logiczna).' },
  { id: 'q-ch10-7', chapter: 10, type: 'vocabulary', format: 'standard', question: '"건강한 생활" oznacza:', options: ['Zdrowe życie', 'Szybkie życie', 'Trudne życie', 'Szkoła'], correctAnswer: 'Zdrowe życie', explanation: '건강한 = Zdrowy, 생활 = Życie/Styl życia.' },
  { id: 'q-ch10-8', chapter: 10, type: 'sentence', format: 'scramble', question: 'Ułóż: "Poszedłem do biblioteki i czytałem książkę."', options: ['도서관에', '가서', '책을', '읽었어요'], correctAnswer: '도서관에 가서 책을 읽었어요', explanation: '-아서 łączy czynności w sekwencji.' },
  { id: 'q-ch10-9', chapter: 10, type: 'grammar', format: 'standard', question: '수영하기 ____ 준비운동을 해요.', options: ['전에', '후에', '서', '고'], correctAnswer: '전에', explanation: 'Przed pływaniem robimy rozgrzewkę.' },
  { id: 'q-ch10-10', chapter: 10, type: 'vocabulary', format: 'standard', question: 'Co oznacza "습관"?', options: ['Nawyk', 'Zdrowie', 'Czas', 'Jedzenie'], correctAnswer: 'Nawyk', explanation: '습관 = Nawyk.' },
  { id: 'q-ch10-11', chapter: 10, type: 'vocabulary', format: 'standard', question: '"늦게 자다" to przeciwieństwo:', options: ['일찍 자다', '늦게 일어나다', '많이 먹다', '운동하다'], correctAnswer: '일찍 자다', explanation: 'Późno spać <-> Wcześnie spać.' },
  { id: 'q-ch10-12', chapter: 10, type: 'grammar', format: 'standard', question: '학교에 ____ 공부했어요. (Poszedłem i uczyłem się)', options: ['가서', '가고', '가면', '가지만'], correctAnswer: '가서', explanation: 'Sekwencja: Iść -> (tam) uczyć się.' },
  { id: 'q-ch10-13', chapter: 10, type: 'sentence', format: 'scramble', question: 'Ułóż: "Przed snem słucham muzyki."', options: ['자기 전에', '음악을', '들어요'], correctAnswer: '자기 전에 음악을 들어요', explanation: 'Przed spaniem (자기 전에) + Muzyka + Słucham.' },
  { id: 'q-ch10-14', chapter: 10, type: 'vocabulary', format: 'standard', question: '"항상" oznacza:', options: ['Zawsze', 'Nigdy', 'Czasami', 'Często'], correctAnswer: 'Zawsze', explanation: '항상 = Zawsze.' },
  { id: 'q-ch10-15', chapter: 10, type: 'grammar', format: 'standard', question: '듣다 -> 듣기 ____', options: ['전에', '후에', '서', '고'], correctAnswer: '전에', explanation: '듣다 + 기 전에.' },
  { id: 'q-ch10-16', chapter: 10, type: 'vocabulary', format: 'standard', question: 'Co to "양치질하다"?', options: ['Myć zęby', 'Myć twarz', 'Myć ręce', 'Brać prysznic'], correctAnswer: 'Myć zęby', explanation: '양치질하다 = Szczotkować zęby.' },
  { id: 'q-ch10-17', chapter: 10, type: 'grammar', format: 'standard', question: '선물을 ____ 친구에게 주었어요.', options: ['사서', '사고', '사면', '사지만'], correctAnswer: '사서', explanation: 'Kupiłem I (potem ten prezent) dałem.' },
  { id: 'q-ch10-18', chapter: 10, type: 'sentence', format: 'scramble', question: 'Ułóż: "Wróciłem do domu i zjadłem obiad."', options: ['집에', '와서', '점심을', '먹었어요'], correctAnswer: '집에 와서 점심을 먹었어요', explanation: 'Przyjść do domu (와서) + Zjeść.' },
  { id: 'q-ch10-19', chapter: 10, type: 'vocabulary', format: 'standard', question: '"운동을 하다" to:', options: ['Ćwiczyć', 'Spać', 'Jeść', 'Czytać'], correctAnswer: 'Ćwiczyć', explanation: '운동을 하다 = Uprawiać sport/ćwiczyć.' },
  { id: 'q-ch10-20', chapter: 10, type: 'grammar', format: 'standard', question: '살다 -> 살기 ____', options: ['전에', '후에', '서', '고'], correctAnswer: '전에', explanation: '살다 + 기 전에.' },

  // --- Chapter 11: Meetings ---
  { id: 'q-ch11-1', chapter: 11, type: 'grammar', format: 'standard', question: '한국말을 할 ____ 있어요? (Potrafisz?)', options: ['수', '줄', '지', '게'], correctAnswer: '수', explanation: '-(으)ㄹ 수 있다 = Móc/Potrafić.' },
  { id: 'q-ch11-2', chapter: 11, type: 'grammar', format: 'standard', question: '지금 음악을 ____ 있어요. (Continuous - Teraz słucham)', options: ['듣고', '듣어서', '듣지만', '듣기'], correctAnswer: '듣고', explanation: '-고 있다 = Być w trakcie robienia czegoś.' },
  { id: 'q-ch11-3', chapter: 11, type: 'sentence', format: 'scramble', question: 'Ułóż: "Nie potrafię jeździć na nartach."', options: ['스키를', '탈 수', '없어요'], correctAnswer: '스키를 탈 수 없어요', explanation: 'Obiekt + Czasownik + (으)ㄹ 수 없다.' },
  { id: 'q-ch11-4', chapter: 11, type: 'vocabulary', format: 'standard', question: '"약속을 정하다" to:', options: ['Ustalać spotkanie', 'Anulować spotkanie', 'Czekać na spotkanie', 'Zapomnieć'], correctAnswer: 'Ustalać spotkanie', explanation: '정하다 = Ustalać/Decydować.' },
  { id: 'q-ch11-5', chapter: 11, type: 'grammar', format: 'standard', question: '만들다 -> 만들 ____ 있어요.', options: ['수', '을 수', '는 수', '은 수'], correctAnswer: '수', explanation: 'ㄹ irregular: ㄹ nie znika, dodajemy samo "수" (traktowane jak samogłoska).' },
  { id: 'q-ch11-6', chapter: 11, type: 'grammar', format: 'standard', question: '친구가 밥을 먹____ 있어요.', options: ['고', '어', '지', '는'], correctAnswer: '고', explanation: '먹고 있다 (Jem teraz).' },
  { id: 'q-ch11-7', chapter: 11, type: 'vocabulary', format: 'standard', question: '"초대장" to:', options: ['Zaproszenie', 'Prezent', 'Tort', 'List'], correctAnswer: 'Zaproszenie', explanation: '초대장 = Zaproszenie.' },
  { id: 'q-ch11-8', chapter: 11, type: 'sentence', format: 'scramble', question: 'Ułóż: "Czekam na przyjaciela." (Teraz)', options: ['친구를', '기다리고', '있어요'], correctAnswer: '친구를 기다리고 있어요', explanation: 'Obiekt + Czekać + Continuous.' },
  { id: 'q-ch11-9', chapter: 11, type: 'grammar', format: 'standard', question: '매운 음식을 먹을 수 ____? (Potrafisz?)', options: ['있어요', '없어요', '가요', '봐요'], correctAnswer: '있어요', explanation: 'Pytanie o umiejętność: 수 있어요?' },
  { id: 'q-ch11-10', chapter: 11, type: 'vocabulary', format: 'standard', question: '"모임" oznacza:', options: ['Spotkanie/Zgromadzenie', 'Szkoła', 'Praca', 'Samotność'], correctAnswer: 'Spotkanie/Zgromadzenie', explanation: '모임 = Spotkanie grupy ludzi.' },
  { id: 'q-ch11-11', chapter: 11, type: 'vocabulary', format: 'standard', question: '"장소를 예약하다" to:', options: ['Rezerwować miejsce', 'Szukać miejsca', 'Sprzątać miejsce', 'Opuszczać miejsce'], correctAnswer: 'Rezerwować miejsce', explanation: '장소 = Miejsce, 예약하다 = Rezerwować.' },
  { id: 'q-ch11-12', chapter: 11, type: 'grammar', format: 'standard', question: '살다 (żyć) -> 살 ____ 있어요.', options: ['고', '어서', '지만', '면'], correctAnswer: '고', explanation: '살고 있다 = Mieszkać (aktualnie).' },
  { id: 'q-ch11-13', chapter: 11, type: 'sentence', format: 'scramble', question: 'Ułóż: "Gotuję teraz." (Continuous)', options: ['요리를', '하고', '있어요'], correctAnswer: '요리를 하고 있어요', explanation: 'Gotować (요리를 하다) + 고 있다.' },
  { id: 'q-ch11-14', chapter: 11, type: 'grammar', format: 'standard', question: '듣다 (słuchać) -> 들을 수 ____.', options: ['있어요', '이에요', '하세요', '봐요'], correctAnswer: '있어요', explanation: '듣다 (ㄷ irregular) -> 들을 수 있다.' },
  { id: 'q-ch11-15', chapter: 11, type: 'vocabulary', format: 'standard', question: '"회비" to:', options: ['Składka członkowska', 'Bilet', 'Pieniądze', 'Koszt'], correctAnswer: 'Składka członkowska', explanation: '회비 = Składka (np. na spotkanie).' },
  { id: 'q-ch11-16', chapter: 11, type: 'grammar', format: 'standard', question: '지금 뭐 해요? - 책을 ____ 있어요.', options: ['읽고', '읽어', '읽으면', '읽지만'], correctAnswer: '읽고', explanation: 'Teraz czytam (Continuous).' },
  { id: 'q-ch11-17', chapter: 11, type: 'vocabulary', format: 'standard', question: '"연락하다" oznacza:', options: ['Kontaktować się', 'Spotykać się', 'Rozstawać się', 'Kłócić się'], correctAnswer: 'Kontaktować się', explanation: '연락하다 = Kontaktować się.' },
  { id: 'q-ch11-18', chapter: 11, type: 'sentence', format: 'scramble', question: 'Ułóż: "Potrafię zrobić kimchi."', options: ['김치를', '만들 수', '있어요'], correctAnswer: '김치를 만들 수 있어요', explanation: 'Obiekt + Robić + Potrafię.' },
  { id: 'q-ch11-19', chapter: 11, type: 'grammar', format: 'standard', question: '가다 -> 갈 수 ____. (Nie mogę iść)', options: ['없어요', '있어요', '몰라요', '안해요'], correctAnswer: '없어요', explanation: 'Brak możliwości: 수 없다.' },
  { id: 'q-ch11-20', chapter: 11, type: 'vocabulary', format: 'standard', question: '"준비하다" to:', options: ['Przygotowywać', 'Zaczynać', 'Kończyć', 'Czekać'], correctAnswer: 'Przygotowywać', explanation: '준비하다 = Przygotowywać.' },

  // --- Chapter 12: Gifts ---
  { id: 'q-ch12-1', chapter: 12, type: 'grammar', format: 'standard', question: '친구____ 선물을 줬어요.', options: ['한테', '를', '가', '의'], correctAnswer: '한테', explanation: '한테/에게 = Do kogoś / Dla kogoś.' },
  { id: 'q-ch12-2', chapter: 12, type: 'grammar', format: 'standard', question: '배가 ____ 밥을 먹어요. (Bo jestem głodny)', options: ['고프니까', '고파서', '고프고', '고프지만'], correctAnswer: '고프니까', explanation: '-(으)니까 podaje powód (subiektywny, często z propozycją/decyzją).' },
  { id: 'q-ch12-3', chapter: 12, type: 'sentence', format: 'scramble', question: 'Ułóż: "Piszę list do rodziców."', options: ['부모님께', '편지를', '써요'], correctAnswer: '부모님께 편지를 써요', explanation: 'Do rodziców (honoratywne 께 lub zwykłe 에게/한테) + List + Pisać. Tutaj 부모님께 jest najbardziej naturalne, ale w zestawie używamy słownictwa z lekcji.' },
  { id: 'q-ch12-4', chapter: 12, type: 'vocabulary', format: 'standard', question: '"졸업식" to:', options: ['Ceremonia ukończenia szkoły', 'Ślub', 'Urodziny', 'Wycieczka'], correctAnswer: 'Ceremonia ukończenia szkoły', explanation: '졸업식 = Ukończenie szkoły.' },
  { id: 'q-ch12-5', chapter: 12, type: 'grammar', format: 'standard', question: '날씨가 ____ 산책을 갈까요?', options: ['좋으니까', '좋아서', '좋고', '좋지만'], correctAnswer: '좋으니까', explanation: 'Propozycja (갈까요?) wymaga -(으)니까 jako powodu.' },
  { id: 'q-ch12-6', chapter: 12, type: 'grammar', format: 'standard', question: '동생____ 인형을 사 줬어요.', options: ['에게', '을', '는', '도'], correctAnswer: '에게', explanation: 'Dla kogo? Dla siostry/brata (에게).' },
  { id: 'q-ch12-7', chapter: 12, type: 'vocabulary', format: 'standard', question: '"지갑" to:', options: ['Portfel', 'Torba', 'Buty', 'Zegarek'], correctAnswer: 'Portfel', explanation: '지갑 = Portfel.' },
  { id: 'q-ch12-8', chapter: 12, type: 'sentence', format: 'scramble', question: 'Ułóż: "Zimno, więc ubierz dużo ubrań."', options: ['추우니까', '옷을', '많이', '입으세요'], correctAnswer: '추우니까 옷을 많이 입으세요', explanation: 'Powód (추우니까) + Rozkaz (입으세요).' },
  { id: 'q-ch12-9', chapter: 12, type: 'grammar', format: 'standard', question: '먹다 -> 먹____ (bo jem)', options: ['으니까', '니까', '고', '어서'], correctAnswer: '으니까', explanation: 'Spółgłoska + 으니까.' },
  { id: 'q-ch12-10', chapter: 12, type: 'vocabulary', format: 'standard', question: 'Co dajemy na "어버이날" (Dzień Rodziców)?', options: ['꽃 (Kwiaty)', '돈 (Pieniądze)', '장난감 (Zabawki)', '책 (Książki)'], correctAnswer: '꽃 (Kwiaty)', explanation: 'Tradycyjnie goździki (kwiaty).' },
  { id: 'q-ch12-11', chapter: 12, type: 'grammar', format: 'standard', question: '선생님____ 질문해요.', options: ['께', '에게', '한테', '을'], correctAnswer: '께', explanation: 'Do nauczyciela (forma honoratywna) = 께.' },
  { id: 'q-ch12-12', chapter: 12, type: 'grammar', format: 'standard', question: '길다 -> ____ 자르세요. (Bo długie)', options: ['기니까', '길으니까', '길니까', '길어서'], correctAnswer: '기니까', explanation: 'ㄹ irregular: ㄹ znika przed ㄴ -> 기니까.' },
  { id: 'q-ch12-13', chapter: 12, type: 'vocabulary', format: 'standard', question: '"어린이날" to:', options: ['Dzień Dziecka', 'Boże Narodzenie', 'Nowy Rok', 'Wielkanoc'], correctAnswer: 'Dzień Dziecka', explanation: '어린이날 = Dzień Dziecka.' },
  { id: 'q-ch12-14', chapter: 12, type: 'sentence', format: 'scramble', question: 'Ułóż: "Daję prezent przyjacielowi."', options: ['친구한테', '선물을', '줘요'], correctAnswer: '친구한테 선물을 줘요', explanation: 'Odbiorca (친구한테) + Prezent + Daję.' },
  { id: 'q-ch12-15', chapter: 12, type: 'grammar', format: 'standard', question: '덥다 (gorąco) -> ____ 에어컨을 켜세요.', options: ['더우니까', '덥으니까', '덥니까', '더워서'], correctAnswer: '더우니까', explanation: 'ㅂ irregular: ㅂ -> 우 + 니까 -> 더우니까.' },
  { id: 'q-ch12-16', chapter: 12, type: 'vocabulary', format: 'standard', question: '"축하하다" to:', options: ['Gratulować', 'Dziękować', 'Przepraszać', 'Witać'], correctAnswer: 'Gratulować', explanation: '축하하다 = Gratulować.' },
  { id: 'q-ch12-17', chapter: 12, type: 'grammar', format: 'standard', question: '강아지____ 밥을 줬어요.', options: ['한테', '께', '을', '는'], correctAnswer: '한테', explanation: 'Do zwierząt używamy 한테 (nie 께 ani 에게 - choć 에게 gramatycznie możliwe, 한테 naturalniejsze).' },
  { id: 'q-ch12-18', chapter: 12, type: 'sentence', format: 'scramble', question: 'Ułóż: "Czasu nie ma, więc pospiesz się."', options: ['시간이', '없으니까', '빨리', '하세요'], correctAnswer: '시간이 없으니까 빨리 하세요', explanation: 'Brak czasu (reason) + Szybko rób.' },
  { id: 'q-ch12-19', chapter: 12, type: 'vocabulary', format: 'standard', question: '"편지" to:', options: ['List', 'E-mail', 'SMS', 'Paczka'], correctAnswer: 'List', explanation: '편지 = List.' },
  { id: 'q-ch12-20', chapter: 12, type: 'grammar', format: 'standard', question: '만들다 -> ____ (Bo robię)', options: ['만드니까', '만들으니까', '만들니까', '만들어서'], correctAnswer: '만드니까', explanation: 'ㄹ irregular: ㄹ znika przed ㄴ -> 만드니까.' },
];

export const READING_DATA: ReadingPassage[] = [
  {
    id: 'r-1',
    chapter: 1,
    title: '1과: 좋아하는 음식 (Ulubione jedzenie)',
    korean: '저는 한국 음식을 좋아해요. 특히 김치찌개를 잘 먹어요. 김치찌개는 조금 맵지만 아주 맛있어요. 제 친구는 불고기를 좋아해요. 불고기는 달고 맛있어요. 우리는 주말에 한국 식당에 자주 가요.',
    polish: 'Lubię koreańskie jedzenie. Szczególnie dobrze jem gulasz kimchi. Gulasz kimchi jest trochę ostry, ale bardzo smaczny. Mój przyjaciel lubi bulgogi. Bulgogi jest słodkie i smaczne. Często chodzimy do koreańskiej restauracji w weekendy.'
  },
  {
    id: 'r-2',
    chapter: 2,
    title: '2과: 취미 생활 (Życie i hobby)',
    korean: '제 취미는 독서예요. 시간이 있으면 도서관에 가요. 도서관에서 책을 빌려요. 그리고 주말에는 친구하고 등산을 해요. 산은 공기가 좋아요. 운동을 하면 기분이 좋아요.',
    polish: 'Moim hobby jest czytanie. Jeśli mam czas, idę do biblioteki. W bibliotece pożyczam książki. A w weekendy chodzę z przyjacielem po górach. W górach powietrze jest dobre. Kiedy ćwiczę, czuję się dobrze.'
  },
  {
    id: 'r-3',
    chapter: 3,
    title: '3과: 백화점 쇼핑 (Zakupy w domu towarowym)',
    korean: '어제 백화점에 갔어요. 다음 주에 친구 결혼식이 있어서 정장을 필요했어요. 백화점에는 예쁜 옷이 많았어요. 저는 검은색 정장을 샀어요. 그리고 편한 구두도 샀어요. 쇼핑은 정말 재미있어요.',
    polish: 'Wczoraj poszedłem do domu towarowego. W przyszłym tygodniu jest ślub przyjaciela, więc potrzebowałem garnituru. W domu towarowym było dużo ładnych ubrań. Kupiłem czarny garnitur. Kupiłem też wygodne buty. Zakupy są naprawdę ciekawe.'
  },
  {
    id: 'r-4',
    chapter: 4,
    title: '4과: 물건 사기 (Kupowanie rzeczy)',
    korean: '이 가방은 어때요? 디자인이 아주 예뻐요. 하지만 너무 작아요. 저는 큰 가방이 필요해요. 저 가방은 크고 가벼워요. 가격도 싸요. 저 가방을 주세요.',
    polish: 'Co myślisz o tej torbie? Design jest bardzo ładny. Ale jest zbyt mała. Potrzebuję dużej torby. Tamta torba jest duża i lekka. Cena też jest niska. Poproszę tamtą torbę.'
  },
  {
    id: 'r-5',
    chapter: 5,
    title: '5과: 길 묻기 (Pytanie o drogę)',
    korean: '실례합니다. 우체국이 어디에 있어요? 이 길로 똑바로 가세요. 그리고 사거리에서 오른쪽으로 가세요. 그러면 편의점이 있어요. 우체국은 편의점 옆에 있어요.',
    polish: 'Przepraszam. Gdzie jest poczta? Proszę iść prosto tą drogą. A na skrzyżowaniu proszę skręcić w prawo. Wtedy będzie sklep spożywczy. Poczta jest obok sklepu.'
  },
  {
    id: 'r-6',
    chapter: 6,
    title: '6과: 교통 (Transport)',
    korean: '집에서 학교까지 어떻게 가요? 보통 버스를 타고 가요. 버스는 편하지만 시간이 많이 걸려요. 오늘은 늦게 일어나서 택시를 탔어요. 택시는 아주 빨라요.',
    polish: 'Jak jedziesz z domu do szkoły? Zazwyczaj jadę autobusem. Autobus jest wygodny, ale zajmuje dużo czasu. Dzisiaj wstałem późno, więc wziąłem taksówkę. Taksówka jest bardzo szybka.'
  },
  {
    id: 'r-7',
    chapter: 7,
    title: '7과: 여행 계획 (Plany podróży)',
    korean: '이번 휴가에 제주도에 가려고 해요. 제주도는 바다가 아름다워요. 저는 바다에서 수영을 하고 싶어요. 그리고 맛있는 생선회도 먹을 거예요. 빨리 여행을 가고 싶어요.',
    polish: 'W te wakacje planuję pojechać na wyspę Jeju. Morze na Jeju jest piękne. Chcę popływać w morzu. Zjem też pyszne sashimi. Chcę szybko pojechać na wycieczkę.'
  },
  {
    id: 'r-8',
    chapter: 8,
    title: '8과: 여행 경험 (Doświadczenia z podróży)',
    korean: '지난달에 경주에 갔어요. 불국사하고 박물관을 구경했어요. 경주는 서울보다 조용했어요. 저는 사진을 많이 찍었어요. 참 좋은 추억이 되었어요.',
    polish: 'W zeszłym miesiącu pojechałem do Gyeongju. Zwiedziłem świątynię Bulguksa i muzeum. Gyeongju było spokojniejsze niż Seul. Zrobiłem dużo zdjęć. To stało się naprawdę dobrym wspomnieniem.'
  },
  {
    id: 'r-9',
    chapter: 9,
    title: '9과: 건강 (Zdrowie)',
    korean: '어제부터 머리가 아프고 열이 났어요. 그래서 병원에 갔어요. 의사 선생님이 감기라고 했어요. 약을 먹고 집에서 푹 쉬어야 돼요. 오늘은 일찍 잘 거예요.',
    polish: 'Od wczoraj bolała mnie głowa i miałem gorączkę. Więc poszedłem do szpitala. Lekarz powiedział, że to przeziębienie. Muszę wziąć leki i dobrze wypocząć w domu. Dzisiaj pójdę spać wcześnie.'
  },
  {
    id: 'r-10',
    chapter: 10,
    title: '10과: 생활 습관 (Nawyki dnia codziennego)',
    korean: '저는 아침에 일찍 일어나요. 일어나서 물을 마시고 운동을 해요. 아침밥을 먹기 전에 샤워를 해요. 그리고 8시에 집에서 나와요. 건강한 생활을 하려고 노력해요.',
    polish: 'Wstaję wcześnie rano. Wstaję, piję wodę i ćwiczę. Biorę prysznic przed śniadaniem. I wychodzę z domu o 8. Staram się prowadzić zdrowy tryb życia.'
  },
  {
    id: 'r-11',
    chapter: 11,
    title: '11과: 모임 (Spotkania)',
    korean: '이번 주 토요일에 반 모임이 있어요. 우리 집에서 모일 거예요. 저는 불고기를 만들 수 있어요. 친구들은 음료수를 사 올 거예요. 오랜만에 친구들을 만나서 이야기할 거예요.',
    polish: 'W tę sobotę jest spotkanie klasowe. Spotkamy się u mnie w domu. Potrafię zrobić bulgogi. Przyjaciele kupią i przyniosą napoje. Spotkam przyjaciół po długim czasie i porozmawiamy.'
  },
  {
    id: 'r-12',
    chapter: 12,
    title: '12과: 선물 (Prezenty)',
    korean: '다음 주가 어머니 생신이에요. 그래서 백화점에 가서 선물을 샀어요. 어머니한테 스카프를 드릴 거예요. 어머니가 스카프를 좋아하니까 기분이 좋을 거예요.',
    polish: 'W przyszłym tygodniu są urodziny mojej mamy. Więc poszedłem do domu towarowego i kupiłem prezent. Dam mamie szalik. Ponieważ mama lubi szaliki, będzie zadowolona.'
  }
];
