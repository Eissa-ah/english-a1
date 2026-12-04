(window.UNITS = window.UNITS || []).push({
  id: 1, title: 'Hello!', ta: 'مرحبًا! البداية',
  lessons: [
    {
      t: 'Greetings & the Alphabet', ta: 'التحيات والحروف الإنجليزية',
      g: {
        t: 'الحروف الإنجليزية والتحيات',
        x: 'في الإنجليزية <b>26 حرفًا</b>: A B C D E F G H I J K L M N O P Q R S T U V W X Y Z.<br>الحروف المتحركة (Vowels) هي: <b>A E I O U</b>، والباقي ساكنة.<br>نكتب من <b>اليسار إلى اليمين</b>، ونبدأ الجملة والأسماء بحرف كبير (Capital): <b>S</b>ara, <b>L</b>ondon.<br>التحيات حسب الوقت: <b>Good morning</b> (صباحًا)، <b>Good afternoon</b> (بعد الظهر)، <b>Good evening</b> (مساءً)، و<b>Good night</b> عند النوم فقط.',
        e: [['Hello! / Hi!', 'مرحبًا! (Hi أقل رسمية)'], ['Good morning, teacher.', 'صباح الخير يا أستاذ.'], ['How are you? — I\'m fine, thank you.', 'كيف حالك؟ — أنا بخير، شكرًا.'], ['Goodbye! See you tomorrow.', 'مع السلامة! أراك غدًا.'], ['How do you spell "Sara"? — S-A-R-A.', 'كيف تتهجّى «سارة»؟ — S-A-R-A.']]
      },
      v: [['hello', 'مرحبًا'], ['hi', 'أهلًا'], ['good morning', 'صباح الخير'], ['good evening', 'مساء الخير'], ['goodbye', 'مع السلامة'], ['thank you', 'شكرًا لك'], ['please', 'من فضلك'], ['fine', 'بخير'], ['yes', 'نعم'], ['no', 'لا']],
      d: [['Sara', 'Good morning! How are you?'], ['Omar', 'Hi, Sara! I\'m fine, thank you. And you?'], ['Sara', 'I\'m fine too, thanks.'], ['Omar', 'See you later, Sara.'], ['Sara', 'Goodbye, Omar! Have a nice day.'], ['Omar', 'Thank you. You too!']],
      r: { x: 'It is eight o\'clock in the morning. Omar meets his friend Sara at school. He says, "Good morning, Sara!" Sara says, "Hi, Omar! How are you?" Omar is fine. At the end of the day, they say goodbye.', q: [['Omar meets Sara in the evening.', 0], ['Omar and Sara are at school.', 1], ['Omar is fine.', 1]] },
      w: { p: 'اكتب 4 جمل تحية قصيرة: قل مرحبًا، واسأل عن الحال، وأجب، ثم ودّع.', m: 'Hello! Good morning. How are you? I\'m fine, thank you. Goodbye!', k: ['hello', 'how are you', 'fine', 'goodbye'], n: 10 },
      q: [['Good ___ ! (at 8 a.m.)', 'morning', 'night', 'evening'], ['How ___ you?', 'are', 'is', 'am'], ['I\'m fine, ___ you.', 'thank', 'thanks to', 'please'], ['Which letter is a vowel?', 'E', 'B', 'K'], ['We say "Good night" when we ___.', 'go to bed', 'meet in the morning', 'arrive at work']]
    },
    {
      t: 'Introducing Yourself', ta: 'تقديم نفسك',
      g: {
        t: 'I am = I\'m (أنا)',
        x: 'لتقديم نفسك نستخدم <b>I am</b> + الاسم، واختصارها <b>I\'m</b>.<br>ونستخدم <b>My name is</b> ... (اسمي ...).<br>لنسأل عن الاسم: <b>What\'s your name?</b> (What is = What\'s).<br>للرد بلطف: <b>Nice to meet you.</b> والرد: <b>Nice to meet you too.</b><br>انتبه: كلمة <b>I</b> (أنا) تُكتب دائمًا بحرف كبير.',
        e: [['I\'m Ahmed.', 'أنا أحمد.'], ['My name is Lina.', 'اسمي لينا.'], ['What\'s your name?', 'ما اسمك؟'], ['Nice to meet you.', 'سعيد بلقائك.'], ['I\'m a student.', 'أنا طالب.']]
      },
      v: [['name', 'اسم'], ['my', 'ـي (ملكي)'], ['your', 'ـك (ملكك)'], ['what', 'ماذا / ما'], ['nice', 'لطيف'], ['meet', 'يقابل'], ['student', 'طالب'], ['teacher', 'معلّم'], ['friend', 'صديق'], ['too', 'أيضًا']],
      d: [['Ali', 'Hello! My name is Ali. What\'s your name?'], ['Mona', 'Hi, Ali. I\'m Mona.'], ['Ali', 'Nice to meet you, Mona.'], ['Mona', 'Nice to meet you too.'], ['Ali', 'Are you a student?'], ['Mona', 'Yes, I am. I\'m a student here.']],
      r: { x: 'Hello! My name is Mona. I am a student. My teacher is Mr. Brown. He is nice. My friend is Ali. Ali is a student too. We are in the same class. Our class is in the morning.', q: [['Mona is a teacher.', 0], ['Mr. Brown is Mona\'s teacher.', 1], ['Ali is a student.', 1]] },
      w: { p: 'قدّم نفسك في 3 جمل: اسمك، وهل أنت طالب أم موظف، وقل سعيد بلقائك.', m: 'Hello! My name is Khalid. I\'m a student. Nice to meet you.', k: ['my name is', 'I\'m', 'nice to meet you'], n: 10 },
      q: [['___ name is Sara.', 'My', 'I', 'Me'], ['What\'s ___ name?', 'your', 'you', 'you\'re'], ['___ am a teacher.', 'I', 'My', 'Me'], ['Nice to ___ you.', 'meet', 'meets', 'name'], ['"I\'m" means ___.', 'I am', 'I is', 'I my']]
    },
    {
      t: 'Numbers 0–20', ta: 'الأرقام من 0 إلى 20',
      g: {
        t: 'الأرقام والجمع البسيط',
        x: 'الأرقام: 0 zero, 1 one, 2 two, 3 three, 4 four, 5 five, 6 six, 7 seven, 8 eight, 9 nine, 10 ten, 11 eleven, 12 twelve, 13 thirteen, 14 fourteen, 15 fifteen, 16 sixteen, 17 seventeen, 18 eighteen, 19 nineteen, 20 twenty.<br>الأرقام 13–19 تنتهي بـ <b>-teen</b>.<br>بعد رقم أكبر من 1 نضيف <b>s</b> للاسم: one book → two book<b>s</b>.<br>للسؤال عن العدد: <b>How many</b> ...?',
        e: [['I have two brothers.', 'عندي أخَوان.'], ['There are fifteen students.', 'يوجد خمسة عشر طالبًا.'], ['How many books? — Three books.', 'كم كتابًا؟ — ثلاثة كتب.'], ['My room number is twelve.', 'رقم غرفتي اثنا عشر.'], ['Ten plus five is fifteen.', 'عشرة زائد خمسة تساوي خمسة عشر.']]
      },
      v: [['one', 'واحد'], ['two', 'اثنان'], ['three', 'ثلاثة'], ['five', 'خمسة'], ['eight', 'ثمانية'], ['ten', 'عشرة'], ['twelve', 'اثنا عشر'], ['fifteen', 'خمسة عشر'], ['twenty', 'عشرون'], ['how many', 'كم (عدد)']],
      d: [['Teacher', 'How many students are in the class?'], ['Nora', 'There are twenty students.'], ['Teacher', 'Good. How many books do you have?'], ['Nora', 'I have three books.'], ['Teacher', 'And what is eleven plus four?'], ['Nora', 'Eleven plus four is fifteen.']],
      r: { x: 'My class is small. There are twelve students and one teacher. We have ten tables and twelve chairs. I have two books and five pens in my bag. My friend has three books and one pen.', q: [['There are twenty students in the class.', 0], ['There is one teacher.', 1], ['I have five pens.', 1]] },
      w: { p: 'اكتب بالحروف (ليس بالأرقام) 5 أشياء في غرفتك وعددها. مثل: two chairs.', m: 'In my room I have one bed, two chairs, three books, five pens and one table.', k: ['one', 'two', 'three'], n: 10 },
      q: [['7 = ___', 'seven', 'six', 'eleven'], ['13 = ___', 'thirteen', 'thirty', 'three'], ['two ___', 'books', 'book', 'bookes'], ['___ many pens do you have?', 'How', 'What', 'Who'], ['10 + 10 = ___', 'twenty', 'twelve', 'two']]
    },
    {
      t: 'He, She, It — the verb to be', ta: 'هو، هي، هو لغير العاقل: فعل الكون',
      g: {
        t: 'am / is / are',
        x: 'فعل <b>be</b> (يكون) له ثلاث صور في المضارع:<br><b>I am</b> (I\'m) · <b>you are</b> (you\'re) · <b>he is</b> (he\'s) · <b>she is</b> (she\'s) · <b>it is</b> (it\'s) · <b>we are</b> · <b>they are</b>.<br><b>he</b> للمذكر، <b>she</b> للمؤنث، <b>it</b> للأشياء والحيوانات.<br>في العربية نقول «أحمد طالب» بدون فعل، لكن في الإنجليزية لا بد من الفعل: Ahmed <b>is</b> a student.',
        e: [['He is my brother.', 'هو أخي.'], ['She\'s a doctor.', 'هي طبيبة.'], ['It is a cat.', 'إنها قطة.'], ['We are friends.', 'نحن أصدقاء.'], ['They\'re happy.', 'هم سعداء.']]
      },
      v: [['he', 'هو'], ['she', 'هي'], ['it', 'هو/هي (لغير العاقل)'], ['we', 'نحن'], ['they', 'هم'], ['happy', 'سعيد'], ['tired', 'متعب'], ['doctor', 'طبيب'], ['brother', 'أخ'], ['sister', 'أخت']],
      d: [['Lina', 'Who is he?'], ['Sami', 'He is my brother, Karim.'], ['Lina', 'Is he a student?'], ['Sami', 'No, he is a doctor.'], ['Lina', 'And who is she?'], ['Sami', 'She\'s my sister. She is a teacher.']],
      r: { x: 'This is my family. My brother is Karim. He is a doctor. My sister is Huda. She is a teacher. We are happy. Our cat is small. It is white.', q: [['Karim is a teacher.', 0], ['Huda is a teacher.', 1], ['The cat is white.', 1]] },
      w: { p: 'اكتب 4 جمل عن شخصين تعرفهما باستخدام he is و she is.', m: 'My father is Hassan. He is a teacher. My sister is Reem. She is a student.', k: ['he is', 'she is'], n: 12 },
      q: [['She ___ a doctor.', 'is', 'are', 'am'], ['We ___ friends.', 'are', 'is', 'am'], ['I ___ tired.', 'am', 'is', 'are'], ['The cat is small. ___ is white.', 'It', 'He', 'They'], ['Karim and Ali ___ students.', 'are', 'is', 'am']]
    },
    {
      t: 'Countries & Nationalities', ta: 'الدول والجنسيات',
      g: {
        t: 'Where are you from?',
        x: 'للسؤال عن البلد: <b>Where are you from?</b> والإجابة: <b>I\'m from</b> + البلد.<br>الجنسية تأتي بعد be: <b>I\'m Saudi.</b> / <b>She\'s Egyptian.</b><br>أسماء الدول والجنسيات تبدأ دائمًا بحرف كبير: <b>E</b>gypt, <b>E</b>gyptian.<br>بعض الأمثلة: Saudi Arabia → Saudi · Egypt → Egyptian · Jordan → Jordanian · the UK → British · the USA → American · France → French · Japan → Japanese.',
        e: [['Where are you from?', 'من أين أنت؟'], ['I\'m from Saudi Arabia. I\'m Saudi.', 'أنا من السعودية. أنا سعودي.'], ['He\'s from Egypt. He\'s Egyptian.', 'هو من مصر. هو مصري.'], ['Where is she from? — She\'s from Japan.', 'من أين هي؟ — هي من اليابان.'], ['They are American.', 'هم أمريكيون.']]
      },
      v: [['country', 'دولة'], ['from', 'من'], ['where', 'أين'], ['Egypt', 'مصر'], ['Egyptian', 'مصري'], ['Saudi Arabia', 'السعودية'], ['British', 'بريطاني'], ['American', 'أمريكي'], ['French', 'فرنسي'], ['city', 'مدينة']],
      d: [['Tom', 'Hi, I\'m Tom. I\'m from London.'], ['Faisal', 'Nice to meet you, Tom. I\'m Faisal.'], ['Tom', 'Where are you from, Faisal?'], ['Faisal', 'I\'m from Saudi Arabia. I\'m from Riyadh.'], ['Tom', 'Is your friend Saudi too?'], ['Faisal', 'No, he isn\'t. He\'s Egyptian. He\'s from Cairo.']],
      r: { x: 'In my English class there are students from many countries. Yuki is from Japan. She is Japanese. Pierre is from France. He is French. I am from Jordan. I am Jordanian. Our teacher is from the UK. She is British.', q: [['Yuki is Japanese.', 1], ['Pierre is from the UK.', 0], ['The teacher is British.', 1]] },
      w: { p: 'اكتب عن نفسك وعن صديق: من أين أنتما وما جنسيتكما والمدينة.', m: 'I\'m from Egypt. I\'m Egyptian. I\'m from Alexandria. My friend Yousef is from Saudi Arabia. He is Saudi. He is from Jeddah.', k: ['I\'m from', 'he is'], n: 15 },
      q: [['Where ___ you from?', 'are', 'is', 'am'], ['She is from France. She is ___.', 'French', 'France', 'Frenchy'], ['I\'m ___ Egypt.', 'from', 'in from', 'at'], ['He is from the USA. He is ___.', 'American', 'British', 'USA'], ['Country names start with a ___ letter.', 'capital', 'small', 'vowel']]
    }
  ]
});
