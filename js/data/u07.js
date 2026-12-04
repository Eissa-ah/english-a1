(window.UNITS = window.UNITS || []).push({
  id: 7, title: 'Food & Shopping', ta: 'الطعام والتسوق',
  lessons: [
    {
      t: 'Food & Drinks', ta: 'الأطعمة والمشروبات',
      g: {
        t: 'like / don\'t like + food',
        x: 'للتعبير عن الذوق: I <b>like</b> rice. I <b>don\'t like</b> eggs. She <b>likes</b> chicken.<br>للمعنى العام نستخدم الجمع أو الاسم بدون the: I like <b>apples</b> (التفاح عمومًا).<br>الوجبات: breakfast (فطور)، lunch (غداء)، dinner (عشاء) — بدون a: I have <b>lunch</b> at one.<br>سؤال: <b>What\'s your favourite food?</b>',
        e: [['I like chicken and rice.', 'أحب الدجاج والأرز.'], ['She doesn\'t like vegetables.', 'هي لا تحب الخضروات.'], ['We have bread and cheese for breakfast.', 'نتناول الخبز والجبن في الفطور.'], ['What\'s your favourite food? — Pizza.', 'ما طعامك المفضل؟ — البيتزا.'], ['Do you like apples? — Yes, I do.', 'هل تحب التفاح؟ — نعم.']]
      },
      v: [['bread', 'خبز'], ['rice', 'أرز'], ['chicken', 'دجاج'], ['egg', 'بيضة'], ['cheese', 'جبن'], ['apple', 'تفاحة'], ['vegetables', 'خضروات'], ['water', 'ماء'], ['juice', 'عصير'], ['milk', 'حليب']],
      d: [['Lily', 'What do you usually have for breakfast?'], ['Majed', 'I have eggs, bread and cheese.'], ['Lily', 'Do you drink coffee?'], ['Majed', 'No, I drink milk or orange juice.'], ['Lily', 'What\'s your favourite food?'], ['Majed', 'Chicken with rice. My mother cooks it on Fridays.']],
      r: { x: 'In Majed\'s family, breakfast is a big meal. They eat eggs, cheese, olives and bread. They drink tea with milk. For lunch, they usually have rice with chicken or fish and vegetables. Dinner is small. They often eat fruit, like apples and bananas.', q: [['Breakfast is a small meal for Majed\'s family.', 0], ['They drink tea with milk.', 1], ['Dinner is small.', 1]] },
      w: { p: 'اكتب ماذا تأكل في الفطور والغداء والعشاء، وما طعامك المفضل.', m: 'For breakfast I have bread, cheese and tea. For lunch I eat rice with chicken. For dinner I have a salad and some fruit. My favourite food is fish. I don\'t like eggs.', k: ['breakfast', 'lunch', 'favourite'], n: 20 },
      q: [['She ___ chicken.', 'likes', 'like', 'liking'], ['I have ___ at 1 p.m.', 'lunch', 'a lunch', 'the lunches'], ['He doesn\'t like ___.', 'eggs', 'egg', 'an eggs'], ['What\'s your ___ food?', 'favourite', 'like', 'love'], ['Milk and juice are ___.', 'drinks', 'vegetables', 'fruits']]
    },
    {
      t: 'Countable & Uncountable: some / any', ta: 'المعدود وغير المعدود: some / any',
      g: {
        t: 'a / some / any',
        x: '<b>المعدود</b> (يمكن عدّه): an apple, two apples.<br><b>غير المعدود</b> (لا يُعد ولا يُجمع): water, rice, bread, milk, money — لا نقول a water أو waters.<br><b>some</b> في الإثبات: There is <b>some</b> milk. I have <b>some</b> eggs.<br><b>any</b> في النفي والسؤال: There isn\'t <b>any</b> bread. Are there <b>any</b> eggs?<br>عند الطلب بأدب نستخدم some في السؤال: Can I have <b>some</b> water?',
        e: [['There are some eggs in the fridge.', 'يوجد بعض البيض في الثلاجة.'], ['There isn\'t any milk.', 'لا يوجد أي حليب.'], ['Do we have any bread?', 'هل لدينا أي خبز؟'], ['I need some sugar.', 'أحتاج بعض السكر.'], ['Can I have some water, please?', 'هل يمكنني الحصول على بعض الماء؟']]
      },
      v: [['some', 'بعض'], ['sugar', 'سكر'], ['salt', 'ملح'], ['oil', 'زيت'], ['tomato', 'طماطم'], ['onion', 'بصل'], ['potato', 'بطاطس'], ['banana', 'موزة'], ['butter', 'زبدة'], ['flour', 'دقيق / طحين']],
      d: [['Mum', 'Let\'s make a cake. Do we have any eggs?'], ['Dina', 'Yes, there are some eggs in the fridge.'], ['Mum', 'Good. Is there any flour?'], ['Dina', 'Yes, there is some flour, but there isn\'t any sugar.'], ['Mum', 'OK. Can you buy some sugar and butter, please?'], ['Dina', 'Sure! I\'ll go to the shop now.']],
      r: { x: 'Dina looks in the kitchen. There are some tomatoes and onions on the table. There is some rice in the cupboard. There isn\'t any milk in the fridge, and there aren\'t any bananas. She writes a shopping list: milk, bananas, sugar and butter.', q: [['There are some tomatoes on the table.', 1], ['There is some milk in the fridge.', 0], ['Bananas are on the shopping list.', 1]] },
      w: { p: 'اكتب ما يوجد وما لا يوجد في مطبخك الآن باستخدام some و any.', m: 'In my kitchen there is some rice and some oil. There are some potatoes. There isn\'t any milk. There aren\'t any eggs. I need some bread.', k: ['some', 'any'], n: 20 },
      q: [['There is ___ milk in the fridge.', 'some', 'any', 'a'], ['Are there ___ eggs?', 'any', 'some a', 'a'], ['There isn\'t ___ sugar.', 'any', 'some', 'a'], ['I\'d like ___ apple.', 'an', 'some', 'any'], ['Which is uncountable?', 'rice', 'apple', 'egg']]
    },
    {
      t: 'How much / How many', ta: 'كم (للكمية والعدد)',
      g: {
        t: 'How much...? / How many...?',
        x: '<b>How many</b> + اسم جمع معدود: How many apples do you need?<br><b>How much</b> + اسم غير معدود: How much water do you drink?<br><b>How much is it?</b> = بكم هذا؟ (للسعر).<br>للتعبير عن الكثرة: <b>a lot of</b> مع النوعين: a lot of apples, a lot of water.',
        e: [['How many eggs do you want? — Six.', 'كم بيضة تريد؟ — ست.'], ['How much rice do we need?', 'كم نحتاج من الأرز؟'], ['How much is this bag? — It\'s 20 dollars.', 'بكم هذه الحقيبة؟ — 20 دولارًا.'], ['I drink a lot of water.', 'أشرب الكثير من الماء.'], ['How many people are there?', 'كم شخصًا يوجد؟']]
      },
      v: [['how much', 'كم (كمية / سعر)'], ['a lot of', 'الكثير من'], ['kilo', 'كيلو'], ['bottle', 'زجاجة'], ['packet', 'علبة / كيس'], ['piece', 'قطعة'], ['cup', 'كوب / فنجان'], ['price', 'سعر'], ['dollar', 'دولار'], ['enough', 'كافٍ']],
      d: [['Seller', 'Good morning. Can I help you?'], ['Basma', 'Yes. How much are the tomatoes?'], ['Seller', 'Three dollars a kilo.'], ['Basma', 'I want two kilos, please. And how many eggs are in a box?'], ['Seller', 'Twelve eggs. It\'s four dollars.'], ['Basma', 'OK, one box, please. How much is that?'], ['Seller', 'Ten dollars, please.']],
      r: { x: 'Basma has a party on Saturday. Twenty people are coming. How much food does she need? She needs five kilos of rice, four chickens and a lot of vegetables. How many bottles of water? Thirty bottles. She doesn\'t have enough money, so her sister helps her.', q: [['Twenty people are coming to the party.', 1], ['She needs thirty bottles of water.', 1], ['Basma has enough money.', 0]] },
      w: { p: 'اكتب حوارًا قصيرًا في محل خضار تسأل فيه عن الأسعار والكميات.', m: 'Customer: How much are the apples? Seller: Two dollars a kilo. Customer: I want three kilos, please. How many bananas are there in a bag? Seller: Six bananas.', k: ['how much', 'how many'], n: 20 },
      q: [['How ___ apples do you want?', 'many', 'much', 'lot'], ['How ___ water do you drink?', 'much', 'many', 'often'], ['How much ___ this shirt?', 'is', 'are', 'does'], ['There are ___ people here.', 'a lot of', 'much', 'a lot'], ['How ___ are the bananas? — $2.', 'much', 'many', 'price']]
    },
    {
      t: 'At the Restaurant', ta: 'في المطعم',
      g: {
        t: 'would like / I\'d like',
        x: 'للطلب بأدب نستخدم <b>I\'d like</b> (= I would like) بدلًا من I want: <b>I\'d like</b> a coffee, please.<br>النادل يسأل: <b>Would you like</b> something to drink? والرد: Yes, please. / No, thank you.<br>نستخدم <b>Can I have</b> ...? أيضًا: Can I have the bill, please? (الفاتورة).<br>بعد would like نستخدم اسمًا أو <b>to + فعل</b>: I\'d like <b>to order</b>.',
        e: [['I\'d like a chicken sandwich, please.', 'أريد ساندويتش دجاج من فضلك.'], ['Would you like some dessert?', 'هل تود بعض الحلوى؟'], ['Yes, please. / No, thank you.', 'نعم من فضلك. / لا شكرًا.'], ['Can I have the bill, please?', 'هل يمكنني الحصول على الفاتورة؟'], ['We\'d like to order now.', 'نود أن نطلب الآن.']]
      },
      v: [['menu', 'قائمة الطعام'], ['order', 'يطلب / طلب'], ['waiter', 'نادل'], ['bill', 'الفاتورة'], ['soup', 'شوربة'], ['salad', 'سلطة'], ['dessert', 'حلوى'], ['main course', 'الطبق الرئيسي'], ['delicious', 'لذيذ'], ['would like', 'يود / يرغب']],
      d: [['Waiter', 'Good evening. Are you ready to order?'], ['Hind', 'Yes. I\'d like the tomato soup, please.'], ['Waiter', 'And for the main course?'], ['Hind', 'The grilled fish with salad.'], ['Waiter', 'Would you like something to drink?'], ['Hind', 'Just water, please.'], ['Waiter', 'Would you like any dessert?'], ['Hind', 'No, thank you. Can I have the bill, please?']],
      r: { x: 'Green Garden is a small restaurant in the city centre. The menu has soups, salads and fresh fish. The waiters are friendly and the food is delicious. A main course costs about fifteen dollars. The restaurant opens at noon and closes at eleven at night. It is closed on Mondays.', q: [['The restaurant is in the city centre.', 1], ['A main course costs about fifty dollars.', 0], ['The restaurant is closed on Mondays.', 1]] },
      w: { p: 'اكتب طلبك في مطعم: مقبلات، طبق رئيسي، مشروب، ثم اطلب الفاتورة.', m: 'Good evening. I\'d like a salad, please. For the main course, I\'d like chicken with rice. I\'d like an orange juice too. Can I have the bill, please? Thank you.', k: ['I\'d like', 'please', 'bill'], n: 20 },
      q: [['I ___ like a coffee, please.', '\'d', '\'m', '\'s'], ['___ you like some tea?', 'Would', 'Do', 'Are'], ['Can I have the ___, please? (to pay)', 'bill', 'menu', 'waiter'], ['Would you like dessert? — No, ___.', 'thank you', 'I would', 'I don\'t like'], ['I\'d like ___ order, please.', 'to', 'for', '—']]
    },
    {
      t: 'Shopping & Prices', ta: 'التسوق والأسعار',
      g: {
        t: 'Can I help you? · How much is / are...?',
        x: 'جمل التسوق الأساسية:<br>البائع: <b>Can I help you?</b> — الزبون: <b>I\'m looking for</b> a jacket.<br>السعر: <b>How much is</b> this (مفرد)? / <b>How much are</b> these (جمع)?<br>المقاس: <b>What size</b> are you? — Medium.<br>التجربة: <b>Can I try it on?</b> والشراء: <b>I\'ll take it.</b> والدفع: <b>Can I pay by card?</b>',
        e: [['I\'m looking for a T-shirt.', 'أبحث عن قميص.'], ['How much are these shoes?', 'بكم هذه الأحذية؟'], ['Can I try it on?', 'هل يمكنني تجربته؟'], ['It\'s too big. Do you have a smaller size?', 'إنه كبير جدًا. هل لديك مقاس أصغر؟'], ['I\'ll take it. Can I pay by card?', 'سآخذه. هل يمكنني الدفع بالبطاقة؟']]
      },
      v: [['buy', 'يشتري'], ['sell', 'يبيع'], ['pay', 'يدفع'], ['cash', 'نقدًا'], ['card', 'بطاقة'], ['size', 'مقاس'], ['try on', 'يجرّب (ملابس)'], ['too big', 'كبير جدًا'], ['receipt', 'إيصال'], ['sale', 'تخفيضات']],
      d: [['Assistant', 'Hello! Can I help you?'], ['Rawan', 'Yes, I\'m looking for a jacket.'], ['Assistant', 'What size are you?'], ['Rawan', 'Medium. Can I try this one on?'], ['Assistant', 'Of course. The changing room is over there.'], ['Rawan', 'It\'s perfect. How much is it?'], ['Assistant', 'It\'s on sale. Only thirty dollars.'], ['Rawan', 'Great, I\'ll take it. Can I pay by card?']],
      r: { x: 'City Mall has a big sale this week. Jackets are thirty dollars and T-shirts are only five dollars. Shoes are half price. You can pay by card or in cash. The mall opens at ten in the morning and closes at ten at night. Don\'t forget your receipt!', q: [['T-shirts are five dollars.', 1], ['You can only pay in cash.', 0], ['The mall opens at ten a.m.', 1]] },
      w: { p: 'اكتب حوارًا بينك وبين بائع في محل ملابس (6 جمل على الأقل).', m: 'Assistant: Can I help you? Me: Yes, I\'m looking for a shirt. Assistant: What size are you? Me: Large. How much is this blue shirt? Assistant: It\'s twenty dollars. Me: Can I try it on? OK, I\'ll take it.', k: ['how much', 'size', 'I\'ll take it'], n: 25 },
      q: [['How much ___ these jeans?', 'are', 'is', 'does'], ['Can I ___ it on?', 'try', 'buy', 'pay'], ['I\'m looking ___ a dress.', 'for', 'at', 'to'], ['Can I pay ___ card?', 'by', 'with a by', 'in'], ['It\'s too small. Do you have a ___ size?', 'bigger', 'big', 'more big']]
    }
  ]
});
