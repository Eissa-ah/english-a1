(window.UNITS = window.UNITS || []).push({
  id: 11, title: 'Past Stories', ta: 'الماضي البسيط',
  lessons: [
    {
      t: 'Past Simple: Regular Verbs', ta: 'الماضي البسيط: الأفعال المنتظمة',
      g: {
        t: 'verb + ed',
        x: 'الماضي البسيط يعبّر عن حدث انتهى في الماضي. الأفعال المنتظمة نضيف لها <b>ed</b>: work → work<b>ed</b>, play → play<b>ed</b>.<br>ينتهي بـ e → نضيف <b>d</b>: live → live<b>d</b>.<br>ساكن + y → <b>ied</b>: study → stud<b>ied</b>.<br>ساكن-متحرك-ساكن قصير → نضاعف: stop → sto<b>pped</b>.<br>للماضي شكل واحد مع كل الضمائر: I worked, she worked, they worked.',
        e: [['I watched a film last night.', 'شاهدت فيلمًا الليلة الماضية.'], ['She cooked dinner yesterday.', 'طبخت العشاء أمس.'], ['We visited our grandparents.', 'زرنا أجدادنا.'], ['He studied English for two hours.', 'درس الإنجليزية لمدة ساعتين.'], ['The bus stopped at the station.', 'توقفت الحافلة في المحطة.']]
      },
      v: [['watched', 'شاهد'], ['played', 'لعب'], ['visited', 'زار'], ['cooked', 'طبخ'], ['studied', 'درس'], ['stopped', 'توقف'], ['walked', 'مشى'], ['cleaned', 'نظّف'], ['arrived', 'وصل'], ['started', 'بدأ']],
      d: [['Nour', 'What did you do yesterday?'], ['Sam', 'I cleaned my room and I cooked lunch.'], ['Nour', 'Did you go out?'], ['Sam', 'Yes. I walked to the park and played tennis.'], ['Nour', 'That sounds nice. I stayed at home and watched TV.'], ['Sam', 'Lazy day!']],
      r: { x: 'Last Saturday, Sam started his day early. He cleaned the house and washed the car. At noon, he visited his uncle and they talked for two hours. In the afternoon, he played tennis with his friends. He arrived home at nine and watched the news.', q: [['Sam washed the car.', 1], ['He visited his aunt.', 0], ['He arrived home at nine.', 1]] },
      w: { p: 'اكتب 5 جمل عما فعلته أمس باستخدام أفعال منتظمة.', m: 'Yesterday I worked from nine to five. Then I walked to the supermarket. In the evening I cooked dinner and I watched a film. I called my sister.', k: ['ed', 'yesterday'], n: 20 },
      q: [['Yesterday I ___ football.', 'played', 'play', 'plaied'], ['She ___ English last night.', 'studied', 'studyed', 'studies'], ['We ___ in London in 2020.', 'lived', 'liveed', 'live'], ['The car ___ at the red light.', 'stopped', 'stoped', 'stops'], ['They ___ their grandmother last week.', 'visited', 'visit', 'visitted']]
    },
    {
      t: 'Past Simple: Irregular Verbs', ta: 'الماضي البسيط: الأفعال الشاذة',
      g: {
        t: 'go → went, have → had...',
        x: 'كثير من الأفعال الشائعة لها ماضٍ شاذ يجب حفظه:<br>go → <b>went</b> · have → <b>had</b> · eat → <b>ate</b> · drink → <b>drank</b> · see → <b>saw</b> · buy → <b>bought</b> · get → <b>got</b> · make → <b>made</b> · come → <b>came</b> · take → <b>took</b> · write → <b>wrote</b> · meet → <b>met</b> · say → <b>said</b> · do → <b>did</b>.<br>نصيحة: احفظ 5 أفعال كل يوم وكوّن بها جملًا.',
        e: [['I went to Mecca last year.', 'ذهبت إلى مكة السنة الماضية.'], ['We had lunch at a restaurant.', 'تناولنا الغداء في مطعم.'], ['She bought a new phone.', 'اشترت هاتفًا جديدًا.'], ['They saw a great film.', 'شاهدوا فيلمًا رائعًا.'], ['He came home late.', 'عاد إلى البيت متأخرًا.']]
      },
      v: [['went', 'ذهب'], ['had', 'تناول / كان عنده'], ['ate', 'أكل'], ['saw', 'رأى'], ['bought', 'اشترى'], ['came', 'جاء'], ['took', 'أخذ'], ['made', 'صنع'], ['met', 'قابل'], ['wrote', 'كتب']],
      d: [['Mona', 'How was your trip to Egypt?'], ['Yara', 'Amazing! We went to Cairo and Luxor.'], ['Mona', 'What did you see?'], ['Yara', 'We saw the Pyramids. I took a lot of photos.'], ['Mona', 'Did you buy anything?'], ['Yara', 'Yes, I bought some gifts for my family.']],
      r: { x: 'Last summer, Yara went to Egypt with her parents. They took a plane to Cairo. On the first day, they saw the Pyramids. They ate Egyptian food and drank fresh mango juice. Yara met a nice family from Alexandria. She wrote about the trip in her diary every night.', q: [['Yara went to Egypt by plane.', 1], ['They saw the Pyramids on the last day.', 0], ['Yara wrote in her diary.', 1]] },
      w: { p: 'اكتب عن رحلة أو يوم مميز في الماضي باستخدام 5 أفعال شاذة على الأقل.', m: 'Last year I went to Turkey with my friends. We took a plane to Istanbul. We saw many old mosques. We ate kebab and drank Turkish tea. I bought a gift for my mother.', k: ['went', 'saw', 'ate'], n: 25 },
      q: [['Yesterday I ___ to the market.', 'went', 'goed', 'go'], ['She ___ a new car last month.', 'bought', 'buyed', 'buys'], ['We ___ pizza for dinner.', 'ate', 'eated', 'eat'], ['I ___ my friend at the mall.', 'met', 'meeted', 'meet'], ['He ___ a letter to his mother.', 'wrote', 'writed', 'writes']]
    },
    {
      t: 'Past Simple Negatives', ta: 'نفي الماضي البسيط',
      g: {
        t: 'didn\'t + verb',
        x: 'للنفي في الماضي نستخدم <b>didn\'t</b> (did not) + الفعل في أصله مع كل الضمائر.<br>مهم: الفعل يرجع لأصله بعد didn\'t: I <b>didn\'t go</b> (وليس didn\'t went).<br>مثال: She <b>didn\'t eat</b> breakfast. We <b>didn\'t watch</b> TV.<br>لكن مع was/were نستخدم wasn\'t/weren\'t وليس didn\'t.',
        e: [['I didn\'t go to work yesterday.', 'لم أذهب إلى العمل أمس.'], ['She didn\'t eat breakfast.', 'لم تتناول الفطور.'], ['We didn\'t see the film.', 'لم نشاهد الفيلم.'], ['He didn\'t call me.', 'لم يتصل بي.'], ['They didn\'t buy anything.', 'لم يشتروا أي شيء.']]
      },
      v: [['didn\'t', 'لم (للماضي)'], ['forget', 'ينسى'], ['remember', 'يتذكر'], ['lose', 'يفقد / يضيع'], ['find', 'يجد'], ['sleep well', 'ينام جيدًا'], ['alarm', 'منبّه'], ['wallet', 'محفظة'], ['bad', 'سيئ'], ['anything', 'أي شيء']],
      d: [['Hadi', 'You look tired. What happened?'], ['Tala', 'I didn\'t sleep well last night.'], ['Hadi', 'Why not?'], ['Tala', 'My neighbours had a party. And my alarm didn\'t ring this morning!'], ['Hadi', 'Oh no! Did you have breakfast?'], ['Tala', 'No, I didn\'t have time.']],
      r: { x: 'Yesterday was a bad day for Kamal. His alarm didn\'t ring, so he didn\'t wake up on time. He didn\'t have breakfast. He took a taxi but he forgot his wallet at home! He didn\'t have any money. Luckily, his friend paid for the taxi.', q: [['Kamal\'s alarm rang on time.', 0], ['Kamal forgot his wallet.', 1], ['His friend paid for the taxi.', 1]] },
      w: { p: 'اكتب عن يوم سيئ: 5 أشياء لم تحدث أو لم تفعلها.', m: 'Last Monday was a bad day. I didn\'t wake up early. I didn\'t have breakfast. I didn\'t catch the bus. I didn\'t finish my work. I didn\'t sleep well that night.', k: ['didn\'t'], n: 20 },
      q: [['I didn\'t ___ to school.', 'go', 'went', 'goes'], ['She ___ eat lunch.', 'didn\'t', 'doesn\'t ate', 'wasn\'t'], ['We didn\'t ___ the film.', 'see', 'saw', 'seen'], ['He ___ at home. (be)', 'wasn\'t', 'didn\'t', 'didn\'t be'], ['They didn\'t ___ anything.', 'buy', 'bought', 'buys']]
    },
    {
      t: 'Past Simple Questions', ta: 'أسئلة الماضي البسيط',
      g: {
        t: 'Did you...? / What did you...?',
        x: 'السؤال: <b>Did</b> + الفاعل + الفعل في أصله: <b>Did</b> you <b>enjoy</b> the trip? — Yes, I <b>did</b>. / No, I <b>didn\'t</b>.<br>مع أداة استفهام: <b>What did</b> you eat? <b>Where did</b> she go? <b>When did</b> they arrive?<br>تذكر: Did يحمل الماضي، فالفعل بعده يرجع لأصله (Did you go — وليس Did you went).',
        e: [['Did you enjoy the party? — Yes, I did.', 'هل استمتعت بالحفلة؟ — نعم.'], ['Did she call you? — No, she didn\'t.', 'هل اتصلت بك؟ — لا.'], ['Where did you go last weekend?', 'أين ذهبت في العطلة الماضية؟'], ['What did you have for lunch?', 'ماذا تناولت على الغداء؟'], ['When did they arrive?', 'متى وصلوا؟']]
      },
      v: [['did', 'فعل مساعد للماضي'], ['enjoy', 'يستمتع'], ['happen', 'يحدث'], ['leave', 'يغادر'], ['left', 'غادر'], ['arrive', 'يصل'], ['ring', 'يرن'], ['answer', 'يجيب'], ['news', 'أخبار'], ['tell', 'يخبر']],
      d: [['Dad', 'Did you finish your homework?'], ['Adam', 'Yes, I did.'], ['Dad', 'What did you do at school today?'], ['Adam', 'We had a science test.'], ['Dad', 'Did you answer all the questions?'], ['Adam', 'Yes! And the teacher told me I did well.']],
      r: { x: 'Police officer: "Where were you last night?" Man: "I was at home." Police officer: "Did you leave the house?" Man: "No, I didn\'t." Police officer: "What did you do?" Man: "I watched TV and went to bed at eleven." Police officer: "Did anyone see you?" Man: "Yes, my wife did."', q: [['The man was at home last night.', 1], ['He left the house.', 0], ['His wife saw him.', 1]] },
      w: { p: 'اكتب 5 أسئلة تسألها لصديق عن رحلته الأخيرة (Did / Where did / What did).', m: 'Where did you go? When did you leave? What did you see there? Did you take photos? Did you enjoy the food?', k: ['did you', 'where did', 'what did'], n: 18 },
      q: [['___ you see the match?', 'Did', 'Do', 'Were'], ['Did she ___ the bus?', 'take', 'took', 'takes'], ['Where ___ you go?', 'did', 'were', 'do did'], ['Did you enjoy it? — Yes, I ___.', 'did', 'was', 'enjoyed'], ['What ___ you eat yesterday?', 'did', 'do', 'were']]
    },
    {
      t: 'Telling a Story: My Weekend', ta: 'سرد قصة: عطلتي',
      g: {
        t: 'Sequencing a story',
        x: 'لسرد قصة في الماضي نرتب الأحداث بهذه الكلمات:<br><b>First</b> (أولًا) → <b>Then</b> (ثم) → <b>After that</b> (بعد ذلك) → <b>Later</b> (لاحقًا) → <b>In the end / Finally</b> (في النهاية).<br>لربط الجمل: <b>and</b> (و)، <b>but</b> (لكن)، <b>so</b> (لذلك)، <b>because</b> (لأن).<br>مثال: It rained, <b>so</b> we stayed at home.',
        e: [['First, we had breakfast together.', 'أولًا، تناولنا الفطور معًا.'], ['Then we drove to the beach.', 'ثم قدنا إلى الشاطئ.'], ['It was hot, so we swam in the sea.', 'كان الجو حارًا لذلك سبحنا في البحر.'], ['I was tired but happy.', 'كنت متعبًا لكن سعيدًا.'], ['In the end, we went home at night.', 'في النهاية، عدنا إلى البيت ليلًا.']]
      },
      v: [['first', 'أولًا'], ['after that', 'بعد ذلك'], ['later', 'لاحقًا'], ['in the end', 'في النهاية'], ['so', 'لذلك'], ['but', 'لكن'], ['because', 'لأن'], ['sea', 'بحر'], ['swam', 'سبح'], ['drove', 'قاد (سيارة)']],
      d: [['Rana', 'How was your weekend?'], ['Omar', 'Great! First, I went to the gym on Friday morning.'], ['Rana', 'And then?'], ['Omar', 'Then I met my friends and we had lunch together.'], ['Rana', 'What did you do on Saturday?'], ['Omar', 'It rained, so I stayed home and read a book.']],
      r: { x: 'Last weekend was fantastic. On Friday morning, my family and I drove to the beach. First, we swam in the sea. Then we had a picnic under a big umbrella. After that, my brother and I played volleyball. Later, the weather changed and it got windy, so we went home. In the end, we were tired but very happy.', q: [['They went to the beach by car.', 1], ['They played football.', 0], ['They went home because it got windy.', 1]] },
      w: { p: 'اكتب قصة قصيرة عن عطلتك الأخيرة (6 جمل على الأقل) باستخدام first, then, after that, in the end.', m: 'Last weekend was nice. First, I got up late and had a big breakfast. Then I visited my parents. After that, we went to a restaurant and ate fish. Later, I watched a football match with my brother. In the end, I went to bed at midnight.', k: ['first', 'then', 'after that', 'in the end'], n: 30 },
      q: [['It was cold, ___ I wore a coat.', 'so', 'because', 'but'], ['I was tired ___ happy.', 'but', 'so', 'because'], ['I stayed home ___ I was sick.', 'because', 'so', 'but'], ['___, we had breakfast. Then we left.', 'First', 'Finally', 'Later then'], ['Last weekend we ___ to the beach.', 'drove', 'drive', 'drived']]
    }
  ]
});
