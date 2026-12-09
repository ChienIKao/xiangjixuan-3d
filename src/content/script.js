// 項脊軒志 教學腳本（內容資料）
// ------------------------------------------------------------
// 這個檔案只放「內容」：原文、分句（beat）、語譯、注釋、提問、每一句對應的 3D 場景狀態與鏡頭。
// 老師要改字、改語譯、改提問，只需要改這個檔案，然後重新 build。
//
// 座標系統（公尺）：Y 朝上；北 = -Z、南 = +Z、東 = +X、西 = -X。
// 項脊軒位於庭院南側、門窗朝北。詳細配置見 README「場景配置」。
//
// face：人物面向（度）0 = 朝北、90 = 朝東、180 = 朝南、270 = 朝西。
// lookAt：[x, z]，讓人物轉向某一點（與 face 擇一）。

export const META = {
  title: '項脊軒志',
  author: '歸有光',
  dynasty: '明',
  seal: '震川', // 歸有光號震川
  disclaimer:
    '本模型依〈項脊軒志〉文本線索推想復原，屬教學示意，並非考據後的歷史建築圖；庭中之井為「埳井之蛙」而加的示意。',
};

export const PARAGRAPHS = [
  {
    id: 'p1',
    num: '一',
    theme: '記項脊軒修葺前後的變化，及軒中生活之樂。', // 段旨
    text: '項脊軒，舊南閤子也。室僅方丈，可容一人居。百年老屋，塵泥滲漉，雨澤下注，每移案，顧視無可置者。又北向，不能得日，日過午已昏。余稍為修葺，使不上漏。前闢四窗，垣牆周庭，以當南日，日影反照，室始洞然。又雜植蘭、桂、竹、木於庭，舊時欄楯，亦遂增勝。借書滿架，偃仰嘯歌，冥然兀坐，萬籟有聲。而庭階寂寂，小鳥時來啄食，人至不去。三五之夜，明月半牆，桂影斑駁，風移影動，珊珊可愛。',
    extra: '全文六段，可以分成前四段正文及後二段補記兩部分，正文寫於歸有光十八歲時，補記是作者約三十五歲時增補的。', // 藍字補充（段落層級）
  },
  {
    id: 'p2',
    num: '二',
    theme: '敘軒中家庭人事變遷，抒發對母親、祖母之懷念。', // 段旨
    extra: '文中「室西」、「中閨」、「門」、「板」，視覺移動，書房空間描繪更為具體。', // 藍字補充（段落層級）
    text: '然余居於此，多可喜，亦多可悲。先是，庭中通南北為一，迨諸父異爨，內外多置小門牆，往往而是。東犬西吠，客踰庖而宴，雞棲於廳。庭中始為籬，已為牆，凡再變矣。家有老嫗，嘗居於此。嫗，先大母婢也，乳二世，先妣撫之甚厚。室西連於中閨，先妣嘗一至。嫗每謂余曰：「某所，而母立於茲。」嫗又曰：「汝姊在吾懷，呱呱而泣，娘以指扣門扉曰：『兒寒乎？欲食乎？』吾從板外相為應答。」語未畢，余泣，嫗亦泣。余自束髮讀書軒中，一日，大母過余曰：「吾兒，久不見若影，何竟日默默在此，大類女郎也？」比去，以手闔門，自語曰：「吾家讀書久不效，兒之成，則可待乎！」頃之，持一象笏至，曰：「此吾祖太常公宣德間執此以朝，他日汝當用之。」瞻顧遺跡，如在昨日，令人長號不自禁。',
  },
  {
    id: 'p3',
    num: '三',
    theme: '憶軒中二件軼事──能以足音辨人及軒遭火不焚。', // 段旨
    text: '軒東故嘗為廚，人往，從軒前過。余扃牖而居，久之，能以足音辨人。軒凡四遭火，得不焚，殆有神護者。',
  },
  {
    id: 'p4',
    num: '四',
    theme: '仿《史記》「太史公曰」筆法，自抒心志與抱負。', // 段旨
    text: '項脊生曰：「蜀清守丹穴，利甲天下，其後秦皇帝築女懷清臺。劉玄德與曹操爭天下，諸葛孔明起隴中。方二人之昧昧於一隅也，世何足以知之？余區區處敗屋中，方揚眉瞬目，謂有奇景。人知之者，其謂與埳井之蛙何異？」',
    extra: '「項脊生曰」是論贊體，如《左傳》「君子曰」，《史記》「太史公曰」，《漢書》「贊曰」，《三國志》「評曰」，《聊齋誌異》「異史氏曰」，《郁離子》「郁離子曰」。', // 藍字補充（段落層級）
  },
  {
    id: 'p5',
    num: '五',
    theme: '補記軒中夫妻生活的情趣，表達對亡妻的懷念。', // 段旨
    text: '余既為此志，後五年，吾妻來歸，時至軒中，從余問古事，或憑几學書。吾妻歸寧，述諸小妹語曰：「聞姊家有閤子，且何謂閤子也？」其後六年，吾妻死，室壞不修。其後二年，余久臥病無聊，乃使人修葺南閤子，其制稍異於前。然自後余多在外，不常居。',
  },
  {
    id: 'p6',
    num: '六',
    theme: '補記軒中夫妻生活的情趣，表達對亡妻的懷念。', // 段旨
    text: '庭有枇杷樹，吾妻死之年所手植也，今已亭亭如蓋矣。',
  },
];

