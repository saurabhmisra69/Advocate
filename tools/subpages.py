"""Pages of their own for each calculator (legal-calculators/<name>/) and each common question (faq/<name>/).
build.py turns these into pages. The box of a calculator comes from tools/calculators.py, or from the article for the cheque bounce
and default bail boxes. The question and answer of a FAQ page come from the FAQ in tools/site.html, so change the answer there."""
import html, re

# name of the box: (address, English title, description, Hindi title, description, heading en, hi, opening line en, hi, [(en, hi) paragraphs],
#                   article, [ids of FAQ questions])
CALC = {
 'appeal': ('last-date-for-appeal-or-revision', 'Last Date for Appeal or Revision: Calculator',
  'Work out the last date for an appeal or revision in a criminal, family, civil, revenue, consumer or RERA matter, with the time taken for the certified copy.',
  'अपील या निगरानी की अंतिम तारीख: कैलकुलेटर',
  'आपराधिक, पारिवारिक, दीवानी, राजस्व, उपभोक्ता या रेरा मामले में अपील या निगरानी की अंतिम तारीख निकालें, प्रमाणित प्रति में लगे समय सहित।',
  'Last date for appeal or revision', 'अपील या निगरानी की अंतिम तारीख',
  'Choose the order you wish to challenge. The calculator shows where the appeal or revision goes and by when it has to be filed.',
  'जिस आदेश के विरुद्ध जाना है उसे चुनें। कैलकुलेटर बताएगा कि अपील या निगरानी कहाँ जाएगी और कब तक दायर करनी है।',
  [('The day of the order is left out of the count. The days from the application for the certified copy till it was ready are added, and both those days are included (section 12, Limitation Act, 1963). They are added even if the copy was applied for after the period had run out (India House v. Kishan N. Lalwani, (2003) 9 SCC 393). The delay before that application still has to be explained.',
    'आदेश वाला दिन गिनती में नहीं आता। प्रमाणित प्रति के आवेदन से नकल तैयार होने तक के दिन जोड़े जाते हैं, और वे दोनों दिन भी गिने जाते हैं (धारा 12, परिसीमा अधिनियम, 1963)। अवधि बीत जाने के बाद नकल का आवेदन दिया हो, तब भी ये दिन जुड़ते हैं (इंडिया हाउस बनाम किशन एन. लालवानी, (2003) 9 SCC 393)। आवेदन से पहले हुई देरी का कारण फिर भी बताना होगा।'),
   ('Family Court decrees need care. The Hindu Marriage Act says 90 days, but for a decree of the Family Court the period is 30 days (Abhinav Shukla v. Neha Dixit, First Appeal No. 129 of 2024, Lucknow Bench, 11 July 2024). The calculator goes by 30.',
    'परिवार न्यायालय की डिक्री में सावधानी चाहिए। हिंदू विवाह अधिनियम में 90 दिन लिखे हैं, पर परिवार न्यायालय की डिक्री के लिए अवधि 30 दिन है (अभिनव शुक्ला बनाम नेहा दीक्षित, प्रथम अपील संख्या 129 वर्ष 2024, लखनऊ पीठ, 11 जुलाई 2024)। कैलकुलेटर 30 दिन ही मानता है।')],
  'appeal-and-revision-difference', []),
 'cheque': ('cheque-bounce-dates', 'Cheque Bounce Date Calculator, Section 138',
  'Cheque bounce date calculator under section 138: the last date for the demand notice, the last date for payment and the last date for the complaint.',
  'चेक बाउंस की तारीखें निकालें, धारा 138',
  'धारा 138 में चेक बाउंस की तारीखें निकालें: माँग नोटिस की अंतिम तारीख, भुगतान की अंतिम तारीख और परिवाद की अंतिम तारीख।',
  'Cheque bounce date calculator', 'चेक बाउंस की तारीखों का कैलकुलेटर',
  'For the person whose cheque has come back unpaid. Fill in the dates you have, and the last dates for the notice and the complaint appear.',
  'जिनका चेक बिना भुगतान लौट आया है, उनके लिए। जो तारीखें पता हों वे भरें, और नोटिस तथा परिवाद की अंतिम तारीखें दिख जाएँगी।',
  [('The demand notice has to be sent within 30 days of the bank telling you that the cheque was returned. The day of that information is left out, and a notice on the 31st day is late (Sivakumar v. Natarajan, 2009). The drawer then has 15 days from receiving the notice. If he does not pay, the complaint is filed within one month.',
    'बैंक से चेक लौटने की सूचना मिलने के 30 दिन के भीतर माँग नोटिस भेजना होता है। सूचना वाला दिन नहीं गिना जाता, और 31वें दिन भेजा गया नोटिस देर से माना जाता है (शिवकुमार बनाम नटराजन, 2009)। नोटिस मिलने के बाद चेक देने वाले के पास 15 दिन होते हैं। वह भुगतान न करे, तो एक माह के भीतर परिवाद दायर होता है।'),
   ('Courts have counted that one month in slightly different ways. The calculator shows the earlier and safer date. A notice that was refused or came back "unclaimed" is ordinarily treated as served (K. Bhaskaran, (1999) 7 SCC 510; C.C. Alavi Haji, (2007) 6 SCC 555, three Judges).',
    'इस एक माह की गिनती न्यायालयों ने थोड़े अलग ढंग से की है। कैलकुलेटर पहले वाली, यानी सुरक्षित तारीख दिखाता है। जो नोटिस लेने से मना किया गया हो या "अनक्लेम्ड" लिखकर लौटा हो, उसे सामान्यतः तामील माना जाता है (के. भास्करन, (1999) 7 एससीसी 510; सी.सी. अलावी हाजी, (2007) 6 एससीसी 555, तीन न्यायाधीश)।')],
  'cheque-bounce-section-138', ['q-cheque-time']),
 'bail': ('default-bail-date', 'Default Bail Date Calculator, 60 or 90 Days',
  'Default bail calculator under section 187(3) BNSS: the day on which 60, 90 or 180 days from the first remand end and the right to default bail arises.',
  'डिफ़ॉल्ट जमानत की तारीख निकालें: 60 या 90 दिन',
  'धारा 187(3) बीएनएसएस में डिफ़ॉल्ट जमानत की तारीख: पहले रिमांड से 60, 90 या 180 दिन कब पूरे होते हैं और अधिकार किस दिन बनता है।',
  'Default bail date calculator', 'डिफ़ॉल्ट जमानत की तारीख का कैलकुलेटर',
  'When a person is in custody and the police have not filed the charge-sheet in time, he can ask for bail on that ground alone. This works out the day.',
  'व्यक्ति अभिरक्षा में हो और पुलिस ने समय पर आरोपपत्र दाखिल न किया हो, तो वह केवल इसी आधार पर जमानत माँग सकता है। यहाँ वह दिन निकाला जाता है।',
  [('The count begins with the first remand and not with the arrest, and the day of remand is itself day 1. If the police have 60 days, the right arises on the 61st day. If they have 90, on the 91st. A Sunday or a holiday does not add a day (Enforcement Directorate v. Kapil Wadhawan, (2024) 7 SCC 147).',
    'गिनती पहले रिमांड से शुरू होती है, गिरफ्तारी से नहीं, और रिमांड वाला दिन ही पहला दिन है। पुलिस के पास 60 दिन हों तो अधिकार 61वें दिन बनता है, और 90 दिन हों तो 91वें दिन। रविवार या छुट्टी से कोई दिन नहीं बढ़ता (प्रवर्तन निदेशालय बनाम कपिल वधावन, (2024) 7 एससीसी 147)।'),
   ('The right has to be claimed. An application made before the charge-sheet comes in saves it, even if the charge-sheet is filed afterwards (M. Ravindran, (2021) 2 SCC 485). If the charge-sheet is filed first and no application was made, the right is lost.',
    'यह अधिकार माँगना पड़ता है। आरोपपत्र आने से पहले दिया गया आवेदन इसे बचा लेता है, चाहे आरोपपत्र बाद में दाखिल हो जाए (एम. रवींद्रन, (2021) 2 एससीसी 485)। आवेदन न दिया गया हो और आरोपपत्र पहले आ जाए, तो अधिकार समाप्त हो जाता है।')],
  'bail-kinds-and-procedure', ['q-default-bail', 'q-bail-types']),
 'ipc': ('ipc-to-bns-section-finder', 'IPC to BNS Section Finder',
  'IPC to BNS converter: write an old IPC section such as 420, 302 or 498A and find the new section of the Bharatiya Nyaya Sanhita, or the old for a new one.',
  'आईपीसी से बीएनएस: नई धारा खोजें',
  'आईपीसी की पुरानी धारा जैसे 420, 302 या 498A लिखें और भारतीय न्याय संहिता (बीएनएस) की नई धारा देखें। नई धारा से पुरानी भी खोज सकते हैं।',
  'IPC to BNS section finder', 'आईपीसी से बीएनएस की धारा खोजें',
  'Write the sections as they stand in the FIR. The new section appears, or the old one if you start from the BNS.',
  'धाराएँ वैसे ही लिखें जैसी एफ.आई.आर. में हैं। नई धारा दिख जाएगी, या बीएनएस की धारा लिखने पर पुरानी।',
  [('The Bharatiya Nyaya Sanhita, 2023 came into force on 1 July 2024. The date of the offence decides which law applies. An offence committed before that day remains under the Indian Penal Code, even if the FIR was registered later.',
    'भारतीय न्याय संहिता, 2023 एक जुलाई 2024 से लागू हुई। कौन-सा कानून लगेगा, यह अपराध की तारीख से तय होता है। उससे पहले हुआ अपराध भारतीय दंड संहिता में ही रहेगा, चाहे एफ.आई.आर. बाद में दर्ज हुई हो।'),
   ('{TABLE}', '{TABLE}')],
  'ipc-to-bns-what-has-changed', []),
 'divorce': ('mutual-divorce-dates', 'Mutual Divorce Date Calculator',
  'Mutual divorce date calculator: the earliest day for the joint petition, and the period of six to eighteen months for the second motion.',
  'आपसी तलाक की तारीखें निकालें',
  'आपसी सहमति से तलाक की तारीखें: संयुक्त याचिका सबसे पहले किस दिन दायर हो सकती है, और दूसरे प्रस्ताव के छह से अठारह माह कब हैं।',
  'Mutual divorce date calculator', 'आपसी तलाक की तारीखों का कैलकुलेटर',
  'For a husband and wife who have both agreed to part. It shows when the joint petition can be filed and when the second motion falls due.',
  'उन पति-पत्नी के लिए जो दोनों अलग होने पर सहमत हैं। इससे पता चलता है कि संयुक्त याचिका कब दायर हो सकती है और दूसरा प्रस्ताव कब।',
  [('Two periods of one year have to be complete on the day of filing: one from the marriage and the other of living apart. The later of the two decides the day. The second motion is made after six months and before eighteen months from the petition (sections 13B and 14, Hindu Marriage Act, 1955).',
    'याचिका दायर करने के दिन एक-एक वर्ष की दो अवधियाँ पूरी होनी चाहिए: एक विवाह से और दूसरी अलग रहने की। जो बाद में पूरी हो, दिन उसी से तय होता है। दूसरा प्रस्ताव याचिका के छह माह बाद और अठारह माह से पहले होता है (धारा 13ख और 14, हिंदू विवाह अधिनियम, 1955)।'),
   ('The Family Court can waive the wait of six months in a fit case (Amardeep Singh v. Harveen Kaur, (2017) 8 SCC 746). An application has to be made for it.',
    'उचित मामले में परिवार न्यायालय छह माह की प्रतीक्षा माफ कर सकता है (अमरदीप सिंह बनाम हरवीन कौर, (2017) 8 एससीसी 746)। इसके लिए आवेदन देना होता है।')],
  'mutual-consent-divorce', ['q-mutual-divorce']),
 'arrears': ('maintenance-arrears', 'Maintenance Arrears Calculator',
  'Maintenance arrears calculator: what is due under the order after the payments made, and the date by which to apply for recovery under section 144 BNSS.',
  'भरण-पोषण का बकाया निकालें',
  'भरण-पोषण का बकाया: भुगतान घटाने के बाद आदेश में कितना देय है, और धारा 144 बीएनएसएस में वसूली का आवेदन कब तक देना है।',
  'Maintenance arrears calculator', 'भरण-पोषण के बकाया का कैलकुलेटर',
  'Keep the order beside you. The calculator adds up the months, takes off what has been paid and shows what is still due.',
  'आदेश अपने पास रखें। कैलकुलेटर महीनों का जोड़ करता है, मिला हुआ पैसा घटाता है और बताता है कि अभी कितना देय है।',
  [('The amount runs from the date fixed in the order. Full months are counted, and a broken month in proportion to its days. The calculator takes off what was paid under another order for the same months. The Hon\'ble Court considers such an adjustment when it decides a later claim, and the earlier case and its orders have to be disclosed (Rajnesh v. Neha, (2021) 2 SCC 324).',
    'राशि आदेश में तय तारीख से चलती है। पूरे महीने गिने जाते हैं, और अधूरा महीना दिनों के अनुपात में। इन्हीं महीनों के लिए किसी दूसरे आदेश में दी गई राशि कैलकुलेटर घटा देता है। बाद के दावे पर निर्णय करते समय माननीय न्यायालय ऐसे समायोजन पर विचार करता है, और पहले का मामला तथा उसके आदेश बताना अनिवार्य है (रजनेश बनाम नेहा, (2021) 2 एससीसी 324)।'),
   ('Under section 144 BNSS, the application for a recovery warrant has to be made within one year of the amount becoming due. Money sent by the husband before any order is shown on a separate line, because the law on deducting it is not settled. My own view on that is in the article.',
    'धारा 144 बीएनएसएस में वसूली वारंट का आवेदन राशि देय होने के एक वर्ष के भीतर देना होता है। किसी आदेश से पहले पति ने जो पैसा भेजा हो, वह अलग दिखाया जाता है, क्योंकि उसे घटाने पर कानून तय नहीं है। इस पर मेरा अपना मत लेख में है।')],
  'voluntary-maintenance-adjusted-against-arrears', ['q-maintenance-amount']),
 'shares': ('shares-without-a-will', 'Property Share Calculator When There Is No Will',
  'Work out the share of the wife, mother, sons and daughters when a Hindu man dies without a will, under the Hindu Succession Act, 1956.',
  'बिना वसीयत के संपत्ति में हिस्सा निकालें',
  'हिंदू पुरुष की बिना वसीयत मृत्यु होने पर पत्नी, माता, पुत्रों और पुत्रियों का हिस्सा निकालें, हिंदू उत्तराधिकार अधिनियम, 1956 के अनुसार।',
  'Shares in property without a will', 'बिना वसीयत के संपत्ति में हिस्से',
  'Answer a few questions about the family of a Hindu man who left no will, and see the share of each heir.',
  'जिस हिंदू पुरुष ने वसीयत नहीं छोड़ी, उसके परिवार के बारे में कुछ प्रश्नों के उत्तर दें और हर वारिस का हिस्सा देखें।',
  [('The widow, the mother and each son and daughter take one equal share. A married daughter counts like the others. If a son or daughter died earlier, that branch takes the one share that would have come to him or her. The father, and then the brothers and sisters, come in only when there is no heir of the first class (sections 8 to 11, Hindu Succession Act, 1956).',
    'विधवा, माता और हर पुत्र तथा पुत्री को एक-एक बराबर हिस्सा मिलता है। विवाहित पुत्री भी बाकी की तरह गिनी जाती है। किसी पुत्र या पुत्री की मृत्यु पहले हो चुकी हो, तो उसका एक हिस्सा उसकी शाखा को जाता है। पिता, और उनके बाद भाई-बहन, तभी आते हैं जब पहली श्रेणी का कोई वारिस न हो (धारा 8 से 11, हिंदू उत्तराधिकार अधिनियम, 1956)।'),
   ('Suppose a man leaves his widow, his mother, two sons and a married daughter. There are five shares, and each of them takes one-fifth. If one of the sons had died earlier, leaving a widow and two children, those three divide his one-fifth among themselves and get one-fifteenth each. The others still take one-fifth.',
    'मान लीजिए किसी व्यक्ति के पीछे उसकी विधवा, माता, दो पुत्र और एक विवाहित पुत्री हैं। हिस्से पाँच होंगे और हर एक को पाँचवाँ हिस्सा मिलेगा। यदि एक पुत्र की मृत्यु पहले हो चुकी हो और उसकी विधवा और दो बच्चे हों, तो वे तीनों उसका पाँचवाँ हिस्सा आपस में बाँटेंगे और हर एक को पंद्रहवाँ हिस्सा मिलेगा। बाकी सबका हिस्सा पाँचवाँ ही रहेगा।'),
   ('Before you use the figures, make a list of everything he owned and see how each item came to him. Property he bought himself is divided as shown here. For ancestral property, his own share in it has to be found first. Keep the death certificate, the title papers and the names of all the heirs together, as they will be needed for mutation and in any partition.',
    'हिस्से निकालने से पहले उनकी सारी संपत्ति की सूची बनाएँ और देखें कि कौन-सी संपत्ति उन्हें कैसे मिली। जो संपत्ति उन्होंने स्वयं खरीदी थी, वह यहाँ बताए ढंग से बँटती है। पैतृक संपत्ति में पहले उनका अपना हिस्सा निकालना होता है। मृत्यु प्रमाणपत्र, स्वामित्व के कागज और सभी वारिसों के नाम एक साथ रखें, क्योंकि नामांतरण और बँटवारे में इनकी ज़रूरत पड़ेगी।')],
  'property-without-a-will-daughters-share', ['q-no-will', 'q-married-daughter']),
 'consumer': ('consumer-complaint-last-date', 'Consumer Complaint: Last Date Calculator',
  'Last date for a consumer complaint: two years from the cause of action, and whether it goes to the District, State or National Commission.',
  'उपभोक्ता परिवाद की अंतिम तारीख निकालें',
  'उपभोक्ता परिवाद की अंतिम तारीख: वाद का कारण उत्पन्न होने से दो वर्ष, और परिवाद जिला, राज्य या राष्ट्रीय आयोग में से कहाँ जाएगा।',
  'Last date for a consumer complaint', 'उपभोक्ता परिवाद की अंतिम तारीख',
  'For defective goods, poor service, a refused claim or a flat not handed over.',
  'खराब सामान, खराब सेवा, नामंज़ूर दावे या कब्ज़ा न मिले फ्लैट के लिए।',
  [('A complaint is filed within two years of the cause of action, and the day itself is left out (section 69, Consumer Protection Act, 2019). The Commission can accept a late complaint if sufficient cause is shown. Where possession of a flat has not been given, the wrong is treated as a continuing one.',
    'परिवाद वाद का कारण उत्पन्न होने के दो वर्ष के भीतर दायर होता है, और वह दिन स्वयं नहीं गिना जाता (धारा 69, उपभोक्ता संरक्षण अधिनियम, 2019)। पर्याप्त कारण दिखाने पर आयोग देर से आया परिवाद भी स्वीकार कर सकता है। फ्लैट का कब्ज़ा न मिला हो, तो इसे लगातार चलने वाली त्रुटि माना जाता है।'),
   ('The Commission depends on the price paid and not on the compensation asked for. Up to ₹50 lakh it is the District Commission, up to ₹2 crore the State Commission, and above that the National Commission.',
    'आयोग चुकाई गई कीमत से तय होता है, माँगे गए मुआवज़े से नहीं। ₹50 लाख तक जिला आयोग, ₹2 करोड़ तक राज्य आयोग और उससे ऊपर राष्ट्रीय आयोग।')],
  None, ['q-consumer-court', 'q-builder-delay']),
 'reply': ('written-statement-last-date', 'Written Statement: Last Date Calculator',
  'Last date for a written statement after a summons: 30 to 90 days in a civil suit, 120 in a commercial suit and 45 before a Consumer Commission.',
  'लिखित कथन (जवाब) की अंतिम तारीख निकालें',
  'समन मिलने के बाद लिखित कथन की अंतिम तारीख: दीवानी वाद में 30 से 90 दिन, वाणिज्यिक वाद में 120 और उपभोक्ता आयोग में 45 दिन।',
  'Last date for a written statement', 'लिखित कथन (जवाब) की अंतिम तारीख',
  'For a person who has received the summons or notice of a case. Start from the day the papers reached you.',
  'जिस व्यक्ति को मुकदमे का समन या नोटिस मिला है, उसके लिए। गिनती उस दिन से करें जब कागजात आपको मिले।',
  [('In a civil suit the written statement is due in 30 days, and the court can extend this up to 90. The outer limit is not absolute, but a good reason is needed to go beyond it (Kailash v. Nanhku, (2005) 4 SCC 480).',
    'दीवानी वाद में लिखित कथन 30 दिन में देना होता है, और न्यायालय इसे 90 दिन तक बढ़ा सकता है। यह ऊपरी सीमा पूर्णतः कठोर नहीं है, पर उससे आगे जाने के लिए ठोस कारण चाहिए (कैलाश बनाम नन्हकू, (2005) 4 एससीसी 480)।'),
   ('Commercial suits and consumer complaints are strict. In a commercial suit the right is lost after 120 days (SCG Contracts, (2019) 12 SCC 210). Before a Consumer Commission it is 30 days and 15 more, and no further (New India Assurance v. Hilli Multipurpose, (2020) 5 SCC 757).',
    'वाणिज्यिक वाद और उपभोक्ता परिवाद में नियम कठोर है। वाणिज्यिक वाद में 120 दिन के बाद अधिकार समाप्त हो जाता है (एससीजी कॉन्ट्रैक्ट्स, (2019) 12 एससीसी 210)। उपभोक्ता आयोग में 30 दिन और उसके बाद 15 दिन हैं, इससे आगे नहीं (न्यू इंडिया एश्योरेंस बनाम हिली मल्टीपर्पज, (2020) 5 एससीसी 757)।'),
   ('In a commercial suit the 120 days also bind a plaintiff who has to answer a counter-claim (A.K. Ghosh & Company v. Biman Bose, 2026 INSC 684).',
    'वाणिज्यिक वाद में प्रतिदावे का जवाब देने वाले वादी पर भी 120 दिन की यही सीमा लागू होती है (ए.के. घोष एंड कंपनी बनाम बिमान बोस, 2026 INSC 684)।'),
   ('A defendant who has not filed a written statement can still cross-examine the plaintiff\'s witnesses (Anvita Auto Tech Works v. Aroush Motors, 2025 INSC 1202).',
    'जिस प्रतिवादी ने लिखित कथन दाखिल नहीं किया, वह भी वादी के गवाहों से जिरह कर सकता है (अन्विता ऑटो टेक वर्क्स बनाम आरौश मोटर्स, 2025 INSC 1202)।')],
  None, ['q-notice-summons']),
 'interest': ('interest-on-money-due', 'Interest Calculator for Money Due',
  'Simple and compound interest on a loan, bill or other money due, with part payments and the formula for each.',
  'बकाया रकम पर ब्याज निकालें',
  'उधार, बिल या किसी और बकाया रकम पर साधारण और चक्रवृद्धि ब्याज, बीच के भुगतान और दोनों के सूत्र सहित।',
  'Interest on money due', 'बकाया रकम पर ब्याज',
  'For money lent, an unpaid bill or any other sum due. Simple and compound interest are shown side by side.',
  'उधार दी गई रकम, बकाया बिल या किसी और देय राशि के लिए। साधारण और चक्रवृद्धि ब्याज साथ-साथ दिखते हैं।',
  [('A part payment goes first towards the interest and then towards the principal, unless the parties agreed otherwise (Meghraj v. Bayabai, (1969) 2 SCC 274, followed in I.C.D.S. Ltd. v. Smithaben H. Patel, (1999) 3 SCC 80). Enter each payment with its date, and the calculator applies this rule.',
    'बीच में मिला भुगतान पहले ब्याज में और फिर मूलधन में जाता है, जब तक पक्षकारों ने कुछ और तय न किया हो (मेघराज बनाम बयाबाई, (1969) 2 एससीसी 274, जिसका अनुसरण आई.सी.डी.एस. लिमिटेड बनाम स्मिताबेन एच. पटेल, (1999) 3 एससीसी 80 में हुआ)। हर भुगतान उसकी तारीख के साथ भरें, कैलकुलेटर यही नियम लगाता है।')],
  None, []),
}
SECTIONS = '302 304 307 323 354 376 379 406 420 498A 504 506'.split()
HI = {'302': 'हत्या', '304': 'आपराधिक मानव वध, जो हत्या नहीं', '307': 'हत्या का प्रयास', '323': 'स्वेच्छा से चोट पहुँचाना', '354': 'स्त्री की लज्जा भंग करने के लिए हमला या बल', '376': 'बलात्कार', '379': 'चोरी', '406': 'आपराधिक न्यासभंग', '420': 'धोखाधड़ी', '498A': 'पति या उसके संबंधी द्वारा क्रूरता', '504': 'जानबूझकर अपमान', '506': 'आपराधिक धमकी'}
EN = {'302': 'Murder', '304': 'Culpable homicide not amounting to murder', '307': 'Attempt to murder', '323': 'Voluntarily causing hurt', '354': 'Assault on a woman with intent to outrage her modesty', '376': 'Rape', '379': 'Theft', '406': 'Criminal breach of trust', '420': 'Cheating', '498A': 'Cruelty by husband or his relatives', '504': 'Intentional insult', '506': 'Criminal intimidation'}

