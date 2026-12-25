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

    // category: "oyun" | "masaustu" | "veri" | "web"
    projects: [
        {
            title: "VulnLab",
            category: "web",
            short: {
                tr: "SQL Injection, XSS ve IDOR gibi açıkları önce istismar edip sonra kapattığım eğitim laboratuvarı.",
                en: "A training lab where I exploit flaws like SQL Injection, XSS and IDOR, then fix them."
            },
            description: {
                tr: "Kasıtlı olarak güvenlik açıkları barındıran, eğitim amaçlı bir Flask uygulaması. Her seviyede bir zafiyet önce istismar ediliyor, ardından güvenli sürümü yazılıyor: SQL Injection'a karşı parametreli sorgular, XSS'e karşı otomatik HTML kaçışı, IDOR'a karşı sahiplik kontrolü ve zayıf şifre saklamaya karşı hash'leme. Güvenlik nedeniyle yalnızca yerel bilgisayarda çalışacak şekilde tasarlandı.",
                en: "A deliberately vulnerable Flask application built for learning. At each level a vulnerability is first exploited, then its secure version is written: parameterized queries against SQL Injection, automatic HTML escaping against XSS, ownership checks against IDOR and password hashing against weak password storage. For safety, it is designed to run only on the local machine."
            },
            tech: ["Python", "Flask", "SQLite", "OWASP"],
            cover: { icon: "shield", hue: 268 },   // kart kapağı: ikon + renk tonu (0-360)
            image: "images/projects/vulnlab.webp",
            github: "https://github.com/ceylintacr/vulnlab-simulator",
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
                tr: "Kampüsteki ortak kaynaklar için bir rezervasyon motoru ve masaüstü uygulaması. Yoğun saat fiyatlandırması, hazırlık araları, haftalık kota ve iadeler, güvenilirlik puanı, paket rezervasyonlar ve bekleme listesi gibi kurallar komut satırı modülünde; PySide6 arayüzü ise yalnızca aynı komutları çağırıyor. Simüle edilen saat ileri alındıkça gelmeyenler, tamamlananlar ve bekleme listesinden atamalar belirli bir sırayla işleniyor. Senaryo, arayüz ve mutasyon testleriyle doğrulandı.",
                en: "A reservation engine and desktop app for shared campus resources. Rules such as peak-hour pricing, preparation gaps, weekly quotas and refunds, a reliability score, package bookings and a waiting list live in a command-line module; the PySide6 interface only calls the same commands. As the simulated clock moves forward, no-shows, completions and waiting-list assignments are processed in a fixed order. Verified with scenario, UI and mutation tests."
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
                tr: "Kayıt haftası talepleri için zamanlama simülasyonu ve kilitli çok iş parçacıklı mod.",
                en: "Scheduling simulation and a multi-threaded, lock-based mode for registration-week requests."
            },
            description: {
                tr: "Kayıt haftasında gelen rezervasyon taleplerini işçilere dağıtan bir sunucu. FCFS, SJF, öncelik (yaşlanmalı) ve Round Robin politikalarını simüle edip bekleme sürelerini karşılaştırıyor. Canlı modda aynı talepler gerçek iş parçacıklarıyla çalışıyor; her kullanıcı ve slot için ayrı kilit kullanılıyor ve kilitler sabit sırayla alındığı için kilitlenme (deadlock) oluşmuyor. Gantt şeması ve zamanda gezinme sunan bir web arayüzü var.",
                en: "A server that distributes registration-week reservation requests across workers. It simulates FCFS, SJF, priority (with aging) and Round Robin policies and compares their waiting times. In live mode the same requests run on real threads, with a separate lock for each user and slot; locks are always taken in a fixed order, so no deadlock can occur. A web interface shows a Gantt chart and lets you step through time."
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
            title: "Çürüyen Saltanat",
            category: "oyun",
            short: {
                tr: "Lanetli ölülere karşı kadim kulelerle savunma yaptığın kule savunma oyunu.",
                en: "A tower defense game where ancient towers hold the walls against cursed undead."
            },
            description: {
                tr: "Lanetli ölülere karşı son surları kadim kulelerle savunduğun bir kule savunma (tower defense) oyunu. Dalga sistemi, kule yerleştirme ve yükseltme mekanikleri, düşman yol bulma ve oyun ekonomisi Unity ile geliştirildi.",
                en: "A tower defense game in which you defend the last walls against cursed undead with ancient towers. The wave system, tower placement and upgrades, enemy pathfinding and the in-game economy were built in Unity."
            },
            tech: ["Unity 2D", "C#", { tr: "Oyun Tasarımı", en: "Game Design" }],
            cover: { icon: "castle", hue: 22 },   // kart kapağı: ikon + renk tonu (0-360)
            image: "images/projects/tower-defense.webp",
            github: "https://github.com/ceylintacr/tower-defense",
            demo: ""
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
