/* =====================================================
   SİTE İÇERİĞİ
   Kişisel bilgilerini, yeteneklerini ve projelerini
   sadece bu dosyadan düzenleyebilirsin.
   Çevrilecek metinler { tr: "...", en: "..." } şeklinde yazılır;
   iki dilde aynı olanlar düz metin olarak kalabilir.
===================================================== */

window.SITE = {
    name: "Ceylin Tuğba Acar",
    role: { tr: "Bilgisayar Mühendisliği Öğrencisi", en: "Computer Engineering Student" },
    location: "İzmit, Kocaeli",
    photo: "images/profile.jpg",         // Yoksa baş harf gösterilir
    cv: { tr: "CeylinTugbaAcar_CV.pdf", en: "CeylinTugbaAcar_CV_EN.pdf" },   // Boşsa "CV İndir" gizlenir

    // Hero'nun altındaki kayan şerit
    interests: {
        tr: ["Oyun geliştirme", "Siber güvenlik", "Web güvenliği", "Algoritmalar", "Veri analizi", "Unity", "Python", "C / C++"],
        en: ["Game development", "Cybersecurity", "Web security", "Algorithms", "Data analysis", "Unity", "Python", "C / C++"]
    },

    social: {
        email: "ceylinnntugbacar@gmail.com",
        github: "https://github.com/ceylintacr",
        linkedin: "https://www.linkedin.com/in/ceylin-acar-16460734b/"
    },

    // Formspree (https://formspree.io) adresin varsa buraya yaz, örn. "https://formspree.io/f/abcdwxyz".
    // Boş bırakılırsa form, ziyaretçinin e-posta uygulamasını hazır mesajla açar.
    formEndpoint: "https://formspree.io/f/xppwgdvz",

    skills: [
        "C / C++",
        "C#",
        "Java",
        "Python",
        "JavaScript",
        "HTML & CSS",
        "SQL / SQLite",
        "Unity",
        ".NET / WPF",
        "Git & GitHub",
        { tr: "Web Güvenliği & XSS", en: "Web Security & XSS" },
        "Penetration Testing"
    ],

    // category: "oyun" | "masaustu" | "veri" | "web" | "mobil"
    projects: [
        {
            title: "VulnLab",
            category: "web",
            short: {
                tr: "Dört web açığını deneyip düzeltilmiş hâliyle karşılaştırabildiğin bir laboratuvar.",
                en: "A lab where you try four web vulnerabilities and compare them with the fixed code."
            },
            description: {
                tr: "Uydurma bir evcil hayvan otelinin sitesine saldırıp yazdığının sunucuda ne yaptığını görebildiğin bir Flask uygulaması. SQL injection, XSS, IDOR ve düz yazıyla saklanan şifreler için birer seviye var. Her seviyede düzeltilmiş sürüme geçip aynı saldırının neden işlemediğine bakabiliyorsun. Açıklar bilerek bırakıldığı için yalnızca kendi bilgisayarında çalışıyor.",
                en: "A Flask app where you attack the website of a made-up pet hotel and see what your input did on the server. There is a level each for SQL injection, XSS, IDOR and plain text passwords. On every level you can switch to the fixed version and see why the same attack fails. Because it is vulnerable on purpose, it runs only on your own computer."
            },
            tech: ["Python", "Flask", "SQLite", "OWASP"],
            cover: { icon: "shield", hue: 268 },   // kart kapağı: ikon + renk tonu (0-360)
            image: "images/projects/vulnlab.webp",
            github: "https://github.com/ceylintacr/vulnlab-simulator",
            demo: ""
        },
        {
            title: { tr: "Çevrimdışı Ekipman Takibi", en: "Offline Equipment Tracker" },
            category: "mobil",
            short: {
                tr: "Laboratuvar ekipmanlarını internet yokken de ödünç verebildiğin bir tablet uygulaması.",
                en: "A tablet app for lending lab equipment, even without a connection."
            },
            description: {
                tr: "Ekipmanları QR koduyla ödünç verip geri aldığın bir Flutter uygulaması. İşlemler önce cihaza kaydediliyor, bağlantı gelince gönderiliyor. İki tablet çevrimdışıyken aynı ekipmanı verirse hepsi aynı sırada anlaşıyor, geç kalan işlem geri alınıyor ve zaman çizgisi nedenini gösteriyor. Kurallar arayüzden ayrı bir Dart modülünde.",
                en: "A Flutter app for lending and returning equipment with QR codes. Actions are saved on the device first and sent when there is a connection. If two tablets lend the same item while offline, they all agree on one order, the later action is rolled back and a timeline shows why. The rules live in a Dart module that is separate from the interface."
            },
            tech: ["Flutter", "Dart", "SQLite"],
            cover: { icon: "server", hue: 350 },   // kart kapağı: ikon + renk tonu (0-360)
            image: "images/projects/equipment-tracker.webp",
            github: "https://github.com/ceylintacr/offline-equipment-tracker",
            demo: ""
        },
        {
            title: { tr: "Kampüs Rezervasyon Sistemi", en: "Campus Reservation System" },
            category: "masaustu",
            short: {
                tr: "Toplantı odası, laboratuvar ve cihazlar için takvim tabanlı rezervasyon uygulaması.",
                en: "A calendar-based booking app for meeting rooms, labs and devices."
            },
            description: {
                tr: "Kampüsteki ortak kaynaklar için bir rezervasyon motoru ve masaüstü uygulaması. Yoğun saat fiyatlandırması, hazırlık araları, haftalık kota ve iadeler, güvenilirlik puanı, paket rezervasyonlar ve bekleme listesi gibi kurallar komut satırı modülünde; PySide6 arayüzü ise yalnızca aynı komutları çağırıyor. Simüle edilen saat ileri alındıkça gelmeyenler, tamamlananlar ve bekleme listesinden atamalar belirli bir sırayla işleniyor. Arayüz Türkçe ve İngilizce, açık ve koyu temayla çalışıyor.",
                en: "A reservation engine and desktop app for shared campus resources. Rules such as peak-hour pricing, preparation gaps, weekly quotas and refunds, a reliability score, package bookings and a waiting list live in a command-line module; the PySide6 interface only calls the same commands. As the simulated clock moves forward, no-shows, completions and waiting-list assignments are processed in a fixed order. The interface works in English and Turkish, with a light and a dark theme."
            },
            tech: ["Python", "PySide6", "pytest"],
            cover: { icon: "calendar", hue: 172 },   // kart kapağı: ikon + renk tonu (0-360)
            image: "images/projects/campus-reservation.webp",
            github: "https://github.com/ceylintacr/campus-reservation-system",
            demo: ""
        },
        {
            title: { tr: "Eşzamanlı Rezervasyon Sunucusu", en: "Concurrent Reservation Server" },
            category: "web",
            short: {
                tr: "Çok sayıda kişi aynı anda aynı yeri isteyince ne olduğunu gösteren bir simülasyon.",
                en: "A simulation of what happens when many people want the same slot at once."
            },
            description: {
                tr: "Aynı birkaç yeri ayırtmak isteyen talepleri işçilere dağıtan bir sunucu. Dört zamanlama politikasını (ilk gelen, en kısa iş, öncelik, sırayla) adım adım oynatabiliyor ve aynı taleplerde kimin sonucunun değiştiğini karşılaştırabiliyorsun. Talepler gerçek iş parçacıklarıyla da çalışıyor: her kullanıcının ve her yerin ayrı kilidi var, kilitler hep aynı sırayla alındığı için kilitlenme olmuyor. Arayüz Türkçe ve İngilizce.",
                en: "A server that hands out requests for the same few slots to its workers. You can play four scheduling policies step by step (first come, shortest job, priority, round robin) and compare whose result changes. The same requests also run on real threads: every user and slot has its own lock, and locks are always taken in the same order, so no deadlock can occur. The interface works in English and Turkish."
            },
            tech: ["Python", "Threading", "JavaScript"],
            cover: { icon: "server", hue: 210 },   // kart kapağı: ikon + renk tonu (0-360)
            image: "images/projects/reservation-server.webp",
            github: "https://github.com/ceylintacr/concurrent-reservation-server",
            demo: ""
        },
        {
            title: "Harfiye",
            category: "oyun",
            short: {
                tr: "Gazete bulmacası görünümünde, her gün yeni kelimeli Türkçe kelime oyunu.",
                en: "A Turkish word game that looks like a newspaper puzzle, with a new word every day."
            },
            description: {
                tr: "Beş harfli gizli kelimeyi altı denemede bulmaya çalıştığın bir oyun. Günlük bulmacada herkese aynı kelime geliyor ve bunun için sunucu gerekmiyor. Oynadıkça kazanılan mürekkeple tema ve kitap kurduna kostüm alınıyor.",
                en: "A game where you find a hidden five-letter word in six guesses. Everyone gets the same daily word, with no server needed for it. Playing earns ink for themes and bookworm outfits."
            },
            tech: ["JavaScript", "HTML", "CSS"],
            cover: { icon: "grid", hue: 45 },   // kart kapağı: ikon + renk tonu (0-360)
            image: "images/projects/harfiye.webp",
            github: "https://github.com/ceylintacr/harfiye",
            demo: "https://ceylintacr.github.io/harfiye/"
        },
        {
            title: "Sudoku",
            category: "oyun",
            short: {
                tr: "Aklındaki rakamı ayrı bir dalda deneyebildiğin, pudra renkli bir sudoku.",
                en: "A sudoku in powdery colours where you can try a digit on a separate branch."
            },
            description: {
                tr: "Emin olmadığın bir rakamı ayrı bir dalda deneyip sonra tahtaya ekleyebildiğin ya da vazgeçebildiğin bir sudoku oyunu. Bulmacaların zorluğunu boş hücre sayısı değil, çözmek için gereken teknikler belirliyor: oyun her bulmacayı bir insan gibi çözüp seviyesini ölçüyor. Türkçe ve İngilizce, dokunmatik ekran ve klavyeyle oynanıyor.",
                en: "A sudoku game where you can try a digit on a separate branch, then keep it or throw it away. The difficulty comes from the solving techniques a puzzle needs, not from how many cells are empty: the game solves each puzzle the way a person would and measures its level. In English and Turkish, playable by touch and keyboard."
            },
            tech: ["Unity", "C#", "Unity UI"],
            cover: { icon: "grid", hue: 200 },   // kart kapağı: ikon + renk tonu (0-360)
            image: "images/projects/sudoku.webp",
            github: "https://github.com/ceylintacr/sudoku-game",
            demo: "https://ceylintacr.github.io/sudoku-game/"
        },
        {
            title: { tr: "Çürüyen Saltanat", en: "The Rotting Reign" },
            category: "oyun",
            short: {
                tr: "Dönen çarklarla dolu bir haritada, kulelerin yerin içinden yükseldiği bir kule savunma oyunu.",
                en: "A tower defense game on a clockwork map where towers rise out of the ground."
            },
            description: {
                tr: "Lanetlileri on akın boyunca kapıdan uzak tuttuğun, tarayıcıda oynanan bir kule savunma oyunu. Üç harita, yükseltilebilen üç kule ve iki büyü var. Dağlar, denizler ve gölgeler açılışta kodla çiziliyor, hiçbir oyun motoru ya da kütüphane kullanılmıyor. Türkçe ve İngilizce.",
                en: "A tower defense game for the browser where you keep the cursed away from the gate for ten waves. It has three maps, three towers to upgrade and two spells. The mountains, seas and shadows are drawn in code when a map opens, with no game engine or library. In English and Turkish."
            },
            tech: ["JavaScript", "Canvas", "HTML", "CSS"],
            cover: { icon: "castle", hue: 22 },   // kart kapağı: ikon + renk tonu (0-360)
            image: "images/projects/tower-defense.webp",
            github: "https://github.com/ceylintacr/tower-defense",
            demo: "https://ceylintacr.github.io/tower-defense/"
        },
        {
            title: { tr: "Şifre Gücü Analizcisi", en: "Password Strength Analyzer" },
            category: "web",
            short: {
                tr: "Bir şifrenin gerçekte ne kadar güçlü olduğunu ölçen tarayıcı aracı.",
                en: "A browser tool that measures how strong a password really is."
            },
            description: {
                tr: "Klasik kontrollerin aksine şifredeki desenleri (yaygın kelimeler, yıllar, klavye dizileri, leet dönüşümleri) tespit edip gerçek entropiyi yeniden hesaplar ve farklı saldırı senaryolarında kırılma süresini tahmin eder. Şifre hiçbir yere gönderilmez; tüm analiz tarayıcıda yapılır.",
                en: "Unlike classic checks, it detects patterns in a password (common words, years, keyboard sequences, leet substitutions), recalculates its real entropy and estimates cracking time under different attack scenarios. The password never leaves the browser; all analysis runs locally."
            },
            tech: ["JavaScript", "HTML", "CSS"],
            cover: { icon: "key", hue: 150 },   // kart kapağı: ikon + renk tonu (0-360)
            image: "images/projects/password-analyzer.webp",
            github: "https://github.com/ceylintacr/password-strength-analyzer",
            demo: "https://ceylintacr.github.io/password-strength-analyzer/"
        },
        {
            title: { tr: "NoSQL → SQL Motoru", en: "NoSQL → SQL Engine" },
            category: "veri",
            short: {
                tr: "Yapısı bilinmeyen JSON verisini normalize edilmiş SQL şemasına dönüştürür.",
                en: "Turns JSON data of unknown structure into a normalized SQL schema."
            },
            description: {
                tr: "Yapısı önceden bilinmeyen JSON (NoSQL) verilerini çalışma zamanında analiz eden, iç içe nesneleri ve dizileri tablolara ayırıp ilişkileri (yabancı anahtarlar) kuran ve normalize edilmiş ilişkisel bir SQL veritabanı üreten dinamik bir motor.",
                en: "A dynamic engine that analyzes JSON (NoSQL) data of unknown structure at runtime, splits nested objects and arrays into tables, builds the relationships (foreign keys) and produces a normalized relational SQL database."
            },
            tech: ["Python", "SQL", "JSON"],
            cover: { icon: "database", hue: 230 },   // kart kapağı: ikon + renk tonu (0-360)
            image: "images/projects/nosql-sql.webp",
            github: "https://github.com/ceylintacr/nosql-to-sql",
            demo: "https://ceylintacr.github.io/nosql-to-sql/"
        },
        {
            title: { tr: "Makale Graf Analizi", en: "Article Graph Analysis" },
            category: "masaustu",
            short: {
                tr: "Makaleler arasındaki atıfları zaman çizgisinde gösteren bir harita.",
                en: "A map that shows citations between articles on a timeline."
            },
            description: {
                tr: "1.000 bilgisayarlı görü makalesini yıllarına göre dizip birbirlerine yaptıkları atıfları çizen bir masaüstü uygulaması. Bir makaleden başlayıp haritayı adım adım büyütebiliyor, ağı birbirine bağlayan makaleleri ve sıkı grupları görebiliyorsun. h-indeksi, aradalık ve k-çekirdek algoritmaları C# ile sıfırdan yazıldı.",
                en: "A desktop app that arranges 1,000 computer vision articles by year and draws the citations between them. You can start from one article and grow the map step by step, and see which articles link the network and which form tight groups. The h-index, betweenness and k-core algorithms are written from scratch in C#."
            },
            tech: ["C#", "WPF", { tr: "Graf Algoritmaları", en: "Graph Algorithms" }],
            cover: { icon: "graph", hue: 290 },   // kart kapağı: ikon + renk tonu (0-360)
            image: "images/projects/graf-analizi.webp",
            github: "https://github.com/ceylintacr/article-graph-analysis",
            demo: ""
        },
        {
            title: { tr: "Market Tahmin Analizi", en: "Market Prediction Analysis" },
            category: "veri",
            short: {
                tr: "Bir market satışının kategorisini iki yöntemle tahmin edip karşılaştırıyor.",
                en: "Guesses the category of a market sale with two methods and compares them."
            },
            description: {
                tr: "Marka, tutar ve müşterinin cinsiyetinden satışın kategorisini tahmin eden bir masaüstü uygulaması. En yakın komşu ve karar ağacı Java ile sıfırdan yazıldı. Hangi kategorilerin karıştığı görülüyor, bir fiş doldurup iki yöntemin tahmini denenebiliyor.",
                en: "A desktop app that guesses the category of a sale from its brand, amount and the customer's gender. Nearest neighbours and a decision tree are written from scratch in Java. It shows which categories get confused, and you can fill in a receipt to see what both methods guess."
            },
            tech: ["Java", "Swing", { tr: "Makine Öğrenmesi", en: "Machine Learning" }],
            cover: { icon: "chart", hue: 40 },   // kart kapağı: ikon + renk tonu (0-360)
            image: "images/projects/market-tahmin.webp",
            github: "https://github.com/ceylintacr/market-prediction",
            demo: ""
        },
        {
            title: { tr: "Lidar Geometrik Analiz", en: "Lidar Geometric Analysis" },
            category: "veri",
            short: {
                tr: "2D LIDAR verisi üzerinde doğru tespiti ve geometrik analiz.",
                en: "Line detection and geometric analysis on 2D LIDAR data."
            },
            description: {
                tr: "2D LIDAR sensör verilerini işleyip RANSAC algoritmasıyla noktalardan doğru parçaları tespit eden, doğrular arasındaki açı ve kesişimleri hesaplayan geometrik analiz projesi.",
                en: "A geometric analysis project that processes 2D LIDAR sensor data, detects line segments from points with the RANSAC algorithm and calculates the angles and intersections between them."
            },
            tech: ["C++", "RANSAC", "WebAssembly"],
            cover: { icon: "radar", hue: 180 },   // kart kapağı: ikon + renk tonu (0-360)
            image: "images/projects/lidar.webp",
            github: "https://github.com/ceylintacr/lidar-geometric-analysis",
            demo: "https://ceylintacr.github.io/lidar-geometric-analysis/"
        },
        {
            title: "Console Notepad",
            category: "masaustu",
            short: {
                tr: "Windows konsolunda çalışan, C ile yazılmış bir metin editörü.",
                en: "A text editor that runs in the Windows console, written in C."
            },
            description: {
                tr: "Kendi dosya gezgini, yazdıkça arama, seçim ve pano desteği olan bir editör. Geri alma kelime kelime çalışıyor, imleç Türkçe harflerde doğru ilerliyor. Windows API dışında kütüphane kullanmıyor.",
                en: "An editor with its own file browser, search as you type, selection and clipboard support. Undo works word by word, and the cursor handles Turkish letters correctly. It uses no library other than the Windows API."
            },
            tech: ["C", "Windows API"],
            cover: { icon: "terminal", hue: 330 },   // kart kapağı: ikon + renk tonu (0-360)
            image: "images/projects/console-notepad.webp",
            github: "https://github.com/ceylintacr/console-notepad",
            demo: ""
        }
    ],

    timeline: [
        {
            date: { tr: "Devam ediyor", en: "Present" },
            title: { tr: "Sosyal Medya Ekibi", en: "Social Media Team" },
            place: { tr: "Kocaeli Üniversitesi Bilgisayar Kulübü (KOUBK)", en: "Kocaeli University Computer Club (KOUBK)" }
        },
        {
            date: { tr: "Yaz 2026", en: "Summer 2026" },
            title: { tr: "Staj", en: "Internship" },
            place: {
                tr: "Yapay Zeka · Kocaeli Üniversitesi Akıllı Sistemler Laboratuvarı",
                en: "Artificial Intelligence · Kocaeli University Intelligent Systems Laboratory"
            }
        },
        {
            date: { tr: "09/2024 — Devam ediyor", en: "09/2024 — Present" },
            title: { tr: "Lisans", en: "Bachelor's Degree" },
            place: { tr: "Bilgisayar Mühendisliği · Kocaeli Üniversitesi", en: "Computer Engineering · Kocaeli University" },
            text: { tr: "3. sınıf öğrencisi · GNO 3,37 / 4,00", en: "3rd-year student · GPA 3.37 / 4.00" }
        },
        {
            date: "09/2020 — 06/2024",
            title: { tr: "Lise", en: "High School" },
            place: { tr: "İzmir Bornova Anadolu Lisesi", en: "İzmir Bornova Anatolian High School" }
        }
    ]
};