// ------------------------------------------------------------
// 場景狀態
// ------------------------------------------------------------
// 每個 beat 的 state 是「補丁」：從 DEFAULT_STATE 開始，依序套用 b1…bN 的補丁，
// 得到該句的完整狀態（所以可以任意跳句）。
// people 若出現在補丁中，會整個取代前一句的人物（不合併）。
// TRANSIENT_KEYS 只在指定的那一句有效，下一句自動回到預設值。
export const DEFAULT_STATE = {
  sky: 'dim', // 'dim' 昏暗 | 'day' 晴 | 'moon' 月夜 | 'warm' 暖黃 | 'grey' 陰灰 | 'fireNight' 火光夜 | 'spring' 和煦
  roof: 'leaky', // 'leaky' 漏 | 'repaired' 修好 | 'broken' 室壞
  rebuilt: false, // 復葺後的新形制（其制稍異於前）
  windows: false, // 前闢四窗
  windowsClosed: false, // 扃牖
  courtWall: 'ruin', // 'ruin' 殘破矮牆 | 'full' 垣牆周庭
  plants: false, // 蘭桂竹木
  books: false, // 借書滿架
  birds: false, // 小鳥啄食
  rain: false, // 雨澤下注
  cutaway: false, // 掀開項脊軒與中閨的屋頂，看室內
  roomGlow: 0, // 0~1 室內反照亮度（室始洞然）
  wind: false, // 風移影動
  partition: 0, // 0 通南北為一 | 1 籬 | 2 牆
  dogs: false, // 東犬西吠
  guest: false, // 客逾庖而宴
  chickens: false, // 雞棲於廳
  people: {},
  door: 'open', // 西側門扉：'open' | 'closed' | 'knock'
  hu: 'hidden', // 象笏放在案上：'hidden' | 'desk'（拿在手上用 people.xxx.carry = 'hu'）
  walkers: false, // 人往，從軒前過
  footsteps: false, // 足音（腳印、聲波）
  fire: false, // 四遭火
  vast: false, // 項脊生曰：拉到遠景，屋子變得很小
  decay: 0, // 0~1 敗壞程度
  loquat: 0, // 枇杷樹：0 無、0.12 幼苗、1 亭亭如蓋
  fade: 0, // 0~1 回憶 / 悲傷的懷舊色調

  // ---- 以下為 TRANSIENT（只在該句有效）----
  focus: null, // 高亮某個地點（PLACES 的 id）
  compass: false, // 方位指示
  measure: false, // 「方丈」尺寸標示
  sun: 'none', // 'none' | 'blocked'（北向不能得日）| 'reflect'（日影反照）
  desk: 'normal', // 'normal' | 'shuffle'（每移案，顧視無可置者）
  well: false, // 高亮井（埳井之蛙）
  plantNames: false, // 標出蘭、桂、竹、木
  timeLapse: null, // 'sunArc'（太陽由東到西）| 'grow'（枇杷樹慢慢長大）
};

export const TRANSIENT_KEYS = ['focus', 'compass', 'measure', 'sun', 'desk', 'well', 'timeLapse', 'plantNames'];

// 封面：今日的項脊軒（復葺後、枇杷樹已長大），鏡頭緩慢環繞。
export const COVER = {
  state: {
    sky: 'spring',
    roof: 'repaired',
    rebuilt: true,
    windows: true,
    courtWall: 'full',
    plants: true,
    books: true,
    roomGlow: 1,
    partition: 2,
    loquat: 1,
    people: {},
  },
  camera: { pos: [22, 17, 26], target: [0, 0, -1], orbit: true },
};

