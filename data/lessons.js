// 新增單元時，在此陣列加入相同結構的物件；首頁會自動產生卡片。
window.MATH_LESSONS = [
  {
    id: 'linear-equation-one-variable',
    title: '一元一次方程式', grade: '國中一年級', category: '基礎代數',
    description: '認識未知數、等量公理與移項，練習解出 x。',
    concept: '只有一個未知數，且未知數的最高次方為 1 的方程式，稱為一元一次方程式。例如 3x + 5 = 17。解方程式就是找出讓等式成立的未知數值。',
    formulas: [ 'ax + b = 0（a ≠ 0）', 'x = −b / a' ],
    principles: ['等式兩邊同時加上或減去相同的數，等式仍成立。','等式兩邊同時乘以相同的數，或除以相同的非零數，等式仍成立。','移項變號是等量公理的簡寫。'],
    example: { question: '3x + 5 = 17', steps: ['3x = 17 − 5', '3x = 12', 'x = 12 ÷ 3 = 4', '驗算：3 × 4 + 5 = 17'], answer: 'x = 4' },
    exercises: [
      {question:'x + 7 = 15', answer:8, steps:['x = 15 − 7','x = 8']},
      {question:'4x − 6 = 18', answer:6, steps:['4x = 18 + 6','4x = 24','x = 24 ÷ 4 = 6']},
      {question:'3x + 5 = x + 13', answer:4, steps:['3x − x = 13 − 5','2x = 8','x = 4']}
    ],
    mistakes: ['移項時忘記改變正負號。','求出係數與未知數的乘積後，忘記除以係數。','沒有將答案代回原式驗算。'],
    summary: ['辨認一元一次方程式。','理解等量公理及移項。','正確求出未知數。','代回原式驗算答案。']
  }
];

