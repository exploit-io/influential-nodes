export interface SlideTranscript {
  slideNumber: number;
  duration: string;
  titleEn: string;
  titleFa: string;
  spokenEn: string[];
  spokenFa: string[];
  demoCueEn: string;
  demoCueFa: string;
  transitionEn: string;
  transitionFa: string;
}

export const PRESENTATION_TRANSCRIPT: SlideTranscript[] = [
  {
    slideNumber: 1,
    duration: '1.5 min',
    titleEn: 'Title & Research Motivation: Why Influential Nodes Matter',
    titleFa: 'عنوان و انگیزه پژوهش: چرا شناسایی گره‌های اثرگذار حیاتی است؟',
    spokenEn: [
      'Good morning everyone. Today we examine a 2022 Information Sciences paper by Qinyu Zhang, Bin Shuai, and Min Lü from Southwest Jiaotong University: "A novel method to identify influential nodes in complex networks based on gravity centrality."',
      'Across complex networks—whether we study viral rumors in social media, cascading blackouts in power grids, supply-chain factory disruptions, or drug targets in protein interaction networks—one fundamental question recurs: which small subset of nodes drives system-wide spreading?',
      'Existing methods usually force a painful compromise. Local metrics like degree are fast but blind to global structure; global metrics like betweenness capture long paths but collapse computationally on large networks. This paper introduces Laplacian Gravity Centrality—LGC—to bridge both worlds accurately at near-linear cost in sparse networks.',
    ],
    spokenFa: [
      'سلام و وقت بخیر خدمت همه دوستان. امروز مقاله‌ای منتشرشده در سال ۲۰۲۲ در ژورنال معتبر Information Sciences از قینیو ژانگ، بین شوای و مین لو از دانشگاه جیائوتونگ جنوب‌غربی را بررسی می‌کنیم: «روشی نوین برای شناسایی گره‌های اثرگذار در شبکه‌های پیچیده بر پایه مرکزیت گرانشی».',
      'در سراسر دنیای شبکه‌های پیچیده—از مهار شایعه در شبکه‌های اجتماعی و پیشگیری از خاموشی آبشاری در شبکه برق گرفته تا اختلال در زنجیره تأمین و کشف اهداف دارویی در شبکه‌های پروتئینی—یک پرسش بنیادین مشترک وجود دارد: کدام گره‌ها بیشترین قدرت انتشار را در کل سیستم دارند؟',
      'روش‌های پیشین معمولاً ما را ناچار به یک مصالحه دشوار می‌کردند: معیارهای محلی مثل درجه سریع‌اند اما ساختار کلان شبکه را نمی‌بینند، و معیارهای سراسری مثل بینابینی دقیق‌ترند اما پیچیدگی محاسباتی سنگینی دارند. این مقاله روش «مرکزیت گرانشی لاپلاسین» یا LGC را معرفی می‌کند که با ترکیب هوشمندانه اطلاعات نیمه‌محلی و فاصله توپولوژیکی، هم دقت بالا و هم کارایی نزدیک به خطی در شبکه‌های خلوت ارائه می‌دهد.',
    ],
    demoCueEn:
      'Click through the four real-world domain tabs (Social Rumors, Supply Chain, Power Grid, Protein Network) on the interactive network stage so students see how a single high-LGC node triggers or halts propagation in each setting.',
    demoCueFa:
      'روی چهار تب کاربردی (شایعه اجتماعی، زنجیره تأمین، شبکه برق، پروتئین‌ها) در گراف تعاملی کلیک کنید تا دانشجویان ببینند محافظت یا تحریک یک گره اثرگذار چگونه کل شبکه را تحت تأثیر قرار می‌دهد.',
    transitionEn:
      'To appreciate why LGC is needed, let us first look at the landscape of existing centrality methods and see the exact failure mode—the cluster trap—that motivated the authors.',
    transitionFa:
      'برای آنکه دقیق‌تر بفهمیم چرا به LGC نیاز داریم، بیایید ابتدا چشم‌انداز روش‌های موجود و خطای مشهور «تله خوشه» را که انگیزه اصلی نویسندگان بوده بررسی کنیم.',
  },
  {
    slideNumber: 2,
    duration: '1.5 min',
    titleEn: 'The Centrality Landscape & The Cluster Trap',
    titleFa: 'چشم‌انداز معیارهای مرکزیت و خطای «تله خوشه»',
    spokenEn: [
      'Traditionally, centrality measures fall into three families: local metrics such as Degree Centrality and LWC, global path-based metrics such as K-Shell, Closeness, and Betweenness, and hybrid interaction models such as CNCD and Gravity Centrality.',
      'Gravity Centrality borrowed Newton’s law of gravitation: two nodes interact in proportion to the product of their masses divided by the square of their shortest-path distance. Original Gravity Centrality sets node mass equal to raw node degree k_i.',
      'Here is the subtle trap the authors uncovered: imagine a hub connected to six dead-end leaf nodes of degree 1. Its raw degree is 6, so Degree and original Gravity Centrality rank it very highly—even though any contagion starting there gets trapped inside a peripheral cluster and barely reaches the rest of the network!',
    ],
    spokenFa: [
      'به طور سنتی معیارهای مرکزیت به سه دسته تقسیم می‌شوند: روش‌های محلی مانند مرکزیت درجه (DC) و LWC، روش‌های سراسری مانند K-Shell، نزدیکی (CC) و بینابینی (BC)، و روش‌های ترکیبی مبتنی بر برهم‌کنش مانند CNCD و مرکزیت گرانشی (GC).',
      'مرکزیت گرانشی ایده خود را از قانون جاذبه نیوتن وام گرفت: نیروی میان دو گره متناسب با حاصل‌ضرب جرم آن‌ها و معکوس مجذور کوتاه‌ترین فاصله توپولوژیکی است. در نسخه اولیه، جرم هر گره برابر با درجه آن یعنی k_i در نظر گرفته شد.',
      'اما نویسندگان به یک نقطه ضعف ظریف پی بردند: فرض کنید گره‌ای به شش گره برگِ با درجه ۱ متصل باشد. درجه این گره ۶ است، پس مرکزیت درجه و گرانش اولیه به آن امتیاز بالایی می‌دهند؛ در حالی که هرگونه انتشار از این گره درون یک خوشه حاشیه‌ای به دام می‌افتد و نمی‌تواند کل شبکه را درگیر کند!',
    ],
    demoCueEn:
      'In the Cluster Trap Explorer on the right, toggle from "Degree (DC)" to "Gravity (GC)" and finally to "Laplacian Gravity (LGC)". Point out how Node A (peripheral star, k=6) falsely wins under DC, whereas Node B (core bridge, k=4) immediately takes #1 once neighbor degrees enter through LGC.',
    demoCueFa:
      'در شبیه‌ساز «تله خوشه»، بین دکمه‌های Degree، Gravity و LGC جابه‌جا شوید. به دانشجویان نشان دهید که گره A (ستاره حاشیه‌ای با درجه ۶) در معیار درجه به اشتباه اول می‌شود، اما در LGC گره B (هسته متصل به هاب‌ها) فوراً رتبه اول را می‌گیرد.',
    transitionEn:
      'So how do we replace raw node degree with a richer measure of local neighborhood strength without sacrificing speed? The answer comes from spectral graph theory: Laplacian Centrality.',
    transitionFa:
      'بنابراین چگونه می‌توانیم درجه خام را با معیاری غنی‌تر که قدرت همسایگان را نیز ببیند جایگزین کنیم، بدون آنکه هزینه محاسباتی سنگین شود؟ پاسخ در نظریه طیفی گراف نهفته است: مرکزیت لاپلاسین.',
  },
  {
    slideNumber: 3,
    duration: '1.5 min',
    titleEn: 'From Gravity Centrality to Laplacian Energy Loss',
    titleFa: 'از مرکزیت گرانشی تا افت انرژی لاپلاسین',
    spokenEn: [
      'Given an unweighted network with adjacency matrix A and diagonal degree matrix K, the Laplacian matrix is L = K − A. Qi et al. defined the Laplacian energy of a graph as the sum of squared eigenvalues of L, which by trace identities simplifies cleanly to the sum of k_i² + k_i across all nodes.',
      'Laplacian Centrality measures how much total Laplacian energy the network loses when we delete node i and all edges attached to it: LC(i) = E(G) − E(G_{-i}).',
      'Watch the algebraic beauty of Equation 11: removing node i drops every neighbor’s degree by exactly 1. Expanding the squares collapses the global eigenvalue problem into a pure semi-local formula: LC(i) = k_i² + k_i + 2 times the sum of its neighbors’ degrees! We capture two-layer neighborhood strength in O(n<k>) time without ever computing eigenvalues.',
    ],
    spokenFa: [
      'برای یک شبکه بدون وزن با ماتریس مجاورت A و ماتریس قطری درجه K، ماتریس لاپلاسین برابر با L = K − A است. انرژی لاپلاسین شبکه به صورت مجموع مربعات مقادیر ویژه L تعریف می‌شود که با اتحادهای اثر ماتریس، دقیقاً برابر مجموع k_i² + k_i روی تمام گره‌هاست.',
      'مرکزیت لاپلاسین یا LC(i) میزان افت انرژی لاپلاسین شبکه را پس از حذف گره i و یال‌های متصل به آن اندازه می‌گیرد: LC(i) = E(G) − E(G_{-i}).',
      'زیبایی جبری معادله ۱۱ شگفت‌انگیز است: با حذف گره i، درجه هر یک از همسایگان دقیقاً یک واحد کم می‌شود. با بسط جملات مربع، کل مسئله محاسبه مقادیر ویژه به یک فرمول ساده و نیمه‌محلی فروکاهش می‌یابد: LC(i) = k_i² + k_i + 2∑k_j. یعنی قدرت همسایگان را بدون نیاز به محاسبه مقادیر ویژه و تنها با پیچیدگی O(n<k>) به دست می‌آوریم.',
    ],
    demoCueEn:
      'Click "Remove Selected Node" in the interactive energy simulator. Let students watch the incident edges vanish, each neighbor’s degree drop by 1, and the live breakdown of k_i², k_i, and 2∑k_j update automatically.',
    demoCueFa:
      'روی دکمه «حذف گره انتخاب‌شده» کلیک کنید تا دانشجویان به صورت انیمیشنی حذف یال‌ها، کاهش یک واحدی درجه هر همسایه و محاسبه زنده جملات k_i²، k_i و 2∑k_j را مشاهده کنند.',
    transitionEn:
      'Now we have both ingredients: Laplacian Centrality as a smarter semi-local mass, and Newtonian inverse-square distance decay. Let us combine them into Laplacian Gravity Centrality.',
    transitionFa:
      'اکنون هر دو جزء کلیدی را در دست داریم: مرکزیت لاپلاسین به عنوان یک «جرم» هوشمند نیمه‌محلی و افت معکوس مجذور فاصله نیوتنی. بیایید این دو را در معادله نهایی LGC ترکیب کنیم.',
  },
  {
    slideNumber: 4,
    duration: '1.5 min',
    titleEn: 'Proposed Method: Laplacian Gravity Centrality (LGC)',
    titleFa: 'روش پیشنهادی: مرکزیت گرانشی لاپلاسین (LGC)',
    spokenEn: [
      'Replacing raw degree k_i with Laplacian centrality LC(i) inside Newton’s gravity equation defines the Laplacian gravitational force between any pair of nodes i and j: lgf(i, j) = LC(i) · LC(j) / d_{ij}².',
      'Summing this force over all nodes within a truncation radius R = <d> / 2—half the network’s average shortest path length—gives the Laplacian Gravity Centrality LGC(i) in Equation 12.',
      'Why truncate at half the average path length? Two critical reasons: first, distant nodes contribute negligible physical influence yet inject cumulative noise; second, restricting searches to radius <d>/2 dramatically cuts computation from all-pairs shortest paths down to near-linear time in sparse networks.',
    ],
    spokenFa: [
      'با جایگزین کردن مرکزیت لاپلاسین LC(i) به جای درجه خام k_i در رابطه گرانش نیوتن، نیروی گرانشی لاپلاسین بین هر جفت گره i و j به شکل lgf(i, j) = LC(i)·LC(j) / d_{ij}² تعریف می‌شود.',
      'با جمع بستن این نیرو روی تمام گره‌هایی که فاصله توپولوژیکی آن‌ها از گره i حداکثر برابر شعاع برش R = <d>/2 (نصف میانگین طول مسیر شبکه) باشد، معادله ۱۲ یعنی مرکزیت گرانشی لاپلاسین به دست می‌آید.',
      'چرا برش در نصف میانگین فاصله اهمیت دارد؟ به دو دلیل اساسی: اول آنکه گره‌های بسیار دور اثر واقعی ناچیزی دارند اما نویز تجمعی وارد رتبه می‌کنند؛ دوم اینکه محدود کردن جستجو به شعاع <d>/2 هزینه محاسباتی را در شبکه‌های خلوت به شکل چشمگیری کاهش می‌دهد.',
    ],
    demoCueEn:
      'Adjust the sliders for LC(i), LC(j), distance d_ij, and truncation radius <d>/2. Drag distance beyond the dashed truncation line to show the pair force dropping cleanly to zero outside the influence horizon.',
    demoCueFa:
      'اسلایدرهای LC(i)، LC(j)، فاصله d_ij و شعاع برش <d>/2 را تغییر دهید. فاصله را از خط‌چین شعاع برش عبور دهید تا دانشجویان ببینند نیروی جفت‌گره بیرون از افق اثرگذاری صفر می‌شود.',
    transitionEn:
      'Equations come alive best on a concrete graph. Let us walk step-by-step through the paper’s own numerical benchmark: the classic 21-node ARPA network.',
    transitionFa:
      'بهترین راه برای درک عمیق یک معادله، اجرای آن روی یک گراف واقعی است. بیایید مثال عددی خود مقاله یعنی شبکه ۲۱ گره‌ای ARPA را گام‌به‌گام بررسی کنیم.',
  },
  {
    slideNumber: 5,
    duration: '2.0 min',
    titleEn: 'Numerical Case Study: The 21-Node ARPA Network',
    titleFa: 'مطالعه موردی عددی: شبکه ۲۱ گره‌ای ARPA',
    spokenEn: [
      'Here is the exact 21-node, 26-edge ARPA network from Figure 1 of the paper. Its average path length is <d> ≈ 3.4667, so the truncation radius is <d>/2 ≈ 1.7334. Because topological distances in unweighted graphs are integers, only 1-hop neighbors fall within the truncation radius.',
      'Look at Node 2: it has degree 4 and Laplacian centrality LC(2) = 42. Summing its four Laplacian gravitational forces with neighbors 1, 3, 15, and 16 yields 840 + 1680 + 1344 + 924 = 4788—the highest LGC score in the network.',
      'Even more illuminating is discrimination power from Table 2. K-Shell gives every single node the same value of 2! Degree Centrality ties nodes 2, 3, and 14 at 1.000. Even original GC and LC fail to distinguish nodes 8 vs. 9 and 16 vs. 17. LGC cleanly separates every one of those pairs.',
    ],
    spokenFa: [
      'در اینجا دقیقاً شبکه ۲۱ گره‌ای و ۲۶ یالی ARPA از شکل ۱ مقاله را می‌بینیم. میانگین فاصله شبکه برابر ۳٫۴۶۶۷ است؛ پس شعاع برش برابر ۱٫۷۳۳۴ می‌شود. از آنجا که فاصله در گراف بدون وزن عدد صحیح است، تنها همسایگان بلافصل (فاصله ۱) وارد مجموع می‌شوند.',
      'به گره ۲ دقت کنید: درجه آن ۴ و مرکزیت لاپلاسینش ۴۲ است. جمع نیروی گرانشی لاپلاسین آن با همسایگان ۱، ۳، ۱۵ و ۱۶ دقیقاً برابر ۸۴۰ + ۱۶۸۰ + ۱۳۴۴ + ۹۲۴ = ۴۷۸۸ می‌شود که بالاترین مقدار LGC در کل شبکه است.',
      'نکته مهم‌تر، قدرت تفکیک‌پذیری در جدول ۲ است: روش K-Shell به تمام ۲۱ گره امتیاز یکسان ۲ می‌دهد! مرکزیت درجه بین گره‌های ۲، ۳ و ۱۴ تفاوتی قائل نمی‌شود. حتی GC و LC نیز گره‌های ۸ و ۹ یا ۱۶ و ۱۷ را برابر رتبه‌بندی می‌کنند، اما LGC همه این گره‌ها را با دقت تفکیک می‌کند.',
    ],
    demoCueEn:
      'Click Node 2 first to verify 840 + 1680 + 1344 + 924 = 4788, then click Nodes 16 and 17 and toggle the metric selector between "GC", "LC", and "LGC" so students see the ties break right on screen.',
    demoCueFa:
      'ابتدا روی گره ۲ کلیک کنید تا جمع ۴۷۸۸ را ببینید، سپس روی گره‌های ۱۶ و ۱۷ کلیک کرده و معیار نمایش را بین GC، LC و LGC تغییر دهید تا شکسته شدن تساوی‌ها به وضوح دیده شود.',
    transitionEn:
      'Distinguishing nodes on a 21-node graph is a promising start, but does LGC truly predict real-world spreading power? Let us examine the paper’s SIR epidemic benchmark across 10 real networks.',
    transitionFa:
      'تفکیک دقیق روی یک گراف ۲۱ گره‌ای شروع بسیار خوبی است، اما آیا LGC واقعاً قدرت انتشار در دنیای واقعی را پیش‌بینی می‌کند؟ بیایید چارچوب آزمایش SIR روی ۱۰ شبکه واقعی را ببینیم.',
  },
  {
    slideNumber: 6,
    duration: '1.5 min',
    titleEn: 'Experimental Framework: 10 Real Networks & SIR Benchmark',
    titleFa: 'چارچوب آزمایش: ۱۰ شبکه واقعی و معیار شبیه‌سازی SIR',
    spokenEn: [
      'To test real-world performance, the authors selected 10 diverse empirical networks spanning biology, social ties, communication, academic collaboration, air transportation, and power infrastructure—ranging from 62 nodes in Dolphins up to 4,941 nodes in the Western US Power Grid.',
      'Ground-truth spreading ability is measured using the Susceptible–Infected–Recovered (SIR) epidemic model. Starting from each node as patient zero, infection spreads to neighbors with probability β set near the epidemic threshold β_th = <k> / (<k²> − <k>), recovery occurs at μ = 0.1, and total infected nodes at step t = 10 are averaged over 100 independent runs.',
      'Finally, we compare each centrality ranking against the SIR ground truth using Kendall’s rank correlation coefficient τ—the higher τ is, the more faithfully a method predicts true spreading influence.',
    ],
    spokenFa: [
      'برای ارزیابی واقعی، نویسندگان ۱۰ شبکه تجربی متنوع از حوزه‌های زیست‌شناسی، روابط اجتماعی، ارتباطات، همکاری علمی، حمل‌ونقل هوایی و زیرساخت برق انتخاب کردند؛ از شبکه ۶۲ گره‌ای دلفین‌ها تا شبکه ۴۹۴۱ گره‌ای برق غرب آمریکا.',
      'توانایی انتشار واقعی هر گره با مدل اپیدمی SIR (مستعد-آلوده-بهبودیافته) سنجیده می‌شود. هر بار یک گره به عنوان منبع اولیه آلوده می‌شود، بیماری با احتمال β نزدیک به آستانه اپیدمی β_th = <k> / (<k²> − <k>) به همسایگان سرایت می‌کند، بهبودی با نرخ μ = 0.1 رخ می‌دهد و میانگین کل آلوده‌شدگان در گام t = 10 طی ۱۰۰ تکرار مستقل ثبت می‌شود.',
      'در نهایت، تطابق رتبه‌بندی هر معیار مرکزیت با خروجی واقعی SIR از طریق ضریب همبستگی رتبه‌ای کندال (τ) محاسبه می‌شود؛ هرچه τ به ۱ نزدیک‌تر باشد، پیش‌بینی دقیق‌تر است.',
    ],
    demoCueEn:
      'In the live SIR Contagion Sandbox, select high-LGC Node 2 vs. peripheral Node 9, then press "Run Simulation" to let students watch the S → I → R epidemic wave propagate step by step across the graph.',
    demoCueFa:
      'در شبیه‌ساز زنده SIR، یک‌بار گره ۲ (با LGC بالا) و بار دیگر گره ۹ (حاشیه‌ای) را به عنوان گره شروع انتخاب کرده و دکمه «اجرای شبیه‌سازی» را بزنید تا موج انتشار S → I → R گام‌به‌گام دیده شود.',
    transitionEn:
      'With the SIR ground truth and Kendall’s τ established, let us reveal the headline results across all 10 real-world networks and 9 competing methods.',
    transitionFa:
      'اکنون که معیار ارزیابی SIR و همبستگی کندال مشخص شد، بیایید نتایج اصلی رقابت بین ۹ روش مرکزیت در ۱۰ شبکه واقعی را ببینیم.',
  },
  {
    slideNumber: 7,
    duration: '1.5 min',
    titleEn: 'Main Findings: LGC Wins 7 of 10 Real Networks',
    titleFa: 'یافته‌های کلیدی: پیروزی LGC در ۷ شبکه از ۱۰ شبکه واقعی',
    spokenEn: [
      'Table 4 delivers the headline empirical finding: LGC achieves the highest Kendall’s τ in 7 out of 10 real networks—Dolphins, Jazz, NetScience, Infectious, Email, Yeast, and Power.',
      'Look closely at the margins on sparse, long-path networks: in NetScience, LGC reaches τ = 0.8164 versus 0.7192 for original Gravity Centrality—nearly a full +0.10 jump! In the Western US Power Grid, LGC hits 0.7794 versus 0.6935 for GC and just 0.4439 for Degree Centrality.',
      'Even in the three dense, short-path networks where LGC finishes second—USAir, PBlogs, and Facebook—it trails the top method by less than 0.009, while classical Betweenness and Closeness struggle badly on networks like Facebook and Power.',
    ],
    spokenFa: [
      'جدول ۴ نتیجه کلیدی مقاله را آشکار می‌کند: روش پیشنهادی LGC در ۷ شبکه از ۱۰ شبکه واقعی بالاترین ضریب همبستگی کندال را کسب می‌کند—یعنی در شبکه‌های Dolphins، Jazz، NetScience، Infectious، Email، Yeast و Power.',
      'به اختلاف امتیاز در شبکه‌های خلوت با مسیر طولانی دقت کنید: در NetScience، روش LGC به ۰٫۸۱۶۴ می‌رسد در حالی که مرکزیت گرانشی اولیه ۰٫۷۱۹۲ است—نزدیک به ۱۰ صدم جهش! در شبکه برق Power نیز LGC عدد ۰٫۷۷۹۴ را ثبت می‌کند در برابر ۰٫۶۹۳۵ برای GC و تنها ۰٫۴۴۳۹ برای مرکزیت درجه.',
      'حتی در سه شبکه بسیار متراکم USAir، PBlogs و Facebook که LGC دوم می‌شود، فاصله آن با نفر اول کمتر از ۰٫۰۰۹ است؛ در حالی که روش‌های کلاسیک مانند بینابینی و نزدیکی در شبکه‌هایی مثل فیسبوک و برق افت شدیدی دارند.',
    ],
    demoCueEn:
      'Use the network selector tabs to jump from "NetScience" to "Power" and then "Facebook". Filter by "Sparse & Long-Path" to highlight LGC’s 5-for-5 sweep in that structural regime.',
    demoCueFa:
      'روی شبکه‌های NetScience، Power و سپس Facebook کلیک کنید. فیلتر «خلوت و مسیر طولانی» را فعال کنید تا برتری ۵ از ۵ روش LGC در این دسته از شبکه‌ها برجسته شود.',
    transitionEn:
      'A natural skeptic might ask: did LGC just get lucky at β = β_th, or does its superiority hold across different epidemic intensities and synthetic random graphs?',
    transitionFa:
      'ممکن است این پرسش پیش بیاید: آیا این برتری فقط در نقطه خاص β = β_th رخ داده یا در شدت‌های مختلف سرایت و شبکه‌های تصادفی نیز پایدار است؟',
  },
  {
    slideNumber: 8,
    duration: '1.5 min',
    titleEn: 'Sensitivity Analysis & Scale-Free Random Networks',
    titleFa: 'تحلیل حساسیت نسبت به β و آزمون شبکه‌های تصادفی مقیاس‌آزاد',
    spokenEn: [
      'To test robustness, Section 4.4 sweeps the infection probability ratio β/β_th from 0.5 up to 1.5 in steps of 0.1 across all 10 networks.',
      'In sparse, long-path networks like Power, NetScience, Email, and Yeast, LGC stays cleanly ahead across the entire sweep. Interestingly, in Facebook, LGC starts slightly behind CNCD below threshold, but overtakes every competitor once β exceeds β_th and keeps widening its lead!',
      'Finally, in Section 4.6, the authors generate two Barabási–Albert scale-free random networks matching the exact node and edge counts of Infectious and Email. LGC achieves #1 Kendall’s τ in all four—both real and synthetic networks—confirming its advantage is structurally general, not an artifact of one dataset.',
    ],
    spokenFa: [
      'برای سنجش پایداری، در بخش ۴.۴ نسبت احتمال سرایت β/β_th از ۰٫۵ تا ۱٫۵ با گام ۰٫۱ در هر ۱۰ شبکه تغییر داده شد.',
      'در شبکه‌های خلوت با مسیر طولانی مانند Power، NetScience، Email و Yeast، روش LGC در سراسر این بازه قاطعانه در صدر می‌ماند. نکته جالب در فیسبوک این است که اگرچه LGC در مقادیر پایین‌تر از آستانه اندکی پشت CNCD است، به محض عبور از آستانه β_th از تمام رقبا پیشی می‌گیرد و فاصله را بیشتر می‌کند.',
      'در بخش ۴.۶ نیز نویسندگان دو شبکه تصادفی مقیاس‌آزاد باراباشی-آلبرت هم‌اندازه با Infectious و Email ساختند. روش LGC در هر چهار شبکه (دو واقعی و دو تصادفی) رتبه اول را کسب کرد و نشان داد این مزیت یک ویژگی ساختاری و تعمیم‌پذیر است.',
    ],
    demoCueEn:
      'Switch the sensitivity chart between "Power Grid" and "Facebook" to show the crossover point at β/β_th = 1.0, then toggle to the "Real vs. Random (Table 6)" tab to display LGC’s 4/4 sweep.',
    demoCueFa:
      'نمودار تحلیل حساسیت را بین Power و Facebook جابه‌جا کنید تا نقطه سبقت در β/β_th = 1.0 دیده شود، سپس تب مقایسه «واقعی در برابر تصادفی (جدول ۶)» را باز کنید.',
    transitionEn:
      'Accuracy is only half the story in network science. Can LGC actually scale to large networks without blowing up computation time?',
    transitionFa:
      'دقت تنها نیمی از داستان در علم شبکه‌هاست. آیا روش LGC می‌تواند روی شبکه‌های بزرگ بدون انفجار زمان اجرا مقیاس‌پذیر باشد؟',
  },
  {
    slideNumber: 9,
    duration: '1.5 min',
    titleEn: 'Computational Complexity: Near-Linear Speed in Sparse Networks',
    titleFa: 'پیچیدگی زمانی: سرعت نزدیک به خطی در شبکه‌های خلوت',
    spokenEn: [
      'Section 4.5 compares the asymptotic time complexity of all nine methods. Local methods DC and KS run in O(n), while semi-local methods LWC, CNCD, and LC run in O(n<k>). Global shortest-path metrics CC and BC require O(n³)—prohibitive on large graphs.',
      'What about LGC? Computing Laplacian centrality takes only O(n<k>). Because LGC truncates gravitational interactions at half the average path length <d>/2, its worst-case O(n²) complexity shrinks to O(n · <k>^(<d>/2))—effectively approaching linear time in sparse real-world networks!',
      'This places LGC squarely on the Pareto frontier: dramatically higher average accuracy than O(n) heuristics, at orders of magnitude lower computational cost than O(n³) global path algorithms.',
    ],
    spokenFa: [
      'بخش ۴.۵ پیچیدگی زمانی مجانبی هر ۹ روش را مقایسه می‌کند. روش‌های محلی DC و KS دارای پیچیدگی O(n) و روش‌های نیمه‌محلی مانند LWC، CNCD و LC دارای پیچیدگی O(n<k>) هستند؛ در حالی که معیارهای سراسری کوتاه‌ترین مسیر مانند CC و BC به O(n³) نیاز دارند که برای گراف‌های بزرگ عملاً غیرقابل اجراست.',
      'وضعیت LGC چگونه است؟ محاسبه مرکزیت لاپلاسین فقط O(n<k>) زمان می‌برد. از آنجا که LGC برهم‌کنش‌های گرانشی را در شعاع نصف میانگین فاصله یعنی <d>/2 قطع می‌کند، پیچیدگی بدترین حالت O(n²) به O(n · <k>^(<d>/2)) کاهش می‌یابد که در شبکه‌های خلوت واقعی به پیچیدگی خطی نزدیک می‌شود!',
      'این ویژگی، LGC را دقیقاً روی مرز بهینه پارتو قرار می‌دهد: دقت بسیار بالاتر از روش‌های O(n)، با هزینه‌ای بسیار کمتر از الگوریتم‌های O(n³).',
    ],
    demoCueEn:
      'Drag the Network Size (n) slider from 500 up to 20,000 while keeping average degree <k> low (e.g., 4). Show how O(n³) explodes off the chart while LGC remains tractable alongside semi-local methods.',
    demoCueFa:
      'اسلایدر اندازه شبکه (n) را از ۵۰۰ به ۲۰٬۰۰۰ بکشید در حالی که میانگین درجه <k> کم است (مثلاً ۴). نشان دهید که O(n³) چگونه منفجر می‌شود اما LGC همچنان بسیار سریع باقی می‌ماند.',
    transitionEn:
      'Let us now synthesize the structural takeaway from all ten networks, note the paper’s honest limitations, and highlight where future research can take LGC next.',
    transitionFa:
      'در پایان، بیایید جمع‌بندی ساختاری کل پژوهش، محدودیت‌های مطرح‌شده توسط نویسندگان و مسیرهای پژوهش آینده را مرور کنیم.',
  },
  {
    slideNumber: 10,
    duration: '1.0 min',
    titleEn: 'Conclusions, Regime Map & Future Research Frontiers',
    titleFa: 'جمع‌بندی، نقشه کاربردپذیری و چشم‌اندازهای آینده',
    spokenEn: [
      'To conclude: by substituting Laplacian centrality for raw node degree inside the truncated gravity model, LGC unifies node degree, neighbor-degree energy, and topological distance into a single elegant metric.',
      'Its strongest structural regime is unmistakably networks with smaller average node degrees and longer average path lengths—such as power grids, scientific collaboration webs, biological protein networks, and neuronal or infrastructure systems where protecting top LGC nodes can curb cascading failure.',
      'The authors transparently identify two promising directions for future work: first, adapting LGC to perform even more accurately in very dense, short-diameter social networks; and second, extending Laplacian Gravity Centrality to weighted networks where edge capacities or interaction strengths vary. Thank you—I welcome your questions!',
    ],
    spokenFa: [
      'به عنوان جمع‌بندی: روش LGC با جایگزینی مرکزیت لاپلاسین به جای درجه خام در مدل گرانش برش‌خورده، سه عامل کلیدی یعنی درجه خود گره، انرژی درجه همسایگان و فاصله توپولوژیکی را در یک معیار یکپارچه و کارآمد ترکیب می‌کند.',
      'بهترین قلمرو عملکرد LGC بدون تردید شبکه‌هایی با میانگین درجه کمتر و میانگین طول مسیر بلندتر است—مانند شبکه‌های توزیع برق، شبکه‌های هم‌نویسندگی، شبکه‌های پروتئینی و زیرساخت‌های حیاتی که محافظت از گره‌های برتر LGC می‌تواند مانع فروپاشی آبشاری شود.',
      'نویسندگان دو مسیر شفاف را برای پژوهش‌های آتی پیشنهاد می‌کنند: نخست، بهبود دقت LGC در شبکه‌های اجتماعی بسیار متراکم با قطر کوتاه؛ و دوم، تعمیم مرکزیت گرانشی لاپلاسین به شبکه‌های وزن‌دار که در آن‌ها شدت ارتباط یا ظرفیت یال‌ها یکسان نیست. سپاس از توجه شما—خوشحال می‌شوم به پرسش‌هایتان پاسخ دهم!',
    ],
    demoCueEn:
      'Hover over the 2D Topological Regime Map (<k> vs. <d>) to contrast the upper-left "LGC Sweet Spot" (Power, NetScience, Yeast, Email, Dolphins) against the dense lower-right social cluster (Facebook, PBlogs, USAir).',
    demoCueFa:
      'نشانگر را روی نقشه دوبعدی رژیم توپولوژیکی (<k> در برابر <d>) ببرید تا ناحیه طلایی عملکرد LGC (مانند Power، NetScience و Yeast) در برابر شبکه‌های بسیار متراکم (Facebook و PBlogs) به روشنی مقایسه شود.',
    transitionEn:
      'End of presentation — invite audience Q&A and optionally reopen Slide 5 or Slide 6 for live classroom experiments.',
    transitionFa:
      'پایان ارائه — دعوت از دانشجویان برای پرسش و پاسخ و در صورت تمایل بازگشت به اسلاید ۵ یا ۶ برای آزمایش زنده روی گراف.',
  },
];
