(window.UNITS = window.UNITS || []).push({
  id: 5, title: 'My Day', ta: 'يومي',
  lessons: [
    {
      t: 'Present Simple: I, you, we, they', ta: 'المضارع البسيط مع I / you / we / they',
      g: {
        t: 'I work. They live.',
        x: 'المضارع البسيط (Present Simple) نستخدمه للعادات والحقائق والأشياء الدائمة.<br>مع <b>I, you, we, they</b> نستخدم الفعل كما هو بدون إضافة: I <b>work</b>. We <b>live</b> in Jeddah.<br>كلمات تأتي معه كثيرًا: every day (كل يوم)، usually (عادة).',
        e: [['I work in a bank.', 'أعمل في بنك.'], ['We live in Amman.', 'نعيش في عمّان.'], ['They speak English and Arabic.', 'يتحدثون الإنجليزية والعربية.'], ['You drink coffee every morning.', 'تشرب القهوة كل صباح.'], ['I study English every day.', 'أدرس الإنجليزية كل يوم.']]
      },
      v: [['live', 'يعيش / يسكن'], ['work', 'يعمل'], ['study', 'يدرس'], ['speak', 'يتحدث'], ['drink', 'يشرب'], ['eat', 'يأكل'], ['like', 'يحب / يعجبه'], ['love', 'يحب جدًا'], ['every day', 'كل يوم'], ['coffee', 'قهوة']],
      d: [['Jack', 'Where do you live?'], ['Reem', 'I live in Dubai. I work in a hotel.'], ['Jack', 'Do you like your job?'], ['Reem', 'Yes, I love it. I speak English every day.'], ['Jack', 'Great. My friends and I study English too.'], ['Reem', 'Good luck with your studies!']],
      r: { x: 'My name is Reem. I live in Dubai with my sister. We work in a big hotel. I work at the reception and my sister works in the restaurant. We speak English and Arabic at work. We like our jobs very much.', q: [['Reem lives with her sister.', 1], ['They work in a hospital.', 0], ['They speak two languages at work.', 1]] },
      w: { p: 'اكتب 5 جمل عن حياتك: أين تسكن، ماذا تعمل أو تدرس، ماذا تحب.', m: 'I live in Riyadh with my family. I study at a university. I like English and computers. I drink tea every morning. My friends and I play football on Fridays.', k: ['I live', 'I like'], n: 20 },
      q: [['I ___ in Cairo.', 'live', 'lives', 'living'], ['We ___ tea every day.', 'drink', 'drinks', 'drinking'], ['They ___ English.', 'speak', 'speaks', 'are speak'], ['You ___ in a hospital.', 'work', 'works', 'is work'], ['I ___ coffee. It\'s my favourite drink.', 'love', 'loves', 'am love']]
    },
    {
      t: 'Present Simple: he, she, it', ta: 'المضارع البسيط مع he / she / it',
      g: {
        t: 'He works. She watches. It goes.',
        x: 'مع <b>he, she, it</b> (والاسم المفرد) نضيف <b>s</b> للفعل: he work<b>s</b>, she live<b>s</b>.<br>بعد s, sh, ch, x, o نضيف <b>es</b>: watch → watch<b>es</b>, go → go<b>es</b>, do → do<b>es</b>.<br>ساكن + y → <b>ies</b>: study → stud<b>ies</b>. لكن play → plays.<br>شاذ: have → <b>has</b>.',
        e: [['She works in a school.', 'هي تعمل في مدرسة.'], ['He watches TV in the evening.', 'هو يشاهد التلفاز في المساء.'], ['My son goes to school by bus.', 'ابني يذهب إلى المدرسة بالحافلة.'], ['She studies medicine.', 'هي تدرس الطب.'], ['The shop opens at nine.', 'المحل يفتح الساعة التاسعة.']]
      },
      v: [['go', 'يذهب'], ['watch', 'يشاهد'], ['play', 'يلعب'], ['read', 'يقرأ'], ['cook', 'يطبخ'], ['open', 'يفتح'], ['close', 'يغلق'], ['teach', 'يُدرّس'], ['wash', 'يغسل'], ['finish', 'ينهي']],
      d: [['Ola', 'What does your brother do?'], ['Badr', 'He teaches maths at a school.'], ['Ola', 'Does he like it?'], ['Badr', 'Yes. He finishes work at two and goes home.'], ['Ola', 'And your sister?'], ['Badr', 'She studies at university. She reads all the time!']],
      r: { x: 'Badr\'s brother, Nasser, is a teacher. He teaches maths. He goes to school at seven. He finishes work at two o\'clock. In the evening, he plays football with his friends. His wife cooks dinner, and then they watch TV together.', q: [['Nasser teaches English.', 0], ['He finishes work at two.', 1], ['His wife cooks dinner.', 1]] },
      w: { p: 'اكتب 5 جمل عن يوم شخص تعرفه (أبوك، أمك، صديقك) باستخدام he/she.', m: 'My mother is a nurse. She works in a hospital. She goes to work at seven. She finishes at three. In the evening, she reads books and watches TV.', k: ['she', 'goes', 'works'], n: 20 },
      q: [['She ___ in a bank.', 'works', 'work', 'working'], ['He ___ TV every night.', 'watches', 'watchs', 'watch'], ['My father ___ to work by car.', 'goes', 'gos', 'go'], ['She ___ English at university.', 'studies', 'studys', 'study'], ['The shop ___ at ten.', 'opens', 'open', 'opening']]
    },
    {
      t: 'Telling the Time', ta: 'قول الوقت',
      g: {
        t: 'What time is it?',
        x: 'السؤال: <b>What time is it?</b> أو <b>What\'s the time?</b><br>الساعة تمامًا: It\'s three <b>o\'clock</b>.<br>بعد الساعة: <b>past</b> — It\'s ten past four (4:10). <b>half past</b> = والنصف (4:30). <b>quarter past</b> = والربع (4:15).<br>قبل الساعة: <b>to</b> — It\'s quarter to five (4:45) أي الخامسة إلا ربع.<br>الطريقة السهلة: نقرأ الأرقام مباشرة: 4:20 = four twenty. و<b>a.m.</b> صباحًا و<b>p.m.</b> مساءً.',
        e: [['It\'s seven o\'clock.', 'إنها السابعة.'], ['It\'s half past eight.', 'إنها الثامنة والنصف.'], ['It\'s quarter to six.', 'إنها السادسة إلا ربعًا.'], ['It\'s nine fifteen.', 'إنها التاسعة وخمس عشرة دقيقة.'], ['The class starts at 10 a.m.', 'الحصة تبدأ الساعة 10 صباحًا.']]
      },
      v: [['time', 'وقت'], ['o\'clock', 'تمامًا (للساعة)'], ['half past', 'والنصف'], ['quarter', 'ربع'], ['minute', 'دقيقة'], ['hour', 'ساعة (مدة)'], ['clock', 'ساعة (حائط)'], ['early', 'مبكر'], ['start', 'يبدأ'], ['at', 'في (الساعة)']],
      d: [['Mia', 'Excuse me, what time is it?'], ['Man', 'It\'s quarter past nine.'], ['Mia', 'Oh no! My class starts at nine thirty.'], ['Man', 'Don\'t worry. You have fifteen minutes.'], ['Mia', 'Is the bus stop near here?'], ['Man', 'Yes, it\'s two minutes from here.']],
      r: { x: 'The museum opens at nine o\'clock in the morning and closes at five in the afternoon. On Fridays, it opens at two p.m. A tour starts every hour. The tour is forty-five minutes long. The café in the museum closes at half past four.', q: [['The museum opens at nine a.m.', 1], ['The tour is one hour long.', 0], ['The café closes at 4:30.', 1]] },
      w: { p: 'اكتب أوقات 4 أشياء تفعلها يوميًا. مثل: I get up at seven o\'clock.', m: 'I get up at six thirty. I have breakfast at seven o\'clock. I start work at half past eight. I go to bed at eleven.', k: ['at', 'o\'clock'], n: 18 },
      q: [['4:30 = It\'s half ___ four.', 'past', 'to', 'at'], ['5:45 = It\'s quarter ___ six.', 'to', 'past', 'at'], ['___ time is it?', 'What', 'How', 'Which a'], ['The class starts ___ 9 a.m.', 'at', 'on', 'in'], ['7:00 = It\'s seven ___.', 'o\'clock', 'hours', 'clock']]
    },
    {
      t: 'Daily Routine', ta: 'الروتين اليومي',
      g: {
        t: 'Daily routine verbs',
        x: 'أفعال الروتين اليومي غالبًا تتكون من كلمتين: <b>get up</b> (يستيقظ/ينهض)، <b>have breakfast</b> (يتناول الفطور)، <b>go to work</b>، <b>come home</b>، <b>go to bed</b>.<br>لترتيب الأحداث نستخدم: <b>first</b> (أولًا)، <b>then</b> (ثم)، <b>after that</b> (بعد ذلك)، <b>finally</b> (أخيرًا).<br>انتبه: نقول go <b>to</b> work / go <b>to</b> bed لكن go <b>home</b> بدون to.',
        e: [['I get up at six.', 'أستيقظ الساعة السادسة.'], ['First, I have a shower.', 'أولًا، أستحم.'], ['Then I have breakfast.', 'ثم أتناول الفطور.'], ['She comes home at four.', 'هي تعود للبيت الساعة الرابعة.'], ['Finally, I go to bed at eleven.', 'أخيرًا، أنام الساعة الحادية عشرة.']]
      },
      v: [['get up', 'يستيقظ / ينهض'], ['have a shower', 'يستحم'], ['have breakfast', 'يتناول الفطور'], ['have lunch', 'يتناول الغداء'], ['have dinner', 'يتناول العشاء'], ['go to work', 'يذهب إلى العمل'], ['come home', 'يعود إلى البيت'], ['go to bed', 'يذهب للنوم'], ['then', 'ثم'], ['finally', 'أخيرًا']],
      d: [['Host', 'Tell us about your day, Chef Ahmad.'], ['Ahmad', 'I get up at five o\'clock.'], ['Host', 'Wow, that\'s early! What do you do then?'], ['Ahmad', 'I have a shower and go to work at six.'], ['Host', 'When do you come home?'], ['Ahmad', 'I come home at four and I go to bed at ten.']],
      r: { x: 'Sara is a nurse. She gets up at half past five. First, she has a shower. Then she has breakfast with her husband. After that, she goes to work by bus. She has lunch at the hospital. She comes home at seven and has dinner. Finally, she goes to bed at ten.', q: [['Sara goes to work by car.', 0], ['She has lunch at the hospital.', 1], ['She goes to bed at ten.', 1]] },
      w: { p: 'اكتب عن روتينك اليومي في 6 جمل باستخدام first, then, after that, finally.', m: 'I get up at seven. First, I have a shower. Then I have breakfast. After that, I go to work by car. I come home at five. Finally, I go to bed at eleven.', k: ['first', 'then', 'finally'], n: 25 },
      q: [['I ___ up at 6 a.m.', 'get', 'go', 'have'], ['She ___ breakfast at 7.', 'has', 'have', 'eats a'], ['He goes ___ bed at 11.', 'to', 'at', '—'], ['I come ___ at five.', 'home', 'to home', 'at home'], ['First I have a shower. ___ I have breakfast.', 'Then', 'Finally', 'First']]
    },
    {
      t: 'Days of the Week & Time Prepositions', ta: 'أيام الأسبوع وحروف الجر للزمن',
      g: {
        t: 'in / on / at',
        x: '<b>at</b> + الساعة: at 7 o\'clock، وأيضًا at night, at the weekend.<br><b>on</b> + اليوم: on Monday, on Friday morning.<br><b>in</b> + جزء من اليوم أو الشهر أو السنة: in the morning, in the afternoon, in the evening, in May, in 2025.<br>أيام الأسبوع تبدأ بحرف كبير: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.',
        e: [['I have English on Monday and Wednesday.', 'عندي إنجليزي يوم الاثنين والأربعاء.'], ['We go to the park on Friday.', 'نذهب إلى الحديقة يوم الجمعة.'], ['She works in the morning.', 'هي تعمل في الصباح.'], ['The film starts at 8 p.m.', 'الفيلم يبدأ الساعة 8 مساءً.'], ['I read at night.', 'أقرأ في الليل.']]
      },
      v: [['Sunday', 'الأحد'], ['Monday', 'الاثنين'], ['Tuesday', 'الثلاثاء'], ['Wednesday', 'الأربعاء'], ['Thursday', 'الخميس'], ['Friday', 'الجمعة'], ['Saturday', 'السبت'], ['weekend', 'عطلة نهاية الأسبوع'], ['week', 'أسبوع'], ['night', 'ليل']],
      d: [['Rob', 'When is your English class?'], ['Aya', 'It\'s on Sunday and Tuesday.'], ['Rob', 'In the morning?'], ['Aya', 'No, in the evening, at six o\'clock.'], ['Rob', 'What do you do at the weekend?'], ['Aya', 'On Friday I visit my family, and on Saturday I relax.']],
      r: { x: 'Aya is very busy. On Sunday and Tuesday she has English classes in the evening. On Monday and Wednesday she goes to the gym at seven. On Thursday she works late. At the weekend, she visits her family on Friday and relaxes on Saturday.', q: [['Aya has English classes on Monday.', 0], ['She goes to the gym on Wednesday.', 1], ['She relaxes on Saturday.', 1]] },
      w: { p: 'اكتب جدول أسبوعك: ماذا تفعل في 4 أيام مختلفة مع الوقت.', m: 'On Sunday I go to work at eight. On Monday evening I study English. On Wednesday I play football at seven. On Friday I visit my parents in the afternoon.', k: ['on', 'at', 'in'], n: 20 },
      q: [['I go to the gym ___ Monday.', 'on', 'in', 'at'], ['She works ___ the morning.', 'in', 'on', 'at'], ['The class is ___ 9 o\'clock.', 'at', 'in', 'on'], ['We relax ___ the weekend.', 'at', 'in', 'on a'], ['The day after Monday is ___.', 'Tuesday', 'Thursday', 'Sunday']]
    }
  ]
});