// ------------------------------------------------------------
// 分句
// ------------------------------------------------------------
// text 必須是段落原文中依序出現的完整片段；同一段所有 beat 的 text 串起來 = 該段原文。
// gloss：語譯（預設隱藏，老師可切換顯示）。
// bubbles：人物對白泡泡；card：畫面上的說明卡；sfx：一次性音效（at = 延遲秒數）。
// camera.dur：鏡頭移動秒數（預設 1.8）。delay：個別狀態延遲幾秒才開始變化。
// then：同一句的第二段畫面，at 秒後自動接著播（按下一句也會立刻接上）；state 是疊在本句之上的補丁，camera 是第二段的鏡頭。
export const BEATS = [
  // ===== 第一段 =====
  {
    id: 'b1',
    para: 'p1',
    text: '項脊軒，舊南閤子也。室僅方丈，可容一人居。',
    gloss: '項脊軒，就是從前南邊的小屋。室內只有長寬各一丈的面積，可容一人居住。',
    state: { measure: true, cutaway: true },
    camera: { pos: [0.4, 10.5, -2], target: [0, 0.4, 6] },
  },
  {
    id: 'b2',
    para: 'p1',
    text: '百年老屋，塵泥滲漉，雨澤下注，每移案，顧視無可置者。',
    gloss: '它是百年老屋，灰塵、泥土混合雨水而由孔隙滲漏下來，雨水也向下傾瀉，每次想移動書桌，環顧四周都找不到可放置的地方。',
    state: { rain: true, cutaway: true, desk: 'shuffle' },
    camera: { pos: [-0.6, 6.8, 11.2], target: [0, 0.5, 5.8] },
  },
  {
    id: 'b3',
    para: 'p1',
    text: '又北向，不能得日，日過午已昏。',
    gloss: '再加上屋子朝北，照不到日光，一過中午室內就已經昏暗了。',
    state: { rain: false, cutaway: false, compass: true, sun: 'blocked', timeLapse: 'sunArc' },
    camera: { pos: [-6.5, 7.5, -6.5], target: [0, 2.2, 5.5] },
  },
  {
    id: 'b4',
    para: 'p1',
    text: '余稍為修葺，使不上漏。',
    gloss: '我稍微修理整治了小屋，使屋頂不會漏水。',
    state: { roof: 'repaired' },
    camera: { pos: [1.5, 10, 14.5], target: [0, 3.4, 6] },
  },
  {
    id: 'b5',
    para: 'p1',
    text: '前闢四窗，垣牆周庭，以當南日，',
    gloss: '還在屋前開了四扇窗，矮牆環繞著庭院，用來承受南面射進來的日光，',
    state: { windows: true, courtWall: 'full', sky: 'day' },
    camera: { pos: [0, 6.5, -7.5], target: [0, 1.2, 3.5] },
  },
  {
    id: 'b6',
    para: 'p1',
    text: '日影反照，室始洞然。',
    gloss: '讓日光從牆上反射進屋，屋裡才明亮起來。',
    state: { sun: 'reflect', roomGlow: 1 },
    camera: { pos: [-9.5, 8, -6.5], target: [1, 1.5, 2.5] },
  },
  {
    id: 'b7',
    para: 'p1',
    text: '又雜植蘭、桂、竹、木於庭，舊時欄楯，亦遂增勝。',
    gloss: '又在庭院裡錯雜地種植了蘭花、桂樹、竹子、樹木，舊有的欄杆，因此增添了優美的景致。',
    state: { plants: true, focus: 'railing', plantNames: true },
    camera: { pos: [0.4, 4, -6.6], target: [-0.5, 1.5, 2.2] },
  },
  {
    id: 'b8',
    para: 'p1',
    text: '借書滿架，偃仰嘯歌，冥然兀坐，萬籟有聲。',
    gloss: '借來的書籍放滿書架，我時而低頭、時而昂首地長聲吟誦詩文，有時靜默地端坐，可以聽見大自然的各種聲音。',
    state: {
      books: true,
      cutaway: true,
      people: { yu: { pos: [0, 0.45, 5.65], face: 0, pose: 'sit' } },
    },
    camera: { pos: [-0.5, 6, 10.6], target: [0.3, 0.8, 5.8] },
  },
  {
    id: 'b9',
    para: 'p1',
    text: '而庭階寂寂，小鳥時來啄食，人至不去。',
    gloss: '庭院非常寂靜，小鳥常來啄食，人來了也不飛走。',
    state: {
      cutaway: false,
      birds: true,
      people: { yu: { pos: [0.3, 0.45, 3.9], face: 0, pose: 'stand' } },
    },
    camera: { pos: [2.6, 2.1, -0.4], target: [0.1, 0.9, 3] },
  },
  {
    id: 'b10',
    para: 'p1',
    text: '三五之夜，明月半牆，桂影斑駁，風移影動，珊珊可愛。',
    gloss: '每逢農曆十五日的夜晚，明月照映著半面牆壁，桂樹的影子錯落有致，當微風吹拂、樹影搖動，真是優美動人。',
    state: { sky: 'moon', wind: true, birds: false, people: {} },
    camera: { pos: [3.0, 3.7, -4.8], target: [-5, 1.6, 0.6], dur: 2.4 },
  },

  // ===== 第二段 =====
  {
    id: 'b11',
    para: 'p2',
    text: '然余居於此，多可喜，亦多可悲。',
    gloss: '然而我居住在這裡，有很多喜悅的事，也有許多悲傷的事。',
    state: { sky: 'day', wind: false },
    camera: { pos: [16, 13, 18], target: [0, 0, -1] },
  },
  {
    id: 'b12',
    para: 'p2',
    text: '先是，庭中通南北為一，',
    gloss: '以前，庭院是南北相通連成一體，',
    state: { focus: 'court' },
    camera: { pos: [0, 24, 10], target: [0, 0, -2.5] },
  },
  {
    id: 'b13',
    para: 'p2',
    text: '迨諸父異爨，內外多置小門牆，往往而是。',
    gloss: '等到伯父、叔父們分家後，庭院內外設置了許多小門牆，到處都是。',
    state: { partition: 1 },
    camera: { pos: [-6, 20, 12], target: [0, 0, -2.5] },
  },
  {
    id: 'b14',
    para: 'p2',
    text: '東犬西吠，客踰庖而宴，雞棲於廳。',
    gloss: '東家、西家的狗相互吠叫，客人要穿越那家的廚房才能到另一家赴宴，而雞棲息在廳堂裡。',
    state: { dogs: true, guest: true, chickens: true },
    camera: { pos: [10, 9, 5], target: [0.5, 0.5, -4] },
  },
  {
    id: 'b15',
    para: 'p2',
    text: '庭中始為籬，已為牆，凡再變矣。',
    gloss: '庭院內起初只圍籬笆，不久又築起了圍牆，總共變了兩次。',
    state: { partition: 2, dogs: false, guest: false },
    camera: { pos: [-6, 20, 12], target: [0, 0, -2.5] },
  },
  {
    id: 'b16',
    para: 'p2',
    text: '家有老嫗，嘗居於此。嫗，先大母婢也，乳二世，先妣撫之甚厚。',
    gloss: '家裡有位老婆婆，以前曾住在這裡。這位老婆婆，是先祖母的婢女，哺育過我們父子兩代人，先母對待她很優厚。',
    state: {
      cutaway: true,
      chickens: false,
      people: {
        nurse: { pos: [-0.6, 0.45, 6.6], lookAt: [0.7, 6.4], pose: 'stand' },
        yu: { pos: [0.7, 0.45, 6.4], lookAt: [-0.6, 6.6], pose: 'stand' },
      },
    },
    camera: { pos: [0.3, 6.4, 10.8], target: [-0.3, 0.8, 6.3] },
  },
  {
    id: 'b17',
    para: 'p2',
    text: '室西連於中閨，先妣嘗一至。',
    gloss: '房間西面連著先母的臥室，先母曾經到過這裡。',
    state: {
      focus: 'zhonggui',
      people: {
        nurse: { pos: [-0.6, 0.45, 6.6], lookAt: [0.7, 6.4], pose: 'stand' },
        yu: { pos: [0.7, 0.45, 6.4], lookAt: [-0.6, 6.6], pose: 'stand' },
        mother: { pos: [-3.4, 0.45, 6.6], face: 90, pose: 'stand', memory: true },
      },
    },
    camera: { pos: [-3, 7.5, 11.6], target: [-2, 0.8, 6.4] },
  },
  {
    id: 'b18',
    para: 'p2',
    text: '嫗每謂余曰：「某所，而母立於茲。」',
    gloss: '老婆婆常常告訴我說：「這個地方，是你母親曾站過的地方。」',
    state: {
      people: {
        nurse: { pos: [-0.3, 0.45, 6.9], lookAt: [-1.0, 5.3], pose: 'point' },
        yu: { pos: [0.8, 0.45, 6.3], lookAt: [-1.0, 5.3], pose: 'stand' },
        mother: { pos: [-1.0, 0.45, 5.3], lookAt: [0.8, 6.3], pose: 'stand', memory: true },
      },
    },
    bubbles: [{ who: 'nurse', text: '某所，而母立於茲。' }],
    camera: { pos: [0.2, 5.8, 10.6], target: [-0.2, 0.8, 6] },
  },
  {
    id: 'b19',
    para: 'p2',
    text: '嫗又曰：「汝姊在吾懷，呱呱而泣，娘以指扣門扉曰：『兒寒乎？欲食乎？』吾從板外相為應答。」',
    gloss: '老婆婆又說：「你姊姊在我懷裡，哇哇地哭，你母親用手指敲著門板問：『孩子冷嗎？想吃東西嗎？』我就從門外回答她。」',
    state: {
      door: 'knock',
      fade: 0.25,
      people: {
        nurse: { pos: [-1.0, 0.45, 6.6], face: 270, pose: 'stand', carry: 'baby' },
        mother: { pos: [-2.35, 0.45, 6.6], face: 90, pose: 'knock', memory: true },
      },
    },
    bubbles: [{ who: 'mother', text: '兒寒乎？欲食乎？' }],
    sfx: [{ name: 'knock', at: 0.8 }],
    camera: { pos: [-3.4, 5.6, 10.8], target: [-1.8, 1, 6.5] },
  },
  {
    id: 'b20',
    para: 'p2',
    text: '語未畢，余泣，嫗亦泣。',
    gloss: '話還沒說完，我哭了起來，老婆婆也哭了。',
    state: {
      door: 'open',
      fade: 0.35,
      people: {
        yu: { pos: [0.6, 0.45, 6.2], lookAt: [-0.5, 6.6], pose: 'bow' },
        nurse: { pos: [-0.5, 0.45, 6.6], lookAt: [0.6, 6.2], pose: 'bow' },
      },
    },
    camera: { pos: [0.3, 4.8, 10], target: [0, 1, 6.3] },
  },
  {
    id: 'b21',
    para: 'p2',
    text: '余自束髮讀書軒中，一日，大母過余曰：「吾兒，久不見若影，何竟日默默在此，大類女郎也？」',
    gloss: '我從束髮成童以後，就在項脊軒中讀書，有一天，祖母來探視我，並對我說：「我的孩子，好久沒看見你的身影，為什麼整天一聲不響地在這裡，很像個女孩子呢？」',
    state: {
      fade: 0.15,
      people: {
        yu: { pos: [0, 0.45, 5.65], face: 0, pose: 'sit' },
        grandma: { pos: [-1.0, 0.45, 6.5], lookAt: [0, 5.65], pose: 'stand' },
      },
    },
    bubbles: [{ who: 'grandma', text: '吾兒，久不見若影，何竟日默默在此，大類女郎也？' }],
    camera: { pos: [0.6, 5.2, 10.4], target: [-0.4, 0.9, 6] },
  },
  {
    id: 'b22',
    para: 'p2',
    text: '比去，以手闔門，自語曰：「吾家讀書久不效，兒之成，則可待乎！」',
    gloss: '等到她離開時，用手關門，自言自語地說：「我家子弟讀書已經很久沒有得到功名了，這孩子的成就，應該是可以期待的吧！」',
    state: {
      door: 'closed',
      people: {
        yu: { pos: [0, 0.45, 5.65], face: 0, pose: 'sit' },
        grandma: {
          pos: [-1.2, 0.45, 6.6],
          path: [
            [-1.2, 0.45, 6.6],
            [-2.6, 0.45, 6.6],
            [-3.6, 0.45, 6.6],
          ],
          pose: 'walk',
        },
      },
    },
    delay: { door: 1.8 },
    bubbles: [{ who: 'grandma', text: '吾家讀書久不效，兒之成，則可待乎！' }],
    sfx: [{ name: 'doorClose', at: 1.9 }],
    camera: { pos: [-1.2, 5.4, 10.6], target: [-1.7, 0.9, 6.4] },
  },
  {
    id: 'b23',
    para: 'p2',
    text: '頃之，持一象笏至，曰：「此吾祖太常公宣德間執此以朝，他日汝當用之。」',
    gloss: '不久，她拿了一支象牙手板回來，說：「這是我祖父太常公在宣德年間拿著上朝用的，將來你一定用得著它。」',
    state: {
      door: 'open',
      people: {
        yu: { pos: [0.4, 0.45, 5.6], lookAt: [-0.6, 5.9], pose: 'stand' },
        grandma: { pos: [-0.6, 0.45, 5.9], lookAt: [0.4, 5.6], pose: 'stand', carry: 'hu' },
      },
    },
    bubbles: [{ who: 'grandma', text: '此吾祖太常公宣德間執此以朝，他日汝當用之。' }],
    camera: { pos: [0.4, 3.6, 9.6], target: [-0.1, 1.2, 5.8] },
  },
  {
    id: 'b24',
    para: 'p2',
    text: '瞻顧遺跡，如在昨日，令人長號不自禁。',
    gloss: '看到這些舊物，往事好像就發生在昨日一般，讓我忍不住大聲痛哭。',
    state: {
      hu: 'desk',
      fade: 0.3,
      people: { yu: { pos: [0.95, 0.45, 5.45], lookAt: [0.1, 5.0], pose: 'bow' } },
    },
    camera: { pos: [-0.9, 2.3, 6.4], target: [0.1, 1, 5], dur: 3.5 },
  },

  // ===== 第三段 =====
  {
    id: 'b25',
    para: 'p3',
    text: '軒東故嘗為廚，人往，從軒前過。',
    gloss: '項脊軒的東邊以前曾是廚房，有人去那裡，都要從軒前經過。',
    state: { fade: 0, cutaway: false, walkers: true, focus: 'kitchen', people: {} },
    camera: { pos: [0.6, 5.8, -5.8], target: [1.2, 1.0, 4.6] },
  },
  {
    id: 'b26',
    para: 'p3',
    text: '余扃牖而居，久之，能以足音辨人。',
    gloss: '我關上窗戶住在裡面，日子久了，聽腳步聲就能分辨是誰。',
    state: {
      windowsClosed: true,
      footsteps: true,
      cutaway: true,
      people: { yu: { pos: [0, 0.45, 5.65], face: 0, pose: 'sit' } },
    },
    camera: { pos: [1.5, 7.5, -0.8], target: [0, 0.6, 5] },
  },
  {
    id: 'b27',
    para: 'p3',
    text: '軒凡四遭火，得不焚，殆有神護者。',
    gloss: '項脊軒一共遭遇過四次火災，卻能不被燒毀，大概是有神明護佑著它吧。',
    state: { sky: 'fireNight', fire: true, walkers: false, footsteps: false, cutaway: false, people: {} },
    camera: { pos: [9, 13, 18], target: [0, 1, 5] },
  },

  // ===== 第四段 =====
  {
    id: 'b28',
    para: 'p4',
    text: '項脊生曰：「蜀清守丹穴，利甲天下，其後秦皇帝築女懷清臺。',
    gloss: '項脊生說：「古代蜀地有個名叫清的寡婦，守著先人開採丹砂礦穴的事業，獲利為天下第一，後來秦始皇建造女懷清臺，藉以表揚她的貞節和事蹟。',
    state: { sky: 'day', fire: false, vast: true, windowsClosed: false },
    camera: { pos: [55, 40, 70], target: [0, 0, 0], dur: 3 },
  },
  {
    id: 'b29',
    para: 'p4',
    text: '劉玄德與曹操爭天下，諸葛孔明起隴中。',
    gloss: '劉備和曹操爭奪天下時，諸葛亮從田畝之中被舉用。',
    camera: { pos: [-60, 35, 55], target: [0, 0, 0], dur: 3 },
  },
  {
    id: 'b30',
    para: 'p4',
    text: '方二人之昧昧於一隅也，世何足以知之？',
    gloss: '當寡婦清與諸葛亮二人沒沒無聞的住在偏僻的地方時，世人怎麼能知道他們呢？',
    camera: { pos: [18, 12, 22], target: [0, 0.5, 0], dur: 3.5 },
  },
  {
    id: 'b31',
    para: 'p4',
    text: '余區區處敗屋中，方揚眉瞬目，謂有奇景。人知之者，其謂與埳井之蛙何異？」',
    gloss: '渺小的我居住在這破舊的屋子裡，還眉飛目動、志得意滿，以為這裡有奇特的景致。別人知道了，大概會說我跟見識淺陋的井底之蛙沒有什麼不同吧？」',
    state: {
      well: true,
      people: { yu: { pos: [0, 0.45, 3.9], face: 0, pose: 'proud' } },
    },
    camera: { pos: [-0.5, 14, -8.5], target: [-1.6, 0.3, -0.4] },
  },

  // ===== 第五段 =====
  {
    id: 'b32',
    para: 'p5',
    text: '余既為此志，後五年，吾妻來歸，時至軒中，從余問古事，或憑几學書。',
    gloss: '我寫完了這篇記後，過了五年，我的妻子嫁過來，時常到項脊軒中，向我問一些古代的事，或是在桌旁學習寫字。',
    state: {
      vast: false,
      sky: 'warm',
      cutaway: true,
      people: {
        wife: { pos: [0, 0.45, 5.65], face: 0, pose: 'sit' },
        yu: { pos: [0.85, 0.45, 5.5], lookAt: [0, 5.3], pose: 'stand' },
      },
    },
    camera: { pos: [1, 5, 1.6], target: [0.1, 0.8, 5.6] },
  },
  {
    id: 'b33',
    para: 'p5',
    text: '吾妻歸寧，述諸小妹語曰：「聞姊家有閤子，且何謂閤子也？」',
    gloss: '我妻子回娘家探望父母，回來後轉述妹妹們的話說：「聽說姊姊家有閤子，什麼是閤子呢？」',
    state: {
      people: {
        wife: { pos: [-0.3, 0.45, 6.0], lookAt: [0.7, 5.8], pose: 'stand' },
        yu: { pos: [0.7, 0.45, 5.8], lookAt: [-0.3, 6.0], pose: 'stand' },
      },
    },
    bubbles: [{ who: 'wife', label: '轉述小妹語', text: '聞姊家有閤子，且何謂閤子也？' }],
    camera: { pos: [-2.2, 4.4, 9.4], target: [0.2, 1.0, 5.8] },
  },
  {
    id: 'b34',
    para: 'p5',
    text: '其後六年，吾妻死，室壞不修。',
    gloss: '這之後六年，妻子去世了，房子壞了也沒修復。',
    state: { sky: 'grey', roof: 'broken', decay: 1, cutaway: false, fade: 0.4, people: {} },
    camera: { pos: [2.2, 2.6, -1.4], target: [-0.2, 2, 5], dur: 2.6 },
  },
  {
    id: 'b35',
    para: 'p5',
    text: '其後二年，余久臥病無聊，乃使人修葺南閤子，其制稍異於前。',
    gloss: '又過了兩年，我長時間臥病在床而感到無聊，才叫人來修理整治南閤子，格局和以前稍有不同。',
    state: { sky: 'day', roof: 'repaired', rebuilt: true, decay: 0, fade: 0.1 },
    camera: { pos: [2.2, 2.6, -1.4], target: [-0.2, 2, 5] },
  },
  {
    id: 'b36',
    para: 'p5',
    text: '然自後余多在外，不常居。',
    gloss: '然而從此以後我大多在外居留，不常住在這裡。',
    state: {
      windowsClosed: true,
      door: 'closed',
      people: {
        yu: {
          pos: [0, 0.45, 3.9],
          path: [
            [0, 0.45, 3.9],
            [0, 0, 2.4],
            [1.6, 0, 0.6],
            [3.6, 0, -1.2],
            [3.6, 0, -2.6],
            [3.6, 0, -4.0],
          ],
          pose: 'walk',
          fadeOut: true,
        },
      },
    },
    camera: { pos: [9, 8, -8], target: [0, 1, 2.5], dur: 3 },
  },

  // ===== 第六段 =====
  {
    id: 'b37',
    para: 'p6',
    text: '庭有枇杷樹，吾妻死之年所手植也，今已亭亭如蓋矣。',
    gloss: '庭院裡有棵枇杷樹，是我妻子去世那年她親手栽種的，現在已經高聳直立，枝葉茂盛得像把大傘。',
    state: {
      sky: 'grey',
      roof: 'broken',
      rebuilt: false,
      decay: 0.8,
      windowsClosed: false,
      loquat: 0.12,
      fade: 0.45,
      people: { wife: { pos: [-0.85, 0, 0.55], lookAt: [-1.4, 0.1], pose: 'plant', memory: true } },
    },
    camera: { pos: [2.0, 3.0, -1.8], target: [-1.1, 0.5, 0.35] },
    then: {
      at: 6,
      state: {
        sky: 'spring',
        roof: 'repaired',
        rebuilt: true,
        decay: 0,
        loquat: 1,
        fade: 0,
        timeLapse: 'grow',
        people: {},
      },
      camera: { pos: [6.5, 5.5, -1.8], target: [-1.4, 2.4, 0.6], dur: 8 },
    },
  },
];