# id of the question in the FAQ: (address, English title, Hindi title, calculator or None). Descriptions are taken from the answer.
FAQ = {
 'q-fir-refused': ('police-refuse-to-register-fir', 'Police Refuse to Register an FIR: What to Do', 'पुलिस एफआईआर दर्ज न करे तो क्या करें', None),
 'q-arrest-rights': ('rights-when-arrested', 'Rights of a Person When Arrested', 'गिरफ्तारी के समय व्यक्ति के अधिकार', None),
 'q-bail-types': ('anticipatory-bail-and-regular-bail', 'Anticipatory Bail and Regular Bail: Difference', 'अग्रिम जमानत और नियमित जमानत में अंतर', None),
 'q-default-bail': ('charge-sheet-not-filed-in-time', 'Charge Sheet Not Filed in Time: Default Bail', 'समय पर आरोपपत्र न आए तो डिफ़ॉल्ट जमानत', 'bail'),
 'q-quashing': ('can-an-fir-be-quashed', 'Can an FIR or Criminal Case Be Quashed?', 'क्या एफआईआर या आपराधिक मामला निरस्त हो सकता है?', None),
 'q-mutual-divorce': ('time-taken-in-mutual-divorce', 'How Long Does a Mutual Divorce Take?', 'आपसी सहमति से तलाक में कितना समय लगता है?', 'divorce'),
 'q-maintenance-amount': ('how-maintenance-is-decided', 'How Is the Amount of Maintenance Decided?', 'भरण-पोषण की राशि कैसे तय होती है?', 'arrears'),
 'q-498a-family': ('arrest-of-family-in-498a', 'Is the Family Arrested at Once in a 498A Case?', 'क्या 498A में परिवार की तुरंत गिरफ्तारी होती है?', None),
 'q-custody': ('who-gets-child-custody', 'Who Gets Custody of the Children?', 'बच्चों की अभिरक्षा किसे मिलती है?', None),
 'q-wife-turned-out': ('wife-right-to-live-in-matrimonial-home', 'Can a Wife Be Turned Out of the Matrimonial Home?', 'क्या पत्नी को ससुराल के घर से निकाला जा सकता है?', None),
 'q-no-will': ('who-inherits-without-a-will', 'Who Inherits if a Hindu Man Dies Without a Will?', 'वसीयत न हो तो हिंदू पुरुष की संपत्ति किसे मिलती है?', 'shares'),
 'q-married-daughter': ('married-daughter-share-in-property', "Married Daughter's Share in Father's Property", 'पिता की संपत्ति में विवाहित पुत्री का हिस्सा', 'shares'),
 'q-unregistered-will': ('is-an-unregistered-will-valid', 'Is an Unregistered Will Valid?', 'क्या बिना पंजीकरण की वसीयत मान्य है?', None),
 'q-tenant': ('tenant-not-paying-rent-or-leaving', 'Tenant Not Paying Rent or Not Leaving, U.P.', 'किरायेदार किराया न दे या मकान खाली न करे, उ.प्र.', None),
 'q-adverse-possession': ('adverse-possession-12-years', 'Adverse Possession: Does 12 Years Give Ownership?', 'प्रतिकूल कब्जा: क्या 12 वर्ष में स्वामित्व मिल जाता है?', None),
 'q-cheque-time': ('cheque-bounce-time-limits', 'Time Limits in a Cheque Bounce Case', 'चेक बाउंस के मामले में समय-सीमा', 'cheque'),
 'q-consumer-court': ('which-consumer-court', 'Which Consumer Court to File a Complaint In', 'उपभोक्ता परिवाद किस आयोग में दायर करें', 'consumer'),
 'q-builder-delay': ('builder-delay-in-possession', 'Builder Has Not Given Possession on Time', 'बिल्डर ने समय पर कब्जा नहीं दिया', 'consumer'),
 'q-notice-summons': ('received-legal-notice-or-summons', 'Received a Legal Notice or Summons: What to Do', 'कानूनी नोटिस या समन मिले तो क्या करें', 'reply'),
}

