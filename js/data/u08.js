(window.UNITS = window.UNITS || []).push({
  id: 8, title: 'Around Town', ta: 'في المدينة',
  lessons: [
    {
      t: 'Places in Town', ta: 'أماكن في المدينة',
      g: {
        t: 'Is there a ... near here?',
        x: 'لنسأل عن مكان قريب: <b>Is there a</b> pharmacy <b>near here</b>? — Yes, there is. It\'s on King Street.<br>نستخدم <b>a</b> عند ذكر المكان أول مرة، و<b>the</b> عندما يكون معروفًا: There\'s <b>a</b> bank. <b>The</b> bank is next to the hotel.<br>للتعبير عن الغرض: I go to the bank <b>to get</b> money.',
        e: [['Is there a supermarket near here?', 'هل يوجد سوبرماركت قريب؟'], ['There\'s a bank next to the post office.', 'يوجد بنك بجانب مكتب البريد.'], ['The mosque is in front of the park.', 'المسجد أمام الحديقة.'], ['I go to the pharmacy to buy medicine.', 'أذهب للصيدلية لأشتري الدواء.'], ['There are two cafés in my street.', 'يوجد مقهيان في شارعي.']]
      },
      v: [['bank', 'بنك'], ['pharmacy', 'صيدلية'], ['supermarket', 'سوبرماركت'], ['post office', 'مكتب البريد'], ['mosque', 'مسجد'], ['library', 'مكتبة عامة'], ['hotel', 'فندق'], ['station', 'محطة'], ['museum', 'متحف'], ['street', 'شارع']],
      d: [['Tourist', 'Excuse me, is there a pharmacy near here?'], ['Local', 'Yes, there is. It\'s on Palm Street.'], ['Tourist', 'Is it far?'], ['Local', 'No, it\'s near. It\'s next to the supermarket.'], ['Tourist', 'And is there a bank on Palm Street too?'], ['Local', 'Yes, there\'s a bank in front of the hotel.']],
      r: { x: 'I live in a small town. In the centre, there is a big mosque and a beautiful park. Next to the park there is a library. There are two supermarkets and three pharmacies. The train station is near the hotel. There isn\'t a museum, but there is a small cinema.', q: [['There is a museum in the town.', 0], ['The library is next to the park.', 1], ['The station is near the hotel.', 1]] },
      w: { p: 'صف حيّك أو مدينتك: ما الأماكن الموجودة وأين هي؟', m: 'I live in a quiet street. There is a supermarket next to my house. There is a mosque in front of the park. There are two cafés and a pharmacy. There isn\'t a cinema.', k: ['there is', 'next to'], n: 20 },
      q: [['You buy medicine at the ___.', 'pharmacy', 'library', 'station'], ['You borrow books from the ___.', 'library', 'bank', 'hotel'], ['___ there a bank near here?', 'Is', 'Are', 'Does'], ['You get money from the ___.', 'bank', 'museum', 'mosque'], ['You take a train at the ___.', 'station', 'pharmacy', 'post office']]
    },
    {
      t: 'Directions & Imperatives', ta: 'الاتجاهات وصيغة الأمر',
      g: {
        t: 'Go straight. Turn left. Don\'t turn right.',
        x: 'صيغة الأمر = الفعل في أصله بدون فاعل: <b>Go</b> straight. <b>Turn</b> left. <b>Take</b> the first right.<br>النهي: <b>Don\'t</b> + الفعل: <b>Don\'t</b> cross the road here.<br>للسؤال عن الطريق: <b>How do I get to</b> the station? / <b>Where is</b> the bank?<br>تعبيرات: <b>on the left/right</b> (على اليسار/اليمين)، <b>at the corner</b> (عند الزاوية)، <b>at the traffic lights</b> (عند الإشارة).',
        e: [['Go straight on.', 'امشِ مباشرة إلى الأمام.'], ['Turn right at the traffic lights.', 'انعطف يمينًا عند الإشارة.'], ['Take the second street on the left.', 'خذ الشارع الثاني على اليسار.'], ['The bank is on your right.', 'البنك على يمينك.'], ['Don\'t walk on the grass.', 'لا تمشِ على العشب.']]
      },
      v: [['turn', 'ينعطف'], ['left', 'يسار'], ['right', 'يمين'], ['straight on', 'مباشرة للأمام'], ['corner', 'زاوية / ناصية'], ['traffic lights', 'إشارة المرور'], ['cross', 'يعبر'], ['far', 'بعيد'], ['near', 'قريب'], ['map', 'خريطة']],
      d: [['Visitor', 'Excuse me, how do I get to the museum?'], ['Woman', 'Go straight on and turn left at the traffic lights.'], ['Visitor', 'Left at the traffic lights. OK.'], ['Woman', 'Then take the second street on the right.'], ['Visitor', 'Is it far?'], ['Woman', 'No, it\'s about five minutes. The museum is on your left.']],
      r: { x: 'To get to my house from the station, turn right and go straight on for two hundred metres. At the corner, there is a café. Turn left there. Cross the road at the traffic lights. My house is the third house on the right. It has a green door.', q: [['First, you turn left from the station.', 0], ['There is a café at the corner.', 1], ['The house has a green door.', 1]] },
      w: { p: 'اكتب الاتجاهات من بيتك إلى أقرب سوبرماركت أو مسجد.', m: 'Go out of my house and turn left. Go straight on for five minutes. Turn right at the traffic lights. The supermarket is on your left, next to the bank.', k: ['turn', 'go straight', 'left'], n: 20 },
      q: [['___ left at the corner.', 'Turn', 'Turns', 'Turning'], ['___ cross here. It\'s dangerous.', 'Don\'t', 'Doesn\'t', 'Not'], ['How do I ___ to the station?', 'get', 'go to', 'arrive'], ['The bank is ___ your right.', 'on', 'in', 'at'], ['Go straight ___.', 'on', 'in', 'to']]
    },
    {
      t: 'Transport', ta: 'المواصلات',
      g: {
        t: 'by bus / on foot · How long does it take?',
        x: 'وسيلة النقل: <b>by</b> + الوسيلة بدون a/the: by car, by bus, by train, by plane, by taxi.<br>لكن مشيًا: <b>on foot</b> = I walk.<br>للسؤال عن المدة: <b>How long does it take?</b> — <b>It takes</b> twenty minutes.<br>أفعال: <b>get on</b> (يركب الحافلة)، <b>get off</b> (ينزل)، <b>catch</b> the bus (يلحق)، <b>miss</b> the bus (يفوته).',
        e: [['I go to work by bus.', 'أذهب إلى العمل بالحافلة.'], ['She goes to school on foot.', 'هي تذهب إلى المدرسة مشيًا.'], ['How long does it take? — It takes an hour.', 'كم يستغرق؟ — يستغرق ساعة.'], ['Get off at the next stop.', 'انزل في المحطة القادمة.'], ['Hurry! We don\'t want to miss the train.', 'أسرع! لا نريد أن يفوتنا القطار.']]
      },
      v: [['bus stop', 'موقف الحافلة'], ['train', 'قطار'], ['plane', 'طائرة'], ['taxi', 'سيارة أجرة'], ['airport', 'مطار'], ['on foot', 'مشيًا على الأقدام'], ['get on', 'يركب'], ['get off', 'ينزل'], ['miss', 'يفوته'], ['take', 'يستغرق / يأخذ']],
      d: [['Ella', 'How do you get to work?'], ['Hamza', 'I usually go by metro.'], ['Ella', 'How long does it take?'], ['Hamza', 'It takes about twenty-five minutes.'], ['Ella', 'That\'s quick. I go by bus and it takes an hour!'], ['Hamza', 'Why don\'t you take the metro too?']],
      r: { x: 'Getting around the city is easy. The metro is fast and cheap. A ticket costs one dollar. Buses are slower, but they go to every part of the city. Taxis are expensive. Many people go to work on foot or by bike. It takes forty minutes by train to the airport.', q: [['The metro is fast and cheap.', 1], ['Taxis are cheap.', 0], ['It takes forty minutes by train to the airport.', 1]] },
      w: { p: 'كيف تذهب إلى العمل أو الدراسة؟ كم يستغرق ذلك؟ هل تحب هذه الوسيلة؟', m: 'I go to university by car. It takes thirty minutes. Sometimes I go by bus, and it takes one hour. I don\'t like the bus because it is slow. On Fridays I go to the mosque on foot.', k: ['by', 'it takes'], n: 20 },
      q: [['I go to school ___ bus.', 'by', 'in', 'with'], ['She goes to work ___ foot.', 'on', 'by', 'in'], ['How long does it ___?', 'take', 'takes', 'go'], ['___ off the bus at the next stop.', 'Get', 'Go', 'Take'], ['Hurry! We don\'t want to ___ the bus.', 'miss', 'get off', 'fly']]
    },
    {
      t: 'Can / Can\'t for Ability', ta: 'can للقدرة',
      g: {
        t: 'I can swim. She can\'t drive.',
        x: '<b>can</b> = يستطيع، <b>can\'t</b> (cannot) = لا يستطيع.<br>بعد can الفعل في أصله دائمًا، ولا نضيف s أبدًا: She <b>can speak</b> (وليس can speaks أو can to speak).<br>can لها شكل واحد مع كل الضمائر: I can, he can, they can.<br>السؤال: <b>Can</b> you swim? — Yes, I <b>can</b>. / No, I <b>can\'t</b>.',
        e: [['I can speak Arabic and English.', 'أستطيع التحدث بالعربية والإنجليزية.'], ['My son can\'t swim.', 'ابني لا يستطيع السباحة.'], ['Can you cook? — Yes, I can.', 'هل تستطيع الطبخ؟ — نعم.'], ['She can play the piano very well.', 'هي تستطيع العزف على البيانو جيدًا.'], ['Birds can fly, but fish can\'t.', 'الطيور تطير لكن السمك لا يستطيع.']]
      },
      v: [['can', 'يستطيع'], ['can\'t', 'لا يستطيع'], ['fly', 'يطير'], ['ride', 'يركب (دراجة/حصان)'], ['run', 'يجري'], ['jump', 'يقفز'], ['climb', 'يتسلق'], ['fix', 'يصلح'], ['well', 'جيدًا'], ['fast', 'بسرعة / سريع']],
      d: [['Manager', 'Can you speak English?'], ['Yaser', 'Yes, I can. I can speak English and Arabic.'], ['Manager', 'Can you drive?'], ['Yaser', 'Yes, I can. I have a licence.'], ['Manager', 'Can you use a computer well?'], ['Yaser', 'Yes. I can\'t design websites, but I can use Word and Excel.']],
      r: { x: 'My grandfather is seventy, but he can do many things. He can swim and he can ride a bike. He can fix cars and computers! But he can\'t use a smartphone very well. My little sister is three. She can run and jump, but she can\'t read yet.', q: [['The grandfather can ride a bike.', 1], ['He can use a smartphone very well.', 0], ['The little sister can read.', 0]] },
      w: { p: 'اكتب 3 أشياء تستطيع فعلها و3 أشياء لا تستطيع فعلها.', m: 'I can speak Arabic and a little English. I can drive a car. I can cook rice. I can\'t swim. I can\'t play the guitar. I can\'t draw well.', k: ['I can', 'I can\'t'], n: 20 },
      q: [['She can ___ English.', 'speak', 'speaks', 'to speak'], ['___ you swim? — Yes, I can.', 'Can', 'Do', 'Are'], ['He ___ drive. He is only ten.', 'can\'t', 'don\'t can', 'cans\'t'], ['Can she cook? — No, she ___.', 'can\'t', 'doesn\'t', 'isn\'t'], ['Fish can ___ but they can\'t walk.', 'swim', 'swims', 'swimming']]
    },
    {
      t: 'Can for Requests & Permission', ta: 'can للطلب والاستئذان',
      g: {
        t: 'Can I...? / Can you...?',
        x: 'للاستئذان: <b>Can I</b> + فعل? — Can I open the window? والرد: <b>Yes, of course.</b> / <b>Sorry, you can\'t.</b><br>لطلب شيء من شخص: <b>Can you</b> + فعل? — Can you help me, please?<br>أكثر أدبًا: <b>Could you</b> ...? (سندرسها لاحقًا).<br>الردود: <b>Sure.</b> / <b>No problem.</b> / <b>Sorry, I\'m busy.</b>',
        e: [['Can I sit here? — Yes, of course.', 'هل يمكنني الجلوس هنا؟ — نعم بالتأكيد.'], ['Can you help me, please?', 'هل يمكنك مساعدتي من فضلك؟'], ['Can I use your phone?', 'هل يمكنني استخدام هاتفك؟'], ['Can you speak slowly, please?', 'هل يمكنك التحدث ببطء من فضلك؟'], ['Sorry, you can\'t park here.', 'آسف، لا يمكنك الوقوف هنا.']]
      },
      v: [['help', 'يساعد'], ['borrow', 'يستعير'], ['sit', 'يجلس'], ['park', 'يركن السيارة'], ['slowly', 'ببطء'], ['repeat', 'يكرر'], ['of course', 'بالتأكيد'], ['sure', 'طبعًا'], ['sorry', 'آسف'], ['excuse me', 'عفوًا / لو سمحت']],
      d: [['Student', 'Excuse me, can I ask a question?'], ['Teacher', 'Of course.'], ['Student', 'Can you repeat the last word, please?'], ['Teacher', 'Sure. "Library".'], ['Student', 'Thank you. Can I borrow your dictionary?'], ['Teacher', 'Sorry, you can\'t take it home. But you can use it here.']],
      r: { x: 'Library rules: You can read books here. You can borrow five books for two weeks. You can use the computers for one hour. You can\'t eat or drink in the library. You can\'t use your phone. If you need help, you can ask the librarian.', q: [['You can borrow five books.', 1], ['You can eat in the library.', 0], ['You can use the computers for one hour.', 1]] },
      w: { p: 'اكتب 4 طلبات أو استئذانات مهذبة في مواقف مختلفة (فصل، مطعم، شارع).', m: 'Excuse me, can I sit here? Can you help me with my bag, please? Can I have some water? Can you speak slowly, please?', k: ['can I', 'can you', 'please'], n: 18 },
      q: [['___ I open the window?', 'Can', 'Do', 'Am'], ['Can you ___ me, please?', 'help', 'helps', 'to help'], ['Can I use your pen? — Yes, ___.', 'of course', 'I can', 'you are'], ['Can you speak ___, please?', 'slowly', 'slow', 'slows'], ['Sorry, you ___ park here.', 'can\'t', 'don\'t can', 'aren\'t']]
    }
  ]
});