// ------------------------------------------------------------
// 注釋：課本的 62 則注釋，依課文順序編號（n）。
// at：key 在該段出現不只一次時，用來定位的上下文字串（必須包含 key）。extra：注釋旁的藍字補充。
export const NOTES = [
  { n: 1, p: 'p1', key: '閤子', at: '舊南閤子', note: '小屋。閤，通「閣」，音ㄍㄜˊ。' },
  { n: 2, p: 'p1', key: '方丈', note: '一丈見方，指長寬各一丈的面積。', extra: '食前方丈：吃飯的食物擺滿一丈見方那麼廣。形容生活奢侈。' },
  { n: 3, p: 'p1', key: '塵泥滲漉', note: '灰塵、泥土混合雨水而由孔隙滲漏。滲漉，音ㄕㄣˋ ㄌㄨˋ。漉，滲透。' },
  { n: 4, p: 'p1', key: '雨澤下注', note: '雨水向下傾瀉。' },
  { n: 5, p: 'p1', key: '案', note: '桌子。' },
  { n: 6, p: 'p1', key: '顧視', note: '環顧四周。' },
  { n: 7, p: 'p1', key: '修葺', note: '修理整治。葺，音ㄑㄧˋ，修補。' },
  { n: 8, p: 'p1', key: '使不上漏', note: '使屋頂不會漏水。上，指屋頂。' },
  { n: 9, p: 'p1', key: '垣牆周庭', note: '矮牆環繞著庭院。垣，音ㄩㄢˊ，矮牆。周，環繞。' },
  { n: 10, p: 'p1', key: '以當南日', note: '用來承受南面射來的日光。當，音ㄉㄤ，承受。' },
  { n: 11, p: 'p1', key: '洞然', note: '明亮的樣子。' },
  { n: 12, p: 'p1', key: '欄楯', note: '欄杆。直木為欄，橫木為楯。楯，音ㄕㄨㄣˇ。' },
  { n: 13, p: 'p1', key: '增勝', note: '增添優美的景致。' },
  { n: 14, p: 'p1', key: '偃仰嘯歌', note: '時而低頭、時而昂首地長聲吟誦詩文。偃仰，即俯仰，指低頭與抬頭。偃，音ㄧㄢˇ。' },
  { n: 15, p: 'p1', key: '冥然兀坐', note: '靜默地端坐。冥然，靜默的樣子。兀，音ㄨˋ，高聳特出，引申為端正。' },
  { n: 16, p: 'p1', key: '萬籟有聲', note: '形容寂靜至極，可以聽見大自然的各種聲音。萬籟，泛指大自然的各種聲音。籟，音ㄌㄞˋ，由孔竅發出的聲音。' },
  { n: 17, p: 'p1', key: '三五之夜', note: '指農曆每月十五日的夜晚。' },
  { n: 18, p: 'p1', key: '斑駁', note: '錯雜的樣子。' },
  { n: 19, p: 'p1', key: '珊珊', note: '舒緩優美的樣子。' },
  { n: 20, p: 'p2', key: '迨', note: '音ㄉㄞˋ，等到。' },
  { n: 21, p: 'p2', key: '諸父', note: '伯父、叔父的統稱。' },
  { n: 22, p: 'p2', key: '異爨', note: '各起爐灶做飯，指分家。爨，音ㄘㄨㄢˋ，炊煮。' },
  { n: 23, p: 'p2', key: '往往而是', note: '到處如此。往往，處處。' },
  { n: 24, p: 'p2', key: '東犬西吠', note: '東家、西家的狗相互吠叫，意指親族形同陌路。' },
  { n: 25, p: 'p2', key: '客踰庖而宴', note: '客人穿越一家廚房，到另一家赴宴。形容分家後，房屋格局遭到破壞，各家雜亂而居的情形。' },
  { n: 26, p: 'p2', key: '已', at: '已為牆', note: '已而，不久。' },
  { n: 27, p: 'p2', key: '凡再變矣', note: '總共變了兩次。凡，總共。再，兩次。' },
  { n: 28, p: 'p2', key: '嫗', at: '老嫗', note: '音ㄩˋ，婦人的通稱。' },
  { n: 29, p: 'p2', key: '先大母', note: '稱已去世的祖母。' },
  { n: 30, p: 'p2', key: '乳二世', note: '哺育過兩代人。乳，哺育。' },
  { n: 31, p: 'p2', key: '先妣撫之甚厚', note: '先母對待她很優厚。先妣，稱已去世的母親。妣，音ㄅㄧˇ。撫，照顧。' },
  { n: 32, p: 'p2', key: '中閨', note: '婦女住的內室，此指母親的臥室。' },
  { n: 33, p: 'p2', key: '而母', note: '你的母親。而，通「爾」，你。' },
  { n: 34, p: 'p2', key: '呱呱', note: '小孩啼哭聲。呱，音ㄍㄨ。' },
  { n: 35, p: 'p2', key: '板外', note: '門外。' },
  { n: 36, p: 'p2', key: '束髮', note: '指成童之齡，即十五歲。古代孩童垂髮，十五歲時才將頭髮束起盤到頭頂。' },
  { n: 37, p: 'p2', key: '過', at: '大母過余', note: '探視。' },
  { n: 38, p: 'p2', key: '吾兒', note: '我的孩子。' },
  { n: 39, p: 'p2', key: '若', at: '若影', note: '你。' },
  { n: 40, p: 'p2', key: '竟日', note: '整天。' },
  { n: 41, p: 'p2', key: '大類', note: '很像。' },
  { n: 42, p: 'p2', key: '比去', note: '等到離開時。比，音ㄅㄧˋ，等到。' },
  { n: 43, p: 'p2', key: '闔門', note: '關門。闔，音ㄏㄜˊ。' },
  { n: 44, p: 'p2', key: '效', at: '久不效', note: '成效，此指得到功名。' },
  { n: 45, p: 'p2', key: '象笏', note: '古代大臣朝見君主時所執的象牙手板，可用以記事備忘。笏，音ㄏㄨˋ。' },
  { n: 46, p: 'p2', key: '太常公', note: '指歸有光祖母的祖父夏昶，明成祖永樂年間進士，曾任太常寺卿。' },
  { n: 47, p: 'p2', key: '宣德', note: '明宣宗年號（一四二六—一四三五）。' },
  { n: 48, p: 'p2', key: '長號', note: '大聲痛哭。號，音ㄏㄠˊ。' },
  { n: 49, p: 'p3', key: '扃牖', note: '音ㄐㄩㄥ ㄧㄡˇ，關上窗戶。扃，關閉。牖，窗。' },
  { n: 50, p: 'p3', key: '殆', note: '大概。' },
  { n: 51, p: 'p4', key: '蜀清守丹穴', note: '蜀清守丹穴三句：古代蜀地有個名叫清的寡婦，守著先人開採丹砂礦穴的事業，獲利為天下第一。後來秦始皇讚賞清的貞潔與守成，特別建造「女懷清臺」表揚她。事見《史記．貨殖列傳》。甲，作動詞用，為……第一。' },
  { n: 52, p: 'p4', key: '劉玄德', note: '劉備，字玄德，三國蜀漢開國君主。' },
  { n: 53, p: 'p4', key: '隴中', note: '田畝之中。隴，音ㄌㄨㄥˇ，田中高地。' },
  { n: 54, p: 'p4', key: '昧昧於一隅', note: '沒沒無聞的住在偏僻的地方。昧昧，昏暗的樣子，此指沒沒無聞。' },
  { n: 55, p: 'p4', key: '區區', note: '渺小，自謙之詞。' },
  { n: 56, p: 'p4', key: '揚眉瞬目', note: '眉飛目動，志得意滿的樣子。瞬目，眨眼。' },
  { n: 57, p: 'p4', key: '埳井之蛙', note: '淺井中的青蛙，比喻見識淺陋的人。埳井，淺井。埳，音ㄎㄢˇ，同「坎」，坑穴。' },
  { n: 58, p: 'p5', key: '來歸', note: '嫁過來。歸，古時稱女子出嫁。' },
  { n: 59, p: 'p5', key: '憑几學書', note: '靠在桌旁，練習寫字。几，小桌子。' },
  { n: 60, p: 'p5', key: '歸寧', note: '出嫁的女子回娘家探望父母。寧，向父母請安。', extra: '禮俗用語：\n1. 文定──訂婚。\n2. 于歸──女子出嫁。\n3. 合巹（ㄐㄧㄣˇ）──指夫妻喝交杯酒，後用以指結婚。' },
  { n: 61, p: 'p5', key: '制', at: '其制', note: '格局。' },
  { n: 62, p: 'p6', key: '亭亭如蓋', note: '高聳直立，枝葉茂盛，像傘一樣。亭亭，直立的樣子。蓋，傘。' },
];