# The short answer shown on the FAQ page (en, hi). The full answer stays on the question's own page, and is written in tools/site.html.
# It is also the description for Google where the first sentences of the full answer do not fit. Keep each under 165 letters.
SHORT = {
 'q-fir-refused': ('Send a written complaint to the Superintendent of Police, or to the DCP in Lucknow. If that brings no result, apply to the Magistrate with an affidavit.',
  'लिखित शिकायत पुलिस अधीक्षक को भेजें, लखनऊ में डीसीपी को। उससे भी काम न बने तो शपथपत्र के साथ मजिस्ट्रेट को प्रार्थनापत्र दें।'),
 'q-arrest-rights': ('He must be given the grounds of arrest in writing, may meet an advocate of his choice, and must be produced before a Magistrate within 24 hours.',
  'गिरफ्तारी के आधार उसे लिखित में मिलने चाहिए। वह अपनी पसंद के अधिवक्ता से मिल सकता है और 24 घंटे में मजिस्ट्रेट के सामने पेश होना चाहिए।'),
 'q-bail-types': ('Anticipatory bail is sought before arrest and regular bail after arrest or surrender. The Court of Session is usually approached first for anticipatory bail.',
  'अग्रिम जमानत गिरफ्तारी से पहले और नियमित जमानत गिरफ्तारी या आत्मसमर्पण के बाद माँगी जाती है। अग्रिम जमानत के लिए प्रायः पहले सत्र न्यायालय जाते हैं।'),
 'q-default-bail': ('An accused in custody can ask for bail if the charge sheet is not filed in 60 days, or 90 in graver offences. He must apply before it is filed.',
  'आरोपपत्र 60 दिन में, या गंभीर अपराधों में 90 दिन में, न आए तो हिरासत में बंद अभियुक्त जमानत माँग सकता है। आवेदन आरोपपत्र आने से पहले देना होता है।'),
 'q-quashing': ('Yes, by the Hon\'ble High Court or the Hon\'ble Supreme Court, where the allegations make out no offence or the case is an abuse of the process of the court.',
  'हाँ, माननीय उच्च न्यायालय या माननीय उच्चतम न्यायालय से, जब आरोपों से कोई अपराध न बनता हो या मुकदमा न्यायालय की प्रक्रिया का दुरुपयोग हो।'),
 'q-mutual-divorce': ('For Hindus, one year of living apart before filing and then a wait of six months, which the family court can waive in a fit case.',
  'हिंदुओं में याचिका से पहले एक वर्ष अलग रहना और फिर छह माह की प्रतीक्षा। उचित मामले में परिवार न्यायालय छह माह की छूट दे सकता है।'),
 'q-maintenance-amount': ('There is no fixed percentage. The court looks at the income, property and needs of both sides and at the standard of living in the marriage.',
  'कोई निश्चित प्रतिशत नहीं है। न्यायालय दोनों पक्षों की आय, संपत्ति और ज़रूरतें तथा विवाह के समय का रहन-सहन देखता है।'),
 'q-498a-family': ('Not as a matter of course. The police must ordinarily begin with a notice and may arrest only for reasons recorded in writing.',
  'ऐसा अपने आप नहीं होता। पुलिस को सामान्यतः पहले नोटिस देना होता है और गिरफ्तारी केवल लिखित कारणों पर हो सकती है।'),
 'q-custody': ('The court decides by the welfare of the child and not by the rights of the parents. A child below five years ordinarily stays with the mother.',
  'न्यायालय माता-पिता के अधिकार से नहीं, बच्चे के हित से निर्णय करता है। पाँच वर्ष से छोटा बच्चा सामान्यतः माँ के पास रहता है।'),
 'q-wife-turned-out': ('Not without following the law. A wife has a right to live in the shared household even if she has no share in its ownership.',
  'कानूनी प्रक्रिया के बिना नहीं। पत्नी को साझी गृहस्थी में रहने का अधिकार है, चाहे उस घर में उसका मालिकाना हिस्सा न हो।'),
 'q-no-will': ('His widow, sons, daughters and mother inherit together in equal shares. Most farm land in Uttar Pradesh goes by the Revenue Code instead.',
  'उसकी विधवा, पुत्रों, पुत्रियों और माँ को बराबर हिस्सा मिलता है। उत्तर प्रदेश की अधिकतर कृषि भूमि राजस्व संहिता के अनुसार जाती है।'),
 'q-married-daughter': ('Yes, in his house, plots and other property she has the same right as a son. Farm land in Uttar Pradesh follows a different rule.',
  'हाँ, मकान, प्लॉट और अन्य संपत्ति में उसका अधिकार पुत्र के बराबर है। उत्तर प्रदेश की कृषि भूमि का नियम अलग है।'),
 'q-unregistered-will': ('Yes. Registration is optional. The maker must be of sound mind and must sign the will, and two witnesses must attest it.',
  'हाँ। पंजीकरण वैकल्पिक है। वसीयत करने वाला स्वस्थचित्त हो और हस्ताक्षर करे, और दो गवाह उसे सत्यापित करें।'),
 'q-tenant': ("It depends on the rent and the age of the building, and the law is before the Hon'ble Supreme Court. He must not cut the water or electricity or put his own lock.",
  'यह किराये और भवन की आयु पर निर्भर है, और कानून माननीय उच्चतम न्यायालय के समक्ष है। वह पानी या बिजली न काटे और अपना ताला न लगाए।'),
 'q-adverse-possession': ('Not by living there alone. He must have held it openly and continuously for 12 years as his own, against the true owner.',
  'केवल रहने से नहीं। उसका कब्ज़ा 12 वर्ष तक खुला और लगातार, और असली मालिक के विरुद्ध अपना मानकर, रहा हो।'),
 'q-cheque-time': ('The notice goes within 30 days of the bank\'s information, the drawer has 15 days to pay, and the complaint is filed within one month after that.',
  'बैंक की सूचना से 30 दिन में नोटिस, चेक देने वाले को भुगतान के लिए 15 दिन, और उसके बाद एक माह के भीतर परिवाद।'),
 'q-consumer-court': ('It depends on the price paid: up to ₹50 lakh the District Commission, up to ₹2 crore the State Commission, and above that the National Commission.',
  'यह चुकाई गई कीमत पर निर्भर है: ₹50 लाख तक जिला आयोग, ₹2 करोड़ तक राज्य आयोग और उससे ऊपर राष्ट्रीय आयोग।'),
 'q-builder-delay': ('The buyer may ask for his money back with interest, or keep the flat and claim interest for the delay. The complaint is made to UP RERA.',
  'खरीदार ब्याज सहित पैसा वापस माँग सकता है, या फ्लैट रखकर देरी का ब्याज माँग सकता है। शिकायत यूपी रेरा में की जाती है।'),
 'q-notice-summons': ('Note the date you received it and keep the envelope. Answer an advocate\'s notice within its time, and never miss the date given in a summons.',
  'मिलने की तारीख लिख लें और लिफाफा रखें। अधिवक्ता के नोटिस का उत्तर समय के भीतर दें और समन की तारीख कभी न छोड़ें।'),
}

