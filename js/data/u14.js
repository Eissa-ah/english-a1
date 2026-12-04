(window.UNITS = window.UNITS || []).push({
  id: 14, title: 'Real-Life English', ta: 'الإنجليزية في الحياة اليومية',
  lessons: [
    {
      t: 'Phone Calls', ta: 'المكالمات الهاتفية',
      g: {
        t: 'Phone language',
        x: 'عبارات المكالمات:<br>الرد: <b>Hello, this is</b> Ahmad. (لا نقول I am Ahmad في الهاتف).<br>طلب شخص: <b>Can I speak to</b> Mr. Ali, please?<br>الانتظار: <b>Hold on, please.</b> / <b>Just a moment.</b><br>غير موجود: <b>Sorry, he\'s not here at the moment.</b> — <b>Can I take a message?</b><br>رسالة: <b>Can you ask him to call me back?</b>',
        e: [['Hello, this is Omar speaking.', 'مرحبًا، معك عمر.'], ['Can I speak to Sara, please?', 'هل يمكنني التحدث إلى سارة؟'], ['Hold on, please.', 'انتظر قليلًا من فضلك.'], ['She\'s not here. Can I take a message?', 'هي ليست هنا. هل تترك رسالة؟'], ['Please ask her to call me back.', 'اطلب منها أن تعاود الاتصال بي.']]
      },
      v: [['call back', 'يعاود الاتصال'], ['hold on', 'انتظر (على الخط)'], ['message', 'رسالة'], ['speak to', 'يتحدث إلى'], ['wrong number', 'رقم خاطئ'], ['busy', 'مشغول'], ['moment', 'لحظة'], ['spell', 'يتهجى'], ['mobile', 'هاتف جوال'], ['later', 'لاحقًا']],
      d: [['Receptionist', 'Good morning, Star Company. How can I help you?'], ['Fadi', 'Hello, this is Fadi Nasser. Can I speak to Ms. Huda, please?'], ['Receptionist', 'Sorry, she\'s in a meeting. Can I take a message?'], ['Fadi', 'Yes, please. Can you ask her to call me back?'], ['Receptionist', 'Of course. What\'s your number?'], ['Fadi', 'It\'s oh-five-five, three-two-one, nine-eight-seven.'], ['Receptionist', 'Thank you. I\'ll give her the message.']],
      r: { x: 'Message for Ms. Huda: Fadi Nasser called at 10:15 this morning. He wants to talk about the new project. Please call him back before 3 p.m. His mobile number is 055 321 987. He is busy after three because he has a flight.', q: [['Fadi called in the afternoon.', 0], ['He wants to talk about the new project.', 1], ['Ms. Huda should call him before 3 p.m.', 1]] },
      w: { p: 'اكتب مكالمة هاتفية قصيرة تطلب فيها التحدث مع شخص غير موجود وتترك رسالة.', m: 'A: Hello, this is Nora. Can I speak to Mr. Saleh, please? B: Sorry, he\'s not here at the moment. Can I take a message? A: Yes, please. Can you ask him to call me back? My number is 0501234567. B: Sure.', k: ['this is', 'can I speak to', 'message'], n: 25 },
      q: [['Hello, ___ is Ali. (on the phone)', 'this', 'I', 'here'], ['Can I ___ to Mr. Ahmad?', 'speak', 'say', 'tell'], ['___ on, please. I\'ll get him.', 'Hold', 'Take', 'Call'], ['Can I take a ___?', 'message', 'number back', 'call'], ['Please ask her to call me ___.', 'back', 'again back', 'return']]
    },
    {
      t: 'Emails & Messages', ta: 'الرسائل والبريد الإلكتروني',
      g: {
        t: 'Writing a simple email',
        x: 'هيكل الرسالة:<br><b>البداية</b>: Dear Mr. Smith, (رسمي) / Hi Sara, (غير رسمي)<br><b>الهدف</b>: I\'m writing to... (أكتب لكي...)<br><b>الطلب</b>: Could you...? / Please...<br><b>الختام</b>: Best regards, (رسمي) / See you soon! / Thanks, (غير رسمي) ثم الاسم.<br>مع الرسمي لا نستخدم الاختصارات كثيرًا: I am بدل I\'m.',
        e: [['Dear Mr. Brown,', 'السيد براون المحترم،'], ['I am writing to ask about the course.', 'أكتب لأسأل عن الدورة.'], ['Could you send me more information, please?', 'هل يمكنك إرسال مزيد من المعلومات؟'], ['I look forward to hearing from you.', 'أتطلع لسماع ردك.'], ['Best regards, Ahmad', 'مع أطيب التحيات، أحمد']]
      },
      v: [['email', 'بريد إلكتروني'], ['dear', 'عزيزي'], ['regards', 'تحيات'], ['information', 'معلومات'], ['course', 'دورة'], ['attach', 'يرفق'], ['reply', 'يرد'], ['subject', 'موضوع'], ['ask about', 'يسأل عن'], ['look forward to', 'يتطلع إلى']],
      d: [['Lina', 'Can you help me write an email to my teacher?'], ['Kareem', 'Sure. Start with "Dear Ms. Taylor."'], ['Lina', 'OK. Then what?'], ['Kareem', 'Say why you\'re writing. "I am writing to ask about the exam."'], ['Lina', 'And how do I finish it?'], ['Kareem', 'Write "Best regards" and your name.']],
      r: { x: 'Subject: English course. Dear Sir or Madam, I am writing to ask about your English course for beginners. When does the next course start? How much does it cost? Are the classes in the morning or in the evening? Could you send me more information, please? Best regards, Lina Ahmad', q: [['Lina wants a course for beginners.', 1], ['She asks about the price.', 1], ['She knows the start date of the course.', 0]] },
      w: { p: 'اكتب بريدًا إلكترونيًا رسميًا قصيرًا لفندق تسأل فيه عن حجز غرفة.', m: 'Dear Sir or Madam, I am writing to ask about a room at your hotel. I would like a double room from 5th to 8th May. How much is it per night? Is breakfast included? Best regards, Saleh Omar', k: ['dear', 'I am writing to', 'regards'], n: 30 },
      q: [['A formal email starts with: ___', 'Dear Mr. Lee,', 'Hey Lee!', 'Yo Lee,'], ['I am writing ___ ask about the job.', 'to', 'for', 'because'], ['A formal ending: ___', 'Best regards,', 'Bye bye!', 'See ya,'], ['___ you send me the price list, please?', 'Could', 'Do', 'Are'], ['I look forward to ___ from you.', 'hearing', 'hear', 'heard']]
    },
    {
      t: 'At the Hotel', ta: 'في الفندق',
      g: {
        t: 'Booking & checking in',
        x: 'في الفندق:<br><b>I have a reservation</b> (عندي حجز) under the name...<br><b>A single / double room</b> (غرفة مفردة / مزدوجة).<br><b>Is breakfast included?</b> (هل الفطور مشمول؟)<br><b>What time is check-out?</b><br>المشاكل: <b>The air conditioner doesn\'t work.</b> / <b>There are no towels.</b> / <b>Could I have another room?</b>',
        e: [['I have a reservation for three nights.', 'عندي حجز لثلاث ليالٍ.'], ['Is breakfast included?', 'هل الفطور مشمول؟'], ['What time is check-out? — At twelve.', 'متى تسجيل الخروج؟ — الساعة 12.'], ['The air conditioner doesn\'t work.', 'المكيف لا يعمل.'], ['Could I have some more towels, please?', 'هل يمكنني الحصول على مناشف إضافية؟']]
      },
      v: [['reservation', 'حجز'], ['reception', 'الاستقبال'], ['single room', 'غرفة مفردة'], ['double room', 'غرفة مزدوجة'], ['towel', 'منشفة'], ['air conditioner', 'مكيّف'], ['check in', 'يسجل الدخول'], ['check out', 'يسجل الخروج'], ['included', 'مشمول'], ['lift', 'مصعد']],
      d: [['Receptionist', 'Good evening. Welcome to the Sea View Hotel.'], ['Guest', 'Hi. I have a reservation under the name Khalid Saad.'], ['Receptionist', 'Yes, a double room for three nights. Can I see your passport?'], ['Guest', 'Here you are. Is breakfast included?'], ['Receptionist', 'Yes, it\'s from six to ten in the restaurant.'], ['Guest', 'Great. And what time is check-out?'], ['Receptionist', 'At twelve noon. Your room is 405. The lift is on the right.']],
      r: { x: 'Welcome to the Sea View Hotel! Check-in is from 2 p.m. and check-out is at 12 noon. Breakfast is included and is served from 6 to 10 a.m. Free Wi-Fi is available in all rooms. The swimming pool is open from 8 a.m. to 8 p.m. For help, call reception on 0.', q: [['Check-out is at 2 p.m.', 0], ['Breakfast is included.', 1], ['The pool closes at 8 p.m.', 1]] },
      w: { p: 'اكتب حوارًا عند وصولك إلى فندق: الحجز، الفطور، وقت الخروج، ومشكلة في الغرفة.', m: 'Guest: Hello. I have a reservation under the name Ali Hassan. Receptionist: Yes, a single room for two nights. Guest: Is breakfast included? Receptionist: Yes, it is. Guest: What time is check-out? Receptionist: At twelve. Guest: Also, there are no towels in my room.', k: ['reservation', 'breakfast', 'check-out'], n: 30 },
      q: [['I have a ___ under the name Sami.', 'reservation', 'reception', 'lift'], ['Is breakfast ___?', 'included', 'include', 'including'], ['A room for one person is a ___ room.', 'single', 'double', 'twin two'], ['What time is check-___?', 'out', 'off', 'up'], ['The air conditioner doesn\'t ___.', 'work', 'works', 'working']]
    },
    {
      t: 'At the Doctor', ta: 'عند الطبيب',
      g: {
        t: 'Describing symptoms',
        x: 'عند الطبيب:<br>الطبيب: <b>What seems to be the problem?</b> / <b>How long have you had it?</b> (مقدمة فقط)<br>المريض: <b>I don\'t feel well.</b> / <b>My</b> back <b>hurts</b>. / <b>I have a pain in</b> my chest.<br>المدة: <b>since</b> Monday (منذ الاثنين) / <b>for</b> two days (لمدة يومين).<br>التعليمات: <b>Take</b> this medicine <b>three times a day</b> / <b>after meals</b>.',
        e: [['I don\'t feel well.', 'لا أشعر أنني بخير.'], ['I have a pain in my stomach.', 'عندي ألم في معدتي.'], ['It started two days ago.', 'بدأ قبل يومين.'], ['Take two tablets three times a day.', 'خذ حبتين ثلاث مرات يوميًا.'], ['Come back if you don\'t feel better.', 'عُد إذا لم تتحسن.']]
      },
      v: [['pain', 'ألم'], ['stomach', 'معدة'], ['tablet', 'حبة دواء'], ['appointment', 'موعد'], ['patient', 'مريض (في العيادة)'], ['temperature', 'درجة الحرارة'], ['prescription', 'وصفة طبية'], ['times a day', 'مرات يوميًا'], ['ill', 'مريض'], ['dentist', 'طبيب أسنان']],
      d: [['Doctor', 'Good morning. What seems to be the problem?'], ['Patient', 'I don\'t feel well. I have a pain in my stomach.'], ['Doctor', 'When did it start?'], ['Patient', 'Two days ago, after dinner.'], ['Doctor', 'Let me check your temperature. Hmm, it\'s normal.'], ['Patient', 'Is it serious?'], ['Doctor', 'No. Take these tablets twice a day after meals, and eat light food.']],
      r: { x: 'City Clinic. Opening hours: Sunday to Thursday, 8 a.m. to 9 p.m. To make an appointment, call 920 000 111 or use our website. Please arrive ten minutes before your appointment. Bring your ID card. Our pharmacy is on the ground floor. We also have a dentist on the second floor.', q: [['The clinic is open on Friday.', 0], ['You should arrive ten minutes early.', 1], ['The dentist is on the second floor.', 1]] },
      w: { p: 'اكتب حوارًا مع طبيب: صف ما تشعر به ومتى بدأ، والطبيب يعطيك تعليمات.', m: 'Doctor: What\'s the problem? Me: I have a pain in my head and a fever. Doctor: When did it start? Me: Yesterday morning. Doctor: Take this medicine three times a day and drink a lot of water. Me: Thank you, doctor.', k: ['pain', 'take', 'times a day'], n: 25 },
      q: [['I have a ___ in my back.', 'pain', 'hurt', 'ill'], ['Take this medicine three ___ a day.', 'times', 'time', 'once'], ['I need to make an ___ with the dentist.', 'appointment', 'prescription', 'patient'], ['I don\'t feel ___.', 'well', 'good health', 'fine well'], ['The doctor checks your ___.', 'temperature', 'tablet', 'stomach ache']]
    },
    {
      t: 'Polite Requests: Could you...?', ta: 'الطلبات المهذبة',
      g: {
        t: 'Could you...? / Could I...? / Would you mind...?',
        x: '<b>Could you</b> + فعل؟ أكثر أدبًا من Can you: <b>Could you</b> open the door, please?<br><b>Could I</b> + فعل؟ للاستئذان بأدب: <b>Could I</b> ask a question?<br>للرد بالموافقة: <b>Of course.</b> / <b>Certainly.</b> / <b>No problem.</b><br>للرفض بأدب: <b>I\'m sorry, but</b>... / <b>I\'m afraid I can\'t.</b><br>كلمات الأدب: <b>please</b>، <b>thank you</b>، <b>excuse me</b>، <b>sorry</b> — استخدمها دائمًا!',
        e: [['Could you help me with this bag, please?', 'هل يمكنك مساعدتي في هذه الحقيبة من فضلك؟'], ['Could I use your pen?', 'هل يمكنني استخدام قلمك؟'], ['Could you speak more slowly, please?', 'هل يمكنك التحدث أبطأ من فضلك؟'], ['Certainly. Here you are.', 'بالتأكيد. تفضّل.'], ['I\'m afraid I can\'t. I\'m busy.', 'أخشى أنني لا أستطيع. أنا مشغول.']]
      },
      v: [['could', 'هل يمكن (بأدب)'], ['certainly', 'بالتأكيد'], ['I\'m afraid', 'أخشى أنّ / للأسف'], ['lend', 'يُعير / يُقرض'], ['carry', 'يحمل'], ['turn on', 'يشغّل'], ['turn off', 'يطفئ'], ['quiet', 'هادئ'], ['volume', 'مستوى الصوت'], ['favour', 'معروف / خدمة']],
      d: [['Passenger', 'Excuse me, could you help me?'], ['Staff', 'Certainly. What do you need?'], ['Passenger', 'Could you tell me where Gate 7 is?'], ['Staff', 'Of course. Go straight and turn left.'], ['Passenger', 'Could I leave my bag here for a minute?'], ['Staff', 'I\'m afraid you can\'t. But there is a luggage room near Gate 3.'], ['Passenger', 'OK, thank you very much.']],
      r: { x: 'Good manners are important in every culture. In English, people often use "please" and "thank you". They don\'t say "Give me water." They say "Could I have some water, please?" When you want someone\'s attention, say "Excuse me." If you make a mistake, say "Sorry." These small words make a big difference.', q: [['Polite people say "Give me water."', 0], ['"Excuse me" is used to get attention.', 1], ['Small polite words make a big difference.', 1]] },
      w: { p: 'اكتب 5 طلبات مهذبة باستخدام Could you و Could I في مواقف مختلفة.', m: 'Could you open the window, please? Could I borrow your charger? Could you turn off the TV, please? Could I ask you a question? Could you help me carry this box?', k: ['could you', 'could I', 'please'], n: 25 },
      q: [['___ you open the door, please?', 'Could', 'Do', 'Are'], ['Could I ___ your phone?', 'use', 'to use', 'using'], ['Could you help me? — ___.', 'Certainly', 'I could', 'Yes, could'], ['I\'m ___ I can\'t come tomorrow.', 'afraid', 'sorry for', 'scared'], ['Could you ___ off the light, please?', 'turn', 'close', 'put']]
    }
  ]
});