// 藍字補充：課文旁的藍字（點選後才出現的解釋）與「補」充頁。
// gloss：字詞旁的簡短解釋；detail：較長的補充；title：補充頁標題。at 的用法同 NOTES。
export const SUPPLEMENTS = [
  { p: 'p1', key: '北向', gloss: '向北，坐南朝北' },
  { p: 'p1', key: '得日', gloss: '獲得日光' },
  { p: 'p1', key: '昏', at: '已昏', gloss: '昏暗' },
  { p: 'p1', key: '日影', gloss: '日光' },
  { p: 'p1', key: '借書', gloss: '借來的書', detail: '「借書滿架」中「借」字有三解：\n1. 「借」為借用之意，指借來的書擺滿書架。\n2. 「借」通「藉」，憑藉、倚靠之意，指可供（精神和心靈）倚靠的書擺滿書架。\n3. 「借」通「積」，積聚之意，指積藏的書擺滿書架。' },
  { p: 'p1', key: '寂寂', gloss: '寂靜' },
  { p: 'p1', key: '去', at: '不去', gloss: '離開' },
  { p: 'p2', key: '先是', gloss: '在此之前' },
  { p: 'p2', key: '通南北為一', gloss: '南北相通連成一體' },
  { p: 'p2', key: '嘗', at: '嘗居於此', gloss: '曾經' },
  { p: 'p2', key: '某', at: '某所', gloss: '已知，而沒有明說的人或事物' },
  { p: 'p2', key: '扣', gloss: '敲' },
  { p: 'p2', key: '相', at: '相為應答', gloss: '音ㄒㄧㄤ。「相」置於動詞之上，具指示兼稱代人或事物的作用，即「應答」她。' },
  { p: 'p2', key: '竟', at: '竟日', gloss: '全、整' },
  { p: 'p2', key: '兒之成', gloss: '指中舉' },
  { p: 'p2', key: '頃之', gloss: '不久' },
  { p: 'p2', key: '象笏', title: '象笏', detail: '又稱朝笏或手板。古代大臣朝見君王時，所執的狹長形板子，用以記錄君王的旨意，亦可書寫向君王稟報的內容。身分地位不同，笏的材質亦不相同。明代規定五品以上者方可執象笏。清代官員不論大小，一律不執笏。' },
  { p: 'p2', key: '顧', at: '瞻顧', gloss: '看' },
  { p: 'p2', key: '禁', at: '不自禁', gloss: '忍受' },
  { p: 'p3', key: '得', at: '得不焚', gloss: '可以、能夠' },
  { p: 'p3', key: '殆', gloss: '推測語氣' },
  { p: 'p4', key: '甲', gloss: '稱冠，動詞' },
  { p: 'p4', key: '方', at: '方二人', gloss: '當' },
  { p: 'p4', key: '方', at: '方揚眉', gloss: '正、適' },
  { p: 'p4', key: '謂', at: '謂有奇景', gloss: '認為、以為' },
  { p: 'p4', key: '其', at: '其謂', gloss: '大概' },
  { p: 'p5', key: '既', gloss: '已經' },
  { p: 'p5', key: '吾妻來歸', gloss: '歸有光三任妻子，分別是魏氏、王氏、費氏，此處指的是元配魏氏。' },
  { p: 'p5', key: '其後六年，吾妻死', gloss: '二十三歲娶妻，二十八歲妻亡' },
  { p: 'p5', key: '常', at: '不常居', gloss: '經常' },
  { p: 'p6', key: '手', at: '手植', gloss: '親手' },
];