KEY = {**{n: 'calc' + n for n in CALC}, **{q: 'faq' + q[2:].replace('-', '').replace('498a', 'fam') for q in FAQ}}   # names used by build.py
PARENT = {**{KEY[n]: 'calculators' for n in CALC}, **{KEY[q]: 'faq' for q in FAQ}}
url_calc = lambda n: f'/legal-calculators/{CALC[n][0]}/'
url_faq = lambda q: f'/faq/{FAQ[q][0]}/'
e = lambda x: html.escape(x)
def el(tag, en, hi, attr=''): return f'<{tag}{attr} data-hi="{e(hi)}">{e(en)}</{tag.split()[0]}>'
def link(u, en, hi): return el('a', en, hi, f' class="al" href="{u}"')
STYLE = '<style>.own{max-width:46em}.own .trail{margin:0 0 12px;font-size:17px}.own h2{margin:34px 0 10px}.own ul.lk{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}.own ul.lk li{border-bottom:1px solid var(--line)}.own ul.lk a{display:block;padding:12px 0}.own .cdc h2{margin:0 0 .4em}.own table{border-collapse:collapse;width:100%;margin:14px 0 0}.own th,.own td{padding:8px 10px;border:1px solid var(--line);text-align:left;vertical-align:top}</style>'
WHEN = '<p class="when" style="margin-top:26px" data-hi="कानून की जाँच: दिसंबर 2026। कानून बदलता रहता है और हर मामला अपने तथ्यों पर निर्भर करता है। यह सामान्य जानकारी है, विधिक राय नहीं।">Law checked: December 2026. The law changes, and every case turns on its own facts. This is general information and not a legal opinion.</p>'

