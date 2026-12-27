// sources: the pages a meaning and its reflection come from.
// where: how the name is established, one of the four kinds in whereLabels. near is the closest text, not the name itself.
// pairedWith: the name it's said with. alone is false when the scholars listed say it isn't said of Allah by itself.
export const namesData = [
    {
        number: 1,
        arabic: "ٱلرَّحۡمَٰنُ",
        arabicPronunciation: "الرَّحْمَانُ",
        transliteration: "Ar-Rahmân",
        meaning: {
            en: "The Entirely Merciful",
            fr: "Le Tout Miséricordieux",
            ar: "ذو الرحمة الشاملة التي وسعت الخلق"
        },
        reflection: {
            en: "Al-Khattabi says ar-Rahmân is the One whose mercy takes in all of creation, in their provision and in everything they live by, the believer and the disbeliever alike. Ibn al-Qayyim adds that ar-Rahmân tells you mercy is His attribute, and ar-Rahîm tells you that He shows that mercy to His creation.",
            fr: "Al-Khattabi dit qu'ar-Rahmân est Celui dont la miséricorde embrasse toute la création, dans sa subsistance et dans tout ce qui la fait vivre, le croyant comme le mécréant. Ibn al-Qayyim ajoute qu'ar-Rahmân indique que la miséricorde est Son attribut, et ar-Rahîm qu'Il fait miséricorde à Ses créatures.",
            ar: "قال الخطابي: «ذو الرحمة الشاملة التي وسعت الخلق في أرزاقهم، وأسباب معاشهم، ومصالحهم، وعمت المؤمن، والكافر، والصالح، والطالح». وقال ابن القيم: «الرحمن دال على الصفة القائمة به سبحانه، والرحيم دالة على تعلقها بالمرحوم»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "38", url: "https://shamela.ws/book/95700/83" },
            { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", ref: "1/42", url: "https://shamela.ws/book/145410/140" }
        ],
        where: {
            kind: "quran",
            ref: "59:22",
            text: "هُوَ ٱلرَّحْمَـٰنُ ٱلرَّحِيمُ",
            url: "https://quran.com/59/22",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 2,
        arabic: "ٱلرَّحِيمُ",
        arabicPronunciation: "الرَّحِيمُ",
        transliteration: "Ar-Rahîm",
        meaning: {
            en: "The Especially Merciful",
            fr: "Le Très Miséricordieux",
            ar: "خاص في رحمته لعباده المؤمنين"
        },
        reflection: {
            en: "Az-Zajjaj says ar-Rahîm is about the mercy Allah keeps for His believing servants: He guided them to faith, and in the Hereafter He gives them a reward that lasts and never stops. Al-Khattabi says the same and points to 33:43.",
            fr: "Az-Zajjaj dit qu'ar-Rahîm concerne la miséricorde qu'Allah réserve à Ses serviteurs croyants : Il les a guidés vers la foi, et dans l'au-delà Il leur donne une récompense durable qui ne s'arrête jamais. Al-Khattabi dit la même chose et renvoie au verset 33:43.",
            ar: "قال الزجاج: «والرحيم خاص في رحمته لعباده المؤمنين بأن هداهم إلى الإيمان وهو يثيبهم في الآخرة الثواب الدائم الذي لا ينقطع»."
        },
        sources: [
            { scholar: "Az-Zajjaj", work: "Tafsir Asma' Allah al-Husna", ref: "28", url: "https://shamela.ws/book/6468/8" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "38", url: "https://shamela.ws/book/95700/83" }
        ],
        where: {
            kind: "quran",
            ref: "59:22",
            text: "هُوَ ٱلرَّحْمَـٰنُ ٱلرَّحِيمُ",
            url: "https://quran.com/59/22",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 3,
        arabic: "ٱلۡمَلِكُ",
        arabicPronunciation: "الْمَلِكُ",
        transliteration: "Al-Malik",
        meaning: {
            en: "The King",
            fr: "Le Roi",
            ar: "التام الملك، الجامع لأصناف المملوكات"
        },
        reflection: {
            en: "Al-Khattabi says al-Malik is the One whose ownership is complete and takes in everything that can be owned. Some people are called kings, he adds, but the One who deserves the name is Allah, who gives power to whom He wills and takes it from whom He wills.",
            fr: "Al-Khattabi dit qu'al-Malik est Celui dont la possession est complète et comprend tout ce qui peut être possédé. Certains hommes sont appelés rois, ajoute-t-il, mais Celui qui mérite ce nom est Allah, qui donne le pouvoir à qui Il veut et le retire à qui Il veut.",
            ar: "قال الخطابي: «هو التام الملك، الجامع لأصناف المملوكات». وقال: «وقد يسمى بعض المخلوقين ملكا، إذا اتسع ملكه. إلا أن الذي يستحق هذا الاسم: هو الله»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "39", url: "https://shamela.ws/book/95700/84" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "40", url: "https://shamela.ws/book/95700/85" }
        ],
        where: {
            kind: "quran",
            ref: "59:23",
            text: "ٱلْمَلِكُ ٱلْقُدُّوسُ ٱلسَّلَـٰمُ ٱلْمُؤْمِنُ ٱلْمُهَيْمِنُ ٱلْعَزِيزُ ٱلْجَبَّارُ ٱلْمُتَكَبِّرُ",
            url: "https://quran.com/59/23",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 4,
        arabic: "ٱلۡقُدُّوسُ",
        arabicPronunciation: "الْقُدُّوسُ",
        transliteration: "Al-Quddûs",
        meaning: {
            en: "The Pure",
            fr: "Le Pur",
            ar: "الطاهر من العيوب، المنزه عن الأنداد، والأولاد"
        },
        reflection: {
            en: "Al-Khattabi says al-Quddûs is the One who is pure of every fault and far above having equals or children. The word quds means purity, he explains.",
            fr: "Al-Khattabi dit qu'al-Quddûs est Celui qui est pur de tout défaut et bien au-dessus d'avoir des égaux ou des enfants. Le mot quds veut dire pureté, explique-t-il.",
            ar: "قال الخطابي: «الطاهر من العيوب، المنزه عن الأنداد، والأولاد، والقدس: الطهارة»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "40", url: "https://shamela.ws/book/95700/85" }
        ],
        where: {
            kind: "quran",
            ref: "59:23",
            text: "ٱلْمَلِكُ ٱلْقُدُّوسُ ٱلسَّلَـٰمُ ٱلْمُؤْمِنُ ٱلْمُهَيْمِنُ ٱلْعَزِيزُ ٱلْجَبَّارُ ٱلْمُتَكَبِّرُ",
            url: "https://quran.com/59/23",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 5,
        arabic: "ٱلسَّلَٰمُ",
        arabicPronunciation: "السَّلَامُ",
        transliteration: "As-Salâm",
        meaning: {
            en: "The One Free from Every Fault",
            fr: "Celui qui est exempt de tout défaut",
            ar: "الذي سلم من كل عيب"
        },
        reflection: {
            en: "Al-Khattabi says as-Salâm is the One who is free from every fault, and from every defect and lack that touches created beings. He also reports a second meaning: the One whose creation is safe from being wronged by Him.",
            fr: "Al-Khattabi dit qu'as-Salâm est Celui qui est exempt de tout défaut, et de toute imperfection et de tout manque qui touchent les créatures. Il rapporte aussi un second sens : Celui dont les créatures n'ont à craindre aucune injustice.",
            ar: "قال الخطابي: «هو الذي سلم من كل عيب وبرىء من كل آفة ونقص يلحق المخلوقين». ونقل أيضًا: «هو الذي سلم الخلق من ظلمه»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "41", url: "https://shamela.ws/book/95700/86" }
        ],
        where: {
            kind: "quran",
            ref: "59:23",
            text: "ٱلْمَلِكُ ٱلْقُدُّوسُ ٱلسَّلَـٰمُ ٱلْمُؤْمِنُ ٱلْمُهَيْمِنُ ٱلْعَزِيزُ ٱلْجَبَّارُ ٱلْمُتَكَبِّرُ",
            url: "https://quran.com/59/23",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 6,
        arabic: "ٱلۡمُؤۡمِنُ",
        arabicPronunciation: "الْمُؤْمِنُ",
        transliteration: "Al-Mu'min",
        meaning: {
            en: "The Giver of Security",
            fr: "Celui qui donne la sécurité",
            ar: "الذي آمن خلقه من ظلمه"
        },
        reflection: {
            en: "The word holds two senses, al-Khattabi explains. One is to confirm: Allah keeps His promise to His servants and doesn't disappoint what the believers hope of Him. The other is to make safe: His creation is safe from being wronged by Him.",
            fr: "Le mot a deux sens, explique al-Khattabi. L'un est de confirmer : Allah tient Sa promesse envers Ses serviteurs et ne déçoit pas ce que les croyants espèrent de Lui. L'autre est de mettre en sécurité : Ses créatures sont à l'abri de toute injustice de Sa part.",
            ar: "قال الخطابي: «أصل الإيمان في اللغة: التصديق، فالمؤمن: المصدق». ومما نقله في معناه: «هو الذي آمن خلقه من ظلمه»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "46", url: "https://shamela.ws/book/95700/91" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "45", url: "https://shamela.ws/book/95700/90" }
        ],
        where: {
            kind: "quran",
            ref: "59:23",
            text: "ٱلْمَلِكُ ٱلْقُدُّوسُ ٱلسَّلَـٰمُ ٱلْمُؤْمِنُ ٱلْمُهَيْمِنُ ٱلْعَزِيزُ ٱلْجَبَّارُ ٱلْمُتَكَبِّرُ",
            url: "https://quran.com/59/23",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 7,
        arabic: "ٱلۡمُهَيۡمِنُ",
        arabicPronunciation: "الْمُهَيْمِنُ",
        transliteration: "Al-Muhaymin",
        meaning: {
            en: "The Overseer",
            fr: "Celui qui veille sur tout",
            ar: "الشاهد على خلقه بما يكون منهم من قول أو فعل"
        },
        reflection: {
            en: "Al-Khattabi says al-Muhaymin is the One who witnesses everything His creation says and does. He also reports the meaning of watching over a thing and guarding it. Ibn Kathir gives the first meaning from Ibn 'Abbas.",
            fr: "Al-Khattabi dit qu'al-Muhaymin est Celui qui est témoin de tout ce que Ses créatures disent et font. Il rapporte aussi le sens de veiller sur une chose et de la garder. Ibn Kathir donne le premier sens d'après Ibn 'Abbas.",
            ar: "قال الخطابي: «الشاهد على خلقه بما يكون منهم من قول أو فعل». ونقل أيضًا: «المهيمن: الرقيب على الشيء، والحافظ له»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "46", url: "https://shamela.ws/book/95700/91" },
            { scholar: "Ibn Kathir", work: "Tafsir al-Qur'an al-'Azim", ref: "8/80", url: "https://shamela.ws/book/8473/4126" }
        ],
        where: {
            kind: "quran",
            ref: "59:23",
            text: "ٱلْمَلِكُ ٱلْقُدُّوسُ ٱلسَّلَـٰمُ ٱلْمُؤْمِنُ ٱلْمُهَيْمِنُ ٱلْعَزِيزُ ٱلْجَبَّارُ ٱلْمُتَكَبِّرُ",
            url: "https://quran.com/59/23",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 8,
        arabic: "ٱلۡعَزِيزُ",
        arabicPronunciation: "الْعَزِيزُ",
        transliteration: "Al-'Azîz",
        meaning: {
            en: "The Mighty, Never Overcome",
            fr: "Le Puissant, jamais vaincu",
            ar: "المنيع الذي لا يغلب"
        },
        reflection: {
            en: "Al-Khattabi says al-'Azîz is the One who can't be reached or overcome. In Arabic the word carries three senses, he adds: overcoming, strength, and being so precious that nothing is like Him or equal to Him.",
            fr: "Al-Khattabi dit qu'al-'Azîz est Celui qu'on ne peut ni atteindre ni vaincre. En arabe, le mot porte trois sens, ajoute-t-il : vaincre, la force, et une valeur telle que rien ne Lui ressemble ni ne L'égale.",
            ar: "قال الخطابي: «هو المنيع الذي لا يغلب». وذكر أن العز في كلام العرب يأتي بمعنى الغلبة، وبمعنى الشدة والقوة، وبمعنى نفاسة القدر."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "47", url: "https://shamela.ws/book/95700/92" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "48", url: "https://shamela.ws/book/95700/93" }
        ],
        where: {
            kind: "quran",
            ref: "59:23",
            text: "ٱلْمَلِكُ ٱلْقُدُّوسُ ٱلسَّلَـٰمُ ٱلْمُؤْمِنُ ٱلْمُهَيْمِنُ ٱلْعَزِيزُ ٱلْجَبَّارُ ٱلْمُتَكَبِّرُ",
            url: "https://quran.com/59/23",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 9,
        arabic: "ٱلۡجَبَّارُ",
        arabicPronunciation: "الْجَبَّارُ",
        transliteration: "Al-Jabbâr",
        meaning: {
            en: "The Compeller and Mender",
            fr: "Celui qui contraint et qui répare",
            ar: "جبر الخلق على ما أراد من أمره ونهيه"
        },
        reflection: {
            en: "As-Sa'di gives al-Jabbâr three meanings. He mends the weak and every heart that is broken for His sake, He subdues everything so that all of it submits to Him, and He is high above everything.",
            fr: "As-Sa'di donne trois sens à al-Jabbâr. Il répare le faible et tout cœur brisé pour Lui, Il domine toute chose si bien que tout se soumet à Lui, et Il est élevé au-dessus de tout.",
            ar: "قال الخطابي: «هو الذي جبر الخلق على ما أراد من أمره ونهيه». وجمع السعدي معانيه بقوله: «فصار الجبار متضمنا لمعنى الرؤوف القهار العلي»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "48", url: "https://shamela.ws/book/95700/93" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "177", url: "https://shamela.ws/book/10090/39" }
        ],
        where: {
            kind: "quran",
            ref: "59:23",
            text: "ٱلْمَلِكُ ٱلْقُدُّوسُ ٱلسَّلَـٰمُ ٱلْمُؤْمِنُ ٱلْمُهَيْمِنُ ٱلْعَزِيزُ ٱلْجَبَّارُ ٱلْمُتَكَبِّرُ",
            url: "https://quran.com/59/23",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 10,
        arabic: "ٱلۡمُتَكَبِّرُ",
        arabicPronunciation: "الْمُتَكَبِّرُ",
        transliteration: "Al-Mutakabbir",
        meaning: {
            en: "The Supreme",
            fr: "Le Suprême",
            ar: "المتعالي عن صفات الخلق"
        },
        reflection: {
            en: "Al-Khattabi says al-Mutakabbir is the One far above the attributes of creation, who breaks the tyrants when they contend with Him for greatness. Pride doesn't suit any created being, he adds. The mark of a servant is humility.",
            fr: "Al-Khattabi dit qu'al-Mutakabbir est Celui qui est bien au-dessus des attributs des créatures, et qui brise les tyrans quand ils Lui disputent la grandeur. L'orgueil ne convient à aucune créature, ajoute-t-il. La marque du serviteur est l'humilité.",
            ar: "قال الخطابي: «هو المتعالي عن صفات الخلق، ويقال: هو الذي يتكبر على عتاة خلقه إذا نازعوه العظمة، فيقصمهم»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "48", url: "https://shamela.ws/book/95700/93" }
        ],
        where: {
            kind: "quran",
            ref: "59:23",
            text: "ٱلْمَلِكُ ٱلْقُدُّوسُ ٱلسَّلَـٰمُ ٱلْمُؤْمِنُ ٱلْمُهَيْمِنُ ٱلْعَزِيزُ ٱلْجَبَّارُ ٱلْمُتَكَبِّرُ",
            url: "https://quran.com/59/23",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 11,
        arabic: "ٱلۡخَٰلِقُ",
        arabicPronunciation: "الْخَالِقُ",
        transliteration: "Al-Khâliq",
        meaning: {
            en: "The Creator",
            fr: "Le Créateur",
            ar: "المبدع للخلق، والمخترع له على غير مثال سبق"
        },
        reflection: {
            en: "Al-Khattabi says al-Khâliq is the One who makes creation without any model before it. Al-Ghazali explains that al-Khâliq, al-Bâri' and al-Musawwir don't mean the same thing: Allah is al-Khâliq because He determines what each thing will be.",
            fr: "Al-Khattabi dit qu'al-Khâliq est Celui qui fait la création sans aucun modèle avant elle. Al-Ghazali explique qu'al-Khâliq, al-Bâri' et al-Musawwir n'ont pas le même sens : Allah est al-Khâliq parce qu'Il détermine ce que sera chaque chose.",
            ar: "قال الخطابي: «هو المبدع للخلق، والمخترع له على غير مثال سبق». وقال الغزالي: «والله سبحانه وتعالى خالق من حيث أنه مقدر وبارئ من حيث أنه مخترع موجد ومصور من حيث أنه مرتب صور المخترعات أحسن ترتيب»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "49", url: "https://shamela.ws/book/95700/94" },
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "75", url: "https://shamela.ws/book/6465/52" }
        ],
        where: {
            kind: "quran",
            ref: "59:24",
            text: "هُوَ ٱللَّهُ ٱلْخَـٰلِقُ ٱلْبَارِئُ ٱلْمُصَوِّرُ",
            url: "https://quran.com/59/24",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 12,
        arabic: "ٱلۡبَارِئُ",
        arabicPronunciation: "الْبَارِئُ",
        transliteration: "Al-Bâri'",
        meaning: {
            en: "The One Who Brings into Being",
            fr: "Celui qui donne l'existence",
            ar: "الذي يبرز ما قدره إلى الوجود"
        },
        reflection: {
            en: "Ibn Kathir explains that to create is to determine a thing, and that the name al-Bâri' is about carrying it out and bringing it into existence. Not everyone who plans a thing is able to make it, he says. Only Allah is.",
            fr: "Ibn Kathir explique que créer, c'est déterminer une chose, et que le nom al-Bâri' concerne le fait de la réaliser et de l'amener à l'existence. Tous ceux qui prévoient une chose ne sont pas capables de la faire, dit-il. Seul Allah l'est.",
            ar: "قال ابن كثير: «الخلق: التقدير، والبراء: هو الفري، وهو التنفيذ وإبراز ما قدره وقرره إلى الوجود»."
        },
        sources: [
            { scholar: "Ibn Kathir", work: "Tafsir al-Qur'an al-'Azim", ref: "8/80", url: "https://shamela.ws/book/8473/4126" },
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "75", url: "https://shamela.ws/book/6465/52" }
        ],
        where: {
            kind: "quran",
            ref: "59:24",
            text: "هُوَ ٱللَّهُ ٱلْخَـٰلِقُ ٱلْبَارِئُ ٱلْمُصَوِّرُ",
            url: "https://quran.com/59/24",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 13,
        arabic: "ٱلۡمُصَوِّرُ",
        arabicPronunciation: "الْمُصَوِّرُ",
        transliteration: "Al-Musawwir",
        meaning: {
            en: "The Giver of Form",
            fr: "Celui qui donne la forme",
            ar: "الذي أنشأ خلقه على صور مختلفة"
        },
        reflection: {
            en: "Al-Khattabi says al-Musawwir is the One who made His creation in different forms, so that they know one another by them. Al-Ghazali says the name is about giving each created thing its form in the best order.",
            fr: "Al-Khattabi dit qu'al-Musawwir est Celui qui a fait Ses créatures dans des formes différentes, pour qu'elles se reconnaissent. Al-Ghazali dit que ce nom concerne le fait de donner à chaque chose créée sa forme, dans le meilleur ordre.",
            ar: "قال الخطابي: «هو الذي أنشأ خلقه على صور مختلفة ليتعارفوا بها»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "51", url: "https://shamela.ws/book/95700/96" },
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "75", url: "https://shamela.ws/book/6465/52" }
        ],
        where: {
            kind: "quran",
            ref: "59:24",
            text: "هُوَ ٱللَّهُ ٱلْخَـٰلِقُ ٱلْبَارِئُ ٱلْمُصَوِّرُ",
            url: "https://quran.com/59/24",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 14,
        arabic: "ٱلۡغَفَّٰرُ",
        arabicPronunciation: "الْغَفَّارُ",
        transliteration: "Al-Ghaffâr",
        meaning: {
            en: "The One Who Forgives Again and Again",
            fr: "Celui qui pardonne encore et encore",
            ar: "يغفر ذنوب عباده مرة بعد أخرى"
        },
        reflection: {
            en: "Al-Khattabi says al-Ghaffâr forgives His servants' sins time after time: whenever the servant repents again, the forgiveness comes again. The root means to cover, he explains, so Allah also covers their sins and doesn't expose them to His creation.",
            fr: "Al-Khattabi dit qu'al-Ghaffâr pardonne les péchés de Ses serviteurs à maintes reprises : chaque fois que le serviteur se repent de nouveau, le pardon revient. La racine veut dire couvrir, explique-t-il : Allah couvre donc aussi leurs péchés et ne les expose pas devant Ses créatures.",
            ar: "قال الخطابي: «يغفر ذنوب عباده مرة بعد أخرى. كلما تكررت التوبة في الذنب من العبد تكررت المغفرة»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "52", url: "https://shamela.ws/book/95700/97" }
        ],
        where: {
            kind: "quran",
            ref: "38:66",
            text: "ٱلْعَزِيزُ ٱلْغَفَّـٰرُ",
            url: "https://quran.com/38/66",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 15,
        arabic: "ٱلۡقَهَّارُ",
        arabicPronunciation: "الْقَهَّارُ",
        transliteration: "Al-Qahhâr",
        meaning: {
            en: "The Subduer",
            fr: "Le Dominateur suprême",
            ar: "قهر الخلق كلهم بالموت"
        },
        reflection: {
            en: "Al-Khattabi says al-Qahhâr subdued the worst tyrants with punishment, and all of creation with death. As-Sa'di adds that nothing happens and nothing stays still except by His leave.",
            fr: "Al-Khattabi dit qu'al-Qahhâr a dominé les pires tyrans par le châtiment, et toute la création par la mort. As-Sa'di ajoute que rien n'arrive et que rien ne reste immobile sans Sa permission.",
            ar: "قال الخطابي: «هو الذي قهر الجبابرة من عتاة خلقه بالعقوبة وقهر الخلق كلهم بالموت»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "53", url: "https://shamela.ws/book/95700/98" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "223", url: "https://shamela.ws/book/10090/96" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "224", url: "https://shamela.ws/book/10090/97" }
        ],
        where: {
            kind: "quran",
            ref: "39:4",
            text: "هُوَ ٱللَّهُ ٱلْوَٰحِدُ ٱلْقَهَّارُ",
            url: "https://quran.com/39/4",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 16,
        arabic: "ٱلۡوَهَّابُ",
        arabicPronunciation: "الْوَهَّابُ",
        transliteration: "Al-Wahhâb",
        meaning: {
            en: "The Bestower",
            fr: "Le Grand Donateur",
            ar: "يجود بالعطاء عن ظهر يد من غير استثابة"
        },
        reflection: {
            en: "Al-Khattabi says al-Wahhâb is the One who gives freely and asks for nothing back. People can give money, he says, but they can't give health to the sick, a child to the childless or guidance to someone lost. Allah can give all of that.",
            fr: "Al-Khattabi dit qu'al-Wahhâb est Celui qui donne largement sans rien demander en retour. Les gens peuvent donner de l'argent, dit-il, mais ils ne peuvent donner ni la santé au malade, ni un enfant à qui n'en a pas, ni la guidée à l'égaré. Allah peut donner tout cela.",
            ar: "قال الخطابي: «هو الذي يجود بالعطاء عن ظهر يد من غير استثابة»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "53", url: "https://shamela.ws/book/95700/98" }
        ],
        where: {
            kind: "quran",
            ref: "3:8",
            text: "إِنَّكَ أَنتَ ٱلْوَهَّابُ",
            url: "https://quran.com/3/8",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 17,
        arabic: "ٱلرَّزَّاقُ",
        arabicPronunciation: "الرَّزَّاقُ",
        transliteration: "Ar-Razzâq",
        meaning: {
            en: "The Provider",
            fr: "Le Pourvoyeur",
            ar: "المتكفل بالرزق"
        },
        reflection: {
            en: "Al-Khattabi says ar-Razzâq has taken provision upon Himself and gives every soul the food that keeps it alive. He doesn't keep it for believers or for those close to Him. He brings it to the weak person who has no means, just as He brings it to the strong.",
            fr: "Al-Khattabi dit qu'ar-Razzâq a pris sur Lui la subsistance et donne à chaque âme la nourriture qui la maintient en vie. Il ne la réserve ni aux croyants ni à Ses proches. Il l'apporte au faible qui n'a aucun moyen, comme Il l'apporte au fort.",
            ar: "قال الخطابي: «هو المتكفل بالرزق، والقائم على كل نفس بما يقيمها من قوتها، وسع الخلق كلهم رزقه ورحمته، فلم يختص بذلك مؤمنا دون كافر، ولا وليا دون عدو»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "54", url: "https://shamela.ws/book/95700/99" }
        ],
        where: {
            kind: "quran",
            ref: "51:58",
            text: "إِنَّ ٱللَّهَ هُوَ ٱلرَّزَّاقُ ذُو ٱلْقُوَّةِ ٱلْمَتِينُ",
            url: "https://quran.com/51/58",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 18,
        arabic: "ٱلۡفَتَّاحُ",
        arabicPronunciation: "الْفَتَّاحُ",
        transliteration: "Al-Fattâh",
        meaning: {
            en: "The Opener and Judge",
            fr: "Celui qui ouvre et qui juge",
            ar: "الحاكم بين عباده"
        },
        reflection: {
            en: "Al-Khattabi says al-Fattâh is the One who judges between His servants, and also the One who opens the doors of provision and mercy for them and opens their hearts to see the truth. Az-Zajjaj explains the link: a judge opens what is locked between two people in dispute.",
            fr: "Al-Khattabi dit qu'al-Fattâh est Celui qui juge entre Ses serviteurs, et aussi Celui qui leur ouvre les portes de la subsistance et de la miséricorde et ouvre leurs cœurs pour qu'ils voient la vérité. Az-Zajjaj explique le lien : un juge ouvre ce qui est fermé entre deux adversaires.",
            ar: "قال الخطابي: «هو الحاكم بين عباده». وقال: «الذي يفتح أبواب الرزق والرحمة لعباده»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "56", url: "https://shamela.ws/book/95700/101" },
            { scholar: "Az-Zajjaj", work: "Tafsir Asma' Allah al-Husna", ref: "39", url: "https://shamela.ws/book/6468/19" }
        ],
        where: {
            kind: "quran",
            ref: "34:26",
            text: "وَهُوَ ٱلْفَتَّاحُ ٱلْعَلِيمُ",
            url: "https://quran.com/34/26",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 19,
        arabic: "ٱلۡعَلِيمُ",
        arabicPronunciation: "الْعَلِيمُ",
        transliteration: "Al-'Alîm",
        meaning: {
            en: "The All-Knowing",
            fr: "L'Omniscient",
            ar: "العالم بالسرائر والخفيات التي لا يدركها علم الخلق"
        },
        reflection: {
            en: "Al-Khattabi says al-'Alîm knows the secrets and hidden things that no creature's knowledge reaches. People know one kind of thing and not another, and they forget what they knew. Allah's knowledge is complete and takes in everything.",
            fr: "Al-Khattabi dit qu'al-'Alîm connaît les secrets et les choses cachées qu'aucune créature ne peut savoir. Les gens savent une sorte de choses et pas une autre, et ils oublient ce qu'ils savaient. La science d'Allah est parfaite et embrasse tout.",
            ar: "قال الخطابي: «هو العالم بالسرائر والخفيات التي لا يدركها علم الخلق»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "57", url: "https://shamela.ws/book/95700/102" }
        ],
        where: {
            kind: "quran",
            ref: "2:32",
            text: "إِنَّكَ أَنتَ ٱلْعَلِيمُ ٱلْحَكِيمُ",
            url: "https://quran.com/2/32",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 20,
        arabic: "ٱلۡقَابِضُ",
        arabicPronunciation: "الْقَابِضُ",
        transliteration: "Al-Qâbid",
        meaning: {
            en: "The One Who Restricts Provision",
            fr: "Celui qui restreint la subsistance",
            ar: "يطوي بره ومعروفه عمن يريد"
        },
        reflection: {
            en: "Al-Khattabi says it's best to say al-Qâbid and al-Bâsit together, because the two show both His power and His wisdom. He narrows provision by His wisdom, for the servant's good, and when He lessens it that isn't from lack or miserliness.",
            fr: "Al-Khattabi dit qu'il vaut mieux dire al-Qâbid et al-Bâsit ensemble, car les deux montrent à la fois Sa puissance et Sa sagesse. Il restreint la subsistance par sagesse, pour le bien du serviteur, et quand Il la diminue, ce n'est ni par manque ni par avarice.",
            ar: "قال الخطابي: «فالقابض الباسط هو الذي يوسع الرزق ويقتره، ويبسطه بجوده ورحمته، ويقبضه بحكمته على النظر لعبده»."
        },
        sources: [
            { scholar: "Al-Halimi", work: "al-Asma' was-Sifat of al-Bayhaqi", ref: "1/168", url: "https://shamela.ws/book/9270/122" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "58", url: "https://shamela.ws/book/95700/103" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "57", url: "https://shamela.ws/book/95700/102" }
        ],
        where: {
            kind: "hadith",
            ref: "Sunan Abi Dawud 3451",
            text: "إِنَّ اللَّهَ هُوَ الْمُسَعِّرُ الْقَابِضُ الْبَاسِطُ الرَّازِقُ",
            url: "https://sunnah.com/abudawud:3451",
            grade: "sahih (al-Albani)",
            near: {
                ref: "2:245",
                text: "وَٱللَّهُ يَقْبِضُ وَيَبْصُۜطُ",
                url: "https://quran.com/2/245"
            },
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        },
        pairedWith: {
            number: 21,
            alone: false,
            sources: [
                { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "57", url: "https://shamela.ws/book/95700/102" },
                { scholar: "Az-Zajjaj", work: "Tafsir Asma' Allah al-Husna", ref: "40", url: "https://shamela.ws/book/6468/20" },
                { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "171", url: "https://shamela.ws/book/10090/30" },
                { scholar: "Al-Halimi", work: "al-Asma' was-Sifat of al-Bayhaqi", ref: "1/168", url: "https://shamela.ws/book/9270/122" }
            ]
        }
    },
    {
        number: 21,
        arabic: "ٱلۡبَاسِطُ",
        arabicPronunciation: "الْبَاسِطُ",
        transliteration: "Al-Bâsit",
        meaning: {
            en: "The One Who Extends Provision",
            fr: "Celui qui étend la subsistance",
            ar: "الناشر فضله على عباده"
        },
        reflection: {
            en: "Al-Khattabi says He widens provision out of His generosity and mercy, and that when He gives more it isn't waste. Az-Zajjaj says the right manner with al-Qâbid and al-Bâsit is to mention them together, because His power is complete when both are said.",
            fr: "Al-Khattabi dit qu'Il élargit la subsistance par générosité et par miséricorde, et que lorsqu'Il donne davantage, ce n'est pas du gaspillage. Az-Zajjaj dit que la bonne manière avec al-Qâbid et al-Bâsit est de les mentionner ensemble, car Sa puissance apparaît entière quand on dit les deux.",
            ar: "قال الزجاج: «الأدب في هذين الاسمين أن يذكرا معا لأن تمام القدرة بذكرهما معا»."
        },
        sources: [
            { scholar: "Al-Halimi", work: "al-Asma' was-Sifat of al-Bayhaqi", ref: "1/168", url: "https://shamela.ws/book/9270/122" },
            { scholar: "Az-Zajjaj", work: "Tafsir Asma' Allah al-Husna", ref: "40", url: "https://shamela.ws/book/6468/20" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "58", url: "https://shamela.ws/book/95700/103" }
        ],
        where: {
            kind: "hadith",
            ref: "Sunan Abi Dawud 3451",
            text: "إِنَّ اللَّهَ هُوَ الْمُسَعِّرُ الْقَابِضُ الْبَاسِطُ الرَّازِقُ",
            url: "https://sunnah.com/abudawud:3451",
            grade: "sahih (al-Albani)",
            near: {
                ref: "2:245",
                text: "وَٱللَّهُ يَقْبِضُ وَيَبْصُۜطُ",
                url: "https://quran.com/2/245"
            },
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        },
        pairedWith: {
            number: 20,
            alone: false,
            sources: [
                { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "57", url: "https://shamela.ws/book/95700/102" },
                { scholar: "Az-Zajjaj", work: "Tafsir Asma' Allah al-Husna", ref: "40", url: "https://shamela.ws/book/6468/20" },
                { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "171", url: "https://shamela.ws/book/10090/30" },
                { scholar: "Al-Halimi", work: "al-Asma' was-Sifat of al-Bayhaqi", ref: "1/168", url: "https://shamela.ws/book/9270/122" }
            ]
        }
    },
    {
        number: 22,
        arabic: "ٱلۡخَافِضُ",
        arabicPronunciation: "الْخَافِضُ",
        transliteration: "Al-Khâfid",
        meaning: {
            en: "The One Who Brings Low",
            fr: "Celui qui abaisse",
            ar: "يخفض الجبارين ويذل الفراعنة المتكبرين"
        },
        reflection: {
            en: "Al-Khattabi says al-Khâfid brings down tyrants and humbles the arrogant who act like Pharaoh. No one is low except the one He has lowered. He says it's best to join this name to ar-Râfi' when you mention it.",
            fr: "Al-Khattabi dit qu'al-Khâfid abaisse les tyrans et humilie les orgueilleux qui agissent comme Pharaon. Personne n'est abaissé, sauf celui qu'Il a abaissé. Il dit qu'il vaut mieux joindre ce nom à ar-Râfi' quand on le mentionne.",
            ar: "قال الخطابي: «فالخافض: هو الذي يخفض الجبارين ويذل الفراعنة المتكبرين»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "58", url: "https://shamela.ws/book/95700/103" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "Sahih Muslim 179a",
                text: "يَخْفِضُ الْقِسْطَ وَيَرْفَعُهُ",
                url: "https://sunnah.com/muslim:179a"
            },
            note: {
                en: "The action is in an authentic hadith, which says that Allah lowers the scale and raises it (Sahih Muslim 179a).",
                fr: "L'action se trouve dans un hadith authentique, qui dit qu'Allah abaisse la balance et l'élève (Sahih Muslim 179a).",
                ar: "وورد الفعل في حديث صحيح: يخفض القسط ويرفعه (صحيح مسلم 179)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        },
        pairedWith: {
            number: 23,
            alone: false,
            sources: [
                { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "58", url: "https://shamela.ws/book/95700/103" },
                { scholar: "Al-Halimi", work: "al-Asma' was-Sifat of al-Bayhaqi", ref: "1/191", url: "https://shamela.ws/book/9270/140" },
                { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "171", url: "https://shamela.ws/book/10090/30" }
            ]
        }
    },
    {
        number: 23,
        arabic: "ٱلرَّافِعُ",
        arabicPronunciation: "الرَّافِعُ",
        transliteration: "Ar-Râfi'",
        meaning: {
            en: "The One Who Raises",
            fr: "Celui qui élève",
            ar: "رفع أولياءه بالطاعة فيعلي مراتبهم"
        },
        reflection: {
            en: "Al-Khattabi says ar-Râfi' raises those close to Him through their obedience. He lifts their rank, helps them against their enemies and gives them the good end. No one is high except the one He has raised.",
            fr: "Al-Khattabi dit qu'ar-Râfi' élève Ses proches par leur obéissance. Il élève leur rang, les aide contre leurs ennemis et leur donne la bonne fin. Personne n'est élevé, sauf celui qu'Il a élevé.",
            ar: "قال الخطابي: «والرافع: هو الذي رفع أولياءه بالطاعة فيعلي مراتبهم، وينصرهم على أعدائه ويجعل العاقبة لهم»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "58", url: "https://shamela.ws/book/95700/103" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "58:11",
                text: "يَرْفَعِ ٱللَّهُ ٱلَّذِينَ ءَامَنُوا۟ مِنكُمْ وَٱلَّذِينَ أُوتُوا۟ ٱلْعِلْمَ دَرَجَـٰتٍ",
                url: "https://quran.com/58/11"
            },
            note: {
                en: "The Qur'an says it of Allah with a verb (58:11).",
                fr: "Le Coran le dit d'Allah avec un verbe (58:11).",
                ar: "وورد في القرآن فعلًا (المجادلة: 11)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        },
        pairedWith: {
            number: 22,
            alone: false,
            sources: [
                { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "58", url: "https://shamela.ws/book/95700/103" },
                { scholar: "Al-Halimi", work: "al-Asma' was-Sifat of al-Bayhaqi", ref: "1/191", url: "https://shamela.ws/book/9270/140" },
                { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "171", url: "https://shamela.ws/book/10090/30" }
            ]
        }
    },
    {
        number: 24,
        arabic: "ٱلۡمُعِزُّ",
        arabicPronunciation: "الْمُعِزُّ",
        transliteration: "Al-Mu'izz",
        meaning: {
            en: "The One Who Gives Honour",
            fr: "Celui qui honore",
            ar: "يعز من يشاء"
        },
        reflection: {
            en: "As-Sa'di says Allah gives honour to those who obey Him, and that this is the real honour: whoever obeys Allah is strong, even if he is poor and has no one to help him.",
            fr: "As-Sa'di dit qu'Allah honore ceux qui Lui obéissent, et que c'est là le véritable honneur : celui qui obéit à Allah est fort, même s'il est pauvre et n'a personne pour l'aider.",
            ar: "قال الخطابي: «يعز من يشاء ويذل من يشاء، لا مذل لمن أعز، ولا معز لمن أذله»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "58", url: "https://shamela.ws/book/95700/103" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "171", url: "https://shamela.ws/book/10090/30" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "3:26",
                text: "وَتُعِزُّ مَن تَشَآءُ وَتُذِلُّ مَن تَشَآءُ",
                url: "https://quran.com/3/26"
            },
            note: {
                en: "The Qur'an says it of Allah with a verb (3:26).",
                fr: "Le Coran le dit d'Allah avec un verbe (3:26).",
                ar: "وورد في القرآن فعلًا (آل عمران: 26)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        },
        pairedWith: {
            number: 25,
            alone: false,
            sources: [
                { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", ref: "1/295", url: "https://shamela.ws/book/145410/393" },
                { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "58", url: "https://shamela.ws/book/95700/103" },
                { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "171", url: "https://shamela.ws/book/10090/30" }
            ]
        }
    },
    {
        number: 25,
        arabic: "ٱلۡمُذِلُّ",
        arabicPronunciation: "الْمُذِلُّ",
        transliteration: "Al-Mudhill",
        meaning: {
            en: "The One Who Humbles",
            fr: "Celui qui humilie",
            ar: "يذل من يشاء"
        },
        reflection: {
            en: "As-Sa'di says Allah humbles those who disobey Him and His enemies, in this world and the next. A sinner can look powerful from the outside, he says, while his heart is full of humiliation that he doesn't feel.",
            fr: "As-Sa'di dit qu'Allah humilie ceux qui Lui désobéissent et Ses ennemis, ici-bas et dans l'au-delà. Un pécheur peut paraître puissant de l'extérieur, dit-il, alors que son cœur est plein d'une humiliation qu'il ne sent pas.",
            ar: "قال الخطابي: «لا مذل لمن أعز، ولا معز لمن أذله». وذكر السعدي أن الله يذل أهل معصيته وأعداءه في الدنيا والآخرة."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "58", url: "https://shamela.ws/book/95700/103" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "171", url: "https://shamela.ws/book/10090/30" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "3:26",
                text: "وَتُعِزُّ مَن تَشَآءُ وَتُذِلُّ مَن تَشَآءُ",
                url: "https://quran.com/3/26"
            },
            note: {
                en: "The Qur'an says it of Allah with a verb (3:26).",
                fr: "Le Coran le dit d'Allah avec un verbe (3:26).",
                ar: "وورد في القرآن فعلًا (آل عمران: 26)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        },
        pairedWith: {
            number: 24,
            alone: false,
            sources: [
                { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", ref: "1/295", url: "https://shamela.ws/book/145410/393" },
                { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "58", url: "https://shamela.ws/book/95700/103" },
                { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "171", url: "https://shamela.ws/book/10090/30" },
                { scholar: "Al-Halimi", work: "al-Asma' was-Sifat of al-Bayhaqi", ref: "1/211", url: "https://shamela.ws/book/9270/157" }
            ]
        }
    },
    {
        number: 26,
        arabic: "ٱلسَّمِيعُ",
        arabicPronunciation: "السَّمِيعُ",
        transliteration: "As-Samî'",
        meaning: {
            en: "The All-Hearing",
            fr: "Celui qui entend tout",
            ar: "يسمع السر والنجوى. سواء عنده الجهر، والخفوت"
        },
        reflection: {
            en: "Al-Khattabi says as-Samî' hears the secret and the whisper, and loud and quiet are the same to Him. Hearing can also mean answering, he adds, as when the person praying says that Allah hears the one who praises Him.",
            fr: "Al-Khattabi dit qu'as-Samî' entend le secret et le chuchotement, et que la voix haute et la voix basse sont pareilles pour Lui. Entendre peut aussi vouloir dire répondre, ajoute-t-il, comme lorsque celui qui prie dit qu'Allah entend celui qui Le loue.",
            ar: "قال الخطابي: «وهو الذي يسمع السر والنجوى. سواء عنده الجهر، والخفوت، والنطق، والسكوت، وقد يكون السماع بمعنى القبول والإجابة»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "59", url: "https://shamela.ws/book/95700/104" }
        ],
        where: {
            kind: "quran",
            ref: "42:11",
            text: "وَهُوَ ٱلسَّمِيعُ ٱلْبَصِيرُ",
            url: "https://quran.com/42/11",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 27,
        arabic: "ٱلۡبَصِيرُ",
        arabicPronunciation: "الْبَصِيرُ",
        transliteration: "Al-Basîr",
        meaning: {
            en: "The All-Seeing",
            fr: "Celui qui voit tout",
            ar: "الذي أحاط بصره بجميع المبصرات"
        },
        reflection: {
            en: "As-Sa'di says al-Basîr's sight takes in everything there is to see in the earth and the heavens, down to a black ant crawling on solid rock in a dark night. Al-Khattabi adds a second sense: He knows what is hidden in things.",
            fr: "As-Sa'di dit que la vue d'al-Basîr embrasse tout ce qui se voit sur la terre et dans les cieux, jusqu'à la fourmi noire qui marche sur un rocher dans une nuit obscure. Al-Khattabi ajoute un second sens : Il connaît ce qui est caché dans les choses.",
            ar: "قال السعدي: «البصير الذي أحاط بصره بجميع المبصرات في أقطار الأرض والسماوات». ونقل الخطابي معنى آخر: «البصير: العالم بخفيات الأمور»."
        },
        sources: [
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "174", url: "https://shamela.ws/book/10090/35" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "61", url: "https://shamela.ws/book/95700/106" }
        ],
        where: {
            kind: "quran",
            ref: "42:11",
            text: "وَهُوَ ٱلسَّمِيعُ ٱلْبَصِيرُ",
            url: "https://quran.com/42/11",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 28,
        arabic: "ٱلۡحَكَمُ",
        arabicPronunciation: "الْحَكَمُ",
        transliteration: "Al-Hakam",
        meaning: {
            en: "The Judge",
            fr: "Le Juge",
            ar: "الذي سلم له الحكم، ورد إليه فيه الأمر"
        },
        reflection: {
            en: "Al-Khattabi says al-Hakam is the One to whom judgment is left and to whom every matter is returned. As-Sa'di adds that He judges between His servants in this world and the next with justice, and doesn't wrong anyone by the weight of a speck.",
            fr: "Al-Khattabi dit qu'al-Hakam est Celui à qui le jugement est remis et à qui toute affaire est ramenée. As-Sa'di ajoute qu'Il juge entre Ses serviteurs ici-bas et dans l'au-delà avec justice, et ne lèse personne, pas même du poids d'un grain de poussière.",
            ar: "قال الخطابي: «هو الذي سلم له الحكم، ورد إليه فيه الأمر»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "61", url: "https://shamela.ws/book/95700/106" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "185", url: "https://shamela.ws/book/10090/49" }
        ],
        where: {
            kind: "hadith",
            ref: "Sunan Abi Dawud 4955",
            text: "إِنَّ اللَّهَ هُوَ الْحَكَمُ وَإِلَيْهِ الْحُكْمُ",
            url: "https://sunnah.com/abudawud:4955",
            grade: "sahih (al-Albani)",
            near: {
                ref: "6:114",
                text: "أَفَغَيْرَ ٱللَّهِ أَبْتَغِى حَكَمًا",
                url: "https://quran.com/6/114"
            },
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        }
    },
    {
        number: 29,
        arabic: "ٱلۡعَدۡلُ",
        arabicPronunciation: "الْعَدْلُ",
        transliteration: "Al-'Adl",
        meaning: {
            en: "The Just",
            fr: "Le Juste",
            ar: "الذي لا يميل به الهوى فيجور في الحكم"
        },
        reflection: {
            en: "Al-Khattabi says al-'Adl is the One whom no desire sways, so His judgment is never unjust. The word itself means justice, he explains, and here it stands for the One who has it.",
            fr: "Al-Khattabi dit qu'al-'Adl est Celui qu'aucune passion ne fait pencher, si bien que Son jugement n'est jamais injuste. Le mot lui-même veut dire justice, explique-t-il, et il désigne ici Celui qui la possède.",
            ar: "قال الخطابي: «هو الذي لا يميل به الهوى فيجور في الحكم»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "62", url: "https://shamela.ws/book/95700/107" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "6:115",
                text: "وَتَمَّتْ كَلِمَتُ رَبِّكَ صِدْقًا وَعَدْلًا",
                url: "https://quran.com/6/115"
            },
            note: {
                en: "The nearest verse speaks of the justice of His words (6:115).",
                fr: "Le verset le plus proche parle de la justice de Ses paroles (6:115).",
                ar: "وأقرب الآيات إليه في وصف كلماته بالعدل (الأنعام: 115)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        }
    },
    {
        number: 30,
        arabic: "ٱللَّطِيفُ",
        arabicPronunciation: "اللَّطِيفُ",
        transliteration: "Al-Latîf",
        meaning: {
            en: "The Subtle and Kind",
            fr: "Le Subtil et Bienveillant",
            ar: "البر بعباده، الذي يلطف لهم من حيث لا يعلمون"
        },
        reflection: {
            en: "Al-Khattabi says al-Latîf is good to His servants. He is gentle with them in ways they don't know about, and arranges what is good for them from where they don't expect it. As-Sa'di adds that His knowledge is so fine that it reaches everything hidden.",
            fr: "Al-Khattabi dit qu'al-Latîf est bon envers Ses serviteurs. Il est doux avec eux d'une manière qu'ils ignorent, et Il prépare ce qui est bon pour eux par des voies qu'ils n'attendent pas. As-Sa'di ajoute que Sa science est si fine qu'elle atteint tout ce qui est caché.",
            ar: "قال الخطابي: «هو البر بعباده، الذي يلطف لهم من حيث لا يعلمون ويسبب لهم مصالحهم من حيث لا يحتسبون»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "62", url: "https://shamela.ws/book/95700/107" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "225", url: "https://shamela.ws/book/10090/99" }
        ],
        where: {
            kind: "quran",
            ref: "6:103",
            text: "وَهُوَ ٱللَّطِيفُ ٱلْخَبِيرُ",
            url: "https://quran.com/6/103",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 31,
        arabic: "ٱلۡخَبِيرُ",
        arabicPronunciation: "الْخَبِيرُ",
        transliteration: "Al-Khabîr",
        meaning: {
            en: "The All-Aware",
            fr: "Le Parfaitement Informé",
            ar: "العالم بكنه الشىء. المطلع على حقيقته"
        },
        reflection: {
            en: "Al-Khattabi says al-Khabîr knows the inmost nature of a thing and what it really is. Al-Ghazali sets it next to al-'Alîm: when knowledge is about hidden, inner things, it's called khibra.",
            fr: "Al-Khattabi dit qu'al-Khabîr connaît le fond d'une chose et ce qu'elle est vraiment. Al-Ghazali le compare à al-'Alîm : quand la connaissance porte sur les choses intérieures et cachées, on l'appelle khibra.",
            ar: "قال الخطابي: «هو العالم بكنه الشىء. المطلع على حقيقته». وقال الغزالي: «العلم إذا أضيف إلى الخفايا الباطنة سمي خبرة ويسمى صاحبها خبيرا»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "63", url: "https://shamela.ws/book/95700/108" },
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "103", url: "https://shamela.ws/book/6465/80" }
        ],
        where: {
            kind: "quran",
            ref: "6:103",
            text: "وَهُوَ ٱللَّطِيفُ ٱلْخَبِيرُ",
            url: "https://quran.com/6/103",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 32,
        arabic: "ٱلۡحَلِيمُ",
        arabicPronunciation: "الْحَلِيمُ",
        transliteration: "Al-Halîm",
        meaning: {
            en: "The Forbearing",
            fr: "Le Longanime",
            ar: "ذو الصفح، والأناة، الذي لا يستفزه غضب"
        },
        reflection: {
            en: "Al-Khattabi says al-Halîm pardons and doesn't rush. No anger stirs Him, and nobody's ignorance or disobedience makes Him hurry. To pardon because you're weak isn't forbearance, he says. Forbearance is to pardon when you have the power to punish.",
            fr: "Al-Khattabi dit qu'al-Halîm pardonne et ne se presse pas. Aucune colère ne L'agite, et ni l'ignorance ni la désobéissance de personne ne Le poussent à la hâte. Pardonner par faiblesse n'est pas de la longanimité, dit-il. La longanimité, c'est pardonner quand on a le pouvoir de punir.",
            ar: "قال الخطابي: «هو ذو الصفح، والأناة، الذي لا يستفزه غضب ولا يستخفه جهل جاهل، ولا عصيان عاص». وقال: «إنما الحليم هو الصفوح مع القدرة»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "63", url: "https://shamela.ws/book/95700/108" }
        ],
        where: {
            kind: "quran",
            ref: "2:225",
            text: "وَٱللَّهُ غَفُورٌ حَلِيمٌ",
            url: "https://quran.com/2/225",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 33,
        arabic: "ٱلۡعَظِيمُ",
        arabicPronunciation: "الْعَظِيمُ",
        transliteration: "Al-'Azîm",
        meaning: {
            en: "The Magnificent",
            fr: "Le Magnifique",
            ar: "ذو العظمة والجلال"
        },
        reflection: {
            en: "Al-Khattabi says al-'Azîm is the One of greatness and majesty, great in rank and worth. As-Sa'di adds that no creature can praise Him as He deserves, and that nobody is to be glorified the way Allah is glorified.",
            fr: "Al-Khattabi dit qu'al-'Azîm est Celui de la grandeur et de la majesté, grand par le rang et la valeur. As-Sa'di ajoute qu'aucune créature ne peut Le louer comme Il le mérite, et que personne ne doit être glorifié comme Allah est glorifié.",
            ar: "قال الخطابي: «هو ذو العظمة والجلال، ومعنى العظم في هذا منصرف إلى عظم الشأن، وجلالة القدر»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "64", url: "https://shamela.ws/book/95700/109" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "216", url: "https://shamela.ws/book/10090/88" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "217", url: "https://shamela.ws/book/10090/89" }
        ],
        where: {
            kind: "quran",
            ref: "2:255",
            text: "وَهُوَ ٱلْعَلِىُّ ٱلْعَظِيمُ",
            url: "https://quran.com/2/255",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 34,
        arabic: "ٱلۡغَفُورُ",
        arabicPronunciation: "الْغَفُورُ",
        transliteration: "Al-Ghafûr",
        meaning: {
            en: "The Most Forgiving",
            fr: "Le Tout Pardonnant",
            ar: "الذي تكثر منه المغفرة"
        },
        reflection: {
            en: "Al-Khattabi says al-Ghafûr is the One from whom forgiveness comes in abundance. He suggests that al-Ghaffâr covers His servants' sins in this world, while al-Ghafûr forgives them in the Hereafter. Al-Ghazali says al-Ghaffâr points to forgiving over and over, and al-Ghafûr to forgiving completely.",
            fr: "Al-Khattabi dit qu'al-Ghafûr est Celui dont le pardon vient en abondance. Il propose qu'al-Ghaffâr couvre les péchés de Ses serviteurs ici-bas, et qu'al-Ghafûr les pardonne dans l'au-delà. Al-Ghazali dit qu'al-Ghaffâr indique un pardon qui se répète, et al-Ghafûr un pardon complet.",
            ar: "قال الخطابي: «هو الذي تكثر منه المغفرة». وقال الغزالي: «فهو غفور بمعنى أنه تام المغفرة والغفران كاملها»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "65", url: "https://shamela.ws/book/95700/110" },
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "105", url: "https://shamela.ws/book/6465/82" }
        ],
        where: {
            kind: "quran",
            ref: "39:53",
            text: "إِنَّهُۥ هُوَ ٱلْغَفُورُ ٱلرَّحِيمُ",
            url: "https://quran.com/39/53",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 35,
        arabic: "ٱلشَّكُورُ",
        arabicPronunciation: "الشَّكُورُ",
        transliteration: "Ash-Shakûr",
        meaning: {
            en: "The Most Appreciative",
            fr: "Le Très Reconnaissant",
            ar: "يشكر اليسير من الطاعة فيثيب عليه الكثير من الثواب"
        },
        reflection: {
            en: "Al-Khattabi says ash-Shakûr accepts a little obedience and gives a great reward for it. He gives great blessings and is pleased with a little thanks. This way, he says, nobody thinks a small good deed is too small and leaves it.",
            fr: "Al-Khattabi dit qu'ash-Shakûr accepte une petite obéissance et donne pour elle une grande récompense. Il accorde de grands bienfaits et Se contente d'un peu de reconnaissance. Ainsi, dit-il, personne ne trouve une bonne action trop petite pour la faire.",
            ar: "قال الخطابي: «هو الذي يشكر اليسير من الطاعة فيثيب عليه الكثير من الثواب، ويعطي الجزيل من النعمة، فيرضى باليسير من الشكر»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "65", url: "https://shamela.ws/book/95700/110" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "66", url: "https://shamela.ws/book/95700/111" }
        ],
        where: {
            kind: "quran",
            ref: "35:30",
            text: "إِنَّهُۥ غَفُورٌ شَكُورٌ",
            url: "https://quran.com/35/30",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 36,
        arabic: "ٱلۡعَلِيُّ",
        arabicPronunciation: "الْعَلِيُّ",
        transliteration: "Al-'Aliyy",
        meaning: {
            en: "The Most High",
            fr: "Le Très-Haut",
            ar: "جميع معاني العلو ثابتة لله من كل وجه"
        },
        reflection: {
            en: "As-Sa'di says every meaning of highness belongs to Allah. He is high Himself, above His Throne and above all His creation. He is high in worth, so no creature's attribute is like His. And He is high in power, so nothing can stop what He wills.",
            fr: "As-Sa'di dit que tous les sens de l'élévation appartiennent à Allah. Il est élevé en Lui-même, au-dessus de Son Trône et de toute Sa création. Il est élevé en valeur, si bien qu'aucun attribut d'une créature ne ressemble aux Siens. Et Il est élevé en puissance, si bien que rien n'arrête ce qu'Il veut.",
            ar: "قال السعدي: «جميع معاني العلو ثابتة لله من كل وجه»، وذكر علو الذات وعلو القدر وعلو القهر."
        },
        sources: [
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "168", url: "https://shamela.ws/book/10090/24" }
        ],
        where: {
            kind: "quran",
            ref: "2:255",
            text: "وَهُوَ ٱلْعَلِىُّ ٱلْعَظِيمُ",
            url: "https://quran.com/2/255",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 37,
        arabic: "ٱلۡكَبِيرُ",
        arabicPronunciation: "الْكَبِيرُ",
        transliteration: "Al-Kabîr",
        meaning: {
            en: "The Most Great",
            fr: "Le Très Grand",
            ar: "الموصوف بالجلال، وكبر الشأن، فصغر دون جلاله كل كبير"
        },
        reflection: {
            en: "Al-Khattabi says al-Kabîr is the One of majesty and greatness, so everything great is small next to Him. He suggests that the words Allâhu akbar at the start of the prayer remind you that Allah is greater than anything else on your mind.",
            fr: "Al-Khattabi dit qu'al-Kabîr est Celui de la majesté et de la grandeur, et que tout ce qui est grand est petit devant Lui. Il propose que les mots Allâhu akbar au début de la prière te rappellent qu'Allah est plus grand que tout ce qui t'occupe l'esprit.",
            ar: "قال الخطابي: «هو الموصوف بالجلال، وكبر الشأن، فصغر دون جلاله كل كبير»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "66", url: "https://shamela.ws/book/95700/111" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "67", url: "https://shamela.ws/book/95700/112" }
        ],
        where: {
            kind: "quran",
            ref: "13:9",
            text: "عَـٰلِمُ ٱلْغَيْبِ وَٱلشَّهَـٰدَةِ ٱلْكَبِيرُ ٱلْمُتَعَالِ",
            url: "https://quran.com/13/9",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 38,
        arabic: "ٱلۡحَفِيظُ",
        arabicPronunciation: "الْحَفِيظُ",
        transliteration: "Al-Hafîz",
        meaning: {
            en: "The Preserver",
            fr: "Le Gardien",
            ar: "يحفظ السموات والأرض وما فيهما"
        },
        reflection: {
            en: "Al-Khattabi says al-Hafîz keeps the heavens, the earth and everything in them, and guards His servant from what would destroy him. He also keeps count of everything people do and say, and protects those close to Him from falling into sin and from Satan's plots.",
            fr: "Al-Khattabi dit qu'al-Hafîz garde les cieux, la terre et tout ce qu'ils contiennent, et protège Son serviteur de ce qui le perdrait. Il garde aussi le compte de tout ce que les gens font et disent, et protège Ses proches des péchés et des ruses de Satan.",
            ar: "قال الخطابي: «يحفظ السموات والأرض وما فيهما؛ لتبقى مدة بقائها». وقال: «وهو الذي يحفظ عبده من المهالك والمعاطب، ويقيه مصارع السوء»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "67", url: "https://shamela.ws/book/95700/112" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "68", url: "https://shamela.ws/book/95700/113" }
        ],
        where: {
            kind: "quran",
            ref: "11:57",
            text: "إِنَّ رَبِّى عَلَىٰ كُلِّ شَىْءٍ حَفِيظٌ",
            url: "https://quran.com/11/57",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 39,
        arabic: "ٱلۡمُقِيتُ",
        arabicPronunciation: "الْمُقِيتُ",
        transliteration: "Al-Muqît",
        meaning: {
            en: "The Powerful Sustainer",
            fr: "Le Puissant Nourricier",
            ar: "معطي القوت"
        },
        reflection: {
            en: "Al-Khattabi reports from Ibn 'Abbas that al-Muqît in 4:85 means the One with full power. He gives a second meaning as well: the One who gives every creature its food.",
            fr: "Al-Khattabi rapporte d'Ibn 'Abbas qu'al-Muqît, dans le verset 4:85, veut dire Celui qui a tout pouvoir. Il donne aussi un second sens : Celui qui donne à chacun sa nourriture.",
            ar: "قال الخطابي: «هو المقتدر»، ونقله عن ابن عباس. وقال: «والمقيت أيضا: معطي القوت»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "69", url: "https://shamela.ws/book/95700/114" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "68", url: "https://shamela.ws/book/95700/113" }
        ],
        where: {
            kind: "quran",
            ref: "4:85",
            text: "وَكَانَ ٱللَّهُ عَلَىٰ كُلِّ شَىْءٍ مُّقِيتًا",
            url: "https://quran.com/4/85",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 40,
        arabic: "ٱلۡحَسِيبُ",
        arabicPronunciation: "الْحَسِيبُ",
        transliteration: "Al-Hasîb",
        meaning: {
            en: "The One Who Suffices and Takes Account",
            fr: "Celui qui suffit et qui demande compte",
            ar: "الكافي وهو الذي من كان له كان حسبه"
        },
        reflection: {
            en: "Al-Ghazali says al-Hasîb is the One who is enough: whoever has Him has all he needs. As-Sa'di adds the second meaning. He keeps His servants' deeds, the good and the bad, and holds them to account for them.",
            fr: "Al-Ghazali dit qu'al-Hasîb est Celui qui suffit : celui qui L'a, a tout ce qu'il lui faut. As-Sa'di ajoute le second sens. Il garde les actes de Ses serviteurs, les bons et les mauvais, et leur en demande compte.",
            ar: "قال الغزالي: «هو الكافي وهو الذي من كان له كان حسبه». وقال الخطابي: «والحسيب أيضا بمعنى المحاسب»."
        },
        sources: [
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "113", url: "https://shamela.ws/book/6465/90" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "70", url: "https://shamela.ws/book/95700/115" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "182", url: "https://shamela.ws/book/10090/46" }
        ],
        where: {
            kind: "quran",
            ref: "4:86",
            text: "إِنَّ ٱللَّهَ كَانَ عَلَىٰ كُلِّ شَىْءٍ حَسِيبًا",
            url: "https://quran.com/4/86",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 41,
        arabic: "ٱلۡجَلِيلُ",
        arabicPronunciation: "الْجَلِيلُ",
        transliteration: "Al-Jalîl",
        meaning: {
            en: "The Majestic",
            fr: "Le Majestueux",
            ar: "الموصوف بنعوت الجلال"
        },
        reflection: {
            en: "Al-Khattabi says al-Jalîl comes from majesty and greatness, the greatness of His power and His rank. Next to Him everything great is small and everything high is low.",
            fr: "Al-Khattabi dit qu'al-Jalîl vient de la majesté et de la grandeur, la grandeur de Sa puissance et de Son rang. Devant Lui, tout ce qui est grand est petit et tout ce qui est élevé est bas.",
            ar: "قال الخطابي: «هو من الجلال، والعظمة. ومعناه: منصرف إلى جلال القدرة وعظم الشأن». وقال الغزالي: «هو الموصوف بنعوت الجلال»."
        },
        sources: [
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "115", url: "https://shamela.ws/book/6465/92" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "70", url: "https://shamela.ws/book/95700/115" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "55:27",
                text: "ذُو ٱلْجَلَـٰلِ وَٱلْإِكْرَامِ",
                url: "https://quran.com/55/27"
            },
            note: {
                en: "The Qur'an has the noun it comes from, in Dhul-Jalâli wal-Ikrâm (55:27).",
                fr: "Le Coran contient le nom dont il vient, dans Dhul-Jalâli wal-Ikrâm (55:27).",
                ar: "وورد أصله في الرحمن: 27."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        }
    },
    {
        number: 42,
        arabic: "ٱلۡكَرِيمُ",
        arabicPronunciation: "الْكَرِيمُ",
        transliteration: "Al-Karîm",
        meaning: {
            en: "The Most Generous",
            fr: "Le Très Généreux",
            ar: "الذي إذا قدر عفا وإذا وعد وفى وإذا أعطى زاد على منتهى الرجاء"
        },
        reflection: {
            en: "Al-Ghazali says al-Karîm pardons when He has the power to punish, keeps His promise when He makes one, and gives more than anyone hoped for. Al-Khattabi adds that He gives before anybody deserves it, and asks for nothing back.",
            fr: "Al-Ghazali dit qu'al-Karîm pardonne quand Il a le pouvoir de punir, tient Sa promesse quand Il en fait une, et donne plus que ce qu'on espérait. Al-Khattabi ajoute qu'Il donne avant que quiconque le mérite, et ne demande rien en retour.",
            ar: "قال الغزالي: «هو الذي إذا قدر عفا وإذا وعد وفى وإذا أعطى زاد على منتهى الرجاء»."
        },
        sources: [
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "117", url: "https://shamela.ws/book/6465/94" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "71", url: "https://shamela.ws/book/95700/116" }
        ],
        where: {
            kind: "quran",
            ref: "82:6",
            text: "مَا غَرَّكَ بِرَبِّكَ ٱلْكَرِيمِ",
            url: "https://quran.com/82/6",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 43,
        arabic: "ٱلرَّقِيبُ",
        arabicPronunciation: "الرَّقِيبُ",
        transliteration: "Ar-Raqîb",
        meaning: {
            en: "The Ever-Watchful",
            fr: "Le Vigilant",
            ar: "الحافظ الذي لا يغيب عما يحفظه"
        },
        reflection: {
            en: "Az-Zajjaj says ar-Raqîb is the guardian who is never away from what He guards. As-Sa'di says He sees what passes through the mind and what the eyes glance at. To worship Him by this name, he adds, is to watch over your own thoughts and actions.",
            fr: "Az-Zajjaj dit qu'ar-Raqîb est le gardien qui n'est jamais absent de ce qu'Il garde. As-Sa'di dit qu'Il voit ce qui passe dans l'esprit et ce que l'œil regarde à la dérobée. L'adorer par ce nom, ajoute-t-il, c'est surveiller ses propres pensées et ses propres actes.",
            ar: "قال الزجاج: «هو الحافظ الذي لا يغيب عما يحفظه»."
        },
        sources: [
            { scholar: "Az-Zajjaj", work: "Tafsir Asma' Allah al-Husna", ref: "51", url: "https://shamela.ws/book/6468/31" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "207", url: "https://shamela.ws/book/10090/76" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "208", url: "https://shamela.ws/book/10090/77" }
        ],
        where: {
            kind: "quran",
            ref: "5:117",
            text: "كُنتَ أَنتَ ٱلرَّقِيبَ عَلَيْهِمْ",
            url: "https://quran.com/5/117",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 44,
        arabic: "ٱلۡمُجِيبُ",
        arabicPronunciation: "الْمُجِيبُ",
        transliteration: "Al-Mujîb",
        meaning: {
            en: "The One Who Answers",
            fr: "Celui qui répond",
            ar: "الذي يجيب المضطر إذا دعاه، ويغيث الملهوف إذا ناداه"
        },
        reflection: {
            en: "Al-Khattabi says al-Mujîb answers the person in need when he calls on Him, and helps the person in distress when he cries out. Al-Ghazali says He even gives before anyone calls.",
            fr: "Al-Khattabi dit qu'al-Mujîb répond à celui qui est dans le besoin quand il L'invoque, et secourt celui qui est en détresse quand il L'appelle. Al-Ghazali dit qu'Il donne même avant qu'on L'appelle.",
            ar: "قال الخطابي: «هو الذي يجيب المضطر إذا دعاه، ويغيث الملهوف إذا ناداه». وقال الغزالي: «ينعم قبل النداء ويتفضل قبل الدعاء»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "72", url: "https://shamela.ws/book/95700/117" },
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "118", url: "https://shamela.ws/book/6465/95" }
        ],
        where: {
            kind: "quran",
            ref: "11:61",
            text: "إِنَّ رَبِّى قَرِيبٌ مُّجِيبٌ",
            url: "https://quran.com/11/61",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 45,
        arabic: "ٱلۡوَٰسِعُ",
        arabicPronunciation: "الْوَاسِعُ",
        transliteration: "Al-Wâsi'",
        meaning: {
            en: "The All-Encompassing",
            fr: "L'Immense",
            ar: "وسع غناه مفاقر عباده ووسع رزقه جميع خلقه"
        },
        reflection: {
            en: "Al-Khattabi says al-Wâsi' is the Rich whose wealth covers the needs of all His servants and whose provision reaches all His creation. As-Sa'di adds that His greatness, His rule and His kindness are so vast that nobody can praise Him in full.",
            fr: "Al-Khattabi dit qu'al-Wâsi' est le Riche dont la richesse couvre les besoins de tous Ses serviteurs et dont la subsistance atteint toute Sa création. As-Sa'di ajoute que Sa grandeur, Son règne et Sa bonté sont si vastes que personne ne peut Le louer entièrement.",
            ar: "قال الخطابي: «الغني الذي وسع غناه مفاقر عباده ووسع رزقه جميع خلقه»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "72", url: "https://shamela.ws/book/95700/117" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "242", url: "https://shamela.ws/book/10090/119" }
        ],
        where: {
            kind: "quran",
            ref: "2:115",
            text: "إِنَّ ٱللَّهَ وَٰسِعٌ عَلِيمٌ",
            url: "https://quran.com/2/115",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 46,
        arabic: "ٱلۡحَكِيمُ",
        arabicPronunciation: "الْحَكِيمُ",
        transliteration: "Al-Hakîm",
        meaning: {
            en: "The All-Wise",
            fr: "Le Sage",
            ar: "المحكم لخلق الأشياء"
        },
        reflection: {
            en: "Al-Khattabi says al-Hakîm makes everything He creates with firm and fine planning, the ant as much as the mountains. As-Sa'di says He puts each thing in its place, creates nothing for no reason and commands nothing without a purpose.",
            fr: "Al-Khattabi dit qu'al-Hakîm fait tout ce qu'Il crée avec une ordonnance ferme et fine, la fourmi autant que les montagnes. As-Sa'di dit qu'Il met chaque chose à sa place, ne crée rien en vain et n'ordonne rien sans but.",
            ar: "قال الخطابي: «هو المحكم لخلق الأشياء». وقال السعدي: «والحكمة: وضع الأشياء مواضعها، وتنزيلها منازلها»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "73", url: "https://shamela.ws/book/95700/118" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "186", url: "https://shamela.ws/book/10090/50" }
        ],
        where: {
            kind: "quran",
            ref: "59:24",
            text: "وَهُوَ ٱلْعَزِيزُ ٱلْحَكِيمُ",
            url: "https://quran.com/59/24",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 47,
        arabic: "ٱلۡوَدُودُ",
        arabicPronunciation: "الْوَدُودُ",
        transliteration: "Al-Wadûd",
        meaning: {
            en: "The Most Loving",
            fr: "Le Très Aimant",
            ar: "يود عباده الصالحين"
        },
        reflection: {
            en: "Al-Khattabi gives al-Wadûd two senses: the One who loves His righteous servants, and the One who is loved in the hearts of those close to Him, because of the good they have known from Him. As-Sa'di says nothing is dearer to them than He is.",
            fr: "Al-Khattabi donne deux sens à al-Wadûd : Celui qui aime Ses serviteurs vertueux, et Celui qui est aimé dans le cœur de Ses proches, pour le bien qu'ils ont connu de Lui. As-Sa'di dit que rien ne leur est plus cher que Lui.",
            ar: "قال الخطابي: «مودود في قلوب أوليائه لما يتعرفونه من إحسانه إليهم». وقال: «الواد، أي: أنه يود عباده الصالحين»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "74", url: "https://shamela.ws/book/95700/119" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "242", url: "https://shamela.ws/book/10090/119" }
        ],
        where: {
            kind: "quran",
            ref: "85:14",
            text: "وَهُوَ ٱلْغَفُورُ ٱلْوَدُودُ",
            url: "https://quran.com/85/14",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 48,
        arabic: "ٱلۡمَجِيدُ",
        arabicPronunciation: "الْمَجِيدُ",
        transliteration: "Al-Majîd",
        meaning: {
            en: "The Glorious",
            fr: "Le Glorieux",
            ar: "الشريف ذاته الجميل أفعاله الجزيل عطاؤه ونوله"
        },
        reflection: {
            en: "As-Sa'di says majd is for attributes to be great and vast, so each attribute of al-Majîd is great. His knowledge is complete, His mercy takes in everything, and nothing is beyond His power. Al-Khattabi says it means vast generosity.",
            fr: "As-Sa'di dit que le majd, c'est la grandeur et l'étendue des attributs, et que chaque attribut d'al-Majîd est donc grand. Sa science est parfaite, Sa miséricorde embrasse tout, et rien n'est hors de Sa puissance. Al-Khattabi dit qu'il s'agit d'une vaste générosité.",
            ar: "قال الغزالي: «هو الشريف ذاته الجميل أفعاله الجزيل عطاؤه ونوله». وقال السعدي: «والمجد هو عظمة الصفات، وسعتها»."
        },
        sources: [
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "123", url: "https://shamela.ws/book/6465/100" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "236", url: "https://shamela.ws/book/10090/112" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "237", url: "https://shamela.ws/book/10090/113" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "74", url: "https://shamela.ws/book/95700/119" }
        ],
        where: {
            kind: "quran",
            ref: "11:73",
            text: "إِنَّهُۥ حَمِيدٌ مَّجِيدٌ",
            url: "https://quran.com/11/73",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 49,
        arabic: "ٱلۡبَاعِثُ",
        arabicPronunciation: "الْبَاعِثُ",
        transliteration: "Al-Bâ'ith",
        meaning: {
            en: "The One Who Raises the Dead",
            fr: "Celui qui ressuscite les morts",
            ar: "يبعث الخلق بعد الموت"
        },
        reflection: {
            en: "Al-Khattabi says al-Bâ'ith raises creation after death. He gives them life and gathers them for the reckoning, to repay those who did evil for what they did, and those who did good with the best reward.",
            fr: "Al-Khattabi dit qu'al-Bâ'ith ressuscite la création après la mort. Il leur rend la vie et les rassemble pour le compte, pour rétribuer ceux qui ont fait le mal selon ce qu'ils ont fait, et ceux qui ont fait le bien par la meilleure récompense.",
            ar: "قال الخطابي: «هو الذي يبعث الخلق بعد الموت، أي: يحييهم فيحشرهم للحساب»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "75", url: "https://shamela.ws/book/95700/120" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "22:7",
                text: "وَأَنَّ ٱللَّهَ يَبْعَثُ مَن فِى ٱلْقُبُورِ",
                url: "https://quran.com/22/7"
            },
            note: {
                en: "The Qur'an says it of Allah with a verb (22:7).",
                fr: "Le Coran le dit d'Allah avec un verbe (22:7).",
                ar: "وورد في القرآن فعلًا (الحج: 7)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        }
    },
    {
        number: 50,
        arabic: "ٱلشَّهِيدُ",
        arabicPronunciation: "الشَّهِيدُ",
        transliteration: "Ash-Shahîd",
        meaning: {
            en: "The Witness",
            fr: "Le Témoin",
            ar: "الذي لا يغيب عنه شيء"
        },
        reflection: {
            en: "Al-Khattabi says ash-Shahîd is the One from whom nothing is absent, as if He were present with everything. He is also a witness for the wronged person who has no witness and nobody to help him.",
            fr: "Al-Khattabi dit qu'ash-Shahîd est Celui à qui rien n'échappe, comme s'Il était présent auprès de toute chose. Il est aussi le témoin de l'opprimé qui n'a ni témoin ni personne pour l'aider.",
            ar: "قال الخطابي: «هو الذي لا يغيب عنه شيء». وقال: «وهو أيضا الشاهد للمظلوم الذي لا شاهد له ولا ناصر على الظالم المتعدي»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "75", url: "https://shamela.ws/book/95700/120" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "76", url: "https://shamela.ws/book/95700/121" }
        ],
        where: {
            kind: "quran",
            ref: "22:17",
            text: "إِنَّ ٱللَّهَ عَلَىٰ كُلِّ شَىْءٍ شَهِيدٌ",
            url: "https://quran.com/22/17",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 51,
        arabic: "ٱلۡحَقُّ",
        arabicPronunciation: "الْحَقُّ",
        transliteration: "Al-Haqq",
        meaning: {
            en: "The Truth",
            fr: "La Vérité",
            ar: "المتحقق كونه ووجوده"
        },
        reflection: {
            en: "Al-Khattabi says al-Haqq is the One whose existence is certain. As-Sa'di adds that what He says is true, meeting Him is true, His Messenger is true, His books are true, and worshipping Him alone is the truth.",
            fr: "Al-Khattabi dit qu'al-Haqq est Celui dont l'existence est certaine. As-Sa'di ajoute que Sa parole est vérité, que Sa rencontre est vérité, que Son Messager est vérité, que Ses livres sont vérité, et que L'adorer Lui seul est la vérité.",
            ar: "قال الخطابي: «هو المتحقق كونه ووجوده». وقال السعدي: «فقوله حق، وفعله حق، ولقاؤه حق، ورسوله حق، وكتبه حق»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "76", url: "https://shamela.ws/book/95700/121" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "184", url: "https://shamela.ws/book/10090/48" }
        ],
        where: {
            kind: "quran",
            ref: "22:62",
            text: "ذَٰلِكَ بِأَنَّ ٱللَّهَ هُوَ ٱلْحَقُّ",
            url: "https://quran.com/22/62",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 52,
        arabic: "ٱلۡوَكِيلُ",
        arabicPronunciation: "الْوَكِيلُ",
        transliteration: "Al-Wakîl",
        meaning: {
            en: "The Trustee of All Affairs",
            fr: "Le Garant",
            ar: "الكفيل بأرزاق العباد، والقائم عليهم بمصالحهم"
        },
        reflection: {
            en: "Al-Khattabi says al-Wakîl has taken on His servants' provision and looks after what is good for them. Really, he says, it's the One who takes full charge of what is entrusted to Him. As-Sa'di adds that whoever takes Him as his trustee, He is enough for him.",
            fr: "Al-Khattabi dit qu'al-Wakîl a pris en charge la subsistance de Ses serviteurs et veille à ce qui est bon pour eux. En vérité, dit-il, c'est Celui qui assume entièrement ce qu'on Lui confie. As-Sa'di ajoute que celui qui Le prend pour garant, Allah lui suffit.",
            ar: "قال الخطابي: «وحقيقته أنه الذي يستقل بالأمر الموكول إليه»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "77", url: "https://shamela.ws/book/95700/122" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "244", url: "https://shamela.ws/book/10090/122" }
        ],
        where: {
            kind: "quran",
            ref: "3:173",
            text: "حَسْبُنَا ٱللَّهُ وَنِعْمَ ٱلْوَكِيلُ",
            url: "https://quran.com/3/173",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 53,
        arabic: "ٱلۡقَوِيُّ",
        arabicPronunciation: "الْقَوِيُّ",
        transliteration: "Al-Qawiyy",
        meaning: {
            en: "The Strong",
            fr: "Le Fort",
            ar: "التام القوة الذي لا يستولي عليه العجز في حال من الأحوال"
        },
        reflection: {
            en: "Al-Khattabi says al-Qawiyy is complete in strength and is never weak in any state. A creature can be called strong, he adds, but its strength has an end and falls short of some things.",
            fr: "Al-Khattabi dit qu'al-Qawiyy a une force parfaite et n'est jamais faible, dans aucun état. Une créature peut être dite forte, ajoute-t-il, mais sa force a une fin et ne suffit pas pour certaines choses.",
            ar: "قال الخطابي: «التام القوة الذي لا يستولي عليه العجز في حال من الأحوال»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "77", url: "https://shamela.ws/book/95700/122" }
        ],
        where: {
            kind: "quran",
            ref: "11:66",
            text: "إِنَّ رَبَّكَ هُوَ ٱلْقَوِىُّ ٱلْعَزِيزُ",
            url: "https://quran.com/11/66",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 54,
        arabic: "ٱلۡمَتِينُ",
        arabicPronunciation: "الْمَتِينُ",
        transliteration: "Al-Matîn",
        meaning: {
            en: "The Firm",
            fr: "L'Inébranlable",
            ar: "الشديد القوي الذي لا تنقطع قوته، ولا تلحقه في أفعاله مشقة ولا يمسه لغوب"
        },
        reflection: {
            en: "Al-Khattabi says al-Matîn is the One whose strength is intense and never runs out. Nothing He does is hard for Him, and He never tires. Al-Ghazali sets the two names side by side: al-Qawiyy says His power is complete, and al-Matîn that His strength is intense.",
            fr: "Al-Khattabi dit qu'al-Matîn est Celui dont la force est intense et ne s'épuise jamais. Rien de ce qu'Il fait ne Lui est pénible, et Il ne Se fatigue pas. Al-Ghazali met les deux noms côte à côte : al-Qawiyy dit que Sa puissance est complète, et al-Matîn que Sa force est intense.",
            ar: "قال الخطابي: «الشديد القوي الذي لا تنقطع قوته، ولا تلحقه في أفعاله مشقة ولا يمسه لغوب». وقال الغزالي: «القوة تدل على القدرة التامة والمتانة تدل على شدة القوة»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "77", url: "https://shamela.ws/book/95700/122" },
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "129", url: "https://shamela.ws/book/6465/106" }
        ],
        where: {
            kind: "quran",
            ref: "51:58",
            text: "إِنَّ ٱللَّهَ هُوَ ٱلرَّزَّاقُ ذُو ٱلْقُوَّةِ ٱلْمَتِينُ",
            url: "https://quran.com/51/58",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 55,
        arabic: "ٱلۡوَلِيُّ",
        arabicPronunciation: "الْوَلِيُّ",
        transliteration: "Al-Waliyy",
        meaning: {
            en: "The Protector and Helper",
            fr: "Le Protecteur",
            ar: "ينصر عباده المؤمنين"
        },
        reflection: {
            en: "Al-Khattabi says al-Waliyy helps His believing servants. It's also the One who takes charge of a matter and looks after it, the way a guardian looks after an orphan. The word comes from being close, he explains.",
            fr: "Al-Khattabi dit qu'al-Waliyy aide Ses serviteurs croyants. C'est aussi Celui qui prend une affaire en charge et s'en occupe, comme un tuteur s'occupe d'un orphelin. Le mot vient de la proximité, explique-t-il.",
            ar: "قال الخطابي: «هو الناصر. ينصر عباده المؤمنين». وقال: «والولي أيضا المتولي للأمر والقائم به»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "78", url: "https://shamela.ws/book/95700/123" }
        ],
        where: {
            kind: "quran",
            ref: "42:28",
            text: "وَهُوَ ٱلْوَلِىُّ ٱلْحَمِيدُ",
            url: "https://quran.com/42/28",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 56,
        arabic: "ٱلۡحَمِيدُ",
        arabicPronunciation: "الْحَمِيدُ",
        transliteration: "Al-Hamîd",
        meaning: {
            en: "The Praiseworthy",
            fr: "Le Digne de louange",
            ar: "المحمود الذي استحق الحمد بفعاله"
        },
        reflection: {
            en: "Al-Khattabi says al-Hamîd has earned praise by what He does, and is praised in ease and in hardship. He is wise, so there is no mistake in anything He does.",
            fr: "Al-Khattabi dit qu'al-Hamîd mérite la louange par ce qu'Il fait, et qu'Il est loué dans l'aisance comme dans la difficulté. Il est sage, et il n'y a donc aucune erreur dans ce qu'Il fait.",
            ar: "قال الخطابي: «هو المحمود الذي استحق الحمد بفعاله، وهو فعيل بمعنى مفعول، وهو الذي يحمد في السراء والضراء، وفي الشدة والرخاء»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "78", url: "https://shamela.ws/book/95700/123" }
        ],
        where: {
            kind: "quran",
            ref: "35:15",
            text: "وَٱللَّهُ هُوَ ٱلْغَنِىُّ ٱلْحَمِيدُ",
            url: "https://quran.com/35/15",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 57,
        arabic: "ٱلۡمُحۡصِي",
        arabicPronunciation: "الْمُحْصِي",
        transliteration: "Al-Muhsî",
        meaning: {
            en: "The One Who Counts Everything",
            fr: "Celui qui dénombre tout",
            ar: "الذي أحصى كل شيء بعلمه"
        },
        reflection: {
            en: "Al-Khattabi says nothing small escapes al-Muhsî and nothing great is too much for Him, and that no one thing takes Him away from another. He has counted the movements and breaths of His creation and every good and bad deed.",
            fr: "Al-Khattabi dit que rien de petit n'échappe à al-Muhsî, que rien de grand ne Le dépasse, et qu'aucune chose ne Le détourne d'une autre. Il a compté les mouvements et les souffles de Ses créatures, et chaque bonne et mauvaise action.",
            ar: "قال الخطابي: «هو الذي أحصى كل شيء بعلمه»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "79", url: "https://shamela.ws/book/95700/124" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "72:28",
                text: "وَأَحْصَىٰ كُلَّ شَىْءٍ عَدَدًۢا",
                url: "https://quran.com/72/28"
            },
            note: {
                en: "The Qur'an says it of Allah with a verb (72:28).",
                fr: "Le Coran le dit d'Allah avec un verbe (72:28).",
                ar: "وورد في القرآن فعلًا (الجن: 28)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        }
    },
    {
        number: 58,
        arabic: "ٱلۡمُبۡدِئُ",
        arabicPronunciation: "الْمُبْدِئُ",
        transliteration: "Al-Mubdi'",
        meaning: {
            en: "The One Who Begins Creation",
            fr: "Celui qui commence la création",
            ar: "أبدأ الأشياء، أي: ابتدأها مخترعا فأوجدها عن عدم"
        },
        reflection: {
            en: "Al-Khattabi says al-Mubdi' started all things and brought them into being from nothing. Al-Ghazali explains the pair: to make something with nothing like it before is to begin, and to make it once more is to bring back.",
            fr: "Al-Khattabi dit qu'al-Mubdi' a commencé toutes les choses et les a amenées à l'existence à partir de rien. Al-Ghazali explique la paire : faire une chose qui n'a rien de semblable avant elle, c'est commencer, et la refaire, c'est ramener.",
            ar: "قال الخطابي: «الذي أبدأ الأشياء، أي: ابتدأها مخترعا فأوجدها عن عدم». وقال الغزالي: «الإيجاد إذا لم يكن مسبوقا بمثله سمي إبداء وإذا كان مسبوقا بمثله سمي إعادة»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "79", url: "https://shamela.ws/book/95700/124" },
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "131", url: "https://shamela.ws/book/6465/108" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "85:13",
                text: "إِنَّهُۥ هُوَ يُبْدِئُ وَيُعِيدُ",
                url: "https://quran.com/85/13"
            },
            note: {
                en: "The Qur'an says it of Allah with a verb (85:13).",
                fr: "Le Coran le dit d'Allah avec un verbe (85:13).",
                ar: "وورد في القرآن فعلًا (البروج: 13)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        },
        pairedWith: {
            number: 59,
            alone: false,
            sources: [
                { scholar: "At-Tamimi", work: "Mu'taqad Ahl as-Sunnah fi Asma' Allah al-Husna", ref: "325", url: "https://shamela.ws/book/12074/276" }
            ]
        }
    },
    {
        number: 59,
        arabic: "ٱلۡمُعِيدُ",
        arabicPronunciation: "الْمُعِيدُ",
        transliteration: "Al-Mu'îd",
        meaning: {
            en: "The One Who Brings Creation Back",
            fr: "Celui qui ramène la création",
            ar: "يعيد الخلق بعد الحياة إلى الممات ثم يعيدهم بعد الموت إلى الحياة"
        },
        reflection: {
            en: "Al-Khattabi says al-Mu'îd returns creation from life to death, and then from death to life. As-Sa'di says He began their creation to test which of them is best in deeds, and brings them back to repay the good and the bad.",
            fr: "Al-Khattabi dit qu'al-Mu'îd ramène la création de la vie à la mort, puis de la mort à la vie. As-Sa'di dit qu'Il a commencé leur création pour éprouver qui d'entre eux agit le mieux, et qu'Il les ramène pour rétribuer le bien et le mal.",
            ar: "قال الخطابي: «هو الذي يعيد الخلق بعد الحياة إلى الممات ثم يعيدهم بعد الموت إلى الحياة»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "79", url: "https://shamela.ws/book/95700/124" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "235", url: "https://shamela.ws/book/10090/110" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "85:13",
                text: "إِنَّهُۥ هُوَ يُبْدِئُ وَيُعِيدُ",
                url: "https://quran.com/85/13"
            },
            note: {
                en: "The Qur'an says it of Allah with a verb (85:13).",
                fr: "Le Coran le dit d'Allah avec un verbe (85:13).",
                ar: "وورد في القرآن فعلًا (البروج: 13)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        },
        pairedWith: {
            number: 58,
            alone: false,
            sources: [
                { scholar: "At-Tamimi", work: "Mu'taqad Ahl as-Sunnah fi Asma' Allah al-Husna", ref: "325", url: "https://shamela.ws/book/12074/276" }
            ]
        }
    },
    {
        number: 60,
        arabic: "ٱلۡمُحۡيِي",
        arabicPronunciation: "الْمُحْيِي",
        transliteration: "Al-Muhyî",
        meaning: {
            en: "The Giver of Life",
            fr: "Celui qui donne la vie",
            ar: "يحيي النطفة الميتة فيخرج منها النسمة الحية"
        },
        reflection: {
            en: "Al-Khattabi says al-Muhyî gives life to a lifeless drop and brings a living soul out of it. He gives life to worn-out bodies at the resurrection, to hearts through the light of knowing Him, and to dead earth with rain.",
            fr: "Al-Khattabi dit qu'al-Muhyî donne la vie à une goutte sans vie et en fait sortir une âme vivante. Il donne la vie aux corps usés lors de la résurrection, aux cœurs par la lumière de Sa connaissance, et à la terre morte par la pluie.",
            ar: "قال الخطابي: «هو الذي يحيي النطفة الميتة فيخرج منها النسمة الحية ويحيي الأجسام البالية بإعادة الأرواح إليها عند البعث»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "79", url: "https://shamela.ws/book/95700/124" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "80", url: "https://shamela.ws/book/95700/125" }
        ],
        where: {
            kind: "form",
            ref: "30:50",
            text: "إِنَّ ذَٰلِكَ لَمُحْىِ ٱلْمَوْتَىٰ",
            url: "https://quran.com/30/50",
            note: {
                en: "Ibn Hajar points out that the Qur'an has it joined to another word, the One who gives life to the dead (30:50).",
                fr: "Ibn Hajar signale que le Coran le joint à un autre mot, Celui qui donne la vie aux morts (30:50).",
                ar: "ذكر ابن حجر أنه ورد في القرآن مضافًا إلى الموتى (الروم: 50)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" }
            ]
        },
        pairedWith: {
            number: 61,
            alone: false,
            sources: [
                { scholar: "At-Tamimi", work: "Mu'taqad Ahl as-Sunnah fi Asma' Allah al-Husna", ref: "325", url: "https://shamela.ws/book/12074/276" }
            ]
        }
    },
    {
        number: 61,
        arabic: "ٱلۡمُمِيتُ",
        arabicPronunciation: "الْمُمِيتُ",
        transliteration: "Al-Mumît",
        meaning: {
            en: "The One Who Causes Death",
            fr: "Celui qui fait mourir",
            ar: "يميت الأحياء ويوهن بالموت قوة الأصحاء الأقوياء"
        },
        reflection: {
            en: "Al-Khattabi says al-Mumît brings death to the living, and with it ends the strength of the healthy and the strong. Allah praises Himself for causing death as He does for giving life, he says, so people know that good and ill, benefit and harm, come from Him with no partner.",
            fr: "Al-Khattabi dit qu'al-Mumît fait mourir les vivants, et met fin par la mort à la force des gens sains et forts. Allah Se loue de donner la mort comme Il Se loue de donner la vie, dit-il, pour qu'on sache que le bien et le mal, l'utile et le nuisible, viennent de Lui, sans associé.",
            ar: "قال الخطابي: «هو الذي يميت الأحياء ويوهن بالموت قوة الأصحاء الأقوياء»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "80", url: "https://shamela.ws/book/95700/125" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "53:44",
                text: "وَأَنَّهُۥ هُوَ أَمَاتَ وَأَحْيَا",
                url: "https://quran.com/53/44"
            },
            note: {
                en: "The Qur'an says it of Allah with a verb (53:44).",
                fr: "Le Coran le dit d'Allah avec un verbe (53:44).",
                ar: "وورد في القرآن فعلًا (النجم: 44)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        },
        pairedWith: {
            number: 60,
            alone: false,
            sources: [
                { scholar: "Al-Halimi", work: "al-Asma' was-Sifat of al-Bayhaqi", ref: "1/211", url: "https://shamela.ws/book/9270/157" },
                { scholar: "At-Tamimi", work: "Mu'taqad Ahl as-Sunnah fi Asma' Allah al-Husna", ref: "325", url: "https://shamela.ws/book/12074/276" }
            ]
        }
    },
    {
        number: 62,
        arabic: "ٱلۡحَيُّ",
        arabicPronunciation: "الْحَيُّ",
        transliteration: "Al-Hayy",
        meaning: {
            en: "The Ever-Living",
            fr: "Le Vivant",
            ar: "لم يزل موجودا، وبالحياة موصوفا"
        },
        reflection: {
            en: "Al-Khattabi says al-Hayy has always existed and has always had life. His life didn't begin after death, and death doesn't come after it. For every other living thing, he says, there is death or nothingness at one end of its life or at both.",
            fr: "Al-Khattabi dit qu'al-Hayy a toujours existé et a toujours eu la vie. Sa vie n'a pas commencé après une mort, et la mort ne vient pas après elle. Pour tout autre être vivant, dit-il, il y a la mort ou le néant à un bout de sa vie ou aux deux.",
            ar: "قال الخطابي: «هو الذي لم يزل موجودا، وبالحياة موصوفا، لم تحدث له الحياة بعد موت، ولا يعترضه الموت بعد الحياة»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "80", url: "https://shamela.ws/book/95700/125" }
        ],
        where: {
            kind: "quran",
            ref: "2:255",
            text: "ٱللَّهُ لَآ إِلَـٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ",
            url: "https://quran.com/2/255",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 63,
        arabic: "ٱلۡقَيُّومُ",
        arabicPronunciation: "الْقَيُّومُ",
        transliteration: "Al-Qayyûm",
        meaning: {
            en: "The Self-Subsisting, Who Sustains All",
            fr: "Celui qui subsiste par Lui-même et fait tout subsister",
            ar: "القيم على كل شيء بالرعاية له"
        },
        reflection: {
            en: "As-Sa'di says al-Qayyûm stands by Himself and needs none of His creation, while the earth, the heavens and everything in them stand through Him. Al-Khattabi says He lasts without end and takes care of all things.",
            fr: "As-Sa'di dit qu'al-Qayyûm subsiste par Lui-même et n'a besoin d'aucune de Ses créatures, alors que la terre, les cieux et tout ce qu'ils contiennent subsistent par Lui. Al-Khattabi dit qu'Il demeure sans fin et qu'Il prend soin de toute chose.",
            ar: "قال السعدي: «والقيوم هو كامل القيومية الذي قام بنفسه، وعظمت صفاته، واستغنى عن جميع مخلوقاته». وقال الخطابي: «هو القائم الدائم بلا زوال»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "81", url: "https://shamela.ws/book/95700/126" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "191", url: "https://shamela.ws/book/10090/56" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "80", url: "https://shamela.ws/book/95700/125" }
        ],
        where: {
            kind: "quran",
            ref: "2:255",
            text: "ٱللَّهُ لَآ إِلَـٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ",
            url: "https://quran.com/2/255",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 64,
        arabic: "ٱلۡوَاجِدُ",
        arabicPronunciation: "الْوَاجِدُ",
        transliteration: "Al-Wâjid",
        meaning: {
            en: "The One Who Lacks Nothing",
            fr: "Celui qui ne manque de rien",
            ar: "الذي لا يعوزه شيء"
        },
        reflection: {
            en: "Al-Khattabi says al-Wâjid is the Rich who is never in need, because the word comes from having wealth. It can also come from finding, he adds: no search tires Him, and nobody He seeks can escape by running.",
            fr: "Al-Khattabi dit qu'al-Wâjid est le Riche qui n'est jamais dans le besoin, parce que le mot vient du fait d'avoir de la richesse. Il peut aussi venir du fait de trouver, ajoute-t-il : aucune recherche ne Le fatigue, et personne qu'Il cherche ne peut Lui échapper en fuyant.",
            ar: "قال الخطابي: «هو الغني الذي لا يفتقر». وقال الغزالي: «هو الذي لا يعوزه شيء»."
        },
        sources: [
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "132", url: "https://shamela.ws/book/6465/109" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "81", url: "https://shamela.ws/book/95700/126" }
        ],
        where: {
            kind: "list",
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        }
    },
    {
        number: 65,
        arabic: "ٱلۡمَاجِدُ",
        arabicPronunciation: "الْمَاجِدُ",
        transliteration: "Al-Mâjid",
        meaning: {
            en: "The Noble",
            fr: "Le Noble",
            ar: "الكثير الشرف"
        },
        reflection: {
            en: "Az-Zajjaj says that in Arabic the mâjid is the one with great honour. Al-Ghazali says al-Mâjid means the same as al-Majîd, and that the form al-Majîd is the stronger of the two.",
            fr: "Az-Zajjaj dit qu'en arabe le mâjid est celui qui a beaucoup d'honneur. Al-Ghazali dit qu'al-Mâjid a le même sens qu'al-Majîd, et que la forme al-Majîd est la plus forte des deux.",
            ar: "قال الزجاج: «فالماجد في اللغة الكثير الشرف». وقال الغزالي: «الماجد بمعنى المجيد كالعالم بمعنى العليم لكن الفعيل أكثر مبالغة»."
        },
        sources: [
            { scholar: "Az-Zajjaj", work: "Tafsir Asma' Allah al-Husna", ref: "53", url: "https://shamela.ws/book/6468/33" },
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "133", url: "https://shamela.ws/book/6465/110" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "Jami' at-Tirmidhi 2495",
                text: "ذَلِكَ بِأَنِّي جَوَادٌ مَاجِدٌ",
                url: "https://sunnah.com/tirmidhi:2495",
                grade: "hasan (at-Tirmidhi), da'if (al-Albani)"
            },
            note: {
                en: "The word is in a hadith of at-Tirmidhi (2495). He graded it hasan, and al-Albani graded it da'if.",
                fr: "Le mot se trouve dans un hadith d'at-Tirmidhi (2495). Il l'a jugé hasan, et al-Albani l'a jugé da'if.",
                ar: "ورد اللفظ في حديث عند الترمذي (2495)، حسّنه الترمذي وضعّفه الألباني."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        }
    },
    {
        number: 66,
        arabic: "ٱلۡوَٰحِدُ",
        arabicPronunciation: "الْوَاحِدُ",
        transliteration: "Al-Wâhid",
        meaning: {
            en: "The One",
            fr: "L'Unique",
            ar: "الفرد الذي لم يزل وحده"
        },
        reflection: {
            en: "Al-Khattabi says al-Wâhid is the One who has always been alone, with no other beside Him. He also gives the meaning that He has no partner and no equal. Anything else we call one, he says, is one in one way and not in others.",
            fr: "Al-Khattabi dit qu'al-Wâhid est Celui qui a toujours été seul, sans nul autre avec Lui. Il donne aussi le sens de Celui qui n'a ni associé ni égal. Toute autre chose que nous appelons une, dit-il, est une d'un côté et pas des autres.",
            ar: "قال الخطابي: «هو الفرد الذي لم يزل وحده». وقال: «الواحد هو المنفرد بالذات لا يضامه آخر»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "82", url: "https://shamela.ws/book/95700/127" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "83", url: "https://shamela.ws/book/95700/128" }
        ],
        where: {
            kind: "quran",
            ref: "39:4",
            text: "هُوَ ٱللَّهُ ٱلْوَٰحِدُ ٱلْقَهَّارُ",
            url: "https://quran.com/39/4",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 67,
        arabic: "ٱلۡأَحَدُ",
        arabicPronunciation: "الْأَحَدُ",
        transliteration: "Al-Ahad",
        meaning: {
            en: "The Only One, Without Equal",
            fr: "L'Un, sans pareil",
            ar: "المنفرد بوحدانيته في ذاته وصفاته"
        },
        reflection: {
            en: "Al-Khattabi sets the two names apart: al-Wâhid is one in Himself, with no other joined to Him, and al-Ahad is alone in what He is, with nobody sharing in it. As-Sa'di says Allah is alone in every perfection, and nothing is like Him in any of His attributes.",
            fr: "Al-Khattabi distingue les deux noms : al-Wâhid est un en Lui-même, sans nul autre joint à Lui, et al-Ahad est seul dans ce qu'Il est, sans que personne y ait part. As-Sa'di dit qu'Allah est seul dans toute perfection, et que rien ne Lui ressemble dans aucun de Ses attributs.",
            ar: "قال السعدي: «الواحد الأحد هو الذي توحد بجميع الكمالات، وتفرد بكل كمال»."
        },
        sources: [
            { scholar: "Az-Zajjaj", work: "Tafsir Asma' Allah al-Husna", ref: "58", url: "https://shamela.ws/book/6468/38" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "167", url: "https://shamela.ws/book/10090/23" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "83", url: "https://shamela.ws/book/95700/128" }
        ],
        where: {
            kind: "quran",
            ref: "112:1",
            text: "قُلْ هُوَ ٱللَّهُ أَحَدٌ",
            url: "https://quran.com/112/1",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 68,
        arabic: "ٱلصَّمَدُ",
        arabicPronunciation: "الصَّمَدُ",
        transliteration: "As-Samad",
        meaning: {
            en: "The Master on Whom All Depend",
            fr: "Le Maître vers qui tous se tournent",
            ar: "السيد، الذي يصمد إليه في الأمور، ويقصد في الحوائج والنوازل"
        },
        reflection: {
            en: "Al-Khattabi says as-Samad is the master people turn to in their affairs and go to in their needs and hardships. He knows other explanations, and finds this one the soundest because the root of the word means to head for something.",
            fr: "Al-Khattabi dit qu'as-Samad est le maître vers qui on se tourne dans ses affaires et à qui on s'adresse dans ses besoins et ses épreuves. Il connaît d'autres explications, et trouve celle-ci la plus juste parce que la racine du mot veut dire se diriger vers quelque chose.",
            ar: "قال الخطابي: «هو السيد، الذي يصمد إليه في الأمور، ويقصد في الحوائج والنوازل، وأصل الصمد: القصد»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "85", url: "https://shamela.ws/book/95700/130" }
        ],
        where: {
            kind: "quran",
            ref: "112:2",
            text: "ٱللَّهُ ٱلصَّمَدُ",
            url: "https://quran.com/112/2",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 69,
        arabic: "ٱلۡقَادِرُ",
        arabicPronunciation: "الْقَادِرُ",
        transliteration: "Al-Qâdir",
        meaning: {
            en: "The Able",
            fr: "Celui qui est capable de tout",
            ar: "لا يعترضه عجز ولا فتور"
        },
        reflection: {
            en: "Az-Zajjaj says Allah is able to do whatever He wills: nothing is too hard for Him and nothing He seeks escapes Him. A person's ability is on loan from Allah, he says, so a person can be able at one time and unable at another.",
            fr: "Az-Zajjaj dit qu'Allah est capable de faire ce qu'Il veut : rien n'est trop dur pour Lui et rien de ce qu'Il recherche ne Lui échappe. La capacité d'une personne est un prêt d'Allah, dit-il, et elle peut donc être capable un jour et incapable un autre.",
            ar: "قال الزجاج: «الله القادر على ما يشاء لا يعجزه شيء ولا يفوته مطلوب»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "85", url: "https://shamela.ws/book/95700/130" },
            { scholar: "Az-Zajjaj", work: "Tafsir Asma' Allah al-Husna", ref: "59", url: "https://shamela.ws/book/6468/39" }
        ],
        where: {
            kind: "quran",
            ref: "6:65",
            text: "قُلْ هُوَ ٱلْقَادِرُ",
            url: "https://quran.com/6/65",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 70,
        arabic: "ٱلۡمُقۡتَدِرُ",
        arabicPronunciation: "الْمُقْتَدِرُ",
        transliteration: "Al-Muqtadir",
        meaning: {
            en: "The All-Powerful",
            fr: "L'Omnipotent",
            ar: "التام القدرة الذي لا يمتنع عليه شيء"
        },
        reflection: {
            en: "Al-Khattabi says al-Muqtadir is complete in power, so nothing resists Him and nothing can shield itself from Him. The form is stronger and wider than the plain word for ability, he says. Az-Zajjaj agrees: in Arabic a longer word carries more meaning.",
            fr: "Al-Khattabi dit qu'al-Muqtadir a une puissance complète, si bien que rien ne Lui résiste et que rien ne peut se protéger de Lui. La forme est plus forte et plus large que le simple mot de capacité, dit-il. Az-Zajjaj est du même avis : en arabe, un mot plus long porte plus de sens.",
            ar: "قال الخطابي: «هو التام القدرة الذي لا يمتنع عليه شيء». وقال الزجاج: «المقتدر مبالغة في الوصف بالقدرة»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "86", url: "https://shamela.ws/book/95700/131" },
            { scholar: "Az-Zajjaj", work: "Tafsir Asma' Allah al-Husna", ref: "59", url: "https://shamela.ws/book/6468/39" }
        ],
        where: {
            kind: "quran",
            ref: "54:55",
            text: "عِندَ مَلِيكٍ مُّقْتَدِرٍۭ",
            url: "https://quran.com/54/55",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 71,
        arabic: "ٱلۡمُقَدِّمُ",
        arabicPronunciation: "الْمُقَدِّمُ",
        transliteration: "Al-Muqaddim",
        meaning: {
            en: "The One Who Puts Forward",
            fr: "Celui qui avance",
            ar: "قدم من أحب من أوليائه على غيرهم من عبيده"
        },
        reflection: {
            en: "Al-Khattabi says Allah puts things in their places, bringing forward what He wills and putting back what He wills. He put those He loves ahead of His other servants, and nobody can hold back what He has put forward.",
            fr: "Al-Khattabi dit qu'Allah met les choses à leur place, et qu'Il avance ce qu'Il veut et retarde ce qu'Il veut. Il a placé ceux qu'Il aime devant Ses autres serviteurs, et personne ne peut retarder ce qu'Il a avancé.",
            ar: "قال الخطابي: «هو المنزل الأشياء منازلها يقدم ما يشاء منها ويؤخر ما شاء»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "86", url: "https://shamela.ws/book/95700/131" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "87", url: "https://shamela.ws/book/95700/132" }
        ],
        where: {
            kind: "hadith",
            ref: "Sahih al-Bukhari 1120",
            text: "أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ",
            url: "https://sunnah.com/bukhari:1120",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        },
        pairedWith: {
            number: 72,
            alone: false,
            sources: [
                { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "238", url: "https://shamela.ws/book/10090/115" },
                { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "87", url: "https://shamela.ws/book/95700/132" }
            ]
        }
    },
    {
        number: 72,
        arabic: "ٱلۡمُؤَخِّرُ",
        arabicPronunciation: "الْمُؤَخِّرُ",
        transliteration: "Al-Mu'akhkhir",
        meaning: {
            en: "The One Who Puts Back",
            fr: "Celui qui retarde",
            ar: "أخر من شاء عن مراتبهم"
        },
        reflection: {
            en: "Al-Khattabi says Allah holds back whom He wills, and delays a thing past the time people expect it because He knows the wisdom in how it ends. He finds it better to say al-Muqaddim and al-Mu'akhkhir together than apart.",
            fr: "Al-Khattabi dit qu'Allah retient qui Il veut, et qu'Il retarde une chose au-delà du moment où on l'attend parce qu'Il connaît la sagesse de son issue. Il trouve qu'il vaut mieux dire al-Muqaddim et al-Mu'akhkhir ensemble que séparément.",
            ar: "قال الخطابي: «وأخر الشيء عن حين توقعه لعلمه بما في عواقبه من الحكمة لا مقدم لما أخر ولا مؤخر لما قدم»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "87", url: "https://shamela.ws/book/95700/132" }
        ],
        where: {
            kind: "hadith",
            ref: "Sahih al-Bukhari 1120",
            text: "أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ",
            url: "https://sunnah.com/bukhari:1120",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        },
        pairedWith: {
            number: 71,
            alone: false,
            sources: [
                { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "238", url: "https://shamela.ws/book/10090/115" },
                { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "87", url: "https://shamela.ws/book/95700/132" },
                { scholar: "Al-Halimi", work: "al-Asma' was-Sifat of al-Bayhaqi", ref: "1/211", url: "https://shamela.ws/book/9270/157" }
            ]
        }
    },
    {
        number: 73,
        arabic: "ٱلۡأَوَّلُ",
        arabicPronunciation: "الْأَوَّلُ",
        transliteration: "Al-Awwal",
        meaning: {
            en: "The First",
            fr: "Le Premier",
            ar: "الذي ليس قبله شيء"
        },
        reflection: {
            en: "The Prophet ﷺ explained this name in a du'a in Sahih Muslim 2713a: Allah is the First, and there is nothing before Him. Al-Khattabi says He was there before all of creation, with nothing before Him and nothing with Him.",
            fr: "Le Prophète ﷺ a expliqué ce nom dans une invocation rapportée par Sahih Muslim 2713a : Allah est le Premier, et il n'y a rien avant Lui. Al-Khattabi dit qu'Il était là avant toute la création, sans rien avant Lui ni avec Lui.",
            ar: "قال النبي ﷺ: «أَنْتَ الأَوَّلُ فَلَيْسَ قَبْلَكَ شَىْءٌ» (مسلم 2713). وقال الخطابي: «هو السابق للأشياء كلها، الكائن الذي لم يزل قبل وجود الخلق»."
        },
        sources: [
            { scholar: "Muslim", work: "Sahih Muslim", ref: "2713a", url: "https://sunnah.com/muslim:2713a" },
            { scholar: "As-Sa'di", work: "Taysir al-Karim ar-Rahman", ref: "837", url: "https://shamela.ws/book/42/1915" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "87", url: "https://shamela.ws/book/95700/132" }
        ],
        where: {
            kind: "quran",
            ref: "57:3",
            text: "هُوَ ٱلْأَوَّلُ وَٱلْـَٔاخِرُ وَٱلظَّـٰهِرُ وَٱلْبَاطِنُ",
            url: "https://quran.com/57/3",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        },
        pairedWith: {
            number: 74,
            alone: false,
            sources: [
                { scholar: "At-Tamimi", work: "Mu'taqad Ahl as-Sunnah fi Asma' Allah al-Husna", ref: "325", url: "https://shamela.ws/book/12074/276" }
            ]
        }
    },
    {
        number: 74,
        arabic: "ٱلۡآخِرُ",
        arabicPronunciation: "الْآخِرُ",
        transliteration: "Al-Âkhir",
        meaning: {
            en: "The Last",
            fr: "Le Dernier",
            ar: "الذي ليس بعده شيء"
        },
        reflection: {
            en: "The Prophet ﷺ explained it in the same du'a in Sahih Muslim 2713a: Allah is the Last, and there is nothing after Him. Al-Khattabi says He remains when creation is gone, and that the name doesn't mean He has an end.",
            fr: "Le Prophète ﷺ l'a expliqué dans la même invocation rapportée par Sahih Muslim 2713a : Allah est le Dernier, et il n'y a rien après Lui. Al-Khattabi dit qu'Il demeure quand la création a disparu, et que le nom ne veut pas dire qu'Il a une fin.",
            ar: "قال النبي ﷺ: «أَنْتَ الآخِرُ فَلَيْسَ بَعْدَكَ شَىْءٌ» (مسلم 2713). وقال الخطابي: «هو الباقي بعد فناء الخلق، وليس معنى الآخر ما له الانتهاء»."
        },
        sources: [
            { scholar: "Muslim", work: "Sahih Muslim", ref: "2713a", url: "https://sunnah.com/muslim:2713a" },
            { scholar: "As-Sa'di", work: "Taysir al-Karim ar-Rahman", ref: "837", url: "https://shamela.ws/book/42/1915" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "88", url: "https://shamela.ws/book/95700/133" }
        ],
        where: {
            kind: "quran",
            ref: "57:3",
            text: "هُوَ ٱلْأَوَّلُ وَٱلْـَٔاخِرُ وَٱلظَّـٰهِرُ وَٱلْبَاطِنُ",
            url: "https://quran.com/57/3",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        },
        pairedWith: {
            number: 73,
            alone: false,
            sources: [
                { scholar: "At-Tamimi", work: "Mu'taqad Ahl as-Sunnah fi Asma' Allah al-Husna", ref: "325", url: "https://shamela.ws/book/12074/276" }
            ]
        }
    },
    {
        number: 75,
        arabic: "ٱلظَّٰهِرُ",
        arabicPronunciation: "الظَّاهِرُ",
        transliteration: "Az-Zâhir",
        meaning: {
            en: "The Manifest, above Everything",
            fr: "L'Apparent, au-dessus de tout",
            ar: "الذي ليس فوقه شيء"
        },
        reflection: {
            en: "The Prophet ﷺ explained it in the same du'a in Sahih Muslim 2713a: there is nothing above Him. As-Sa'di says the name points to the greatness of His attributes, next to which everything fades, and to His being high above.",
            fr: "Le Prophète ﷺ l'a expliqué dans la même invocation rapportée par Sahih Muslim 2713a : il n'y a rien au-dessus de Lui. As-Sa'di dit que le nom indique la grandeur de Ses attributs, devant lesquels tout s'efface, et Son élévation.",
            ar: "قال النبي ﷺ: «أَنْتَ الظَّاهِرُ فَلَيْسَ فَوْقَكَ شَىْءٌ» (مسلم 2713). وقال السعدي: «يدل على عظمة صفاته، واضمحلال كل شيء عند عظمته من ذوات وصفات وعلى علوه»."
        },
        sources: [
            { scholar: "Muslim", work: "Sahih Muslim", ref: "2713a", url: "https://sunnah.com/muslim:2713a" },
            { scholar: "As-Sa'di", work: "Taysir al-Karim ar-Rahman", ref: "837", url: "https://shamela.ws/book/42/1915" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "170", url: "https://shamela.ws/book/10090/27" }
        ],
        where: {
            kind: "quran",
            ref: "57:3",
            text: "هُوَ ٱلْأَوَّلُ وَٱلْـَٔاخِرُ وَٱلظَّـٰهِرُ وَٱلْبَاطِنُ",
            url: "https://quran.com/57/3",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        },
        pairedWith: {
            number: 76,
            alone: false,
            sources: [
                { scholar: "At-Tamimi", work: "Mu'taqad Ahl as-Sunnah fi Asma' Allah al-Husna", ref: "325", url: "https://shamela.ws/book/12074/276" }
            ]
        }
    },
    {
        number: 76,
        arabic: "ٱلۡبَاطِنُ",
        arabicPronunciation: "الْبَاطِنُ",
        transliteration: "Al-Bâtin",
        meaning: {
            en: "The Hidden",
            fr: "Le Caché",
            ar: "الذي ليس دونه شيء"
        },
        reflection: {
            en: "The Prophet ﷺ explained it in the same du'a in Sahih Muslim 2713a: there is nothing beyond Him. As-Sa'di says the name points to His knowledge of secrets and of everything hidden, and to how near He is. The believers will see their Lord in the Hereafter (75:22-23; Sahih al-Bukhari 7437).",
            fr: "Le Prophète ﷺ l'a expliqué dans la même invocation rapportée par Sahih Muslim 2713a : il n'y a rien au-delà de Lui. As-Sa'di dit que le nom indique Sa connaissance des secrets et de tout ce qui est caché, et Sa proximité. Les croyants verront leur Seigneur dans l'au-delà (75:22-23 ; Sahih al-Bukhari 7437).",
            ar: "قال النبي ﷺ: «أَنْتَ الْبَاطِنُ فَلَيْسَ دُونَكَ شَىْءٌ» (مسلم 2713). وقال السعدي: «يدل على اطلاعه على السرائر، والضمائر، والخبايا، والخفايا، ودقائق الأشياء، كما يدل على كمال قربه ودنوه». ويرى المؤمنون ربهم في الآخرة (القيامة: 22-23، صحيح البخاري 7437)."
        },
        sources: [
            { scholar: "Muslim", work: "Sahih Muslim", ref: "2713a", url: "https://sunnah.com/muslim:2713a" },
            { scholar: "As-Sa'di", work: "Taysir al-Karim ar-Rahman", ref: "837", url: "https://shamela.ws/book/42/1915" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "170", url: "https://shamela.ws/book/10090/27" }
        ],
        where: {
            kind: "quran",
            ref: "57:3",
            text: "هُوَ ٱلْأَوَّلُ وَٱلْـَٔاخِرُ وَٱلظَّـٰهِرُ وَٱلْبَاطِنُ",
            url: "https://quran.com/57/3",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        },
        pairedWith: {
            number: 75,
            alone: false,
            sources: [
                { scholar: "At-Tamimi", work: "Mu'taqad Ahl as-Sunnah fi Asma' Allah al-Husna", ref: "325", url: "https://shamela.ws/book/12074/276" }
            ]
        }
    },
    {
        number: 77,
        arabic: "ٱلۡوَالِي",
        arabicPronunciation: "الْوَالِي",
        transliteration: "Al-Wâlî",
        meaning: {
            en: "The One in Charge of Everything",
            fr: "Celui qui gouverne tout",
            ar: "المالك للأشياء، والمتولي لها"
        },
        reflection: {
            en: "Al-Khattabi says al-Wâlî owns all things and is in charge of them. He turns them as He wills, and His command and His judgment are carried out in them.",
            fr: "Al-Khattabi dit qu'al-Wâlî possède toutes les choses et en a la charge. Il en dispose comme Il veut, et Son ordre et Son jugement s'y accomplissent.",
            ar: "قال الخطابي: «هو المالك للأشياء، والمتولي لها»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "89", url: "https://shamela.ws/book/95700/134" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "13:11",
                text: "وَمَا لَهُم مِّن دُونِهِۦ مِن وَالٍ",
                url: "https://quran.com/13/11"
            },
            note: {
                en: "The Qur'an has the word without naming Allah by it: people have no wâlî besides Him (13:11).",
                fr: "Le Coran contient le mot sans en faire un nom d'Allah : les gens n'ont pas de wâlî en dehors de Lui (13:11).",
                ar: "وورد اللفظ في القرآن من غير تسمية (الرعد: 11)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        }
    },
    {
        number: 78,
        arabic: "ٱلۡمُتَعَالِي",
        arabicPronunciation: "الْمُتَعَالِي",
        transliteration: "Al-Muta'âlî",
        meaning: {
            en: "The Supremely Exalted",
            fr: "Le Sublime",
            ar: "المتنزه عن صفات المخلوقين"
        },
        reflection: {
            en: "Al-Khattabi says al-Muta'âlî is far above the attributes of created beings, and above being equal to them in anything. It can also mean the One who is high above His creation. Al-Ghazali calls it a stronger form of al-'Aliyy.",
            fr: "Al-Khattabi dit qu'al-Muta'âlî est bien au-dessus des attributs des créatures, et bien au-dessus de leur être égal en quoi que ce soit. Le nom peut aussi vouloir dire Celui qui est élevé au-dessus de Sa création. Al-Ghazali y voit une forme plus forte d'al-'Aliyy.",
            ar: "قال الخطابي: «هو المتنزه عن صفات المخلوقين، تعالى أن يوصف بها، وارتفع عن مساواتهم في شيء منها، وقد يكون بمعنى العالي فوق خلقه»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "89", url: "https://shamela.ws/book/95700/134" },
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "142", url: "https://shamela.ws/book/6465/119" }
        ],
        where: {
            kind: "quran",
            ref: "13:9",
            text: "عَـٰلِمُ ٱلْغَيْبِ وَٱلشَّهَـٰدَةِ ٱلْكَبِيرُ ٱلْمُتَعَالِ",
            url: "https://quran.com/13/9",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 79,
        arabic: "ٱلۡبَرُّ",
        arabicPronunciation: "الْبَرُّ",
        transliteration: "Al-Barr",
        meaning: {
            en: "The Good and Kind",
            fr: "Le Bienfaisant",
            ar: "العطوف على عباده، المحسن إليهم"
        },
        reflection: {
            en: "Al-Khattabi says al-Barr is tender to His servants and good to them. His goodness reaches all His creation, so He doesn't hold back their provision. He multiplies the reward of the one who does good, and pardons the one who does wrong.",
            fr: "Al-Khattabi dit qu'al-Barr est tendre envers Ses serviteurs et bon avec eux. Sa bonté atteint toute Sa création, et Il ne retient donc pas leur subsistance. Il multiplie la récompense de celui qui fait le bien, et pardonne à celui qui fait le mal.",
            ar: "قال الخطابي: «هو العطوف على عباده، المحسن إليهم، عم ببره جميع خلقه، فلم يبخل عليهم برزقه»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "89", url: "https://shamela.ws/book/95700/134" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "90", url: "https://shamela.ws/book/95700/135" }
        ],
        where: {
            kind: "quran",
            ref: "52:28",
            text: "إِنَّهُۥ هُوَ ٱلْبَرُّ ٱلرَّحِيمُ",
            url: "https://quran.com/52/28",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 80,
        arabic: "ٱلتَّوَّابُ",
        arabicPronunciation: "التَّوَّابُ",
        transliteration: "At-Tawwâb",
        meaning: {
            en: "The One Who Always Accepts Repentance",
            fr: "Celui qui accueille sans cesse le repentir",
            ar: "يتوب على عبده، ويقبل توبته"
        },
        reflection: {
            en: "Al-Khattabi says at-Tawwâb accepts His servant's repentance, and each time it comes again, He accepts it again. As-Sa'di says Allah turns to a servant twice. First He puts repentance in his heart, and then He accepts it and wipes out the sins.",
            fr: "Al-Khattabi dit qu'at-Tawwâb accepte le repentir de Son serviteur, et que chaque fois qu'il revient, Il l'accepte de nouveau. As-Sa'di dit qu'Allah revient deux fois vers le serviteur. D'abord Il met le repentir dans son cœur, puis Il l'accepte et efface les péchés.",
            ar: "قال الخطابي: «هو الذي يتوب على عبده، ويقبل توبته كلما تكررت التوبة تكرر القبول»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "90", url: "https://shamela.ws/book/95700/135" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "176", url: "https://shamela.ws/book/10090/37" }
        ],
        where: {
            kind: "quran",
            ref: "2:37",
            text: "إِنَّهُۥ هُوَ ٱلتَّوَّابُ ٱلرَّحِيمُ",
            url: "https://quran.com/2/37",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 81,
        arabic: "ٱلۡمُنتَقِمُ",
        arabicPronunciation: "الْمُنْتَقِمُ",
        transliteration: "Al-Muntaqim",
        meaning: {
            en: "The One Who Takes Retribution",
            fr: "Celui qui châtie les coupables",
            ar: "يبالغ في العقوبة لمن شاء"
        },
        reflection: {
            en: "Al-Ghazali says al-Muntaqim breaks tyrants and punishes wrongdoers hard, after He has warned them and given them time. Ibn Taymiyyah says it isn't one of the names established from the Prophet ﷺ, and that the Qur'an only uses it with a limit, as in 32:22, where it's about the guilty. Ibn al-Qayyim says it's only used together with al-'Afuww.",
            fr: "Al-Ghazali dit qu'al-Muntaqim brise les tyrans et punit durement les coupables, après les avoir avertis et leur avoir laissé du temps. Ibn Taymiyyah dit que ce n'est pas un des noms établis d'après le Prophète ﷺ, et que le Coran ne l'emploie qu'avec une restriction, comme en 32:22, où il s'agit des criminels. Ibn al-Qayyim dit qu'on ne l'emploie qu'avec al-'Afuww.",
            ar: "قال الغزالي: «هو الذي يقصم ظهور العتاة وينكل بالجناة ويشدد العقاب على الطغاة وذلك بعد الإعذار والإنذار وبعد التمكين والإمهال». وقال ابن تيمية: «ليس من أسماء الله الحسنى الثابتة عن النبي صلى الله عليه وسلم وإنما جاء في القرآن مقيدا». وذكر ابن القيم أنه لا يُطلق إلا مقرونًا بالعفو."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "90", url: "https://shamela.ws/book/95700/135" },
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "139", url: "https://shamela.ws/book/6465/116" },
            { scholar: "Ibn Taymiyyah", work: "Majmu' al-Fatawa", ref: "8/96", url: "https://shamela.ws/book/7289/3811" },
            { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", ref: "1/294", url: "https://shamela.ws/book/145410/392" },
            { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", ref: "1/295", url: "https://shamela.ws/book/145410/393" }
        ],
        where: {
            kind: "form",
            ref: "32:22",
            text: "إِنَّا مِنَ ٱلْمُجْرِمِينَ مُنتَقِمُونَ",
            url: "https://quran.com/32/22",
            note: {
                en: "Ibn Hajar counts it among the names in the Qur'an. Ibn Taymiyyah says the Qur'an only uses it with a limit, as in 32:22, and that it isn't an established name.",
                fr: "Ibn Hajar le compte parmi les noms du Coran. Ibn Taymiyyah dit que le Coran ne l'emploie qu'avec une restriction, comme en 32:22, et que ce n'est pas un nom établi.",
                ar: "عدّه ابن حجر من الأسماء التي في القرآن. وقال ابن تيمية إنه لم يرد في القرآن إلا مقيدًا (السجدة: 22)، وإنه ليس من الأسماء الثابتة."
            },
            sources: [
                { scholar: "Ibn Taymiyyah", work: "Majmu' al-Fatawa", ref: "8/96", url: "https://shamela.ws/book/7289/3811" },
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/219", url: "https://shamela.ws/book/1673/6591" }
            ]
        },
        pairedWith: {
            number: 82,
            alone: false,
            sources: [
                { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", ref: "1/294", url: "https://shamela.ws/book/145410/392" },
                { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", ref: "1/295", url: "https://shamela.ws/book/145410/393" },
                { scholar: "Ibn Uthaymin", work: "Majmu' Fatawa wa-Rasa'il", ref: "7/246", url: "https://shamela.ws/book/12293/2039" }
            ]
        }
    },
    {
        number: 82,
        arabic: "ٱلۡعَفُوُّ",
        arabicPronunciation: "الْعَفُوُّ",
        transliteration: "Al-'Afuww",
        meaning: {
            en: "The Pardoner, Who Erases Sins",
            fr: "Celui qui efface les péchés",
            ar: "يمحو السيئات ويتجاوز عن المعاصي"
        },
        reflection: {
            en: "Al-Ghazali says al-'Afuww wipes out bad deeds and overlooks sins. He compares it with al-Ghafûr: to forgive is to cover a sin, and to pardon is to erase it, and erasing goes further than covering.",
            fr: "Al-Ghazali dit qu'al-'Afuww efface les mauvaises actions et passe sur les péchés. Il le compare à al-Ghafûr : pardonner, c'est couvrir un péché, et effacer, c'est l'enlever, et effacer va plus loin que couvrir.",
            ar: "قال الغزالي: «هو الذي يمحو السيئات ويتجاوز عن المعاصي». وقال: «الغفران ينبئ عن الستر والعفو ينبئ عن المحو والمحو أبلغ من الستر»."
        },
        sources: [
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "140", url: "https://shamela.ws/book/6465/117" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "90", url: "https://shamela.ws/book/95700/135" }
        ],
        where: {
            kind: "quran",
            ref: "22:60",
            text: "إِنَّ ٱللَّهَ لَعَفُوٌّ غَفُورٌ",
            url: "https://quran.com/22/60",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        },
        pairedWith: {
            number: 81,
            alone: true,
            sources: [
                { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", ref: "1/295", url: "https://shamela.ws/book/145410/393" },
                { scholar: "Ibn Uthaymin", work: "Majmu' Fatawa wa-Rasa'il", ref: "7/246", url: "https://shamela.ws/book/12293/2039" }
            ]
        }
    },
    {
        number: 83,
        arabic: "ٱلرَّءُوفُ",
        arabicPronunciation: "الرَّءُوفُ",
        transliteration: "Ar-Ra'ûf",
        meaning: {
            en: "The Most Compassionate",
            fr: "Le Très Compatissant",
            ar: "الرحيم العاطف برأفته على عباده"
        },
        reflection: {
            en: "Al-Khattabi says ar-Ra'ûf is merciful and tender to His servants. He explains how ra'fa differs from mercy: mercy can come through something a person dislikes, for his own good, and ra'fa hardly ever does.",
            fr: "Al-Khattabi dit qu'ar-Ra'ûf est miséricordieux et tendre envers Ses serviteurs. Il explique ce qui distingue la ra'fa de la miséricorde : la miséricorde peut passer par une chose qu'on n'aime pas, pour son propre bien, et la ra'fa presque jamais.",
            ar: "قال الخطابي: «هو الرحيم العاطف برأفته على عباده». وقال: «تكون الرحمة في الكراهة للمصلحة، ولا تكاد الرأفة تكون في الكراهة»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "91", url: "https://shamela.ws/book/95700/136" }
        ],
        where: {
            kind: "quran",
            ref: "59:10",
            text: "رَبَّنَآ إِنَّكَ رَءُوفٌ رَّحِيمٌ",
            url: "https://quran.com/59/10",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 84,
        arabic: "مَٰلِكُ ٱلۡمُلۡكِ",
        arabicPronunciation: "مَالِكُ الْمُلْكِ",
        transliteration: "Mâlikul-Mulk",
        meaning: {
            en: "The Owner of All Dominion",
            fr: "Le Maître de toute royauté",
            ar: "الملك بيده يؤتيه من يشاء"
        },
        reflection: {
            en: "Al-Khattabi says all dominion is in Allah's hand and He gives it to whom He wills. It can also mean the King over all kings, he adds, or the One left with all dominion on the Day when nobody else lays claim to it.",
            fr: "Al-Khattabi dit que toute royauté est dans la main d'Allah et qu'Il la donne à qui Il veut. Le nom peut aussi vouloir dire le Roi de tous les rois, ajoute-t-il, ou Celui à qui revient toute royauté le Jour où personne d'autre n'y prétend.",
            ar: "قال الخطابي: «معناه أن الملك بيده يؤتيه من يشاء»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "91", url: "https://shamela.ws/book/95700/136" }
        ],
        where: {
            kind: "form",
            ref: "3:26",
            text: "قُلِ ٱللَّهُمَّ مَـٰلِكَ ٱلْمُلْكِ",
            url: "https://quran.com/3/26",
            note: {
                en: "Ibn Uthaymin counts it with the names that come joined to another word (3:26).",
                fr: "Ibn Uthaymin le compte parmi les noms joints à un autre mot (3:26).",
                ar: "عدّه ابن عثيمين من الأسماء المضافة (آل عمران: 26)."
            },
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        }
    },
    {
        number: 85,
        arabic: "ذُو ٱلۡجَلَٰلِ وَٱلۡإِكۡرَامِ",
        arabicPronunciation: "ذُو الْجَلَالِ وَالْإِكْرَامِ",
        transliteration: "Dhul-Jalâli wal-Ikrâm",
        meaning: {
            en: "The Lord of Majesty and Honour",
            fr: "Le Détenteur de la majesté et de l'honneur",
            ar: "مستحق أن يجل ويكرم"
        },
        reflection: {
            en: "Al-Khattabi says it means that Allah deserves to be glorified and honoured, so nobody should deny Him. It can also mean, he adds, that He honours those close to Him and raises their ranks.",
            fr: "Al-Khattabi dit que cela veut dire qu'Allah mérite d'être glorifié et honoré, et que personne ne doit Le renier. Cela peut aussi vouloir dire, ajoute-t-il, qu'Il honore Ses proches et élève leurs rangs.",
            ar: "قال الخطابي: «أن الله جل وعز مستحق أن يجل ويكرم»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "91", url: "https://shamela.ws/book/95700/136" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "92", url: "https://shamela.ws/book/95700/137" }
        ],
        where: {
            kind: "form",
            ref: "55:27",
            text: "وَيَبْقَىٰ وَجْهُ رَبِّكَ ذُو ٱلْجَلَـٰلِ وَٱلْإِكْرَامِ",
            url: "https://quran.com/55/27",
            note: {
                en: "Ibn Uthaymin counts it with the names that come joined to another word (55:27).",
                fr: "Ibn Uthaymin le compte parmi les noms joints à un autre mot (55:27).",
                ar: "عدّه ابن عثيمين من الأسماء المضافة (الرحمن: 27)."
            },
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        }
    },
    {
        number: 86,
        arabic: "ٱلۡمُقۡسِطُ",
        arabicPronunciation: "الْمُقْسِطُ",
        transliteration: "Al-Muqsit",
        meaning: {
            en: "The Equitable",
            fr: "L'Équitable",
            ar: "العادل في حكمه ولا يحيف ولا يجور"
        },
        reflection: {
            en: "Al-Khattabi says al-Muqsit is just in His judgment and never unfair. Al-Ghazali says He gives the wronged person his right back from the one who wronged him.",
            fr: "Al-Khattabi dit qu'al-Muqsit est juste dans Son jugement et jamais inéquitable. Al-Ghazali dit qu'Il rend à l'opprimé son droit pris par l'oppresseur.",
            ar: "قال الخطابي: «هو العادل في حكمه ولا يحيف ولا يجور». وقال الغزالي: «هو الذي ينتصف للمظلوم من الظالم»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "92", url: "https://shamela.ws/book/95700/137" },
            { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", ref: "142", url: "https://shamela.ws/book/6465/119" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "21:47",
                text: "وَنَضَعُ ٱلْمَوَٰزِينَ ٱلْقِسْطَ لِيَوْمِ ٱلْقِيَـٰمَةِ",
                url: "https://quran.com/21/47"
            },
            note: {
                en: "The Qur'an speaks of the just scales He will set up (21:47).",
                fr: "Le Coran parle des balances justes qu'Il placera (21:47).",
                ar: "وورد في القرآن وصف الموازين التي يضعها بالقسط (الأنبياء: 47)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        }
    },
    {
        number: 87,
        arabic: "ٱلۡجَامِعُ",
        arabicPronunciation: "الْجَامِعُ",
        transliteration: "Al-Jâmi'",
        meaning: {
            en: "The Gatherer",
            fr: "Celui qui rassemble",
            ar: "يجمع الخلائق ليوم لا ريب فيه"
        },
        reflection: {
            en: "Al-Khattabi says al-Jâmi' gathers creation for a day in which there is no doubt, after souls have left their bodies and limbs have scattered, to repay those who did evil for what they did and those who did good with the best.",
            fr: "Al-Khattabi dit qu'al-Jâmi' rassemble la création pour un jour dont on ne peut douter, après que les âmes ont quitté les corps et que les membres se sont dispersés, pour rétribuer ceux qui ont fait le mal selon ce qu'ils ont fait et ceux qui ont fait le bien par le meilleur.",
            ar: "قال الخطابي: «هو الذي يجمع الخلائق ليوم لا ريب فيه بعد مفارقة الأرواح الأبدان»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "92", url: "https://shamela.ws/book/95700/137" }
        ],
        where: {
            kind: "form",
            ref: "3:9",
            text: "رَبَّنَآ إِنَّكَ جَامِعُ ٱلنَّاسِ لِيَوْمٍ لَّا رَيْبَ فِيهِ",
            url: "https://quran.com/3/9",
            note: {
                en: "Ibn Hajar points out that the Qur'an has it joined to another word, the One who gathers mankind (3:9).",
                fr: "Ibn Hajar signale que le Coran le joint à un autre mot, Celui qui rassemble les gens (3:9).",
                ar: "ذكر ابن حجر أنه ورد في القرآن مضافًا إلى الناس (آل عمران: 9)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" }
            ]
        }
    },
    {
        number: 88,
        arabic: "ٱلۡغَنِيُّ",
        arabicPronunciation: "الْغَنِيُّ",
        transliteration: "Al-Ghaniyy",
        meaning: {
            en: "The Free of All Need",
            fr: "Celui qui se passe de tout",
            ar: "استغنى عن الخلق وعن نصرتهم"
        },
        reflection: {
            en: "Al-Khattabi says al-Ghaniyy does without creation, and without their help and support in His kingdom. He has no need of them, and they are poor and in need of Him.",
            fr: "Al-Khattabi dit qu'al-Ghaniyy Se passe de la création, et de son aide et de son soutien dans Son royaume. Il n'a aucun besoin d'eux, et ils sont pauvres et ont besoin de Lui.",
            ar: "قال الخطابي: «هو الذي استغنى عن الخلق وعن نصرتهم وتأييدهم لملكه فليست به حاجة إليهم، وهم إليه فقراء»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "92", url: "https://shamela.ws/book/95700/137" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "93", url: "https://shamela.ws/book/95700/138" }
        ],
        where: {
            kind: "quran",
            ref: "35:15",
            text: "وَٱللَّهُ هُوَ ٱلْغَنِىُّ ٱلْحَمِيدُ",
            url: "https://quran.com/35/15",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 89,
        arabic: "ٱلۡمُغۡنِي",
        arabicPronunciation: "الْمُغْنِي",
        transliteration: "Al-Mughnî",
        meaning: {
            en: "The Enricher",
            fr: "Celui qui enrichit",
            ar: "جبر مفاقر الخلق وساق إليهم أرزاقهم"
        },
        reflection: {
            en: "Al-Khattabi says al-Mughnî fills the needs of creation, brings them their provision and makes them in need of no one but Him. As-Sa'di adds that He enriches the hearts of those close to Him with knowledge of Him and with faith.",
            fr: "Al-Khattabi dit qu'al-Mughnî comble les besoins de la création, leur apporte leur subsistance et fait qu'ils n'ont besoin de personne d'autre que Lui. As-Sa'di ajoute qu'Il enrichit le cœur de Ses proches de Sa connaissance et de la foi.",
            ar: "قال الخطابي: «هو الذي جبر مفاقر الخلق وساق إليهم أرزاقهم وأغناهم عمن سواه»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "93", url: "https://shamela.ws/book/95700/138" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "220", url: "https://shamela.ws/book/10090/92" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "53:48",
                text: "وَأَنَّهُۥ هُوَ أَغْنَىٰ وَأَقْنَىٰ",
                url: "https://quran.com/53/48"
            },
            note: {
                en: "The Qur'an says it of Allah with a verb (53:48).",
                fr: "Le Coran le dit d'Allah avec un verbe (53:48).",
                ar: "وورد في القرآن فعلًا (النجم: 48)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        }
    },
    {
        number: 90,
        arabic: "ٱلۡمَانِعُ",
        arabicPronunciation: "الْمَانِعُ",
        transliteration: "Al-Mâni'",
        meaning: {
            en: "The One Who Holds Back",
            fr: "Celui qui retient",
            ar: "يمنع ما أحب منعه"
        },
        reflection: {
            en: "Az-Zajjaj says al-Mâni' holds back what He wants to hold back and gives what He wants to give, and when He holds back it's wisdom and for the good. Al-Khattabi adds another sense: the One who shields those close to Him from their enemies. Ibn al-Qayyim says al-Mâni' is only used together with al-Mu'tî, the Giver.",
            fr: "Az-Zajjaj dit qu'al-Mâni' retient ce qu'Il veut retenir et donne ce qu'Il veut donner, et que lorsqu'Il retient, c'est par sagesse et pour le bien. Al-Khattabi ajoute un autre sens : Celui qui défend Ses proches contre leurs ennemis. Ibn al-Qayyim dit qu'on n'emploie al-Mâni' qu'avec al-Mu'tî, Celui qui donne.",
            ar: "قال الزجاج: «هو الذي يمنع ما أحب منعه ويعطي ما أحب عطاءه». وقال الخطابي: «منعه حكمة، وعطاؤه جود ورحمة». وذكر ابن القيم أنه لا يُطلق إلا مقرونًا بالمعطي."
        },
        sources: [
            { scholar: "Az-Zajjaj", work: "Tafsir Asma' Allah al-Husna", ref: "63", url: "https://shamela.ws/book/6468/43" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "94", url: "https://shamela.ws/book/95700/139" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "93", url: "https://shamela.ws/book/95700/138" },
            { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", ref: "1/294", url: "https://shamela.ws/book/145410/392" },
            { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", ref: "1/295", url: "https://shamela.ws/book/145410/393" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "Sahih al-Bukhari 844",
                text: "لاَ مَانِعَ لِمَا أَعْطَيْتَ، وَلاَ مُعْطِيَ لِمَا مَنَعْتَ",
                url: "https://sunnah.com/bukhari:844"
            },
            note: {
                en: "The meaning is in a du'a of the Prophet ﷺ after the prayer (Sahih al-Bukhari 844).",
                fr: "Le sens se trouve dans une invocation du Prophète ﷺ après la prière (Sahih al-Bukhari 844).",
                ar: "وورد معناه في دعاء النبي ﷺ دبر الصلاة (صحيح البخاري 844)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/219", url: "https://shamela.ws/book/1673/6591" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        },
        pairedWith: {
            number: null,
            arabic: "الْمُعْطِي",
            transliteration: "Al-Mu'tî",
            meaning: {
                en: "The Giver",
                fr: "Celui qui donne",
                ar: "الممكن من نعمه"
            },
            alone: false,
            sources: [
                { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", ref: "1/294", url: "https://shamela.ws/book/145410/392" },
                { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", ref: "1/295", url: "https://shamela.ws/book/145410/393" },
                { scholar: "Ibn Taymiyyah", work: "Majmu' al-Fatawa", ref: "8/95", url: "https://shamela.ws/book/7289/3810" },
                { scholar: "Al-Halimi", work: "al-Asma' was-Sifat of al-Bayhaqi", ref: "1/191", url: "https://shamela.ws/book/9270/140" },
                { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "171", url: "https://shamela.ws/book/10090/30" },
                { scholar: "Ibn Uthaymin", work: "Majmu' Fatawa wa-Rasa'il", ref: "7/246", url: "https://shamela.ws/book/12293/2039" }
            ]
        }
    },
    {
        number: 91,
        arabic: "ٱلضَّارُّ",
        arabicPronunciation: "الضَّارُّ",
        transliteration: "Ad-Dârr",
        meaning: {
            en: "The One with Power to Harm",
            fr: "Celui qui a le pouvoir de nuire",
            ar: "القادر على ضر من شاء"
        },
        reflection: {
            en: "Al-Khattabi says ad-Dârr and an-Nâfi' are best said together, because the two describe Allah's power to benefit whom He wills and to harm whom He wills. Ibn al-Qayyim says ad-Dârr isn't used without an-Nâfi'. Al-Khattabi adds that the pair shows that good and ill both come from Allah.",
            fr: "Al-Khattabi dit qu'il est bon de dire ad-Dârr et an-Nâfi' ensemble, parce que les deux décrivent le pouvoir d'Allah de faire du bien à qui Il veut et de nuire à qui Il veut. Ibn al-Qayyim dit qu'on n'emploie pas ad-Dârr sans an-Nâfi'. Al-Khattabi ajoute que la paire montre que le bien et le mal viennent d'Allah.",
            ar: "قال الخطابي في الضار النافع: «في اجتماعهما وصفا له بالقدرة على نفع من شاء، وضر من شاء». وذكر ابن القيم أن الضار لا يُطلق إلا مقرونًا بالنافع."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "94", url: "https://shamela.ws/book/95700/139" },
            { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", ref: "1/294", url: "https://shamela.ws/book/145410/392" },
            { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", ref: "1/295", url: "https://shamela.ws/book/145410/393" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "48:11",
                text: "قُلْ فَمَن يَمْلِكُ لَكُم مِّنَ ٱللَّهِ شَيْـًٔا إِنْ أَرَادَ بِكُمْ ضَرًّا أَوْ أَرَادَ بِكُمْ نَفْعًۢا",
                url: "https://quran.com/48/11"
            },
            note: {
                en: "The Qur'an speaks of Allah intending harm or benefit (48:11).",
                fr: "Le Coran parle d'Allah voulant un mal ou un bien (48:11).",
                ar: "وورد في القرآن إرادة الضر والنفع (الفتح: 11)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/219", url: "https://shamela.ws/book/1673/6591" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        },
        pairedWith: {
            number: 92,
            alone: false,
            sources: [
                { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", ref: "1/294", url: "https://shamela.ws/book/145410/392" },
                { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", ref: "1/295", url: "https://shamela.ws/book/145410/393" },
                { scholar: "Al-Halimi", work: "al-Asma' was-Sifat of al-Bayhaqi", ref: "1/187", url: "https://shamela.ws/book/9270/137" },
                { scholar: "Ibn Taymiyyah", work: "Majmu' al-Fatawa", ref: "8/95", url: "https://shamela.ws/book/7289/3810" },
                { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "171", url: "https://shamela.ws/book/10090/30" },
                { scholar: "Ibn Uthaymin", work: "Majmu' Fatawa wa-Rasa'il", ref: "7/246", url: "https://shamela.ws/book/12293/2039" }
            ]
        }
    },
    {
        number: 92,
        arabic: "ٱلنَّافِعُ",
        arabicPronunciation: "النَّافِعُ",
        transliteration: "An-Nâfi'",
        meaning: {
            en: "The One with Power to Benefit",
            fr: "Celui qui a le pouvoir de faire du bien",
            ar: "القادر على نفع من شاء"
        },
        reflection: {
            en: "As-Sa'di says Allah benefits whom He wills of His servants, in their religion and in this life, and has made the way to it easy for them. Al-Khattabi adds that in His wisdom He even turns what harms into a benefit, so He can heal with a deadly poison when He wills.",
            fr: "As-Sa'di dit qu'Allah fait du bien à qui Il veut parmi Ses serviteurs, dans leur religion et dans cette vie, et leur en a facilité le chemin. Al-Khattabi ajoute que, dans Sa sagesse, Il change même ce qui nuit en bienfait, si bien qu'Il guérit par un poison mortel quand Il veut.",
            ar: "قال السعدي: «النافع لمن شاء من عباده بالمنافع الدينية والدنيوية»."
        },
        sources: [
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "213", url: "https://shamela.ws/book/10090/84" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "94", url: "https://shamela.ws/book/95700/139" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "95", url: "https://shamela.ws/book/95700/140" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "48:11",
                text: "قُلْ فَمَن يَمْلِكُ لَكُم مِّنَ ٱللَّهِ شَيْـًٔا إِنْ أَرَادَ بِكُمْ ضَرًّا أَوْ أَرَادَ بِكُمْ نَفْعًۢا",
                url: "https://quran.com/48/11"
            },
            note: {
                en: "The Qur'an speaks of Allah intending harm or benefit (48:11).",
                fr: "Le Coran parle d'Allah voulant un mal ou un bien (48:11).",
                ar: "وورد في القرآن إرادة الضر والنفع (الفتح: 11)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/219", url: "https://shamela.ws/book/1673/6591" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        },
        pairedWith: {
            number: 91,
            alone: true,
            sources: [
                { scholar: "Al-Halimi", work: "al-Asma' was-Sifat of al-Bayhaqi", ref: "1/187", url: "https://shamela.ws/book/9270/137" },
                { scholar: "Ibn Uthaymin", work: "Majmu' Fatawa wa-Rasa'il", ref: "7/246", url: "https://shamela.ws/book/12293/2039" },
                { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", ref: "1/295", url: "https://shamela.ws/book/145410/393" },
                { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "171", url: "https://shamela.ws/book/10090/30" }
            ]
        }
    },
    {
        number: 93,
        arabic: "ٱلنُّورُ",
        arabicPronunciation: "النُّورُ",
        transliteration: "An-Nûr",
        meaning: {
            en: "The Light",
            fr: "La Lumière",
            ar: "نور السماوات والأرض"
        },
        reflection: {
            en: "As-Sa'di says light is His attribute, and He is the light of the heavens and the earth. He lit the hearts of those who know Him with faith, and lit the heavens and the earth with the lights He put in them. The light of faith in a believer's heart is created, he warns, and isn't the light of Allah Himself.",
            fr: "As-Sa'di dit que la lumière est Son attribut, et qu'Il est la lumière des cieux et de la terre. Il a éclairé par la foi le cœur de ceux qui Le connaissent, et éclairé les cieux et la terre par les lumières qu'Il y a mises. La lumière de la foi dans le cœur du croyant est créée, prévient-il, et n'est pas la lumière d'Allah Lui-même.",
            ar: "قال السعدي: «وهو نور السماوات والأرض الذي نور قلوب العارفين بمعرفته، والإيمان به»."
        },
        sources: [
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "240", url: "https://shamela.ws/book/10090/117" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "241", url: "https://shamela.ws/book/10090/118" }
        ],
        where: {
            kind: "form",
            ref: "24:35",
            text: "ٱللَّهُ نُورُ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ",
            url: "https://quran.com/24/35",
            note: {
                en: "Ibn Hajar points out that the Qur'an has it joined to other words, the Light of the heavens and the earth (24:35).",
                fr: "Ibn Hajar signale que le Coran le joint à d'autres mots, la Lumière des cieux et de la terre (24:35).",
                ar: "ذكر ابن حجر أنه ورد في القرآن مضافًا إلى السماوات والأرض (النور: 35)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" }
            ]
        }
    },
    {
        number: 94,
        arabic: "ٱلۡهَادِي",
        arabicPronunciation: "الْهَادِي",
        transliteration: "Al-Hâdî",
        meaning: {
            en: "The Guide",
            fr: "Le Guide",
            ar: "من بهداه على من أراد من عباده"
        },
        reflection: {
            en: "Al-Khattabi says al-Hâdî gives His guidance to whom He wills of His servants and honours them with the light of tawhid. He also guides every animal to what is good for it, and shows it how to look for food and stay away from harm.",
            fr: "Al-Khattabi dit qu'al-Hâdî accorde Sa guidée à qui Il veut parmi Ses serviteurs et les honore de la lumière du tawhid. Il guide aussi chaque animal vers ce qui est bon pour lui, et lui montre comment chercher sa nourriture et éviter le danger.",
            ar: "قال الخطابي: «هو الذي من بهداه على من أراد من عباده، فخصه بهدايته، وأكرمه بنور توحيده»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "95", url: "https://shamela.ws/book/95700/140" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "96", url: "https://shamela.ws/book/95700/141" }
        ],
        where: {
            kind: "form",
            ref: "25:31",
            text: "وَكَفَىٰ بِرَبِّكَ هَادِيًا وَنَصِيرًا",
            url: "https://quran.com/25/31",
            note: {
                en: "It stands in 25:31 without the article. Ibn Hajar counts it as a name from the Qur'an, and Ibn Uthaymin leaves it out of his list.",
                fr: "Il se trouve en 25:31 sans l'article. Ibn Hajar le compte parmi les noms tirés du Coran, et Ibn Uthaymin ne le met pas dans sa liste.",
                ar: "ورد في الفرقان: 31 من غير تعريف. عدّه ابن حجر من الأسماء الواردة في القرآن، ولم يذكره ابن عثيمين في قائمته."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/219", url: "https://shamela.ws/book/1673/6591" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 95,
        arabic: "ٱلۡبَدِيعُ",
        arabicPronunciation: "الْبَدِيعُ",
        transliteration: "Al-Badî'",
        meaning: {
            en: "The Originator, Without Precedent",
            fr: "Celui qui crée sans modèle",
            ar: "خلق الخلق، وفطره مبدعا له مخترعا، لا على مثال سبق"
        },
        reflection: {
            en: "Al-Khattabi says al-Badî' made creation new, with no example before it. As-Sa'di adds that He made the heavens and the earth in the finest way, in a wonderful and firm order.",
            fr: "Al-Khattabi dit qu'al-Badî' a fait la création toute nouvelle, sans exemple avant elle. As-Sa'di ajoute qu'Il a fait les cieux et la terre de la plus belle manière, dans un ordre admirable et ferme.",
            ar: "قال الخطابي: «هو الذي خلق الخلق، وفطره مبدعا له مخترعا، لا على مثال سبق»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "96", url: "https://shamela.ws/book/95700/141" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "172", url: "https://shamela.ws/book/10090/32" }
        ],
        where: {
            kind: "form",
            ref: "2:117",
            text: "بَدِيعُ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ",
            url: "https://quran.com/2/117",
            note: {
                en: "Ibn Hajar points out that the Qur'an has it joined to other words, the Originator of the heavens and the earth (2:117).",
                fr: "Ibn Hajar signale que le Coran le joint à d'autres mots, le Créateur sans modèle des cieux et de la terre (2:117).",
                ar: "ذكر ابن حجر أنه ورد في القرآن مضافًا إلى السماوات والأرض (البقرة: 117)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/218", url: "https://shamela.ws/book/1673/6590" }
            ]
        }
    },
    {
        number: 96,
        arabic: "ٱلۡبَاقِي",
        arabicPronunciation: "الْبَاقِي",
        transliteration: "Al-Bâqî",
        meaning: {
            en: "The Everlasting",
            fr: "L'Éternel",
            ar: "لا تعترض عليه عوارض الزوال"
        },
        reflection: {
            en: "Al-Khattabi says al-Bâqî is never touched by decline, and His lasting has no limit. Paradise and the Fire will last too, he explains, but they were created after not existing, and Allah has no beginning.",
            fr: "Al-Khattabi dit qu'al-Bâqî n'est jamais touché par le déclin, et que Sa permanence n'a pas de limite. Le Paradis et le Feu dureront aussi, explique-t-il, mais ils ont été créés après n'avoir pas existé, et Allah n'a pas de commencement.",
            ar: "قال الخطابي: «هو الذي لا تعترض عليه عوارض الزوال وهو الذي بقاؤه غير متناه، ولا محدود»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "96", url: "https://shamela.ws/book/95700/141" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "55:27",
                text: "وَيَبْقَىٰ وَجْهُ رَبِّكَ",
                url: "https://quran.com/55/27"
            },
            note: {
                en: "The Qur'an says it of His Face with a verb (55:27).",
                fr: "Le Coran le dit de Son Visage avec un verbe (55:27).",
                ar: "وورد في القرآن فعلًا في وجهه سبحانه (الرحمن: 27)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/219", url: "https://shamela.ws/book/1673/6591" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        }
    },
    {
        number: 97,
        arabic: "ٱلۡوَارِثُ",
        arabicPronunciation: "الْوَارِثُ",
        transliteration: "Al-Wârith",
        meaning: {
            en: "The Inheritor",
            fr: "L'Héritier",
            ar: "الباقي بعد فناء الخلق، والمسترد أملاكهم"
        },
        reflection: {
            en: "Al-Khattabi says al-Wârith remains after creation is gone and takes back what they owned after they die. He has always owned all things, and He passes them on to whom He wills.",
            fr: "Al-Khattabi dit qu'al-Wârith demeure après la disparition de la création et reprend ce qu'ils possédaient après leur mort. Il a toujours possédé toutes les choses, et Il les transmet à qui Il veut.",
            ar: "قال الخطابي: «هو الباقي بعد فناء الخلق، والمسترد أملاكهم وموارثهم بعد موتهم»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "96", url: "https://shamela.ws/book/95700/141" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "97", url: "https://shamela.ws/book/95700/142" }
        ],
        where: {
            kind: "quran",
            ref: "15:23",
            text: "وَإِنَّا لَنَحْنُ نُحْىِۦ وَنُمِيتُ وَنَحْنُ ٱلْوَٰرِثُونَ",
            url: "https://quran.com/15/23",
            sources: [
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" }
            ]
        }
    },
    {
        number: 98,
        arabic: "ٱلرَّشِيدُ",
        arabicPronunciation: "الرَّشِيدُ",
        transliteration: "Ar-Rashîd",
        meaning: {
            en: "The One Who Guides to What Is Right",
            fr: "Celui qui guide vers la droiture",
            ar: "أرشد الخلق إلى مصالحهم"
        },
        reflection: {
            en: "Al-Khattabi says ar-Rashîd guided creation to what is good for them. It can also mean the One whose planning is straight and whose actions are right. As-Sa'di says His words are right guidance and His actions are right guidance.",
            fr: "Al-Khattabi dit qu'ar-Rashîd a guidé la création vers ce qui est bon pour elle. Le nom peut aussi vouloir dire Celui dont l'ordonnance est droite et dont les actes sont justes. As-Sa'di dit que Ses paroles sont droiture et que Ses actes sont droiture.",
            ar: "قال الخطابي: «هو الذي أرشد الخلق إلى مصالحهم». وقال السعدي: «الذي أقواله رشد، وأفعاله رشد»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "97", url: "https://shamela.ws/book/95700/142" },
            { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", ref: "205", url: "https://shamela.ws/book/10090/73" }
        ],
        where: {
            kind: "list",
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/219", url: "https://shamela.ws/book/1673/6591" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        }
    },
    {
        number: 99,
        arabic: "ٱلصَّبُورُ",
        arabicPronunciation: "الصَّبُورُ",
        transliteration: "As-Sabûr",
        meaning: {
            en: "The Most Patient",
            fr: "Le Très Patient",
            ar: "لا يعاجل العصاة بالانتقام منهم"
        },
        reflection: {
            en: "Al-Khattabi says as-Sabûr doesn't rush to punish those who disobey Him, and leaves it to a set time. That's close to al-Halîm, he says, with one difference: with as-Sabûr the disobedient aren't safe from punishment.",
            fr: "Al-Khattabi dit qu'as-Sabûr ne Se hâte pas de punir ceux qui Lui désobéissent, et le reporte à un terme fixé. C'est proche d'al-Halîm, dit-il, avec une différence : avec as-Sabûr, les désobéissants ne sont pas à l'abri du châtiment.",
            ar: "قال الخطابي: «هو الذي لا يعاجل العصاة بالانتقام منهم بل يؤخر ذلك إلى أجل مسمى ويمهلهم لوقت معلوم»."
        },
        sources: [
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "97", url: "https://shamela.ws/book/95700/142" },
            { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", ref: "98", url: "https://shamela.ws/book/95700/143" }
        ],
        where: {
            kind: "list",
            near: {
                ref: "Sahih al-Bukhari 6099",
                text: "لَيْسَ أَحَدٌ ـ أَوْ لَيْسَ شَىْءٌ ـ أَصْبَرَ عَلَى أَذًى سَمِعَهُ مِنَ اللَّهِ",
                url: "https://sunnah.com/bukhari:6099"
            },
            note: {
                en: "The meaning is in a hadith: nobody is more patient than Allah over harm He hears (Sahih al-Bukhari 6099).",
                fr: "Le sens se trouve dans un hadith : personne n'est plus patient qu'Allah face à une offense qu'Il entend (Sahih al-Bukhari 6099).",
                ar: "وورد معناه في حديث (صحيح البخاري 6099)."
            },
            sources: [
                { scholar: "Ibn Hajar", work: "Fath al-Bari", ref: "11/219", url: "https://shamela.ws/book/1673/6591" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "15", url: "https://shamela.ws/book/8874/19" },
                { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", ref: "16", url: "https://shamela.ws/book/8874/20" }
            ]
        }
    }
];

export const whereLabels = {
    quran: {
        en: "In the Qur'an as a name. Ibn Uthaymin counts it among the 81 names he gathered from the Qur'an.",
        fr: "Dans le Coran en tant que nom. Ibn Uthaymin le compte parmi les 81 noms qu'il a tirés du Coran.",
        ar: "ورد في القرآن اسمًا، وعدّه ابن عثيمين في الأسماء التي جمعها من القرآن، وهي 81 اسمًا."
    },
    hadith: {
        en: "In an authentic hadith as a name. Ibn Uthaymin counts it among the 18 names he gathered from the Sunnah.",
        fr: "Dans un hadith authentique en tant que nom. Ibn Uthaymin le compte parmi les 18 noms qu'il a tirés de la Sunna.",
        ar: "ورد في حديث صحيح اسمًا، وعدّه ابن عثيمين في الأسماء التي جمعها من السنة، وهي 18 اسمًا."
    },
    form: {
        en: "In the Qur'an joined to another word, or in another form.",
        fr: "Dans le Coran, joint à un autre mot ou sous une autre forme.",
        ar: "ورد في القرآن مضافًا أو بصيغة أخرى."
    },
    list: {
        en: "In the list at-Tirmidhi narrates (3507), which is graded da'if. Ibn Hajar says the Qur'an doesn't have it as a name, and Ibn Uthaymin leaves it out of the names he gathered from the Qur'an and the Sunnah.",
        fr: "Dans la liste que rapporte at-Tirmidhi (3507), jugée da'if. Ibn Hajar dit que le Coran ne le contient pas en tant que nom, et Ibn Uthaymin ne le compte pas parmi les noms qu'il a tirés du Coran et de la Sunna.",
        ar: "ورد في القائمة التي رواها الترمذي (3507)، وهي ضعيفة. قال ابن حجر إنه لم يقع في القرآن بصيغة الاسم، ولم يعدّه ابن عثيمين في الأسماء التي جمعها من القرآن والسنة."
    }
};

// The titles are written the way Shamela writes them.
export const books = [
    { scholar: "Al-Khattabi", work: "Sha'n ad-Du'a'", scholarAr: "الخطابي", workAr: "شأن الدعاء", url: "https://shamela.ws/book/95700" },
    { scholar: "Ibn al-Qayyim", work: "Bada'i' al-Fawa'id", scholarAr: "ابن القيم", workAr: "بدائع الفوائد", url: "https://shamela.ws/book/145410" },
    { scholar: "Ibn Uthaymin", work: "al-Qawa'id al-Muthla", scholarAr: "ابن عثيمين", workAr: "القواعد المثلى في صفات الله وأسمائه الحسنى", url: "https://shamela.ws/book/8874" },
    { scholar: "Az-Zajjaj", work: "Tafsir Asma' Allah al-Husna", scholarAr: "الزجاج", workAr: "تفسير أسماء الله الحسنى", url: "https://shamela.ws/book/6468" },
    { scholar: "Ibn Kathir", work: "Tafsir al-Qur'an al-'Azim", scholarAr: "ابن كثير", workAr: "تفسير ابن كثير", url: "https://shamela.ws/book/8473" },
    { scholar: "As-Sa'di", work: "Tafsir Asma' Allah al-Husna", scholarAr: "السعدي", workAr: "تفسير أسماء الله الحسنى", url: "https://shamela.ws/book/10090" },
    { scholar: "Al-Ghazali", work: "al-Maqsad al-Asna", scholarAr: "الغزالي", workAr: "المقصد الأسنى", url: "https://shamela.ws/book/6465" },
    { scholar: "Al-Halimi", work: "al-Asma' was-Sifat of al-Bayhaqi", scholarAr: "الحليمي", workAr: "الأسماء والصفات للبيهقي", url: "https://shamela.ws/book/9270" },
    { scholar: "Ibn Hajar", work: "Fath al-Bari", scholarAr: "ابن حجر", workAr: "فتح الباري بشرح البخاري", url: "https://shamela.ws/book/1673" },
    { scholar: "At-Tamimi", work: "Mu'taqad Ahl as-Sunnah fi Asma' Allah al-Husna", scholarAr: "التميمي", workAr: "معتقد أهل السنة والجماعة في أسماء الله الحسنى", url: "https://shamela.ws/book/12074" },
    { scholar: "As-Sa'di", work: "Taysir al-Karim ar-Rahman", scholarAr: "السعدي", workAr: "تيسير الكريم الرحمن", url: "https://shamela.ws/book/42" },
    { scholar: "Ibn Taymiyyah", work: "Majmu' al-Fatawa", scholarAr: "ابن تيمية", workAr: "مجموع الفتاوى", url: "https://shamela.ws/book/7289" },
    { scholar: "Ibn Uthaymin", work: "Majmu' Fatawa wa-Rasa'il", scholarAr: "ابن عثيمين", workAr: "مجموع فتاوى ورسائل العثيمين", url: "https://shamela.ws/book/12293" }
];