window.MATH_LESSONS.push(
  {
    id:'simultaneous-linear-equations',title:'二元一次聯立方程式',grade:'國中一年級',category:'基礎代數',description:'利用代入消去法與加減消去法求出 x、y。',
    concept:'兩個含有 x、y 的一次方程式聯立，找出同時滿足兩式的數對。兩條不平行的直線有唯一交點。',
    formulas:['ax + by = c；dx + ey = f','若 y = k − x，可代入另一式消去 y。'],principles:['代入消去法：先將一個未知數以另一個表示。','加減消去法：調整係數後相加或相減。','將數對代回兩式驗算。'],
    example:{question:'x + y = 7；x − y = 1',steps:['兩式相加：2x = 8','x = 4','代回第一式：y = 7 − 4 = 3'],answer:'x = 4，y = 3'},
    exercises:[{question:'x + y = 9；x − y = 3',answer:[6,3],labels:['x','y'],steps:['兩式相加：2x = 12','x = 6，y = 3']},{question:'y = 2x；x + y = 12',answer:[4,8],labels:['x','y'],steps:['代入：3x = 12','x = 4，y = 8']},{question:'2x + y = 11；x + y = 7',answer:[4,3],labels:['x','y'],steps:['第一式減第二式：x = 4','y = 7 − 4 = 3']}],
    mistakes:['相減時忘記將整個式子的符號改變。','只求出一個未知數。','只驗算其中一式。'],summary:['理解聯立方程式。','能使用代入消去法。','能使用加減消去法。','能驗算數對。']
  },{
    id:'arithmetic-sequence',title:'等差數列',grade:'國中二年級',category:'數列',description:'掌握公差與第 n 項的計算。',concept:'相鄰兩項的後項減前項皆為固定數值的數列，稱為等差數列，固定差值稱為公差。',formulas:['d = a₂ − a₁','aₙ = a₁ + (n − 1)d'],principles:['公差可為正數、負數或零。','第 n 項與首項相隔 n − 1 次公差。'],example:{question:'3、7、11、15、…，求第 8 項。',steps:['首項 a₁ = 3，公差 d = 4','a₈ = 3 + (8 − 1) × 4','a₈ = 31'],answer:'31'},exercises:[{question:'2、5、8、…，求公差。',label:'公差',answer:3,steps:['5 − 2 = 3']},{question:'首項 4，公差 2，求第 6 項。',label:'第 6 項',answer:14,steps:['4 + (6 − 1) × 2 = 14']},{question:'首項 20，公差 −3，求第 5 項。',label:'第 5 項',answer:8,steps:['20 + 4 × (−3) = 8']}],mistakes:['將 n − 1 誤寫為 n。','忽略負公差。'],summary:['能辨認等差數列。','能求公差。','能求指定項。']
  },{
    id:'pythagorean-theorem',title:'畢氏定理',grade:'國中二年級',category:'幾何',description:'利用直角三角形三邊關係計算邊長。',concept:'直角三角形中，兩股長的平方和等於斜邊長的平方。斜邊是直角所對的邊。',formulas:['a² + b² = c²（c 為斜邊）','c = √(a² + b²)'],principles:['先確認是直角三角形。','求股長時用斜邊平方減另一股平方。','邊長取正平方根。'],example:{question:'兩股長為 6、8，求斜邊。',steps:['c² = 6² + 8² = 100','c = √100 = 10'],answer:'10'},exercises:[{question:'兩股長為 3、4，求斜邊。',label:'斜邊',answer:5,steps:['c² = 9 + 16 = 25','c = 5']},{question:'斜邊 13，一股 5，求另一股。',label:'股長',answer:12,steps:['b² = 169 − 25 = 144','b = 12']},{question:'長方形長 12、寬 9，求對角線長。',label:'對角線',answer:15,steps:['c² = 144 + 81 = 225','c = 15']}],mistakes:['將兩股直接相加。','未確認哪一邊是斜邊。','忘記開平方根。'],summary:['能辨認斜邊。','能使用畢氏定理。','能求未知邊長。']
  },{
    id:'quadratic-equation',title:'一元二次方程式',grade:'國中二年級',category:'代數',description:'學習因式分解與公式解，求出方程式的根。',concept:'整理後可寫成 ax² + bx + c = 0，且 a 不為零的方程式。實數解可能有兩個、一個或沒有。',formulas:['ax² + bx + c = 0（a ≠ 0）','x = (−b ± √(b² − 4ac)) / (2a)','若 AB = 0，則 A = 0 或 B = 0。'],principles:['先將等式整理為右邊等於零。','能因式分解時可使用零乘積性質。','判別式 b² − 4ac 小於零時無實數解。'],example:{question:'x² − 5x + 6 = 0',steps:['因式分解：(x − 2)(x − 3) = 0','x − 2 = 0 或 x − 3 = 0','x = 2 或 3'],answer:'2、3'},exercises:[{question:'x² − 9 = 0，求兩根。',labels:['根一','根二'],answer:[-3,3],unordered:true,steps:['(x − 3)(x + 3) = 0','x = 3 或 −3']},{question:'x² − 7x + 12 = 0，求兩根。',labels:['根一','根二'],answer:[3,4],unordered:true,steps:['(x − 3)(x − 4) = 0','x = 3 或 4']},{question:'x² − 6x + 9 = 0，求重根。',answer:3,steps:['(x − 3)² = 0','x = 3']}],mistakes:['忘記負根。','未先整理成等於零。','公式解分母忘記 2a。'],summary:['能辨認二次方程式。','能因式分解求根。','理解公式解及判別式。']
  },{
    id:'probability',title:'機率',grade:'國中三年級',category:'統計與機率',description:'認識樣本空間與事件，計算等可能結果的機率。',concept:'機率描述事件發生的可能性，介於 0 與 1 之間。當所有基本結果等可能時，可用符合事件的結果數除以全部結果數。',formulas:['P(A) = 符合事件 A 的結果數 ÷ 全部等可能結果數','0 ≤ P(A) ≤ 1','P(A 不發生) = 1 − P(A)'],principles:['先列出所有可能結果。','確認結果是否等可能。','答案可使用分數或小數。'],example:{question:'擲一顆公平骰子，出現偶數的機率？',steps:['全部結果：1、2、3、4、5、6','偶數：2、4、6，共 3 種','P = 3/6 = 1/2'],answer:'1/2'},exercises:[{question:'擲公平硬幣一次，出現正面的機率？',label:'機率',answer:0.5,steps:['正反面各一種','P = 1/2']},{question:'擲公平骰子，出現大於 4 的機率？',label:'機率',answer:1/3,steps:['符合結果：5、6','P = 2/6 = 1/3']},{question:'袋中有 3 紅球、2 白球，等機率抽一球，抽到白球的機率？',label:'機率',answer:0.4,steps:['全部 5 球，白球 2 球','P = 2/5 = 0.4']}],mistakes:['未確認結果等可能。','分母誤用符合事件的結果數。','機率超出 0 到 1。'],summary:['能列出樣本空間。','能計算等可能事件機率。','理解互補事件。']
  }
);