def make(P, N, H, faq_html, art, ipc):
    """P: pages of build.py (added to). art: {article: (en, hi) heading}. ipc: {old section: new}. Returns {name: html with data-hi}."""
    secs = re.findall(r'<section class="fq">(.*?)</section>', faq_html, re.S); qs, group = {}, {}
    for i, s in enumerate(secs):
        for q, d in re.findall(r'<details id="([^"]+)">(.*?)</details>', s, re.S):
            m = re.match(r'<summary data-hi="([^"]*)">(.*?)</summary>(.*)', d, re.S)
            qs[q] = (html.unescape(m.group(2)), html.unescape(m.group(1)), m.group(3)); group[q] = i
    assert set(qs) == set(FAQ), ('give each question a line in tools/subpages.py', set(qs) ^ set(FAQ))
    out = {}
    lis = lambda x: '<ul class="lk">' + ''.join(f'<li>{y}</li>' for y in x) + '</ul>'
    top = lambda u, en, hi: STYLE + '<div class="band"><div class="in own"><p class="trail">' + link(u, en, hi) + '</p>'
    qlink = lambda q: link(url_faq(q), qs[q][0], qs[q][1])
    for n, (a, te, de, th, dh, h, hh, i, ih, how, article, faqs) in CALC.items():
        P[KEY[n]] = ('legal-calculators/' + a, te + ' | Saurabh Misra', de, th + ' | सौरभ मिश्रा', dh)
        b = top('/legal-calculators/', 'All legal calculators', 'सभी कानूनी कैलकुलेटर') + el('h1', h, hh) + el('p', i, ih) + f'<!--calc:{n}--><!--/calc-->' + el('h2', 'About this calculator' if n == 'ipc' else 'How it is counted' if n != 'shares' else 'How the shares are worked out', 'इस कैलकुलेटर के बारे में' if n == 'ipc' else 'गिनती कैसे होती है' if n != 'shares' else 'हिस्से कैसे निकलते हैं')
        for x, y in how:
            if x == '{TABLE}':
                b += el('h2', 'Some commonly used sections', 'कुछ सामान्य रूप से लगने वाली धाराएँ') + '<table><thead><tr>' + el('th', 'IPC', 'आईपीसी') + el('th', 'BNS', 'बीएनएस') + el('th', 'Offence', 'अपराध') + '</tr></thead><tbody>' + ''.join(f'<tr><td>{s}</td><td>{ipc[s].replace(",", ", ")}</td>{el("td", EN[s], HI[s])}</tr>' for s in SECTIONS) + '</tbody></table>'
            else: b += el('p', x, y)
        more = ([link(f'/articles/{article}/', *art[article])] if article else []) + [qlink(q) for q in faqs]
        if more: b += el('h2', 'Read more', 'और पढ़ें') + lis(more)
        s = {'cheque': '<script defer src="/cheque-dates.js?v=3"></script>', 'bail': '<script defer src="/default-bail.js?v=2"></script>'}.get(n, '<script defer src="/calc.js"></script>' + ('<script defer src="/ipc-bns.js"></script>' if n == 'ipc' else ''))
        out[KEY[n]] = f'<section class="page" data-p="{KEY[n]}">\n{b}{WHEN}</div></div>{s}\n</section>\n'
    for q, (a, te, th, c) in FAQ.items():
        en, hi, ans = qs[q]
        m = re.match(r'<p data-hi="([^"]*)">(.*?)</p>', ans, re.S)
        def short(t, stop, own):
            t = html.unescape(re.sub('<[^>]+>', '', t)); r = ''
            for s in re.split(r'(?<!U\.P\.)(?<=[%s]) ' % stop, t):
                if r and len(r) + len(s) > 158: break
                r = (r + ' ' + s).strip()
            return r if 90 < len(r) < 175 else own
        P[KEY[q]] = ('faq/' + a, te + ' | Saurabh Misra', short(m.group(2), '.?', SHORT[q][0]), th + ' | सौरभ मिश्रा', short(html.unescape(m.group(1)), '।?', SHORT[q][1]))
        b = top('/faq/', 'All common questions', 'सभी सामान्य प्रश्न') + el('h1', en, hi) + ans
        if c: b += el('h2', 'Work it out', 'स्वयं निकालें') + lis([link(url_calc(c), CALC[c][5], CALC[c][6])])
        b += el('h2', 'Related questions', 'मिलते-जुलते प्रश्न') + lis([qlink(x) for x in qs if x != q and (group[x] == group[q] or (len(re.findall('<details', secs[group[q]])) == 1 and x in ('q-cheque-time', 'q-tenant')))])
        out[KEY[q]] = f'<section class="page" data-p="{KEY[q]}">\n{b}{WHEN}</div></div>\n</section>\n'
    return out, qs