// ------------------------------------------------------------
// 自由探索：地點標籤（點了會飛過去，並可跳到相關的句子）
// ------------------------------------------------------------
export const PLACES = [
  { id: 'xuan', name: '項脊軒', pos: [0, 5.2, 6], beat: 'b1', desc: '歸有光的書齋，原是「南閤子」，僅一丈見方，門窗朝北。' },
  { id: 'window', name: '四窗', pos: [0, 2.9, 4.3], beat: 'b6', desc: '前闢四窗，垣牆周庭，以當南日，日影反照，室始洞然。' },
  { id: 'desk', name: '案', pos: [0, 1.6, 5.0], beat: 'b2', desc: '每移案，顧視無可置者。' },
  { id: 'door', name: '門扉', pos: [-1.6, 2.8, 6.6], beat: 'b19', desc: '娘以指扣門扉曰：「兒寒乎？欲食乎？」' },
  { id: 'railing', name: '欄楯', pos: [1.4, 1.3, 3.45], beat: 'b7', desc: '舊時欄楯，亦遂增勝。' },
  { id: 'steps', name: '庭階', pos: [0, 0.8, 2.9], beat: 'b9', desc: '庭階寂寂，小鳥時來啄食，人至不去。' },
  { id: 'court', name: '庭', pos: [0, 0.8, -1.2], beat: 'b12', desc: '軒前的庭院。原本南北相通，分家後先築籬、後築牆。' },
  { id: 'zhonggui', name: '中閨', pos: [-5, 4.6, 6.2], beat: 'b17', desc: '內室，在軒的西邊。先妣曾經到這裡。' },
  { id: 'kitchen', name: '廚', pos: [4.75, 4.3, 6.2], beat: 'b25', desc: '軒的東邊從前是廚房，人往來都從軒前經過。' },
  { id: 'hall', name: '廳', pos: [0, 7.0, -9.25], beat: 'b14', desc: '家族的廳堂。分家之後，「雞棲於廳」。' },
  { id: 'osmanthus', name: '桂', pos: [-3.7, 3.7, 2.0], beat: 'b10', desc: '三五之夜，明月半牆，桂影斑駁。' },
  { id: 'bamboo', name: '竹', pos: [4.2, 5.0, 2.4], beat: 'b7', desc: '又雜植蘭、桂、竹、木於庭。' },
  { id: 'loquat', name: '枇杷樹', pos: [-1.4, 5.0, 0.1], beat: 'b37', desc: '吾妻死之年所手植也，今已亭亭如蓋矣。', requires: 'loquat' },
  { id: 'well', name: '井', pos: [-3.6, 1.3, -4.4], beat: 'b31', desc: '項脊生自比「埳井之蛙」。' },
];

// 自由探索：時期切換（使用該句的完整狀態，但清空人物、不掀屋頂）
export const ERAS = [
  { id: 'old', name: '修葺前', beat: 'b3' },
  { id: 'renovated', name: '修葺後', beat: 'b9' },
  { id: 'moon', name: '明月之夜', beat: 'b10' },
  { id: 'divided', name: '分家之後', beat: 'b15' },
  { id: 'wife', name: '妻子在時', beat: 'b32' },
  { id: 'decayed', name: '室壞不修', beat: 'b34' },
  { id: 'rebuilt', name: '復葺之後', beat: 'b35' },
  { id: 'today', name: '亭亭如蓋', beat: 'b37' },
];
