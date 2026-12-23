// Ngân hàng câu hỏi Hoá 12 – 8 chương × 5 đề (giữ nguyên từ bản gốc)
const EXAMS_PER_CHAPTER = 5;
function fmtVN(num, decimals = 2) {
  const s = Number(num).toFixed(decimals);
  return s.replace(/\.?0+$/, '').replace('.', ',');
}
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function seededShuffle(arr, rng) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
const CHAPTERS = [
{
id: 'ch1',
code: 'Chương 1',
shortTitle: 'Ester – Lipid',
fullTitle: 'Chương 1: Ester – Lipid',
part1Pool: [
{
key: 'c1_1', topic: 'Khái niệm & Công thức Ester',
q: 'Ester no, đơn chức, mạch hở có công thức phân tử là',
opts: ['C<sub>n</sub>H<sub>2n</sub>O (n ≥ 2).', 'C<sub>n</sub>H<sub>2n</sub>O<sub>2</sub> (n ≥ 2).', 'C<sub>n</sub>H<sub>n</sub>O<sub>3</sub> (n ≥ 2).', 'C<sub>n</sub>H<sub>2n</sub>O<sub>4</sub> (n ≥ 2).'],
ans: 1,
hint: 'Nhớ công thức chung của ester tạo từ carboxylic acid no đơn chức và alcohol no đơn chức.',
guide: 'Ester no, đơn chức, mạch hở chứa 1 liên kết π ở nhóm –COO– nên k = 1, có 2 nguyên tử O.',
exp: 'Ester đơn giản nhất là HCOOCH<sub>3</sub> (C<sub>2</sub>H<sub>4</sub>O<sub>2</sub>) nên n ≥ 2.'
},
{
key: 'c1_2', topic: 'Đồng phân Ester',
q: 'Số đồng phân ester ứng với công thức phân tử C<sub>4</sub>H<sub>8</sub>O<sub>2</sub> là',
opts: ['5.', '2.', '4.', '6.'],
ans: 2,
hint: 'Công thức tính nhanh số đồng phân ester no đơn chức mạch hở C<sub>n</sub>H<sub>2n</sub>O<sub>2</sub> (n < 5) là 2<sup>n-2</sup>.',
guide: 'Viết lần lượt theo gốc acid: HCOO–C<sub>3</sub>H<sub>7</sub> (2), CH<sub>3</sub>COO–C<sub>2</sub>H<sub>5</sub> (1), C<sub>2</sub>H<sub>5</sub>COO–CH<sub>3</sub> (1).',
exp: 'Có 4 đồng phân ester: propyl formate, isopropyl formate, ethyl acetate, methyl propionate.'
},
{
key: 'c1_3', topic: 'Danh pháp Ester',
q: 'Tên gọi của ester C<sub>2</sub>H<sub>5</sub>COOCH<sub>3</sub> là',
opts: ['ethyl acetate.', 'methyl propionate.', 'ethyl propionate.', 'methyl acetate.'],
ans: 1,
hint: 'Tên ester RCOOR\' = Tên gốc R\' + tên gốc acid RCOO– (đuôi -ate).',
guide: 'Gốc R\' là –CH<sub>3</sub> (methyl) và gốc acid C<sub>2</sub>H<sub>5</sub>COO– là propionate.',
exp: 'C<sub>2</sub>H<sub>5</sub>COOCH<sub>3</sub> có tên là methyl propionate.'
},
{
key: 'c1_4', topic: 'Tính chất vật lí & Mùi thơm Ester',
q: 'Ester nào sau đây có mùi thơm của chuối chín?',
opts: ['Isoamyl acetate.', 'Propyl acetate.', 'Isopropyl acetate.', 'Benzyl acetate.'],
ans: 0,
hint: 'Nhớ các ester tạo hương phổ biến: chuối chín, dứa chín, hoa nhài.',
guide: 'Benzyl acetate có mùi hoa nhài; isoamyl acetate có mùi chuối chín.',
exp: 'Isoamyl acetate (CH<sub>3</sub>COOCH<sub>2</sub>CH<sub>2</sub>CH(CH<sub>3</sub>)<sub>2</sub>) có mùi chuối chín.'
},
{
key: 'c1_5', topic: 'Tính chất vật lí Ester',
q: 'Trong số các chất sau đây, chất nào có nhiệt độ sôi lớn nhất?',
opts: ['C<sub>2</sub>H<sub>5</sub>OH.', 'CH<sub>3</sub>COOH.', 'CH<sub>3</sub>CHO.', 'HCOOCH<sub>3</sub>.'],
ans: 1,
hint: 'So sánh liên kết hydrogen giữa các phân tử của carboxylic acid, alcohol, aldehyde và ester.',
guide: 'Thứ tự nhiệt độ sôi giảm dần: Carboxylic acid > Alcohol > Aldehyde/Ester.',
exp: 'CH<sub>3</sub>COOH tạo được liên kết hydrogen liên phân tử bền nhất.'
},
{
key: 'c1_6', topic: 'Phản ứng xà phòng hóa Ester',
q: 'Xà phòng hoá hoàn toàn ester có công thức hoá học CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> trong dung dịch KOH dư đun nóng, thu được sản phẩm gồm',
opts: ['CH<sub>3</sub>COOH và C<sub>2</sub>H<sub>5</sub>OH.', 'CH<sub>3</sub>COOK và C<sub>2</sub>H<sub>5</sub>OH.', 'C<sub>2</sub>H<sub>5</sub>COOK và CH<sub>3</sub>OH.', 'HCOOK và C<sub>3</sub>H<sub>7</sub>OH.'],
ans: 1,
hint: 'Phương trình tổng quát: RCOOR\' + KOH → RCOOK + R\'OH (đun nóng).',
guide: 'CH<sub>3</sub>COO– gắn K thành CH<sub>3</sub>COOK, còn –OC<sub>2</sub>H<sub>5</sub> gắn H thành C<sub>2</sub>H<sub>5</sub>OH.',
exp: 'PTHH: CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + KOH → CH<sub>3</sub>COOK + C<sub>2</sub>H<sub>5</sub>OH.'
},
{
key: 'c1_7', topic: 'Phản ứng tráng bạc của Ester',
q: 'Ester nào sau đây có phản ứng tráng bạc?',
opts: ['HCOOCH<sub>3</sub>.', 'CH<sub>3</sub>COOCH<sub>3</sub>.', 'CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>.', 'C<sub>2</sub>H<sub>5</sub>COOCH<sub>3</sub>.'],
ans: 0,
hint: 'Ester của formic acid (HCOOR\') có nhóm –CHO trong cấu tạo.',
guide: 'Chỉ có HCOOCH<sub>3</sub> có dạng HCOOR\'.',
exp: 'Gốc HCOO– chứa nhóm chức aldehyde nên phản ứng được với thuốc thử Tollens tạo Ag.'
},
{
key: 'c1_8', topic: 'Thủy phân Ester của phenol',
q: 'Đun nóng ester CH<sub>3</sub>COOC<sub>6</sub>H<sub>5</sub> (phenyl acetate) với lượng dư dung dịch NaOH, thu được các sản phẩm hữu cơ là',
opts: ['CH<sub>3</sub>OH và C<sub>6</sub>H<sub>5</sub>ONa.', 'CH<sub>3</sub>COOH và C<sub>6</sub>H<sub>5</sub>ONa.', 'CH<sub>3</sub>COOH và C<sub>6</sub>H<sub>5</sub>OH.', 'CH<sub>3</sub>COONa và C<sub>6</sub>H<sub>5</sub>ONa.'],
ans: 3,
hint: 'Phenol sinh ra tiếp tục tác dụng với NaOH dư.',
guide: 'CH<sub>3</sub>COOC<sub>6</sub>H<sub>5</sub> + 2NaOH → CH<sub>3</sub>COONa + C<sub>6</sub>H<sub>5</sub>ONa + H<sub>2</sub>O.',
exp: 'Sản phẩm hữu cơ gồm hai muối: CH<sub>3</sub>COONa và C<sub>6</sub>H<sub>5</sub>ONa.'
},
{
key: 'c1_9', topic: 'Khái niệm Chất béo',
q: 'Chất béo là triester của acid béo với',
opts: ['methyl alcohol.', 'ethylene glycol.', 'ethyl alcohol.', 'glycerol.'],
ans: 3,
hint: 'Chất béo còn được gọi là triglyceride.',
guide: 'Triglyceride là triester của glycerol C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub> với các acid béo.',
exp: 'Chất béo là triester của các acid béo với glycerol.'
},
{
key: 'c1_10', topic: 'Công thức Chất béo',
q: 'Công thức cấu tạo của tristearin tạo bởi glycerol và stearic acid là',
opts: ['(C<sub>17</sub>H<sub>33</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub>.', '(C<sub>17</sub>H<sub>35</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub>.', '(C<sub>17</sub>H<sub>31</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub>.', '(C<sub>15</sub>H<sub>31</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub>.'],
ans: 1,
hint: 'Stearic acid là acid béo no có 18 nguyên tử carbon: C<sub>17</sub>H<sub>35</sub>COOH.',
guide: 'Ghép 3 gốc C<sub>17</sub>H<sub>35</sub>COO– với gốc C<sub>3</sub>H<sub>5</sub>– của glycerol.',
exp: 'Tristearin có công thức (C<sub>17</sub>H<sub>35</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub>.'
},
{
key: 'c1_11', topic: 'Tính chất hóa học Chất béo',
q: 'Để biến một số dầu thành mỡ rắn hoặc bơ nhân tạo người ta thực hiện quá trình nào sau đây?',
opts: ['Cô cạn ở nhiệt độ cao.', 'Hydrogen hóa (xt, t<sup>o</sup>, p).', 'Làm lạnh.', 'Phản ứng xà phòng hóa.'],
ans: 1,
hint: 'Dầu thực vật chứa nhiều gốc acid béo không no (có C=C), mỡ rắn chứa nhiều gốc no.',
guide: 'Cộng H<sub>2</sub> vào liên kết đôi C=C để chuyển chất béo lỏng thành chất béo rắn.',
exp: 'Thực hiện phản ứng hydrogen hóa (cộng H<sub>2</sub>, xúc tác Ni, t<sup>o</sup>).'
},
{
key: 'c1_12', topic: 'Xà phòng và Chất giặt rửa',
q: 'Chất nào sau đây là thành phần chính của xà phòng?',
opts: ['C<sub>6</sub>H<sub>5</sub>COONa.', 'C<sub>17</sub>H<sub>35</sub>COONa.', 'CH<sub>3</sub>[CH<sub>2</sub>]<sub>11</sub>OSO<sub>3</sub>Na.', 'CH<sub>3</sub>[CH<sub>2</sub>]<sub>11</sub>SO<sub>3</sub>Na.'],
ans: 1,
hint: 'Xà phòng là muối sodium hoặc potassium của acid béo.',
guide: 'C<sub>17</sub>H<sub>35</sub>COONa là sodium stearate; muối gốc –OSO<sub>3</sub>Na, –SO<sub>3</sub>Na là chất giặt rửa tổng hợp.',
exp: 'Sodium stearate (C<sub>17</sub>H<sub>35</sub>COONa) là thành phần chính của xà phòng.'
},
{
key: 'c1_13', topic: 'Xà phòng và Nước cứng',
q: 'Không nên dùng xà phòng khi giặt rửa với nước cứng vì',
opts: ['cần dùng lượng nước nhiều hơn.', 'gây ô nhiễm môi trường.', 'ion Ca<sup>2+</sup>, Mg<sup>2+</sup> làm giảm độ bền sợi vải.', 'xuất hiện kết tủa làm giảm tác dụng giặt rửa của xà phòng.'],
ans: 3,
hint: 'Ion RCOO<sup>–</sup> của xà phòng kết hợp với Ca<sup>2+</sup>, Mg<sup>2+</sup> trong nước cứng.',
guide: 'Tạo muối không tan (RCOO)<sub>2</sub>Ca, (RCOO)<sub>2</sub>Mg bám lên vải.',
exp: 'Xuất hiện kết tủa muối calcium/magnesium của acid béo làm giảm khả năng giặt rửa.'
},
{
key: 'c1_14', topic: 'Acid béo Omega',
q: 'Acid béo không no nào sau đây thuộc nhóm omega-3?',
opts: ['Stearic acid.', 'Palmitic acid.', 'α-Linolenic acid (ALA).', 'Oleic acid.'],
ans: 2,
hint: 'Omega-3 có liên kết đôi C=C đầu tiên ở vị trí C số 3 tính từ nhóm –CH<sub>3</sub>.',
guide: 'Stearic và palmitic là acid béo no; oleic là omega-9; α-linolenic acid là omega-3.',
exp: 'α-Linolenic acid (ALA), EPA, DHA là các acid béo omega-3 quan trọng.'
}
],
part1Dynamic: (examNum) => {
const m1 = [4.4, 8.8, 13.2, 17.6, 22.0][examNum - 1];
const ans1 = (m1 / 88) * 82;
const h2 = [50, 60, 75, 80, 40][examNum - 1];
const ans2 = 0.1 * (h2 / 100) * 88;
return [
{
key: `c1_dyn1_${examNum}`, topic: 'Bài toán xà phòng hóa Ester',
q: `Cho ${fmtVN(m1, 1)} gam CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> phản ứng hết với dung dịch NaOH (dư), đun nóng. Khối lượng muối CH<sub>3</sub>COONa thu được là`,
opts: [`${fmtVN(ans1, 1)} gam.`, `${fmtVN(ans1 * 1.5, 1)} gam.`, `${fmtVN(ans1 * 0.5, 1)} gam.`, `${fmtVN(ans1 * 2, 1)} gam.`],
ans: 0,
hint: 'Tính số mol ester (M = 88) rồi suy ra số mol muối CH<sub>3</sub>COONa (M = 82) theo tỉ lệ 1:1.',
guide: `n<sub>ester</sub> = ${fmtVN(m1, 1)} / 88 = ${fmtVN(m1 / 88, 2)} mol → m<sub>muối</sub> = n × 82.`,
exp: `n<sub>CH3COONa</sub> = ${fmtVN(m1 / 88, 2)} mol → m = ${fmtVN(m1 / 88, 2)} × 82 = ${fmtVN(ans1, 1)} gam.`
},
{
key: `c1_dyn2_${examNum}`, topic: 'Bài toán phản ứng ester hóa',
q: `Đun nóng 6,0 gam CH<sub>3</sub>COOH với 6,0 gam C<sub>2</sub>H<sub>5</sub>OH (xúc tác H<sub>2</sub>SO<sub>4</sub> đặc, hiệu suất phản ứng ester hoá bằng ${h2}%). Khối lượng ester tạo thành là`,
opts: [`${fmtVN(ans2, 2)} gam.`, `${fmtVN(ans2 + 1.6, 2)} gam.`, `${fmtVN(8.8, 1)} gam.`, `${fmtVN(ans2 / 2, 2)} gam.`],
ans: 0,
hint: 'n<sub>CH3COOH</sub> = 0,1 mol < n<sub>C2H5OH</sub> ≈ 0,13 mol nên hiệu suất tính theo CH<sub>3</sub>COOH.',
guide: `n<sub>ester</sub> = 0,1 × ${h2}% = ${fmtVN(0.1 * h2 / 100, 3)} mol → m = n × 88.`,
exp: `m<sub>CH3COOC2H5</sub> = 0,1 × ${h2}% × 88 = ${fmtVN(ans2, 2)} gam.`
}
];
},
part2Pool: [
{
key: 'c1_p2_1', topic: 'Tính chất vật lí Ester',
q: 'Cho các hợp chất hữu cơ: CH<sub>3</sub>COOH, HCOOCH<sub>3</sub>, C<sub>2</sub>H<sub>5</sub>OH.',
stmts: [
{ id: 'a', text: 'Nhiệt độ sôi tăng dần theo thứ tự: C<sub>2</sub>H<sub>5</sub>OH, HCOOCH<sub>3</sub>, CH<sub>3</sub>COOH.', ans: false, exp: 'Sai vì thứ tự tăng dần đúng là HCOOCH<sub>3</sub> < C<sub>2</sub>H<sub>5</sub>OH < CH<sub>3</sub>COOH.' },
{ id: 'b', text: 'Nhiệt độ sôi của HCOOCH<sub>3</sub> thấp hơn CH<sub>3</sub>COOH do giữa các phân tử HCOOCH<sub>3</sub> không tạo được liên kết hydrogen.', ans: true, exp: 'Đúng vì ester không có nguyên tử H linh động gắn với O.' },
{ id: 'c', text: 'Các chất trên đều tác dụng được với dung dịch NaOH.', ans: false, exp: 'Sai vì C<sub>2</sub>H<sub>5</sub>OH không phản ứng với NaOH; chỉ CH<sub>3</sub>COOH (phản ứng trung hoà) và HCOOCH<sub>3</sub> (phản ứng thuỷ phân) tác dụng được.' },
{ id: 'd', text: 'Ở điều kiện thường, các chất trên đều là chất lỏng.', ans: true, exp: 'Đúng.' }
],
hint: 'So sánh liên kết hydrogen giữa ester, alcohol và carboxylic acid.',
guide: 'Ester không có liên kết hydrogen liên phân tử nên nhiệt độ sôi thấp nhất.'
},
{
key: 'c1_p2_2', topic: 'Thí nghiệm thủy phân Ester',
q: 'Tiến hành thí nghiệm: Cho 1 mL ethyl acetate vào hai ống nghiệm (1) và (2). Thêm 2 mL dung dịch H<sub>2</sub>SO<sub>4</sub> 20% vào ống (1); 2 mL dung dịch NaOH 30% vào ống (2). Đun cách thủy cả hai ống ở 60–70 °C trong 5 phút.',
stmts: [
{ id: 'a', text: 'Trước khi đun, chất lỏng trong ống (1) phân lớp, trong ống (2) đồng nhất.', ans: false, exp: 'Sai vì trước khi đun ester chưa phản ứng nên cả hai ống đều phân lớp.' },
{ id: 'b', text: 'Sau khi đun, chất lỏng trong cả hai ống nghiệm đều đồng nhất.', ans: false, exp: 'Sai vì ống (1) phản ứng thuận nghịch nên còn ester dư (vẫn phân lớp).' },
{ id: 'c', text: 'Sau khi đun, sản phẩm thủy phân trong cả hai ống đều tan tốt trong nước.', ans: true, exp: 'Đúng: CH<sub>3</sub>COOH, CH<sub>3</sub>COONa và C<sub>2</sub>H<sub>5</sub>OH đều tan tốt.' },
{ id: 'd', text: 'Phản ứng thủy phân ester trong môi trường kiềm xảy ra hoàn toàn hơn môi trường acid.', ans: true, exp: 'Đúng vì thủy phân trong kiềm là phản ứng một chiều.' }
],
hint: 'Phân biệt phản ứng thuận nghịch (môi trường acid) và phản ứng một chiều (môi trường kiềm).',
guide: 'Còn ester dư không tan thì dung dịch vẫn tách lớp.'
},
{
key: 'c1_p2_3', topic: 'Acid béo & Chất béo',
q: 'Xét các phát biểu về chất béo và acid béo:',
stmts: [
{ id: 'a', text: 'Acid béo thường có gốc hydrocarbon mạch dài, có số nguyên tử carbon lẻ.', ans: false, exp: 'Sai vì acid béo thường có số nguyên tử carbon chẵn (12–24C).' },
{ id: 'b', text: 'Khi xà phòng hoá chất béo, sản phẩm thu được là glycerol và các acid đơn chức.', ans: false, exp: 'Sai vì xà phòng hóa tạo muối của acid béo và glycerol.' },
{ id: 'c', text: 'Chất béo có nhiều gốc acid no thường ở dạng rắn, nhiều gốc acid không no thường ở dạng lỏng.', ans: true, exp: 'Đúng.' },
{ id: 'd', text: 'Acid béo omega-3 có liên kết đôi đầu tiên ở vị trí số 3 tính từ nhóm carboxyl (–COOH).', ans: false, exp: 'Sai vì vị trí omega đánh số từ đầu nhóm methyl (–CH<sub>3</sub>).' }
],
hint: 'Kiểm tra lại số C của acid béo, sản phẩm xà phòng hóa và quy tắc đánh số omega.',
guide: 'Omega đánh số từ đầu –CH<sub>3</sub>.'
},
{
key: 'c1_p2_4', topic: 'Cấu tạo Triglyceride',
q: 'Cho 1 mol triglyceride X tác dụng với dung dịch NaOH dư, thu được 1 mol glycerol, 1 mol sodium palmitate và 2 mol sodium oleate.',
stmts: [
{ id: 'a', text: 'Phân tử X có 5 liên kết π.', ans: true, exp: 'Đúng: 3 liên kết π ở nhóm –COO– và 2 liên kết π C=C ở 2 gốc oleate.' },
{ id: 'b', text: 'Có 2 đồng phân cấu tạo thỏa mãn tính chất của X.', ans: true, exp: 'Đúng: gốc palmitate ở vị trí giữa hoặc ngoài.' },
{ id: 'c', text: 'Công thức phân tử chất X là C<sub>52</sub>H<sub>96</sub>O<sub>6</sub>.', ans: false, exp: 'Sai: X có công thức C<sub>55</sub>H<sub>102</sub>O<sub>6</sub>.' },
{ id: 'd', text: '1 mol X phản ứng tối đa với 2 mol H<sub>2</sub> ở điều kiện thích hợp.', ans: true, exp: 'Đúng vì có 2 liên kết đôi C=C.' }
],
hint: 'Palmitate: C<sub>15</sub>H<sub>31</sub>COO– (no); Oleate: C<sub>17</sub>H<sub>33</sub>COO– (1 nối đôi).',
guide: 'Đếm số C = 16 + 18×2 + 3 = 55.'
},
{
key: 'c1_p2_5', topic: 'Xà phòng & Chất giặt rửa',
q: 'Xét các phát biểu về xà phòng và chất giặt rửa:',
stmts: [
{ id: 'a', text: 'Xà phòng và chất giặt rửa tổng hợp đều có phần kị nước là gốc hydrocarbon mạch dài.', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Xà phòng là muối của carboxylic acid bất kì với sodium, potassium.', ans: false, exp: 'Sai vì phải là muối của acid béo mạch dài.' },
{ id: 'c', text: 'Một số chất giặt rửa tổng hợp khó phân huỷ sinh học.', ans: true, exp: 'Đúng.' },
{ id: 'd', text: 'Khi giặt quần áo bằng nước cứng nên sử dụng chất giặt rửa tổng hợp.', ans: true, exp: 'Đúng vì không tạo kết tủa với Ca<sup>2+</sup>, Mg<sup>2+</sup>.' }
],
hint: 'So sánh cấu tạo và ưu nhược điểm của xà phòng với chất giặt rửa tổng hợp.',
guide: 'Xà phòng kết tủa với nước cứng, chất giặt rửa tổng hợp thì không.'
}
],
part3Builder: (examNum) => {
const salts = [
{ name: 'potassium stearate', formula: 'C<sub>17</sub>H<sub>35</sub>COOK', M: '322' },
{ name: 'sodium stearate', formula: 'C<sub>17</sub>H<sub>35</sub>COONa', M: '306' },
{ name: 'sodium palmitate', formula: 'C<sub>15</sub>H<sub>31</sub>COONa', M: '278' },
{ name: 'potassium palmitate', formula: 'C<sub>15</sub>H<sub>31</sub>COOK', M: '294' },
{ name: 'sodium oleate', formula: 'C<sub>17</sub>H<sub>33</sub>COONa', M: '304' }
][examNum - 1];
const mDauChuoi = [13, 15.6, 18.2, 20.8, 19.5][examNum - 1];
const hDauChuoi = Math.round((mDauChuoi / 26) * 100);
const molTri = [0.1, 0.2, 0.15, 0.25, 0.3][examNum - 1];
const mGly = molTri * 92;
return [
{
key: `c1_p3_1_${examNum}`, topic: 'Phân tử khối Xà phòng',
q: `Đun nóng một loại chất béo với dung dịch kiềm, thu được muối ${salts.name} (${salts.formula}). Phân tử khối của ${salts.name} là bao nhiêu?`,
ans: salts.M, tol: 0.01,
hint: 'Tính tổng nguyên tử khối các nguyên tố (C=12, H=1, O=16, Na=23, K=39).',
guide: `Cộng nguyên tử khối của từng nguyên tố trong công thức ${salts.formula}.`,
sol: `Đáp số: <strong>${salts.M}</strong>.`
},
{
key: `c1_p3_2_${examNum}`, topic: 'Hiệu suất điều chế Ester',
q: `Đun nóng 18 g acetic acid và 17,6 g isoamyl alcohol ((CH<sub>3</sub>)<sub>2</sub>CHCH<sub>2</sub>CH<sub>2</sub>OH, M = 88) với xúc tác H<sub>2</sub>SO<sub>4</sub> đặc, thu được ${fmtVN(mDauChuoi, 1)} g dầu chuối (isoamyl acetate, M = 130). Hiệu suất phản ứng là bao nhiêu phần trăm?`,
ans: String(hDauChuoi), tol: 0.1,
hint: 'n<sub>acid</sub> = 0,3 mol; n<sub>alcohol</sub> = 0,2 mol → tính hiệu suất theo alcohol.',
guide: `m<sub>lí thuyết</sub> = 0,2 × 130 = 26 g → H = (${fmtVN(mDauChuoi, 1)} / 26) × 100%.`,
sol: `Đáp số: <strong>${hDauChuoi}</strong> (${hDauChuoi}%).`
},
{
key: `c1_p3_3_${examNum}`, topic: 'Thí nghiệm Xà phòng hóa',
q: 'Sắp xếp các bước thí nghiệm xà phòng hóa chất béo theo đúng trình tự (ghi dãy 4 chữ số, VD: 1234):<br>(1) Thêm 10 mL dung dịch NaCl bão hòa, khuấy đều.<br>(2) Cho khoảng 2 mL dầu ăn vào bát sứ.<br>(3) Thêm khoảng 4–5 mL dung dịch NaOH 40%.<br>(4) Đun nóng hỗn hợp, khuấy đều khoảng 10 phút rồi dừng đun.',
ans: '2341', tol: 0,
hint: 'Nguyên liệu → thêm kiềm → đun nóng → tách xà phòng bằng NaCl bão hòa.',
guide: 'Trình tự chuẩn là (2) → (3) → (4) → (1).',
sol: 'Đáp số: <strong>2341</strong>.'
},
{
key: `c1_p3_4_${examNum}`, topic: 'Bài toán Xà phòng hóa Chất béo',
q: `Xà phòng hóa hoàn toàn ${fmtVN(molTri, 2)} mol tristearin bằng dung dịch NaOH dư, thu được bao nhiêu gam glycerol (C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub>, M = 92)?`,
ans: fmtVN(mGly, 1), tol: 0.05,
hint: '1 mol chất béo xà phòng hóa hoàn toàn tạo ra 1 mol glycerol.',
guide: `n<sub>glycerol</sub> = ${fmtVN(molTri, 2)} mol → m = ${fmtVN(molTri, 2)} × 92.`,
sol: `Đáp số: <strong>${fmtVN(mGly, 1)}</strong> gam.`
}
];
}
},
{
id: 'ch2',
code: 'Chương 2',
shortTitle: 'Carbohydrate',
fullTitle: 'Chương 2: Carbohydrate',
part1Pool: [
{
key: 'c2_1', topic: 'Phân loại Carbohydrate',
q: 'Chất nào sau đây thuộc loại monosaccharide?',
opts: ['Glucose.', 'Saccharose.', 'Maltose.', 'Cellulose.'],
ans: 0,
hint: 'Monosaccharide không bị thủy phân.',
guide: 'Glucose và fructose là monosaccharide.',
exp: 'Glucose (C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>) thuộc loại monosaccharide.'
},
{
key: 'c2_2', topic: 'Phân loại Carbohydrate',
q: 'Carbohydrate nào sau đây thuộc loại polysaccharide?',
opts: ['Saccharose.', 'Cellulose.', 'Fructose.', 'Glucose.'],
ans: 1,
hint: 'Polysaccharide thủy phân hoàn toàn tạo nhiều phân tử monosaccharide.',
guide: 'Tinh bột và cellulose thuộc loại polysaccharide.',
exp: 'Cellulose (C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>)<sub>n</sub> thuộc loại polysaccharide.'
},
{
key: 'c2_3', topic: 'Cấu tạo Glucose',
q: 'Nhóm chức nào sau đây không có trong cấu tạo của glucose?',
opts: ['Aldehyde.', 'Hydroxy.', 'Ketone.', 'Hemiacetal.'],
ans: 2,
hint: 'Glucose dạng mạch hở là polyhydroxy aldehyde, dạng vòng có nhóm –OH hemiacetal.',
guide: 'Nhóm ketone (>C=O) chỉ có ở fructose.',
exp: 'Glucose không chứa nhóm chức ketone.'
},
{
key: 'c2_4', topic: 'Tính chất hóa học Glucose',
q: 'Để chứng minh trong phân tử của glucose có nhiều nhóm hydroxy liền kề, người ta cho dung dịch glucose phản ứng với',
opts: ['kim loại Na.', 'AgNO<sub>3</sub> trong dung dịch NH<sub>3</sub>, đun nóng.', 'nước bromine.', 'Cu(OH)<sub>2</sub> ở nhiệt độ thường.'],
ans: 3,
hint: 'Tính chất đặc trưng của polyalcohol có nhiều nhóm –OH liền kề.',
guide: 'Hòa tan Cu(OH)<sub>2</sub> ở nhiệt độ thường tạo dung dịch phức màu xanh lam.',
exp: 'Glucose hòa tan Cu(OH)<sub>2</sub> tạo dung dịch màu xanh lam chứng minh có nhiều nhóm –OH liền kề.'
},
{
key: 'c2_5', topic: 'Phân biệt Glucose & Fructose',
q: 'Có thể phân biệt glucose và fructose bằng cách cho từng chất tác dụng với',
opts: ['Cu(OH)<sub>2</sub> trong môi trường kiềm, đun nóng.', 'Thuốc thử Tollens.', 'Dung dịch chứa Cu(OH)<sub>2</sub> ở nhiệt độ thường.', 'Nước bromine.'],
ans: 3,
hint: 'Trong môi trường kiềm fructose chuyển hóa thành glucose nên cần dùng thuốc thử môi trường acid.',
guide: 'Glucose làm mất màu nước bromine; fructose không phản ứng.',
exp: 'Chỉ có glucose làm mất màu nước bromine do có nhóm –CHO.'
},
{
key: 'c2_6', topic: 'Phản ứng tráng bạc Glucose',
q: 'Cùng với Ag, sản phẩm hữu cơ tạo thành khi cho glucose tác dụng với lượng dư dung dịch AgNO<sub>3</sub> trong NH<sub>3</sub> là',
opts: ['ammonium carbonate.', 'ammonium gluconate.', 'gluconic acid.', 'khí carbon dioxide.'],
ans: 1,
hint: 'Trong môi trường NH<sub>3</sub>, sản phẩm hữu cơ tồn tại ở dạng muối ammonium.',
guide: 'CH<sub>2</sub>OH[CHOH]<sub>4</sub>CHO + 2[Ag(NH<sub>3</sub>)<sub>2</sub>]OH → CH<sub>2</sub>OH[CHOH]<sub>4</sub>COONH<sub>4</sub> + 2Ag↓ + 3NH<sub>3</sub> + H<sub>2</sub>O.',
exp: 'Sản phẩm hữu cơ là ammonium gluconate.'
},
{
key: 'c2_7', topic: 'Cấu tạo Saccharose',
q: 'Một phân tử saccharose có',
opts: ['một đơn vị β-glucose và một đơn vị β-fructose.', 'một đơn vị β-glucose và một đơn vị α-fructose.', 'hai đơn vị α-glucose.', 'một đơn vị α-glucose và một đơn vị β-fructose.'],
ans: 3,
hint: 'Saccharose tạo từ α-glucose và β-fructose qua liên kết α-1,2-glycoside.',
guide: 'C1 của α-glucose nối với C2 của β-fructose.',
exp: 'Saccharose gồm một đơn vị α-glucose và một đơn vị β-fructose.'
},
{
key: 'c2_8', topic: 'Cấu tạo Disaccharide',
q: 'Carbohydrate nào dưới đây không có nhóm –OH hemiacetal (hoặc hemiketal)?',
opts: ['Glucose.', 'Fructose.', 'Saccharose.', 'Maltose.'],
ans: 2,
hint: 'Chất không còn nhóm –OH hemiacetal sẽ không mở vòng được.',
guide: 'Cả C1 của glucose và C2 của fructose trong saccharose đều đã tạo liên kết glycoside.',
exp: 'Saccharose không còn nhóm –OH hemiacetal/hemiketal.'
},
{
key: 'c2_9', topic: 'Tính chất Saccharose',
q: 'Saccharose tham gia phản ứng nào sau đây?',
opts: ['Phản ứng với thuốc thử Tollens.', 'Phản ứng với nước bromine.', 'Phản ứng với Cu(OH)<sub>2</sub> tạo dung dịch màu xanh lam.', 'Phản ứng thuỷ phân trong môi trường kiềm.'],
ans: 2,
hint: 'Saccharose có nhiều nhóm –OH liền kề.',
guide: 'Saccharose hòa tan Cu(OH)<sub>2</sub> ở nhiệt độ thường tạo dung dịch màu xanh lam.',
exp: '2C<sub>12</sub>H<sub>22</sub>O<sub>11</sub> + Cu(OH)<sub>2</sub> → (C<sub>12</sub>H<sub>21</sub>O<sub>11</sub>)<sub>2</sub>Cu + 2H<sub>2</sub>O.'
},
{
key: 'c2_10', topic: 'Cấu tạo Tinh bột & Cellulose',
q: 'Tinh bột và cellulose là các polymer lần lượt tạo bởi các mắt xích',
opts: ['α-fructose và β-glucose.', 'β-fructose và β-glucose.', 'α-glucose và β-glucose.', 'α-glucose và β-fructose.'],
ans: 2,
hint: 'Cả hai đều từ glucose nhưng khác dạng α và β.',
guide: 'Tinh bột: α-glucose; Cellulose: β-glucose.',
exp: 'Tinh bột cấu tạo từ α-glucose, cellulose cấu tạo từ β-glucose.'
},
{
key: 'c2_11', topic: 'Tính chất Tinh bột',
q: 'Phản ứng màu với dung dịch iodine là tính chất đặc trưng của chất nào sau đây?',
opts: ['Glucose.', 'Fructose.', 'Saccharose.', 'Tinh bột.'],
ans: 3,
hint: 'Mạch amylose dạng xoắn hấp phụ phân tử I<sub>2</sub> tạo màu xanh tím.',
guide: 'Hồ tinh bột gặp I<sub>2</sub> cho màu xanh tím đặc trưng.',
exp: 'Tinh bột có phản ứng màu xanh tím đặc trưng với dung dịch iodine.'
},
{
key: 'c2_12', topic: 'Tính chất Cellulose',
q: 'Cellulose không tan trong nước nhưng tan trong dung dịch nào sau đây?',
opts: ['Dung dịch NaOH.', 'Dung dịch ethanol.', 'Nước Schweizer.', 'Nước bromine.'],
ans: 2,
hint: 'Nước Schweizer là dung dịch phức [Cu(NH<sub>3</sub>)<sub>4</sub>](OH)<sub>2</sub>.',
guide: 'Cellulose tan tốt trong nước Schweizer.',
exp: 'Cellulose tan trong nước Schweizer.'
},
{
key: 'c2_13', topic: 'Phản ứng của Cellulose',
q: 'Sản phẩm tạo thành khi cho cellulose tác dụng với HNO<sub>3</sub> đặc (xúc tác H<sub>2</sub>SO<sub>4</sub> đặc, đun nóng) dùng làm thuốc súng không khói là',
opts: ['cellulose trinitrate.', 'cellulose triacetate.', 'glucose.', 'sorbitol.'],
ans: 0,
hint: 'Mỗi mắt xích cellulose có 3 nhóm –OH tự do.',
guide: '[C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(OH)<sub>3</sub>]<sub>n</sub> + 3nHNO<sub>3</sub> → [C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(ONO<sub>2</sub>)<sub>3</sub>]<sub>n</sub> + 3nH<sub>2</sub>O.',
exp: 'Cellulose trinitrate cháy nhanh, không khói nên dùng làm thuốc súng không khói.'
}
],
part1Dynamic: (examNum) => {
const mGlu = [9, 18, 27, 36, 45][examNum - 1];
const mAg = (mGlu / 180) * 2 * 108;
const hSac = [75, 80, 60, 50, 90][examNum - 1];
const mGluSac = (68.4 / 342) * (hSac / 100) * 180;
return [
{
key: `c2_dyn1_${examNum}`, topic: 'Bài toán tráng bạc',
q: `Cho ${mGlu},0 gam glucose phản ứng hoàn toàn với lượng dư dung dịch AgNO<sub>3</sub> trong NH<sub>3</sub> (đun nóng), thu được m gam Ag. Giá trị của m là`,
opts: [`${fmtVN(mAg, 1)}.`, `${fmtVN(mAg / 2, 1)}.`, `${fmtVN(mAg * 1.5, 1)}.`, `${fmtVN(mAg * 2, 1)}.`],
ans: 0,
hint: '1 mol glucose tráng bạc tạo ra 2 mol Ag.',
guide: `n<sub>glucose</sub> = ${mGlu} / 180 = ${fmtVN(mGlu / 180, 2)} mol → n<sub>Ag</sub> = 2 × n<sub>glucose</sub>.`,
exp: `m<sub>Ag</sub> = 2 × (${mGlu}/180) × 108 = ${fmtVN(mAg, 1)} gam.`
},
{
key: `c2_dyn2_${examNum}`, topic: 'Bài toán thủy phân Saccharose',
q: `Thủy phân 68,4 gam saccharose với hiệu suất ${hSac}%, thu được m gam glucose. Giá trị của m là`,
opts: [`${fmtVN(mGluSac, 1)}.`, `${fmtVN(mGluSac * 2, 1)}.`, `${fmtVN(mGluSac / 2, 1)}.`, `${fmtVN(mGluSac * 342 / 180, 1)}.`],
ans: 0,
hint: '1 mol saccharose (M = 342) thủy phân tạo 1 mol glucose (M = 180) và 1 mol fructose.',
guide: `n<sub>saccharose</sub> = 68,4 / 342 = 0,2 mol → m<sub>glucose</sub> = 0,2 × ${hSac}% × 180.`,
exp: `m<sub>glucose</sub> = 0,2 × ${fmtVN(hSac / 100, 2)} × 180 = ${fmtVN(mGluSac, 1)} gam.`
}
];
},
part2Pool: [
{
key: 'c2_p2_1', topic: 'Cấu tạo Glucose & Fructose',
q: 'Xét các phát biểu về glucose và fructose:',
stmts: [
{ id: 'a', text: 'Glucose và fructose đều có công thức phân tử là C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>.', ans: true, exp: 'Đúng, chúng là đồng phân cấu tạo của nhau.' },
{ id: 'b', text: 'Glucose và fructose đều tồn tại dạng mạch hở và mạch vòng.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Glucose và fructose đều là pentahydroxy aldehyde.', ans: false, exp: 'Sai vì fructose là polyhydroxy ketone.' },
{ id: 'd', text: 'Dạng vòng của glucose và fructose đều là vòng sáu cạnh.', ans: false, exp: 'Sai vì dạng vòng chủ yếu của fructose là vòng 5 cạnh.' }
],
hint: 'So sánh nhóm chức carbonyl và kích thước vòng của hai monosaccharide.',
guide: 'Glucose: nhóm –CHO, vòng 6 cạnh. Fructose: nhóm >C=O, vòng 5 cạnh.'
},
{
key: 'c2_p2_2', topic: 'Tính chất Glucose & Fructose',
q: 'Phát biểu về tính chất hoá học của glucose và fructose:',
stmts: [
{ id: 'a', text: 'Đều phản ứng được với thuốc thử Tollens.', ans: true, exp: 'Đúng vì trong môi trường kiềm fructose chuyển hóa thành glucose.' },
{ id: 'b', text: 'Đều làm mất màu nước bromine.', ans: false, exp: 'Sai vì fructose không làm mất màu nước bromine.' },
{ id: 'c', text: 'Dung dịch mỗi chất đều hoà tan được Cu(OH)<sub>2</sub> ở nhiệt độ thường.', ans: true, exp: 'Đúng, tạo dung dịch màu xanh lam.' },
{ id: 'd', text: 'Đều phản ứng được với Cu(OH)<sub>2</sub> trong kiềm nóng tạo kết tủa đỏ gạch.', ans: true, exp: 'Đúng, tạo Cu<sub>2</sub>O đỏ gạch.' }
],
hint: 'Lưu ý phản ứng với nước bromine dùng để phân biệt hai chất này.',
guide: 'Môi trường kiềm chuyển hóa fructose ↔ glucose.'
},
{
key: 'c2_p2_3', topic: 'Saccharose & Maltose',
q: 'Các phát biểu về cấu tạo và tính chất của saccharose và maltose:',
stmts: [
{ id: 'a', text: 'Saccharose không thể tạo dung dịch màu xanh lam khi phản ứng với Cu(OH)<sub>2</sub>.', ans: false, exp: 'Sai vì saccharose có nhiều nhóm –OH liền kề.' },
{ id: 'b', text: 'Saccharose không phản ứng với thuốc thử Tollens.', ans: true, exp: 'Đúng vì không còn nhóm –OH hemiacetal.' },
{ id: 'c', text: 'Saccharose có thể bị thuỷ phân thành glucose và fructose.', ans: true, exp: 'Đúng.' },
{ id: 'd', text: 'Maltose dạng mở vòng có nhóm chức –CHO.', ans: true, exp: 'Đúng vì maltose còn 1 nhóm –OH hemiacetal.' }
],
hint: 'Phân biệt saccharose (không mở vòng) với maltose (mở vòng được).',
guide: 'Saccharose chỉ có tính polyalcohol và phản ứng thủy phân.'
},
{
key: 'c2_p2_4', topic: 'Tinh bột & Cellulose',
q: 'Cho các phát biểu về tinh bột và cellulose:',
stmts: [
{ id: 'a', text: 'Tinh bột và cellulose đều có công thức (C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>)<sub>n</sub> nên là đồng phân của nhau.', ans: false, exp: 'Sai vì hệ số n khác nhau nên không cùng CTPT.' },
{ id: 'b', text: 'Tinh bột gồm nhiều đơn vị α-glucose còn cellulose gồm nhiều đơn vị β-glucose.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Amylopectin có mạch phân nhánh còn cellulose có mạch không phân nhánh.', ans: true, exp: 'Đúng.' },
{ id: 'd', text: 'Amylose và cellulose đều có mạch không phân nhánh, xoắn lại.', ans: false, exp: 'Sai vì cellulose kéo dài thành sợi không xoắn.' }
],
hint: 'Kiểm tra khái niệm đồng phân và cấu trúc mạch của amylose, amylopectin, cellulose.',
guide: 'Tinh bột và cellulose KHÔNG phải đồng phân của nhau.'
},
{
key: 'c2_p2_5', topic: 'Thí nghiệm thủy phân Tinh bột',
q: 'Thí nghiệm thủy phân tinh bột: Đun nóng 5 mL hồ tinh bột với 1 mL HCl 1 M trong 10 phút, để nguội, thêm từ từ NaHCO<sub>3</sub> đến hết sủi bọt khí, rồi cho vào Cu(OH)<sub>2</sub>/NaOH dư đun nóng.',
stmts: [
{ id: 'a', text: 'Thủy phân hoàn toàn tinh bột thu được hai loại monosaccharide.', ans: false, exp: 'Sai vì chỉ thu được 1 loại monosaccharide là glucose.' },
{ id: 'b', text: 'Trong quá trình đun với HCl đã xảy ra phản ứng thủy phân tinh bột tạo glucose.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'NaHCO<sub>3</sub> được thêm vào nhằm trung hòa hết HCl dư.', ans: true, exp: 'Đúng để tránh HCl hòa tan Cu(OH)<sub>2</sub>.' },
{ id: 'd', text: 'Cuối thí nghiệm sau khi đun nóng với Cu(OH)<sub>2</sub>/NaOH chỉ thu được dung dịch xanh lam.', ans: false, exp: 'Sai vì đun nóng tạo kết tủa đỏ gạch Cu<sub>2</sub>O.' }
],
hint: 'Nhớ vai trò của NaHCO<sub>3</sub> và hiện tượng đun nóng glucose với Cu(OH)<sub>2</sub>/OH<sup>–</sup>.',
guide: 'Đun nóng glucose với Cu(OH)<sub>2</sub>/OH<sup>–</sup> tạo kết tủa Cu<sub>2</sub>O đỏ gạch.'
}
],
part3Builder: (examNum) => {
const hTB = [80, 75, 90, 60, 70][examNum - 1];
const mGluTB = 180 * (hTB / 100);
const mGluMen = [90, 45, 180, 135, 72][examNum - 1];
const vCO2 = (mGluMen / 180) * 2 * 0.8 * 24.79;
const mCel = [16.2, 32.4, 48.6, 81.0, 24.3][examNum - 1];
const mTriNitrat = (mCel / 162) * 297 * 0.9;
return [
{
key: `c2_p3_1_${examNum}`, topic: 'Thủy phân Tinh bột',
q: `Khối lượng glucose thu được khi thuỷ phân hoàn toàn 162 g tinh bột với hiệu suất ${hTB}% là bao nhiêu gam?`,
ans: fmtVN(mGluTB, 1), tol: 0.1,
hint: 'Cứ 162 g tinh bột thủy phân tạo tối đa 180 g glucose.',
guide: `m<sub>glucose</sub> = (162 / 162) × 180 × ${hTB}%.`,
sol: `Đáp số: <strong>${fmtVN(mGluTB, 1)}</strong> gam.`
},
{
key: `c2_p3_2_${examNum}`, topic: 'Tính chất Carbohydrate',
q: 'Cho các chất: (1) ethyl alcohol, (2) glycerol, (3) acetic aldehyde, (4) formic acid, (5) glucose, (6) saccharose. Sắp xếp các chất hòa tan được Cu(OH)<sub>2</sub> ở điều kiện thường theo số thứ tự tăng dần (VD: 1234).',
ans: '2456', tol: 0,
hint: 'Gồm các polyalcohol có nhiều nhóm –OH liền kề và carboxylic acid.',
guide: '(2) glycerol, (4) formic acid, (5) glucose, (6) saccharose.',
sol: 'Đáp số: <strong>2456</strong>.'
},
{
key: `c2_p3_3_${examNum}`, topic: 'Lên men rượu Glucose',
q: `Cho ${mGluMen} gam glucose lên men rượu với hiệu suất 80%, thu được V lít khí CO<sub>2</sub> (đkc, 24,79 L/mol). Giá trị của V là bao nhiêu (làm tròn đến hàng phần mười)?`,
ans: fmtVN(vCO2, 1), tol: 0.1,
hint: 'C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> → 2C<sub>2</sub>H<sub>5</sub>OH + 2CO<sub>2</sub>.',
guide: `n<sub>CO2</sub> = 2 × (${mGluMen}/180) × 0,8 → V = n<sub>CO2</sub> × 24,79.`,
sol: `Đáp số: <strong>${fmtVN(vCO2, 1)}</strong> lít.`
},
{
key: `c2_p3_4_${examNum}`, topic: 'Điều chế Cellulose trinitrate',
q: `Cho ${fmtVN(mCel, 1)} gam cellulose tác dụng với HNO<sub>3</sub> đặc dư (H<sub>2</sub>SO<sub>4</sub> đặc xúc tác, hiệu suất 90%), thu được bao nhiêu gam cellulose trinitrate (M<sub>mắt xích</sub> = 297)? (Làm tròn đến hàng phần mười).`,
ans: fmtVN(mTriNitrat, 1), tol: 0.1,
hint: '1 mắt xích cellulose (162) tạo 1 mắt xích cellulose trinitrate (297).',
guide: `m = (${fmtVN(mCel, 1)} / 162) × 297 × 0,9.`,
sol: `Đáp số: <strong>${fmtVN(mTriNitrat, 1)}</strong> gam.`
}
];
}
},
{
id: 'ch3',
code: 'Chương 3',
shortTitle: 'Hợp chất Nitrogen',
fullTitle: 'Chương 3: Hợp chất chứa Nitrogen',
part1Pool: [
{
key: 'c3_1', topic: 'Danh pháp Amine',
q: 'Tên gọi theo danh pháp thay thế của chất có công thức cấu tạo CH<sub>3</sub>–NH<sub>2</sub> là',
opts: ['methanamine.', 'ethylamine.', 'methylamine.', 'ethanamine.'],
ans: 0,
hint: 'Tên thay thế amine bậc một = tên hydrocarbon (bỏ e) + amine.',
guide: 'Methane (bỏ e) + amine → methanamine.',
exp: 'Tên thay thế của CH<sub>3</sub>NH<sub>2</sub> là methanamine.'
},
{
key: 'c3_2', topic: 'Phân loại Amine',
q: 'Amine nào sau đây là amine bậc hai?',
opts: ['C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>.', '(CH<sub>3</sub>)<sub>3</sub>N.', 'CH<sub>3</sub>NH<sub>2</sub>.', 'CH<sub>3</sub>NHCH<sub>3</sub>.'],
ans: 3,
hint: 'Bậc amine bằng số gốc hydrocarbon liên kết trực tiếp với nguyên tử N.',
guide: 'CH<sub>3</sub>–NH–CH<sub>3</sub> có 2 gốc –CH<sub>3</sub> liên kết với N.',
exp: 'Dimethylamine (CH<sub>3</sub>NHCH<sub>3</sub>) là amine bậc hai.'
},
{
key: 'c3_3', topic: 'Đồng phân Amine',
q: 'Số đồng phân cấu tạo của amine bậc một có cùng công thức phân tử C<sub>4</sub>H<sub>11</sub>N là',
opts: ['4.', '2.', '5.', '3.'],
ans: 0,
hint: 'Amine bậc một có dạng C<sub>4</sub>H<sub>9</sub>–NH<sub>2</sub>.',
guide: 'Gốc –C<sub>4</sub>H<sub>9</sub> có 4 đồng phân cấu tạo.',
exp: 'Có 4 đồng phân amine bậc một ứng với C<sub>4</sub>H<sub>11</sub>N.'
},
{
key: 'c3_4', topic: 'Tính chất vật lí Amine',
q: 'Amine nào sau đây ở trạng thái lỏng ở nhiệt độ phòng?',
opts: ['Methylamine.', 'Ethylamine.', 'Dimethylamine.', 'Aniline.'],
ans: 3,
hint: 'CH<sub>3</sub>NH<sub>2</sub>, C<sub>2</sub>H<sub>5</sub>NH<sub>2</sub>, (CH<sub>3</sub>)<sub>2</sub>NH, (CH<sub>3</sub>)<sub>3</sub>N là chất khí ở điều kiện thường.',
guide: 'Aniline (C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>) là chất lỏng.',
exp: 'Aniline là chất lỏng, ít tan trong nước ở nhiệt độ phòng.'
},
{
key: 'c3_5', topic: 'Tính base của Amine',
q: 'Dung dịch amine nào dưới đây không làm quỳ tím đổi sang màu xanh?',
opts: ['Aniline.', 'Ethylamine.', 'Methylamine.', 'Dimethylamine.'],
ans: 0,
hint: 'Arylamine có tính base rất yếu.',
guide: 'Aniline không làm đổi màu quỳ tím.',
exp: 'Aniline có lực base rất yếu nên không làm xanh quỳ tím.'
},
{
key: 'c3_6', topic: 'Tính chất hóa học Aniline',
q: 'Nhỏ vài giọt nước bromine vào ống nghiệm chứa aniline, hiện tượng quan sát được là',
opts: ['xuất hiện màu tím.', 'có kết tủa màu trắng.', 'có bọt khí thoát ra.', 'xuất hiện màu xanh.'],
ans: 1,
hint: 'Phản ứng thế bromine vào vòng benzene của aniline ở vị trí 2, 4, 6.',
guide: 'C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> + 3Br<sub>2</sub> → C<sub>6</sub>H<sub>2</sub>Br<sub>3</sub>NH<sub>2</sub>↓ (trắng) + 3HBr.',
exp: 'Xuất hiện kết tủa màu trắng 2,4,6-tribromoaniline.'
},
{
key: 'c3_7', topic: 'Khả năng tạo phức của Amine',
q: 'Thêm ethylamine đến dư vào dung dịch CuSO<sub>4</sub> thì thu được',
opts: ['kết tủa màu xanh nhạt.', 'dung dịch màu xanh lam.', 'kết tủa màu xanh lam.', 'dung dịch màu xanh nhạt.'],
ans: 1,
hint: 'Ethylamine hòa tan được Cu(OH)<sub>2</sub> tạo phức chất tương tự NH<sub>3</sub>.',
guide: 'Kết tủa Cu(OH)<sub>2</sub> tan trong ethylamine dư tạo phức [Cu(C<sub>2</sub>H<sub>5</sub>NH<sub>2</sub>)<sub>4</sub>](OH)<sub>2</sub> màu xanh lam.',
exp: 'Thu được dung dịch phức chất màu xanh lam.'
},
{
key: 'c3_8', topic: 'Danh pháp Amino acid',
q: 'Amino acid X có phân tử khối bằng 75. Tên của X là',
opts: ['alanine.', 'glycine.', 'valine.', 'lysine.'],
ans: 1,
hint: 'Gly = 75, Ala = 89, Val = 117, Lys = 146, Glu = 147.',
guide: 'H<sub>2</sub>N–CH<sub>2</sub>–COOH có M = 75.',
exp: 'X là glycine.'
},
{
key: 'c3_9', topic: 'Cấu tạo Amino acid',
q: 'Số nhóm amino và số nhóm carboxyl có trong một phân tử glutamic acid tương ứng là',
opts: ['1 và 2.', '1 và 1.', '2 và 1.', '2 và 2.'],
ans: 0,
hint: 'Glutamic acid: HOOC–[CH<sub>2</sub>]<sub>2</sub>–CH(NH<sub>2</sub>)–COOH.',
guide: 'Có 1 nhóm –NH<sub>2</sub> và 2 nhóm –COOH.',
exp: 'Glutamic acid có 1 nhóm amino và 2 nhóm carboxyl.'
},
{
key: 'c3_10', topic: 'Ion lưỡng cực',
q: 'H<sub>2</sub>N–CH<sub>2</sub>–COOH tồn tại chủ yếu ở dạng',
opts: ['phân tử trung hòa.', 'ion lưỡng cực.', 'cation.', 'anion.'],
ans: 1,
hint: 'Nhóm –COOH nhường H<sup>+</sup> cho nhóm –NH<sub>2</sub> nội phân tử.',
guide: 'H<sub>2</sub>N–CH<sub>2</sub>–COOH ⇌ H<sub>3</sub>N<sup>+</sup>–CH<sub>2</sub>–COO<sup>–</sup>.',
exp: 'Amino acid tồn tại chủ yếu ở dạng ion lưỡng cực.'
},
{
key: 'c3_11', topic: 'Cấu tạo Peptide',
q: 'Số liên kết peptide trong phân tử peptide Gly–Ala–Val–Gly là',
opts: ['2.', '4.', '3.', '1.'],
ans: 2,
hint: 'Peptide mạch hở gồm k gốc α-amino acid có (k – 1) liên kết peptide.',
guide: 'Tetrapeptide có 4 – 1 = 3 liên kết peptide.',
exp: 'Phân tử Gly–Ala–Val–Gly có 3 liên kết peptide.'
},
{
key: 'c3_12', topic: 'Phản ứng màu biuret',
q: 'Thuốc thử được dùng để phân biệt Gly–Ala–Gly với Gly–Ala là',
opts: ['dung dịch NaOH.', 'dung dịch NaCl.', 'Cu(OH)<sub>2</sub> trong môi trường kiềm.', 'dung dịch HCl.'],
ans: 2,
hint: 'Phản ứng màu biuret chỉ xảy ra với peptide từ tripeptide trở lên.',
guide: 'Gly–Ala–Gly tạo màu tím; Gly–Ala không phản ứng.',
exp: 'Dùng Cu(OH)<sub>2</sub> trong môi trường kiềm (phản ứng màu biuret).'
},
{
key: 'c3_13', topic: 'Protein',
q: 'Phát biểu nào sau đây không đúng về protein?',
opts: ['Protein trong lòng trắng trứng có phản ứng màu biuret.', 'Protein đơn giản tạo nên từ các gốc β- hoặc γ-amino acid.', 'Trong thành phần protein luôn có nguyên tố nitrogen.', 'Protein bị thủy phân bởi acid hoặc base.'],
ans: 1,
hint: 'Kiểm tra loại amino acid cấu tạo nên protein tự nhiên.',
guide: 'Protein đơn giản tạo nên từ các gốc α-amino acid.',
exp: 'Protein chỉ được tạo nên từ các gốc α-amino acid, không phải β- hay γ-amino acid.'
},
{
key: 'c3_14', topic: 'Enzyme',
q: 'Trong cơ thể, enzyme có chức năng nào sau đây?',
opts: ['Cấu trúc tế bào.', 'Chất điện giải.', 'Chất dự trữ năng lượng.', 'Xúc tác sinh học.'],
ans: 3,
hint: 'Enzyme làm tăng tốc độ các phản ứng sinh hóa trong cơ thể.',
guide: 'Phần lớn enzyme là protein có vai trò xúc tác sinh học.',
exp: 'Enzyme có chức năng xúc tác sinh học.'
}
],
part1Dynamic: (examNum) => {
const mGly = [3.0, 7.5, 15.0, 6.0, 11.25][examNum - 1];
const mMuoi = mGly + (mGly / 75) * 36.5;
return [
{
key: `c3_dyn1_${examNum}`, topic: 'Bài toán Amino acid',
q: `Cho ${fmtVN(mGly, 2)} gam glycine (M = 75) tác dụng với dung dịch HCl dư, cô cạn cẩn thận dung dịch sau phản ứng, thu được m gam muối khan. Giá trị của m là`,
opts: [`${fmtVN(mMuoi, 2)}.`, `${fmtVN(mMuoi - 0.73, 2)}.`, `${fmtVN(mMuoi + 0.73, 2)}.`, `${fmtVN(mMuoi + 1.46, 2)}.`],
ans: 0,
hint: 'n<sub>HCl</sub> = n<sub>Gly</sub>. Bảo toàn khối lượng: m<sub>muối</sub> = m<sub>Gly</sub> + m<sub>HCl</sub>.',
guide: `n<sub>Gly</sub> = ${fmtVN(mGly, 2)} / 75 = ${fmtVN(mGly / 75, 2)} mol → m<sub>muối</sub> = ${fmtVN(mGly, 2)} + n × 36,5.`,
exp: `m<sub>muối</sub> = ${fmtVN(mGly, 2)} + ${fmtVN(mGly / 75, 2)} × 36,5 = ${fmtVN(mMuoi, 2)} gam.`
}
];
},
part2Pool: [
{
key: 'c3_p2_1', topic: 'Tính chất hóa học Aniline',
q: 'Xét các phát biểu về tính chất hoá học của dung dịch aniline:',
stmts: [
{ id: 'a', text: 'Dung dịch aniline làm quỳ tím chuyển sang màu xanh.', ans: false, exp: 'Sai vì aniline không làm đổi màu quỳ tím.' },
{ id: 'b', text: 'Dung dịch aniline tạo kết tủa trắng khi thêm vào nước bromine.', ans: true, exp: 'Đúng, tạo 2,4,6-tribromoaniline.' },
{ id: 'c', text: 'Aniline phản ứng với HCl tạo phenylammonium chloride.', ans: true, exp: 'Đúng: C<sub>6</sub>H<sub>5</sub>NH<sub>3</sub>Cl.' },
{ id: 'd', text: 'Aniline phản ứng với HNO<sub>2</sub> (trong HCl ở 0–5 °C) tạo muối phenyldiazonium.', ans: true, exp: 'Đúng.' }
],
hint: 'Nhớ 3 phản ứng đặc trưng của aniline: HCl, Br<sub>2</sub>, HNO<sub>2</sub>/HCl.',
guide: 'Aniline có tính base yếu nên không làm đổi màu quỳ tím.'
},
{
key: 'c3_p2_2', topic: 'Phân loại & Tính chất Amine',
q: 'Cho các amine: CH<sub>3</sub>NH<sub>2</sub>, C<sub>2</sub>H<sub>5</sub>NH<sub>2</sub>, C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>, CH<sub>3</sub>–NH–CH<sub>3</sub>, (CH<sub>3</sub>)<sub>3</sub>N.',
stmts: [
{ id: 'a', text: 'Có ba amine bậc một trong số các amine trên.', ans: true, exp: 'Đúng: CH<sub>3</sub>NH<sub>2</sub>, C<sub>2</sub>H<sub>5</sub>NH<sub>2</sub>, C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>.' },
{ id: 'b', text: 'Tất cả các amine trên đều thuộc loại alkylamine.', ans: false, exp: 'Sai vì C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> là arylamine.' },
{ id: 'c', text: 'Tất cả các amine trên đều tác dụng được với dung dịch HCl.', ans: true, exp: 'Đúng vì đều có tính base.' },
{ id: 'd', text: 'Tên gọi thay thế của amine CH<sub>3</sub>–NH–CH<sub>3</sub> là N-methylmethanamine.', ans: true, exp: 'Đúng.' }
],
hint: 'Xác định bậc và loại gốc hydrocarbon của từng amine.',
guide: 'C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> là arylamine.'
},
{
key: 'c3_p2_3', topic: 'Tính điện di Amino acid',
q: 'Xét tính chất điện di của amino acid:',
stmts: [
{ id: 'a', text: 'Trong dung dịch, dạng tồn tại chủ yếu của amino acid phụ thuộc vào pH của dung dịch.', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Ở pH thấp, amino acid tồn tại chủ yếu ở dạng anion, di chuyển về cực dương.', ans: false, exp: 'Sai vì ở pH thấp amino acid tồn tại dạng cation (+), di chuyển về cực âm.' },
{ id: 'c', text: 'Ở pH cao, amino acid tồn tại chủ yếu ở dạng cation, di chuyển về cực âm.', ans: false, exp: 'Sai vì ở pH cao amino acid tồn tại dạng anion (–), di chuyển về cực dương.' },
{ id: 'd', text: 'Tính điện di là khả năng di chuyển khác nhau của amino acid trong điện trường tùy thuộc pH.', ans: true, exp: 'Đúng.' }
],
hint: 'pH thấp (nhiều H<sup>+</sup>) → cation (+); pH cao (nhiều OH<sup>–</sup>) → anion (–).',
guide: 'Ion di chuyển về điện cực trái dấu.'
},
{
key: 'c3_p2_4', topic: 'Cấu tạo & Tính chất Peptide',
q: 'Cho peptide X có tên gọi như sau: Gly–Val–Lys–Glu.',
stmts: [
{ id: 'a', text: 'X thuộc loại tripeptide.', ans: false, exp: 'Sai vì X có 4 gốc α-amino acid (tetrapeptide).' },
{ id: 'b', text: 'Amino acid đầu C của X là Glu.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Thủy phân không hoàn toàn X có thể thu được tối đa 3 dipeptide.', ans: true, exp: 'Đúng: Gly–Val, Val–Lys, Lys–Glu.' },
{ id: 'd', text: 'Có thể phân biệt X với các dipeptide bằng phản ứng màu biuret.', ans: true, exp: 'Đúng.' }
],
hint: 'Đếm số gốc amino acid và vị trí đầu N (trái) – đầu C (phải).',
guide: 'Tetrapeptide có 3 liên kết peptide nên có phản ứng màu biuret.'
},
{
key: 'c3_p2_5', topic: 'Protein & Enzyme',
q: 'Xét các phát biểu về protein và enzyme:',
stmts: [
{ id: 'a', text: 'Protein phản ứng với nitric acid tạo chất rắn màu đỏ.', ans: false, exp: 'Sai vì tạo chất rắn màu vàng.' },
{ id: 'b', text: 'Protein phản ứng với Cu(OH)<sub>2</sub> trong môi trường kiềm tạo sản phẩm màu tím.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Sự đông tụ protein xảy ra dưới tác động của nhiệt độ, acid, base hoặc ion kim loại nặng.', ans: true, exp: 'Đúng.' },
{ id: 'd', text: 'Phần lớn enzyme là những protein có tính chọn lọc cao.', ans: true, exp: 'Đúng.' }
],
hint: 'Phân biệt màu tím (biuret) và màu vàng (HNO<sub>3</sub>).',
guide: 'Protein + HNO<sub>3</sub> → chất rắn màu vàng.'
}
],
part3Builder: (examNum) => {
const nHCl = [0.8, 0.5, 0.6, 0.4, 1.0][examNum - 1];
const mAm = [30, 20, 25, 15, 35][examNum - 1];
const mMuoi = mAm + nHCl * 36.5;
const peps = [
{ name: 'Gly–Ala–Val', M: 75 + 89 + 117 - 36 },
{ name: 'Gly–Gly–Ala', M: 75 + 75 + 89 - 36 },
{ name: 'Ala–Ala–Val', M: 89 + 89 + 117 - 36 },
{ name: 'Gly–Val–Val', M: 75 + 117 + 117 - 36 },
{ name: 'Gly–Ala–Ala', M: 75 + 89 + 89 - 36 }
][examNum - 1];
const mAla = [8.9, 17.8, 26.7, 4.45, 13.35][examNum - 1];
const mMuoiNa = (mAla / 89) * 111;
return [
{
key: `c3_p3_1_${examNum}`, topic: 'Đồng phân Amine',
q: 'Có tổng số bao nhiêu đồng phân cấu tạo amine bậc 1 và bậc 2 ứng với công thức phân tử C<sub>4</sub>H<sub>11</sub>N?',
ans: '7', tol: 0,
hint: 'Tổng số đồng phân amine C<sub>4</sub>H<sub>11</sub>N là 8, trong đó có 1 đồng phân bậc 3.',
guide: 'Bậc 1 có 4 đồng phân; bậc 2 có 3 đồng phân → tổng 7.',
sol: 'Đáp số: <strong>7</strong>.'
},
{
key: `c3_p3_2_${examNum}`, topic: 'Bảo toàn khối lượng Amine',
q: `Cho ${mAm} gam hỗn hợp X gồm methylamine, ethylamine, dimethylamine phản ứng vừa đủ với ${fmtVN(nHCl, 1)} mol HCl, thu được m gam muối. Giá trị của m là bao nhiêu?`,
ans: fmtVN(mMuoi, 1), tol: 0.05,
hint: 'm<sub>muối</sub> = m<sub>amine</sub> + m<sub>HCl</sub>.',
guide: `m = ${mAm} + ${fmtVN(nHCl, 1)} × 36,5.`,
sol: `Đáp số: <strong>${fmtVN(mMuoi, 1)}</strong> gam.`
},
{
key: `c3_p3_3_${examNum}`, topic: 'Phân tử khối Peptide',
q: `Phân tử khối của tripeptide ${peps.name} bằng bao nhiêu? (Biết M<sub>Gly</sub> = 75, M<sub>Ala</sub> = 89, M<sub>Val</sub> = 117).`,
ans: String(peps.M), tol: 0.01,
hint: 'Tripeptide tách ra 2 phân tử H<sub>2</sub>O khi hình thành từ 3 amino acid.',
guide: 'M<sub>peptide</sub> = Tổng M<sub>amino acid</sub> – 2 × 18.',
sol: `Đáp số: <strong>${peps.M}</strong>.`
},
{
key: `c3_p3_4_${examNum}`, topic: 'Amino acid tác dụng NaOH',
q: `Cho ${fmtVN(mAla, 2)} gam alanine (M = 89) tác dụng vừa đủ với dung dịch NaOH, thu được bao nhiêu gam muối H<sub>2</sub>NCH(CH<sub>3</sub>)COONa (M = 111)?`,
ans: fmtVN(mMuoiNa, 2), tol: 0.05,
hint: 'n<sub>muối</sub> = n<sub>Ala</sub> = m<sub>Ala</sub> / 89.',
guide: `m<sub>muối</sub> = (${fmtVN(mAla, 2)} / 89) × 111.`,
sol: `Đáp số: <strong>${fmtVN(mMuoiNa, 2)}</strong> gam.`
}
];
}
},
{
id: 'ch4',
code: 'Chương 4',
shortTitle: 'Polymer',
fullTitle: 'Chương 4: Polymer',
part1Pool: [
{
key: 'c4_1', topic: 'Monomer & Polymer',
q: 'Monomer tạo nên mắt xích của polypropylene (PP) là',
opts: ['CH<sub>4</sub>.', 'CH<sub>2</sub>=CH<sub>2</sub>.', 'CH<sub>3</sub>–CH=CH<sub>2</sub>.', 'CH≡CH.'],
ans: 2,
hint: 'Bỏ tiền tố "poly" → propylene (propene).',
guide: 'Propene có công thức CH<sub>3</sub>–CH=CH<sub>2</sub>.',
exp: 'Monomer tạo PP là CH<sub>3</sub>–CH=CH<sub>2</sub>.'
},
{
key: 'c4_2', topic: 'Phản ứng trùng hợp',
q: 'Poly(vinyl chloride) (PVC) được điều chế bằng phản ứng trùng hợp chất nào sau đây?',
opts: ['CH<sub>2</sub>=CH<sub>2</sub>.', 'CH<sub>2</sub>=CH–Cl.', 'CH<sub>2</sub>=CH–CH<sub>3</sub>.', 'CH<sub>3</sub>–CH<sub>2</sub>–Cl.'],
ans: 1,
hint: 'Monomer của PVC là vinyl chloride.',
guide: 'Vinyl chloride có công thức CH<sub>2</sub>=CH–Cl.',
exp: 'Trùng hợp CH<sub>2</sub>=CH–Cl tạo PVC.'
},
{
key: 'c4_3', topic: 'Phản ứng trùng ngưng',
q: 'Loại polymer nào sau đây được điều chế bằng phản ứng trùng ngưng?',
opts: ['PVC.', 'Cao su buna.', 'PS.', 'Nylon-6,6.'],
ans: 3,
hint: 'Trùng ngưng có tách phân tử nhỏ như H<sub>2</sub>O.',
guide: 'Nylon-6,6 trùng ngưng từ adipic acid và hexamethylenediamine.',
exp: 'Nylon-6,6 điều chế bằng phản ứng trùng ngưng.'
},
{
key: 'c4_4', topic: 'Tính chất vật lí Polymer',
q: 'Tính chất vật lí chung của polymer là',
opts: ['chất lỏng, không màu, không tan trong nước.', 'chất lỏng, không màu, tan tốt trong nước.', 'chất rắn, không bay hơi, dễ tan trong nước.', 'chất rắn, không bay hơi, không tan trong nước.'],
ans: 3,
hint: 'Polymer có phân tử khối rất lớn.',
guide: 'Hầu hết polymer là chất rắn, không bay hơi, không tan trong nước.',
exp: 'Polymer là chất rắn, không bay hơi, không tan trong nước.'
},
{
key: 'c4_5', topic: 'Phản ứng của Polymer',
q: 'Quá trình lưu hoá cao su thuộc loại phản ứng',
opts: ['cắt mạch polymer.', 'tăng mạch polymer.', 'giữ nguyên mạch polymer.', 'phân huỷ polymer.'],
ans: 1,
hint: 'Tạo cầu nối –S–S– liên kết các mạch cao su thành mạng không gian.',
guide: 'Tạo liên kết ngang nối các mạch polymer → tăng mạch polymer.',
exp: 'Lưu hóa cao su thuộc loại phản ứng tăng mạch polymer.'
},
{
key: 'c4_6', topic: 'Chất dẻo',
q: 'Polymer X là chất rắn trong suốt, cho ánh sáng truyền qua tốt nên dùng chế tạo thuỷ tinh hữu cơ. Tên gọi của X là',
opts: ['poly(methyl methacrylate).', 'poly(phenol-formaldehyde).', 'polyethylene.', 'poly(vinyl chloride).'],
ans: 0,
hint: 'Thủy tinh hữu cơ (plexiglas) viết tắt là PMMA.',
guide: 'PMMA là poly(methyl methacrylate).',
exp: 'Thủy tinh hữu cơ là poly(methyl methacrylate).'
},
{
key: 'c4_7', topic: 'Phân loại Tơ',
q: 'Tơ nào sau đây thuộc loại tơ bán tổng hợp (tơ nhân tạo)?',
opts: ['Tơ nylon-6,6.', 'Tơ cellulose acetate.', 'Tơ capron.', 'Tơ tằm.'],
ans: 1,
hint: 'Tơ bán tổng hợp chế biến từ polymer thiên nhiên (cellulose).',
guide: 'Tơ visco và tơ cellulose acetate là tơ bán tổng hợp.',
exp: 'Tơ cellulose acetate là tơ bán tổng hợp.'
},
{
key: 'c4_8', topic: 'Tơ tổng hợp',
q: 'Trùng hợp chất nào sau đây tạo thành polymer dùng để sản xuất tơ nitron (olon)?',
opts: ['CH<sub>2</sub>=CH–CN.', 'H<sub>2</sub>N–[CH<sub>2</sub>]<sub>5</sub>–COOH.', 'CH<sub>2</sub>=CH–CH<sub>3</sub>.', 'H<sub>2</sub>N–[CH<sub>2</sub>]<sub>6</sub>–NH<sub>2</sub>.'],
ans: 0,
hint: 'Tơ nitron là polyacrylonitrile.',
guide: 'Monomer là acrylonitrile: CH<sub>2</sub>=CH–CN.',
exp: 'Trùng hợp CH<sub>2</sub>=CH–CN tạo tơ nitron.'
},
{
key: 'c4_9', topic: 'Tơ polyamide',
q: 'Tơ nylon-6,6 được điều chế bằng phản ứng trùng ngưng',
opts: ['HOOC–(CH<sub>2</sub>)<sub>2</sub>–CH(NH<sub>2</sub>)–COOH.', 'HOOC–(CH<sub>2</sub>)<sub>4</sub>–COOH và HO–(CH<sub>2</sub>)<sub>2</sub>–OH.', 'HOOC–(CH<sub>2</sub>)<sub>4</sub>–COOH và H<sub>2</sub>N–(CH<sub>2</sub>)<sub>6</sub>–NH<sub>2</sub>.', 'H<sub>2</sub>N–(CH<sub>2</sub>)<sub>5</sub>–COOH.'],
ans: 2,
hint: 'Số "6,6" chỉ 2 monomer đều có 6 nguyên tử carbon.',
guide: 'Adipic acid (6C) và hexamethylenediamine (6C).',
exp: 'Trùng ngưng HOOC–(CH<sub>2</sub>)<sub>4</sub>–COOH và H<sub>2</sub>N–(CH<sub>2</sub>)<sub>6</sub>–NH<sub>2</sub>.'
},
{
key: 'c4_10', topic: 'Cao su tổng hợp',
q: 'Trùng hợp chất nào sau đây thu được cao su buna?',
opts: ['CH<sub>2</sub>=CH–CH=CH<sub>2</sub>.', 'CH<sub>2</sub>=CCl–CH=CH<sub>2</sub>.', 'CH<sub>2</sub>=C(CH<sub>3</sub>)–CH=CH<sub>2</sub>.', 'CH<sub>2</sub>=C(CH<sub>3</sub>)–CCl=CH<sub>2</sub>.'],
ans: 0,
hint: 'Buna = buta-1,3-diene trùng hợp xúc tác Na.',
guide: 'Buta-1,3-diene là CH<sub>2</sub>=CH–CH=CH<sub>2</sub>.',
exp: 'Trùng hợp buta-1,3-diene thu được cao su buna.'
},
{
key: 'c4_11', topic: 'Cao su tổng hợp',
q: 'Cao su buna-S được tổng hợp từ các chất nào sau đây?',
opts: ['CH<sub>2</sub>=CH<sub>2</sub> và C<sub>6</sub>H<sub>5</sub>CH=CH<sub>2</sub>.', 'CH<sub>2</sub>=CH–CH=CH<sub>2</sub> và lưu huỳnh.', 'CH<sub>2</sub>=CH–CH<sub>2</sub>–CH<sub>3</sub> và C<sub>6</sub>H<sub>5</sub>CH=CH<sub>2</sub>.', 'CH<sub>2</sub>=CH–CH=CH<sub>2</sub> và C<sub>6</sub>H<sub>5</sub>CH=CH<sub>2</sub>.'],
ans: 3,
hint: 'Chữ S là viết tắt của styrene.',
guide: 'Đồng trùng hợp buta-1,3-diene và styrene.',
exp: 'Cao su buna-S tổng hợp từ CH<sub>2</sub>=CH–CH=CH<sub>2</sub> và C<sub>6</sub>H<sub>5</sub>CH=CH<sub>2</sub>.'
},
{
key: 'c4_12', topic: 'Cao su tổng hợp',
q: 'Cao su buna-N được tổng hợp bằng cách đồng trùng hợp buta-1,3-diene với chất nào sau đây?',
opts: ['Isoprene.', 'Sodium.', 'Acrylonitrile.', 'Styrene.'],
ans: 2,
hint: 'Chữ N là viết tắt của nitrile (acrylonitrile).',
guide: 'Đồng trùng hợp buta-1,3-diene với CH<sub>2</sub>=CH–CN.',
exp: 'Cao su buna-N đồng trùng hợp từ buta-1,3-diene và acrylonitrile.'
},
{
key: 'c4_13', topic: 'Keo dán tổng hợp',
q: 'Keo dán là vật liệu polymer',
opts: ['có khả năng kết dính bề mặt hai mảnh vật liệu rắn với nhau.', 'chỉ tạo liên kết ion giữa các vật liệu được kết dính.', 'có thành phần gồm vật liệu cốt và vật liệu nền.', 'luôn phải tan trong nước khi sử dụng.'],
ans: 0,
hint: 'Phân biệt keo dán và vật liệu composite.',
guide: 'Keo dán kết dính hai bề mặt vật liệu rắn mà không làm biến đổi bản chất của chúng.',
exp: 'Keo dán có khả năng kết dính bề mặt hai mảnh vật liệu rắn với nhau.'
},
{
key: 'c4_14', topic: 'Tính chất Polymer',
q: 'Loại polymer nào sau đây dễ bị thuỷ phân trong môi trường kiềm?',
opts: ['PE.', 'Cao su buna.', 'PS.', 'Nylon-6,6.'],
ans: 3,
hint: 'Polymer có nhóm amide (–CO–NH–) dễ bị thủy phân.',
guide: 'Nylon-6,6 là polyamide chứa liên kết –CO–NH–.',
exp: 'Nylon-6,6 dễ bị thủy phân trong môi trường acid hoặc kiềm.'
}
],
part1Dynamic: (examNum) => {
const nList = [15000, 12000, 10000, 16000, 14000][examNum - 1];
const M = nList * 162;
return [
{
key: `c4_dyn1_${examNum}`, topic: 'Hệ số Polymer hóa',
q: `Phân tử khối của một đoạn mạch cellulose là ${M.toLocaleString('vi-VN')}. Số lượng mắt xích C<sub>6</sub>H<sub>10</sub>O<sub>5</sub> (M = 162) trong đoạn mạch cellulose nêu trên là`,
opts: [`${nList.toLocaleString('vi-VN')}.`, `${(nList + 2000).toLocaleString('vi-VN')}.`, `${(nList - 2000).toLocaleString('vi-VN')}.`, `${(nList + 1500).toLocaleString('vi-VN')}.`],
ans: 0,
hint: 'Chia phân tử khối đoạn mạch cho M của 1 mắt xích cellulose (162).',
guide: `n = ${M.toLocaleString('vi-VN')} / 162.`,
exp: `Số mắt xích n = ${M} / 162 = ${nList.toLocaleString('vi-VN')}.`
}
];
},
part2Pool: [
{
key: 'c4_p2_1', topic: 'Đại cương Polymer',
q: 'Xét các phát biểu về polymer:',
stmts: [
{ id: 'a', text: 'Dựa vào nguồn gốc, polymer gồm: polymer thiên nhiên, tổng hợp và bán tổng hợp.', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Polymer khi đun nóng không nóng chảy mà bị phân huỷ gọi là polymer nhiệt rắn.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Phản ứng lưu hóa cao su thuộc loại phản ứng giữ nguyên mạch polymer.', ans: false, exp: 'Sai vì là phản ứng tăng mạch.' },
{ id: 'd', text: 'Thủy phân tinh bột, cellulose và capron trong môi trường acid là phản ứng cắt mạch.', ans: true, exp: 'Đúng.' }
],
hint: 'Phân loại phản ứng polymer: cắt mạch, giữ nguyên mạch, tăng mạch.',
guide: 'Lưu hóa cao su tạo mạng không gian → tăng mạch.'
},
{
key: 'c4_p2_2', topic: 'Chất dẻo & Vật liệu Composite',
q: 'Xét các phát biểu về vật liệu polymer:',
stmts: [
{ id: 'a', text: 'Chất dẻo dễ bị biến dạng ở nhiệt độ cao.', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Tơ polyamide thuộc loại tơ bán tổng hợp.', ans: false, exp: 'Sai vì thuộc loại tơ tổng hợp.' },
{ id: 'c', text: 'Cao su bị biến dạng dưới tác dụng của lực và vẫn giữ nguyên biến dạng khi thôi tác dụng.', ans: false, exp: 'Sai vì cao su có tính đàn hồi, trở về hình dạng ban đầu.' },
{ id: 'd', text: 'Vật liệu composite thường gồm vật liệu cốt và vật liệu nền.', ans: true, exp: 'Đúng.' }
],
hint: 'Phân biệt tính dẻo và tính đàn hồi.',
guide: 'Composite = vật liệu nền + vật liệu cốt.'
},
{
key: 'c4_p2_3', topic: 'Tơ sợi',
q: 'Xét các phát biểu về tơ sợi:',
stmts: [
{ id: 'a', text: 'Tơ nylon-6,6 và tơ capron thuộc loại tơ polyamide.', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Tơ nylon, tơ tằm, tơ visco đều bền với nhiệt độ cao.', ans: false, exp: 'Sai vì đều kém bền với nhiệt độ cao.' },
{ id: 'c', text: 'Quần áo len lông cừu, tơ tằm không nên giặt với xà phòng có độ kiềm cao.', ans: true, exp: 'Đúng vì dễ bị thủy phân.' },
{ id: 'd', text: 'Tơ capron và tơ olon (nitron) đều có chứa nhóm –CO–NH–.', ans: false, exp: 'Sai vì tơ olon không chứa nhóm –CO–NH–.' }
],
hint: 'Tơ olon là polyacrylonitrile –(CH<sub>2</sub>–CH(CN))<sub>n</sub>–.',
guide: 'Nhóm –CO–NH– kém bền trong môi trường kiềm mạnh.'
},
{
key: 'c4_p2_4', topic: 'Cao su',
q: 'Cho các loại cao su: cao su thiên nhiên, cao su buna-S, cao su chloroprene.',
stmts: [
{ id: 'a', text: 'Cả ba loại đều là cao su tổng hợp.', ans: false, exp: 'Sai vì cao su thiên nhiên là polymer thiên nhiên.' },
{ id: 'b', text: 'Cao su buna-S và cao su chloroprene đều điều chế bằng phản ứng đồng trùng hợp.', ans: false, exp: 'Sai vì cao su chloroprene là phản ứng trùng hợp 1 monomer.' },
{ id: 'c', text: 'Cao su chloroprene có tính kháng dầu tốt.', ans: true, exp: 'Đúng.' },
{ id: 'd', text: 'Cả ba loại cao su đều chứa liên kết đôi C=C trong phân tử.', ans: true, exp: 'Đúng.' }
],
hint: 'Phân biệt trùng hợp (1 monomer) và đồng trùng hợp (từ 2 monomer).',
guide: 'Cả 3 loại đều xuất phát từ monomer alkadiene liên hợp.'
},
{
key: 'c4_p2_5', topic: 'Poly(ethylene terephthalate) - PET',
q: 'Poly(ethylene terephthalate) (PET) được điều chế từ terephthalic acid và ethylene glycol.',
stmts: [
{ id: 'a', text: 'Tơ được chế tạo từ PET thuộc loại tơ tổng hợp.', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Trong một mắt xích PET (C<sub>10</sub>H<sub>8</sub>O<sub>4</sub>), phần trăm khối lượng carbon là 62,5%.', ans: true, exp: 'Đúng: 120 / 192 × 100% = 62,5%.' },
{ id: 'c', text: 'Phản ứng tổng hợp PET thuộc loại phản ứng trùng hợp.', ans: false, exp: 'Sai vì là phản ứng trùng ngưng.' },
{ id: 'd', text: 'PET kém bền trong môi trường acid mạnh và base mạnh.', ans: true, exp: 'Đúng vì có nhóm ester –COO–.' }
],
hint: 'Mắt xích PET là –OC–C<sub>6</sub>H<sub>4</sub>–COO–C<sub>2</sub>H<sub>4</sub>–O– (M = 192).',
guide: 'PET là polyester điều chế bằng phản ứng trùng ngưng.'
}
],
part3Builder: (examNum) => {
const mNylon = [22.6, 45.2, 11.3, 33.9, 67.8][examNum - 1];
const mAdip = (mNylon / 226) * 190;
const mPVC = [62.5, 125, 187.5, 250, 312.5][examNum - 1];
const nVC = mPVC / 62.5;
const vVC = nVC * 24.79;
const M_PE = [28000, 56000, 42000, 70000, 84000][examNum - 1];
const nPE = M_PE / 28;
return [
{
key: `c4_p3_1_${examNum}`, topic: 'Phản ứng trùng ngưng',
q: 'Cho các polymer: (1) poly(vinyl chloride), (2) poly(methyl acrylate), (3) poly(ethylene terephthalate), (4) nylon-6,6. Sắp xếp các polymer điều chế bằng phản ứng trùng ngưng theo thứ tự tăng dần (VD: 12).',
ans: '34', tol: 0,
hint: 'PET và nylon-6,6 điều chế bằng phản ứng trùng ngưng.',
guide: '(1), (2) là trùng hợp; (3), (4) là trùng ngưng.',
sol: 'Đáp số: <strong>34</strong>.'
},
{
key: `c4_p3_2_${examNum}`, topic: 'Thủy phân Nylon-6,6',
q: `Khối lượng sodium adipate (M = 190) tạo thành khi thuỷ phân hoàn toàn ${fmtVN(mNylon, 1)} g tơ nylon-6,6 (M<sub>mắt xích</sub> = 226) bằng dung dịch NaOH dư là bao nhiêu gam?`,
ans: fmtVN(mAdip, 1), tol: 0.1,
hint: '1 mol mắt xích nylon-6,6 tạo 1 mol sodium adipate.',
guide: `m = (${fmtVN(mNylon, 1)} / 226) × 190.`,
sol: `Đáp số: <strong>${fmtVN(mAdip, 1)}</strong> gam.`
},
{
key: `c4_p3_3_${examNum}`, topic: 'Hệ số Polymer hóa PE',
q: `Một đoạn mạch polyethylene (PE, mắt xích –CH<sub>2</sub>–CH<sub>2</sub>– có M = 28) có phân tử khối là ${M_PE.toLocaleString('vi-VN')}. Số mắt xích trong đoạn mạch đó là bao nhiêu?`,
ans: String(nPE), tol: 0,
hint: 'Chia phân tử khối cho M của 1 mắt xích ethylene (28).',
guide: `n = ${M_PE} / 28.`,
sol: `Đáp số: <strong>${nPE}</strong>.`
},
{
key: `c4_p3_4_${examNum}`, topic: 'Bài toán trùng hợp PVC',
q: `Để sản xuất ${fmtVN(mPVC, 1)} gam PVC (M<sub>mắt xích</sub> = 62,5) với hiệu suất 100%, cần tối thiểu bao nhiêu lít khí vinyl chloride (đkc, 24,79 L/mol)? (Làm tròn đến hàng phần mười).`,
ans: fmtVN(vVC, 1), tol: 0.1,
hint: 'n<sub>vinyl chloride</sub> = n<sub>mắt xích PVC</sub> = m<sub>PVC</sub> / 62,5.',
guide: `V = (${fmtVN(mPVC, 1)} / 62,5) × 24,79.`,
sol: `Đáp số: <strong>${fmtVN(vVC, 1)}</strong> lít.`
}
];
}
},
{
id: 'ch5',
code: 'Chương 5',
shortTitle: 'Pin điện – Điện phân',
fullTitle: 'Chương 5: Pin điện và Điện phân',
part1Pool: [
{
key: 'c5_1', topic: 'Thế điện cực chuẩn',
q: 'Giá trị thế điện cực chuẩn của cặp oxi hoá – khử nào được quy ước bằng 0?',
opts: ['Na<sup>+</sup>/Na.', '2H<sup>+</sup>/H<sub>2</sub>.', 'Al<sup>3+</sup>/Al.', 'Cl<sub>2</sub>/2Cl<sup>–</sup>.'],
ans: 1,
hint: 'Điện cực hydrogen chuẩn được chọn làm mốc.',
guide: 'E<sup>o</sup>(2H<sup>+</sup>/H<sub>2</sub>) = 0,000 V.',
exp: 'Cặp 2H<sup>+</sup>/H<sub>2</sub> có thế điện cực chuẩn quy ước bằng 0 V.'
},
{
key: 'c5_2', topic: 'Dãy điện hóa',
q: 'Trong số các ion: Ag<sup>+</sup>, Al<sup>3+</sup>, Fe<sup>2+</sup>, Cu<sup>2+</sup>, ion nào có tính oxi hoá mạnh nhất ở điều kiện chuẩn?',
opts: ['Cu<sup>2+</sup>.', 'Fe<sup>2+</sup>.', 'Ag<sup>+</sup>.', 'Al<sup>3+</sup>.'],
ans: 2,
hint: 'E<sup>o</sup> càng lớn → tính oxi hóa của cation càng mạnh.',
guide: 'E<sup>o</sup>: Al<sup>3+</sup>/Al < Fe<sup>2+</sup>/Fe < Cu<sup>2+</sup>/Cu < Ag<sup>+</sup>/Ag.',
exp: 'Ion Ag<sup>+</sup> có tính oxi hóa mạnh nhất.'
},
{
key: 'c5_3', topic: 'Pin Galvani',
q: 'Khi pin Galvani Zn – Cu hoạt động thì nồng độ các ion trong dung dịch thay đổi như thế nào?',
opts: ['Cu<sup>2+</sup> giảm, Zn<sup>2+</sup> tăng.', 'Cu<sup>2+</sup> giảm, Zn<sup>2+</sup> giảm.', 'Cu<sup>2+</sup> tăng, Zn<sup>2+</sup> tăng.', 'Cu<sup>2+</sup> tăng, Zn<sup>2+</sup> giảm.'],
ans: 0,
hint: 'Phản ứng trong pin: Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu.',
guide: 'Zn bị oxi hóa tạo Zn<sup>2+</sup>; Cu<sup>2+</sup> bị khử thành Cu.',
exp: 'Nồng độ Cu<sup>2+</sup> giảm dần, nồng độ Zn<sup>2+</sup> tăng dần.'
},
{
key: 'c5_4', topic: 'Điện phân nóng chảy',
q: 'Khi điện phân NaCl nóng chảy (điện cực trơ), ở cathode xảy ra',
opts: ['sự khử ion Cl<sup>–</sup>.', 'sự oxi hóa ion Cl<sup>–</sup>.', 'sự oxi hóa ion Na<sup>+</sup>.', 'sự khử ion Na<sup>+</sup>.'],
ans: 3,
hint: 'Cathode (cực âm) luôn xảy ra sự khử.',
guide: 'Tại cathode: Na<sup>+</sup> + 1e → Na.',
exp: 'Ở cathode xảy ra sự khử ion Na<sup>+</sup>.'
},
{
key: 'c5_5', topic: 'Điện phân dung dịch NaCl',
q: 'Trong quá trình điện phân dung dịch NaCl bão hòa (điện cực trơ, có màng ngăn xốp), ở cathode xảy ra quá trình',
opts: ['2H<sub>2</sub>O + 2e → H<sub>2</sub> + 2OH<sup>–</sup>.', 'Cl<sub>2</sub> + 2e → 2Cl<sup>–</sup>.', '2Cl<sup>–</sup> → Cl<sub>2</sub> + 2e.', 'Na<sup>+</sup> + 1e → Na.'],
ans: 0,
hint: 'Na<sup>+</sup> không bị khử trong nước, H<sub>2</sub>O bị khử thay thế.',
guide: '2H<sub>2</sub>O + 2e → H<sub>2</sub>↑ + 2OH<sup>–</sup>.',
exp: 'Nước bị khử tại cathode sinh ra khí H<sub>2</sub> và ion OH<sup>–</sup>.'
},
{
key: 'c5_6', topic: 'Điện phân dung dịch',
q: 'Điện phân dung dịch chất nào sau đây (điện cực trơ), thu được dung dịch có khả năng làm quỳ tím chuyển sang màu đỏ?',
opts: ['NaBr.', 'NaCl.', 'CuSO<sub>4</sub>.', 'CuCl<sub>2</sub>.'],
ans: 2,
hint: 'Dung dịch hóa đỏ quỳ tím phải chứa acid (H<sup>+</sup>).',
guide: '2CuSO<sub>4</sub> + 2H<sub>2</sub>O → 2Cu + O<sub>2</sub>↑ + 2H<sub>2</sub>SO<sub>4</sub>.',
exp: 'Điện phân dung dịch CuSO<sub>4</sub> tạo H<sub>2</sub>SO<sub>4</sub> làm quỳ tím hóa đỏ.'
},
{
key: 'c5_7', topic: 'Tinh chế kim loại',
q: 'Trong công nghiệp, việc tinh chế đồng từ đồng thô được thực hiện bằng phương pháp điện phân dung dịch với anode làm bằng',
opts: ['graphite.', 'platinum.', 'thép.', 'đồng thô.'],
ans: 3,
hint: 'Điện phân anode tan: đồng thô làm anode, đồng tinh khiết làm cathode.',
guide: 'Anode đồng thô tan dần: Cu → Cu<sup>2+</sup> + 2e.',
exp: 'Anode làm bằng đồng thô.'
},
{
key: 'c5_8', topic: 'Cấu tạo Pin Galvani',
q: 'Trong pin Galvani Zn – Cu, cầu muối có vai trò',
opts: ['ngăn cản dòng electron đi qua dây dẫn ngoài.', 'cung cấp chất oxi hóa cho phản ứng.', 'đóng kín mạch điện và trung hòa điện tích ở hai dung dịch.', 'làm tăng thế điện cực chuẩn của điện cực đồng.'],
ans: 2,
hint: 'Cầu muối chứa dung dịch chất điện li mạnh như KCl hoặc KNO<sub>3</sub>.',
guide: 'Các ion trong cầu muối di chuyển để cân bằng điện tích hai nửa pin.',
exp: 'Cầu muối giúp đóng kín mạch điện và duy trì tính trung hòa điện tích.'
},
{
key: 'c5_9', topic: 'Chiều dòng electron trong pin',
q: 'Khi pin điện hóa Fe – Cu hoạt động, dòng electron ở mạch ngoài di chuyển từ',
opts: ['điện cực Cu sang điện cực Fe.', 'điện cực Fe sang điện cực Cu.', 'dung dịch FeSO<sub>4</sub> sang dung dịch CuSO<sub>4</sub>.', 'cầu muối sang điện cực Fe.'],
ans: 1,
hint: 'Electron di chuyển từ anode (cực âm, kim loại mạnh hơn) sang cathode (cực dương).',
guide: 'Fe mạnh hơn Cu nên Fe là anode, Cu là cathode.',
exp: 'Electron di chuyển từ điện cực Fe sang điện cực Cu qua dây dẫn ngoài.'
},
{
key: 'c5_10', topic: 'Cặp oxi hóa – khử',
q: 'Kí hiệu cặp oxi hoá – khử tương ứng với quá trình Fe<sup>3+</sup> + 1e ⇌ Fe<sup>2+</sup> là',
opts: ['Fe<sup>2+</sup>/Fe<sup>3+</sup>.', 'Fe<sup>3+</sup>/Fe<sup>2+</sup>.', 'Fe<sup>3+</sup>/Fe.', 'Fe<sup>2+</sup>/Fe.'],
ans: 1,
hint: 'Quy ước viết dạng oxi hóa trước, dạng khử sau: Oxh/Kh.',
guide: 'Fe<sup>3+</sup> là dạng oxi hóa, Fe<sup>2+</sup> là dạng khử.',
exp: 'Kí hiệu cặp oxi hóa – khử là Fe<sup>3+</sup>/Fe<sup>2+</sup>.'
},
{
key: 'c5_11', topic: 'Điện phân nóng chảy Al2O3',
q: 'Trong sản xuất nhôm bằng điện phân Al<sub>2</sub>O<sub>3</sub> nóng chảy, người ta thêm cryolite (Na<sub>3</sub>AlF<sub>6</sub>) chủ yếu nhằm mục đích',
opts: ['tăng nhiệt độ nóng chảy của Al<sub>2</sub>O<sub>3</sub>.', 'hạ nhiệt độ nóng chảy và tăng độ dẫn điện của hỗn hợp.', 'ngăn nhôm phản ứng với khí H<sub>2</sub>.', 'làm chất khử Al<sub>2</sub>O<sub>3</sub> thành Al.'],
ans: 1,
hint: 'Al<sub>2</sub>O<sub>3</sub> có nhiệt độ nóng chảy rất cao (~2050 °C).',
guide: 'Cryolite hạ nhiệt độ nóng chảy xuống ~950 °C, tăng tính dẫn điện và tạo lớp nổi bảo vệ Al.',
exp: 'Cryolite giúp hạ nhiệt độ nóng chảy và tăng độ dẫn điện của hỗn hợp nóng chảy.'
},
{
key: 'c5_12', topic: 'Mạ điện',
q: 'Để mạ một lớp bạc (Ag) lên bề mặt một chiếc thìa bằng đồng, người ta mắc chiếc thìa vào cực nào của nguồn điện một chiều?',
opts: ['Cathode (cực âm).', 'Anode (cực dương).', 'Nối đất.', 'Không cần nguồn điện.'],
ans: 0,
hint: 'Ion Ag<sup>+</sup> bị khử thành Ag bám lên vật cần mạ ở cực âm.',
guide: 'Cathode: Ag<sup>+</sup> + 1e → Ag bám lên bề mặt vật cần mạ.',
exp: 'Vật cần mạ (chiếc thìa) được nối với cathode (cực âm).'
},
{
key: 'c5_13', topic: 'Dự đoán chiều phản ứng',
q: 'Cho E<sup>o</sup>(Fe<sup>2+</sup>/Fe) = –0,44 V; E<sup>o</sup>(Cu<sup>2+</sup>/Cu) = +0,34 V; E<sup>o</sup>(Ag<sup>+</sup>/Ag) = +0,80 V. Phản ứng nào sau đây tự diễn biến ở điều kiện chuẩn?',
opts: ['Cu + Fe<sup>2+</sup> → Cu<sup>2+</sup> + Fe.', 'Ag + Cu<sup>2+</sup> → Ag<sup>+</sup> + Cu.', 'Cu + 2Ag<sup>+</sup> → Cu<sup>2+</sup> + 2Ag.', '2Ag + Fe<sup>2+</sup> → 2Ag<sup>+</sup> + Fe.'],
ans: 2,
hint: 'Áp dụng quy tắc alpha: chất oxi hóa mạnh hơn tác dụng với chất khử mạnh hơn.',
guide: 'Ag<sup>+</sup> có tính oxi hóa mạnh hơn Cu<sup>2+</sup> nên Cu khử được Ag<sup>+</sup>.',
exp: 'Cu + 2Ag<sup>+</sup> → Cu<sup>2+</sup> + 2Ag tự diễn biến.'
}
],
part1Dynamic: (examNum) => {
const pairs = [
{ a: 'Cd<sup>2+</sup>/Cd', ea: -0.403, c: 'Ni<sup>2+</sup>/Ni', ec: -0.257 },
{ a: 'Zn<sup>2+</sup>/Zn', ea: -0.763, c: 'Cu<sup>2+</sup>/Cu', ec: 0.340 },
{ a: 'Fe<sup>2+</sup>/Fe', ea: -0.440, c: 'Cu<sup>2+</sup>/Cu', ec: 0.340 },
{ a: 'Cu<sup>2+</sup>/Cu', ea: 0.340, c: 'Ag<sup>+</sup>/Ag', ec: 0.799 },
{ a: 'Zn<sup>2+</sup>/Zn', ea: -0.763, c: 'Fe<sup>2+</sup>/Fe', ec: -0.440 }
][examNum - 1];
const epin = pairs.ec - pairs.ea;
return [
{
key: `c5_dyn1_${examNum}`, topic: 'Sức điện động chuẩn',
q: `Thiết lập pin điện hóa chuẩn gồm hai cặp ${pairs.c} (E<sup>o</sup> = ${fmtVN(pairs.ec, 3)} V) và ${pairs.a} (E<sup>o</sup> = ${fmtVN(pairs.ea, 3)} V). Sức điện động chuẩn của pin điện hoá trên là`,
opts: [`+${fmtVN(epin, 3)} V.`, `–${fmtVN(epin, 3)} V.`, `+${fmtVN(Math.abs(pairs.ec + pairs.ea), 3)} V.`, '0,000 V.'],
ans: 0,
hint: 'E<sup>o</sup><sub>pin</sub> = E<sup>o</sup><sub>cathode</sub> – E<sup>o</sup><sub>anode</sub> (cặp có E<sup>o</sup> lớn hơn là cathode).',
guide: `E<sup>o</sup><sub>pin</sub> = (${fmtVN(pairs.ec, 3)}) – (${fmtVN(pairs.ea, 3)}).`,
exp: `E<sup>o</sup><sub>pin</sub> = +${fmtVN(epin, 3)} V.`
}
];
},
part2Pool: [
{
key: 'c5_p2_1', topic: 'Pin Galvani',
q: 'Trong quá trình một pin Galvani đang hoạt động:',
stmts: [
{ id: 'a', text: 'Năng lượng được chuyển đổi từ hoá năng thành điện năng.', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Xảy ra phản ứng oxi hoá – khử tự diễn biến.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Quá trình oxi hoá và quá trình khử xảy ra riêng biệt ở hai điện cực.', ans: true, exp: 'Đúng.' },
{ id: 'd', text: 'Sức điện động của pin không thay đổi theo thời gian.', ans: false, exp: 'Sai vì sức điện động giảm dần về 0 khi pin hết.' }
],
hint: 'Nhớ nguyên tắc hoạt động của pin Galvani.',
guide: 'Khi pin hoạt động, nồng độ chất phản ứng giảm dần nên sức điện động giảm.'
},
{
key: 'c5_p2_2', topic: 'Điện phân NaCl không màng ngăn',
q: 'Xét quá trình điện phân dung dịch NaCl bão hoà không có màng ngăn với điện cực trơ:',
stmts: [
{ id: 'a', text: 'Quá trình xảy ra tại cathode là Na<sup>+</sup> + 1e → Na.', ans: false, exp: 'Sai vì H<sub>2</sub>O bị khử tại cathode.' },
{ id: 'b', text: 'Quá trình xảy ra tại anode là 2Cl<sup>–</sup> → Cl<sub>2</sub> + 2e.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Dung dịch thu được sau phản ứng là dung dịch NaOH nguyên chất.', ans: false, exp: 'Sai vì thu được nước Javel (NaCl, NaClO).' },
{ id: 'd', text: 'Cho mẩu giấy màu vào dung dịch sau phản ứng thấy mẩu giấy mất màu.', ans: true, exp: 'Đúng vì NaClO có tính tẩy màu.' }
],
hint: 'Không có màng ngăn → Cl<sub>2</sub> tác dụng với NaOH tạo nước Javel.',
guide: 'Cl<sub>2</sub> + 2NaOH → NaCl + NaClO + H<sub>2</sub>O.'
},
{
key: 'c5_p2_3', topic: 'Điện phân dung dịch CuSO4',
q: 'Thực hiện điện phân dung dịch CuSO<sub>4</sub> với các điện cực trơ (graphite):',
stmts: [
{ id: 'a', text: 'Ở cathode xảy ra quá trình oxi hóa Cu<sup>2+</sup>.', ans: false, exp: 'Sai vì ở cathode xảy ra quá trình khử Cu<sup>2+</sup>.' },
{ id: 'b', text: 'Nước bị oxi hóa ở anode, sinh ra khí O<sub>2</sub>.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Trong quá trình điện phân, pH của dung dịch giảm.', ans: true, exp: 'Đúng vì sinh ra H<sub>2</sub>SO<sub>4</sub>.' },
{ id: 'd', text: 'Trong quá trình điện phân, màu xanh của dung dịch nhạt dần.', ans: true, exp: 'Đúng vì nồng độ Cu<sup>2+</sup> giảm.' }
],
hint: 'Viết PTHH điện phân CuSO<sub>4</sub> điện cực trơ.',
guide: '2CuSO<sub>4</sub> + 2H<sub>2</sub>O → 2Cu + O<sub>2</sub> + 2H<sub>2</sub>SO<sub>4</sub>.'
},
{
key: 'c5_p2_4', topic: 'Điện phân Al2O3 nóng chảy',
q: 'Trong công nghiệp sản xuất nhôm bằng phương pháp điện phân Al<sub>2</sub>O<sub>3</sub> nóng chảy (điện cực than chì):',
stmts: [
{ id: 'a', text: 'Nhôm nóng chảy được thu ở cathode.', ans: true, exp: 'Đúng: Al<sup>3+</sup> + 3e → Al.' },
{ id: 'b', text: 'Khí O<sub>2</sub> sinh ra ở anode đốt cháy dần điện cực than chì tạo CO, CO<sub>2</sub>.', ans: true, exp: 'Đúng, nên phải thay thế định kỳ cực dương than chì.' },
{ id: 'c', text: 'Có thể thay Al<sub>2</sub>O<sub>3</sub> bằng dung dịch AlCl<sub>3</sub> để tiết kiệm điện năng.', ans: false, exp: 'Sai vì điện phân dung dịch AlCl<sub>3</sub> không thu được Al.' },
{ id: 'd', text: 'Cryolite giúp tạo lớp xỉ nổi ngăn nhôm nóng chảy bị oxi hóa bởi không khí.', ans: true, exp: 'Đúng.' }
],
hint: 'Nhớ đặc điểm điện cực than chì và vai trò cryolite.',
guide: 'O<sub>2</sub> ở nhiệt độ cao tác dụng với anode bằng carbon.'
},
{
key: 'c5_p2_5', topic: 'So sánh Pin điện hóa & Bình điện phân',
q: 'Xét sự khác nhau giữa pin điện hóa (pin Galvani) và bình điện phân:',
stmts: [
{ id: 'a', text: 'Ở cả pin điện hóa và bình điện phân, quá trình oxi hóa luôn xảy ra ở anode.', ans: true, exp: 'Đúng (quy ước chung của hóa học).' },
{ id: 'b', text: 'Ở cả pin điện hóa và bình điện phân, quá trình khử luôn xảy ra ở cathode.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Trong pin điện hóa, anode là cực dương còn cathode là cực âm.', ans: false, exp: 'Sai vì trong pin điện hóa, anode là cực âm (–) và cathode là cực dương (+).' },
{ id: 'd', text: 'Bình điện phân chuyển đổi điện năng thành hóa năng.', ans: true, exp: 'Đúng.' }
],
hint: 'Nhớ câu thần chú: "Anode luôn oxi hóa, Cathode luôn khử", nhưng dấu cực (+/-) của pin ngược với bình điện phân.',
guide: 'Pin: Anode (–), Cathode (+). Điện phân: Anode (+), Cathode (–).'
}
],
part3Builder: (examNum) => {
const pairs = [
{ text: 'Zn<sup>2+</sup>/Zn (–0,763 V) và Pb<sup>2+</sup>/Pb (–0,126 V)', ans: '0,64' },
{ text: 'Fe<sup>2+</sup>/Fe (–0,440 V) và Ag<sup>+</sup>/Ag (+0,799 V)', ans: '1,24' },
{ text: 'Mg<sup>2+</sup>/Mg (–2,356 V) và Zn<sup>2+</sup>/Zn (–0,763 V)', ans: '1,59' },
{ text: 'Ni<sup>2+</sup>/Ni (–0,257 V) và Cu<sup>2+</sup>/Cu (+0,340 V)', ans: '0,6' },
{ text: 'Al<sup>3+</sup>/Al (–1,676 V) và Cu<sup>2+</sup>/Cu (+0,340 V)', ans: '2,02' }
][examNum - 1];
const molE = [0.2, 0.4, 0.1, 0.3, 0.5][examNum - 1];
const mCu = (molE / 2) * 64;
const vCl2 = (molE / 2) * 24.79;
return [
{
key: `c5_p3_1_${examNum}`, topic: 'Sức điện động chuẩn',
q: `Tính sức điện động chuẩn (theo V) của pin Galvani tạo bởi hai cặp ${pairs.text} (làm tròn đến hàng phần trăm).`,
ans: pairs.ans, tol: 0.01,
hint: 'E<sup>o</sup><sub>pin</sub> = E<sup>o</sup><sub>lớn</sub> – E<sup>o</sup><sub>nhỏ</sub>.',
guide: 'Lấy hiệu hai thế điện cực chuẩn rồi làm tròn 2 chữ số thập phân.',
sol: `Đáp số: <strong>${pairs.ans}</strong> V.`
},
{
key: `c5_p3_2_${examNum}`, topic: 'Điện phân dung dịch CuSO4',
q: `Điện phân dung dịch CuSO<sub>4</sub> dư (điện cực trơ) đến khi số mol electron trao đổi ở mỗi điện cực là ${fmtVN(molE, 1)} mol. Khối lượng Cu bám lên cathode là bao nhiêu gam?`,
ans: fmtVN(mCu, 1), tol: 0.05,
hint: 'Cu<sup>2+</sup> + 2e → Cu nên n<sub>Cu</sub> = n<sub>e</sub> / 2.',
guide: `m<sub>Cu</sub> = (${fmtVN(molE, 1)} / 2) × 64.`,
sol: `Đáp số: <strong>${fmtVN(mCu, 1)}</strong> gam.`
},
{
key: `c5_p3_3_${examNum}`, topic: 'Điện phân dung dịch NaCl',
q: `Điện phân dung dịch NaCl dư (có màng ngăn, điện cực trơ) đến khi số mol electron trao đổi là ${fmtVN(molE, 1)} mol. Thể tích khí Cl<sub>2</sub> thoát ra ở anode (đkc, 24,79 L/mol) là bao nhiêu lít? (Làm tròn đến hàng phần trăm).`,
ans: fmtVN(vCl2, 2), tol: 0.02,
hint: '2Cl<sup>–</sup> → Cl<sub>2</sub> + 2e nên n<sub>Cl2</sub> = n<sub>e</sub> / 2.',
guide: `V<sub>Cl2</sub> = (${fmtVN(molE, 1)} / 2) × 24,79.`,
sol: `Đáp số: <strong>${fmtVN(vCl2, 2)}</strong> lít.`
},
{
key: `c5_p3_4_${examNum}`, topic: 'Điều chế kim loại bằng điện phân dung dịch',
q: 'Cho các dung dịch muối: (1) NaCl, (2) CuSO<sub>4</sub>, (3) AgNO<sub>3</sub>, (4) MgCl<sub>2</sub>, (5) CuCl<sub>2</sub>. Sắp xếp các dung dịch mà khi điện phân (điện cực trơ) thu được kim loại ở cathode theo thứ tự tăng dần (VD: 123).',
ans: '235', tol: 0,
hint: 'Các cation kim loại đứng sau Al (như Cu<sup>2+</sup>, Ag<sup>+</sup>) bị khử thành kim loại trong dung dịch nước.',
guide: '(1) Na<sup>+</sup> và (4) Mg<sup>2+</sup> không bị khử trong nước. Còn lại (2), (3), (5).',
sol: 'Đáp số: <strong>235</strong>.'
}
];
}
},
{
id: 'ch6',
code: 'Chương 6',
shortTitle: 'Đại cương Kim loại',
fullTitle: 'Chương 6: Đại cương về Kim loại',
part1Pool: [
{
key: 'c6_1', topic: 'Liên kết kim loại',
q: 'Liên kết kim loại là liên kết được hình thành giữa',
opts: ['các cation kim loại và các electron hóa trị tự do trong tinh thể kim loại.', 'các cation và các anion trong tinh thể kim loại.', 'các electron hoá trị trong tinh thể kim loại.', 'các nguyên tử trong tinh thể kim loại.'],
ans: 0,
hint: 'Cấu tạo tinh thể kim loại gồm cation ở nút mạng và biển electron tự do.',
guide: 'Lực hút tĩnh điện giữa cation kim loại và electron tự do tạo liên kết kim loại.',
exp: 'Liên kết kim loại hình thành giữa các cation kim loại và electron hóa trị tự do.'
},
{
key: 'c6_2', topic: 'Tính chất vật lí Kim loại',
q: 'Dãy kim loại nào sau đây sắp xếp theo thứ tự độ dẫn điện giảm dần?',
opts: ['Au, Ag, Cu, Al.', 'Ag, Au, Al, Cu.', 'Cu, Al, Ag, Au.', 'Ag, Cu, Au, Al.'],
ans: 3,
hint: 'Ag dẫn điện tốt nhất, tiếp theo là Cu.',
guide: 'Thứ tự chuẩn: Ag > Cu > Au > Al > Fe.',
exp: 'Độ dẫn điện giảm dần theo thứ tự Ag, Cu, Au, Al.'
},
{
key: 'c6_3', topic: 'Tính chất vật lí riêng Kim loại',
q: 'Kim loại nào sau đây có nhiệt độ nóng chảy cao nhất nên thường dùng làm dây tóc bóng đèn?',
opts: ['Fe.', 'Cu.', 'W.', 'Cr.'],
ans: 2,
hint: 'Tungsten (vonfram) có nhiệt độ nóng chảy tới 3410 °C.',
guide: 'W nóng chảy cao nhất; Hg thấp nhất; Cr cứng nhất.',
exp: 'W (tungsten) có nhiệt độ nóng chảy cao nhất.'
},
{
key: 'c6_4', topic: 'Tính chất hóa học Kim loại',
q: 'Nhóm những kim loại nào sau đây thụ động (không phản ứng) với dung dịch sulfuric acid đặc, nguội?',
opts: ['Cu, Ag, Au.', 'Fe, Al, Cr.', 'Mg, Zn, Fe.', 'Na, K, Ca.'],
ans: 1,
hint: '3 kim loại thụ động hóa trong HNO<sub>3</sub> đặc nguội và H<sub>2</sub>SO<sub>4</sub> đặc nguội.',
guide: 'Al, Fe, Cr tạo lớp màng oxide bền bảo vệ bề mặt.',
exp: 'Fe, Al, Cr bị thụ động hóa trong H<sub>2</sub>SO<sub>4</sub> đặc, nguội.'
},
{
key: 'c6_5', topic: 'Tách kim loại',
q: 'Phương pháp chung để điều chế các kim loại Na, Ca, Al trong công nghiệp là',
opts: ['điện phân dung dịch.', 'điện phân nóng chảy.', 'nhiệt luyện.', 'thủy luyện.'],
ans: 1,
hint: 'Kim loại hoạt động mạnh (nhóm IA, IIA, Al) chỉ tách bằng điện phân nóng chảy.',
guide: 'Điện phân nóng chảy muối chloride hoặc Al<sub>2</sub>O<sub>3</sub>.',
exp: 'Điều chế Na, Ca, Al bằng phương pháp điện phân nóng chảy.'
},
{
key: 'c6_6', topic: 'Phương pháp nhiệt luyện',
q: 'Cho luồng khí CO dư qua hỗn hợp các oxide CuO, Fe<sub>2</sub>O<sub>3</sub>, Al<sub>2</sub>O<sub>3</sub>, MgO nung nóng. Sau phản ứng, hỗn hợp chất rắn thu được gồm',
opts: ['Cu, Fe, Al, Mg.', 'Cu, FeO, Al<sub>2</sub>O<sub>3</sub>, MgO.', 'Cu, Fe, Al<sub>2</sub>O<sub>3</sub>, MgO.', 'Cu, Fe, Al, MgO.'],
ans: 2,
hint: 'CO chỉ khử được oxide của kim loại đứng sau Al.',
guide: 'CuO → Cu; Fe<sub>2</sub>O<sub>3</sub> → Fe; Al<sub>2</sub>O<sub>3</sub> và MgO không bị khử.',
exp: 'Chất rắn sau phản ứng gồm Cu, Fe, Al<sub>2</sub>O<sub>3</sub>, MgO.'
},
{
key: 'c6_7', topic: 'Hợp kim',
q: 'Duralumin là hợp kim của nhôm có thành phần chính là',
opts: ['nhôm và đồng.', 'nhôm và sắt.', 'nhôm và carbon.', 'nhôm và thuỷ ngân.'],
ans: 0,
hint: 'Hợp kim nhẹ, bền dùng làm vỏ máy bay.',
guide: 'Duralumin gồm Al, Cu và lượng nhỏ Mg, Mn, Fe, Si.',
exp: 'Thành phần chính của duralumin là nhôm và đồng.'
},
{
key: 'c6_8', topic: 'Bảo vệ kim loại',
q: 'Để bảo vệ vỏ tàu biển làm bằng thép người ta thường gắn vào vỏ tàu (phần ngâm dưới nước) những tấm kim loại nào sau đây?',
opts: ['Sn.', 'Pb.', 'Zn.', 'Cu.'],
ans: 2,
hint: 'Phương pháp điện hóa (anode hi sinh): gắn kim loại hoạt động mạnh hơn Fe.',
guide: 'Trong 4 kim loại, chỉ có Zn mạnh hơn Fe.',
exp: 'Gắn tấm Zn làm anode hi sinh để bảo vệ vỏ tàu bằng thép.'
},
{
key: 'c6_9', topic: 'Hợp kim của sắt',
q: 'Gang và thép là hai hợp kim quan trọng của sắt với nguyên tố chính nào sau đây?',
opts: ['Carbon.', 'Đồng.', 'Nhôm.', 'Kẽm.'],
ans: 0,
hint: 'Gang chứa 2–5% C; thép chứa dưới 2% C.',
guide: 'Gang và thép là hợp kim của Fe với C (và một số nguyên tố khác).',
exp: 'Gang và thép là hợp kim của sắt với carbon.'
},
{
key: 'c6_10', topic: 'Phương pháp thủy luyện',
q: 'Cho bột Fe dư vào dung dịch CuSO<sub>4</sub> thu được kim loại Cu. Quá trình này thuộc phương pháp tách kim loại nào?',
opts: ['Nhiệt luyện.', 'Thủy luyện.', 'Điện phân nóng chảy.', 'Điện phân dung dịch.'],
ans: 1,
hint: 'Dùng kim loại mạnh hơn đẩy kim loại yếu hơn ra khỏi dung dịch muối.',
guide: 'Fe + CuSO<sub>4</sub> → FeSO<sub>4</sub> + Cu (phương pháp thủy luyện).',
exp: 'Đây là phương pháp thủy luyện.'
},
{
key: 'c6_11', topic: 'Tính chất vật lí chung Kim loại',
q: 'Tính chất vật lí chung của kim loại (tính dẻo, dẫn điện, dẫn nhiệt, ánh kim) được gây ra bởi',
opts: ['các electron tự do trong mạng tinh thể kim loại.', 'các cation kim loại ở nút mạng.', 'khối lượng riêng lớn của kim loại.', 'bán kính nguyên tử lớn của kim loại.'],
ans: 0,
hint: 'Nguyên nhân chung giải thích 4 tính chất vật lí chung của kim loại.',
guide: 'Sự có mặt của các electron tự do trong tinh thể kim loại.',
exp: 'Do các electron tự do trong mạng tinh thể kim loại gây ra.'
},
{
key: 'c6_12', topic: 'Ăn mòn điện hóa',
q: 'Khi để một chiếc đinh sắt trong không khí ẩm, quá trình ăn mòn xảy ra chủ yếu là',
opts: ['ăn mòn hóa học.', 'ăn mòn điện hóa.', 'sự thụ động hóa.', 'sự nhiệt phân.'],
ans: 1,
hint: 'Đinh sắt là hợp kim Fe–C tiếp xúc với lớp màng nước chứa O<sub>2</sub>, CO<sub>2</sub> hòa tan.',
guide: 'Thỏa mãn đủ 3 điều kiện ăn mòn điện hóa (2 điện cực Fe–C tiếp xúc nhau, cùng nhúng trong dung dịch điện li).',
exp: 'Xảy ra chủ yếu là ăn mòn điện hóa.'
},
{
key: 'c6_13', topic: 'Kim loại tác dụng với acid',
q: 'Kim loại nào sau đây không tác dụng với dung dịch HCl loãng?',
opts: ['Zn.', 'Fe.', 'Mg.', 'Cu.'],
ans: 3,
hint: 'Kim loại đứng sau H trong dãy điện hóa không phản ứng với HCl loãng.',
guide: 'E<sup>o</sup>(Cu<sup>2+</sup>/Cu) = +0,34 V > 0 nên Cu không khử được H<sup>+</sup>.',
exp: 'Đồng (Cu) không tác dụng với dung dịch HCl loãng.'
}
],
part1Dynamic: (examNum) => {
const mFe = [2.8, 5.6, 8.4, 11.2, 14.0][examNum - 1];
const vH2 = (mFe / 56) * 24.79;
return [
{
key: `c6_dyn1_${examNum}`, topic: 'Kim loại tác dụng với HCl',
q: `Hòa tan hoàn toàn ${fmtVN(mFe, 1)} gam Fe trong dung dịch HCl dư, thu được V lít khí H<sub>2</sub> (đkc, 24,79 L/mol). Giá trị của V (làm tròn đến hàng phần trăm) là`,
opts: [`${fmtVN(vH2, 2)}.`, `${fmtVN(vH2 * 1.5, 2)}.`, `${fmtVN(vH2 / 2, 2)}.`, `${fmtVN(vH2 * 2, 2)}.`],
ans: 0,
hint: 'Fe + 2HCl → FeCl<sub>2</sub> + H<sub>2</sub>↑.',
guide: `n<sub>H2</sub> = n<sub>Fe</sub> = ${fmtVN(mFe, 1)} / 56 = ${fmtVN(mFe / 56, 2)} mol → V = n × 24,79.`,
exp: `V<sub>H2</sub> = (${fmtVN(mFe, 1)} / 56) × 24,79 ≈ ${fmtVN(vH2, 2)} lít.`
}
];
},
part2Pool: [
{
key: 'c6_p2_1', topic: 'Tính chất & Ứng dụng Kim loại',
q: 'Xét các phát biểu về kim loại:',
stmts: [
{ id: 'a', text: 'Đồng là kim loại dẫn điện tốt nhất nên thường dùng làm dây dẫn điện.', ans: false, exp: 'Sai vì bạc (Ag) dẫn điện tốt nhất.' },
{ id: 'b', text: 'Duralumin thường được dùng để chế tạo vỏ máy bay.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Nhôm thường được điều chế bằng phương pháp thủy luyện.', ans: false, exp: 'Sai vì nhôm điều chế bằng điện phân nóng chảy Al<sub>2</sub>O<sub>3</sub>.' },
{ id: 'd', text: 'Có thể bảo vệ sắt thép khỏi bị ăn mòn bằng cách gắn thêm magnesium.', ans: true, exp: 'Đúng vì Mg mạnh hơn Fe.' }
],
hint: 'Kiểm tra thứ tự dẫn điện, phương pháp tách Al và bảo vệ điện hóa.',
guide: 'Ag dẫn điện tốt nhất; Al tách bằng điện phân nóng chảy.'
},
{
key: 'c6_p2_2', topic: 'Thí nghiệm Ăn mòn điện hóa',
q: 'Nhúng thanh Zn và thanh Cu (không tiếp xúc nhau) vào cốc đựng dung dịch H<sub>2</sub>SO<sub>4</sub> loãng. Sau đó nối thanh Zn và thanh Cu bằng dây dẫn có khóa X. Khi đóng khóa X thấy tốc độ thoát khí tăng lên.',
stmts: [
{ id: 'a', text: 'Khi mở khóa X, chỉ có bọt khí thoát ra ở thanh Zn.', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Khi đóng khóa X, pin điện hóa được tạo thành với Zn là anode.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Nếu tốc độ thoát khí càng nhanh thì quá trình ăn mòn kim loại càng chậm.', ans: false, exp: 'Sai vì tốc độ thoát khí tỉ lệ thuận với tốc độ ăn mòn.' },
{ id: 'd', text: 'Thí nghiệm chứng tỏ tốc độ ăn mòn điện hóa nhanh hơn ăn mòn hóa học.', ans: true, exp: 'Đúng.' }
],
hint: 'So sánh trước và sau khi đóng khóa X.',
guide: 'Đóng khóa X → xuất hiện ăn mòn điện hóa làm Zn tan nhanh hơn.'
},
{
key: 'c6_p2_3', topic: 'Hợp kim',
q: 'Xét các phát biểu về hợp kim:',
stmts: [
{ id: 'a', text: 'Hợp kim là vật liệu kim loại chứa một kim loại cơ bản và một số kim loại hoặc phi kim khác.', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Hợp kim thường có độ cứng cao hơn kim loại thành phần.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Hợp kim thường dẫn điện tốt hơn kim loại nguyên chất tạo nên nó.', ans: false, exp: 'Sai vì hợp kim thường dẫn điện và dẫn nhiệt kém hơn kim loại nguyên chất.' },
{ id: 'd', text: 'Thép không gỉ (inox) là hợp kim của sắt chứa Cr, Ni có khả năng chống ăn mòn tốt.', ans: true, exp: 'Đúng.' }
],
hint: 'So sánh độ cứng, nhiệt độ nóng chảy và độ dẫn điện của hợp kim với kim loại nguyên chất.',
guide: 'Hợp kim cứng hơn, nhiệt độ nóng chảy thường thấp hơn và dẫn điện kém hơn kim loại nguyên chất.'
},
{
key: 'c6_p2_4', topic: 'Tách kim loại từ quặng',
q: 'Xét các phương pháp tách kim loại trong công nghiệp:',
stmts: [
{ id: 'a', text: 'Quặng bauxite có thành phần chính là Al<sub>2</sub>O<sub>3</sub>·2H<sub>2</sub>O dùng để sản xuất nhôm.', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Quặng hematite chứa Fe<sub>2</sub>O<sub>3</sub> thường dùng để luyện gang bằng phương pháp nhiệt luyện.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Có thể dùng khí CO khử MgO ở nhiệt độ cao để thu kim loại Mg.', ans: false, exp: 'Sai vì Mg đứng trước Al nên MgO không bị khử bởi CO.' },
{ id: 'd', text: 'Tái chế kim loại giúp tiết kiệm tài nguyên và giảm ô nhiễm môi trường.', ans: true, exp: 'Đúng.' }
],
hint: 'Nhớ thành phần quặng chính của Al, Fe và phạm vi áp dụng của nhiệt luyện.',
guide: 'Nhiệt luyện chỉ áp dụng cho kim loại hoạt động trung bình và yếu (sau Al).'
},
{
key: 'c6_p2_5', topic: 'Bảo vệ kim loại chống ăn mòn',
q: 'Xét các biện pháp chống ăn mòn kim loại trong thực tiễn:',
stmts: [
{ id: 'a', text: 'Sơn phủ, mạ kẽm, bôi dầu mỡ lên bề mặt sắt thuộc phương pháp bảo vệ bề mặt.', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Khi lớp mạ thiếc (Sn) trên sắt tây bị xước sâu tới lớp sắt, trong không khí ẩm sắt bị ăn mòn trước.', ans: true, exp: 'Đúng vì Fe mạnh hơn Sn nên Fe là anode bị ăn mòn.' },
{ id: 'c', text: 'Khi lớp mạ kẽm (Zn) trên tôn tráng kẽm bị xước sâu tới lớp sắt, trong không khí ẩm sắt bị ăn mòn trước.', ans: false, exp: 'Sai vì Zn mạnh hơn Fe nên Zn bị ăn mòn trước, bảo vệ Fe.' },
{ id: 'd', text: 'Gắn khối kẽm vào đường ống dẫn dầu ngầm bằng thép thuộc phương pháp điện hóa.', ans: true, exp: 'Đúng.' }
],
hint: 'So sánh tính khử: Zn > Fe > Sn.',
guide: 'Trong cặp ăn mòn điện hóa, kim loại có tính khử mạnh hơn đóng vai trò anode và bị ăn mòn.'
}
],
part3Builder: (examNum) => {
const mAl = [5.4, 2.7, 10.8, 8.1, 13.5][examNum - 1];
const hAl = [95.4, 90, 85, 80, 96][examNum - 1];
const mAl2O3 = ((mAl / 54) * 102) / (hAl / 100);
const mCuO = [8, 16, 24, 12, 20][examNum - 1];
const mCu = (mCuO / 80) * 64;
const mFe2O3 = [16, 32, 48, 24, 40][examNum - 1];
const mFe = (mFe2O3 / 160) * 2 * 56;
return [
{
key: `c6_p3_1_${examNum}`, topic: 'Sản xuất Nhôm',
q: `Sản xuất nhôm bằng điện phân nóng chảy Al<sub>2</sub>O<sub>3</sub> với hiệu suất ${fmtVN(hAl, 1)}%. Để thu được ${fmtVN(mAl, 1)} tấn Al cần bao nhiêu tấn nguyên liệu Al<sub>2</sub>O<sub>3</sub> (làm tròn đến hàng phần mười)?`,
ans: fmtVN(mAl2O3, 1), tol: 0.1,
hint: '2Al<sub>2</sub>O<sub>3</sub> → 4Al + 3O<sub>2</sub>. Tính chất tham gia thì chia cho hiệu suất H.',
guide: `m<sub>Al2O3</sub> = (${fmtVN(mAl, 1)} / 54) × 102 / (${fmtVN(hAl, 1)}%).`,
sol: `Đáp số: <strong>${fmtVN(mAl2O3, 1)}</strong> tấn.`
},
{
key: `c6_p3_2_${examNum}`, topic: 'Phương pháp nhiệt luyện',
q: `Khử hoàn toàn ${mCuO} gam CuO (M = 80) bằng khí CO dư ở nhiệt độ cao, thu được bao nhiêu gam kim loại Cu?`,
ans: fmtVN(mCu, 1), tol: 0.05,
hint: 'CuO + CO → Cu + CO<sub>2</sub>.',
guide: `m<sub>Cu</sub> = (${mCuO} / 80) × 64.`,
sol: `Đáp số: <strong>${fmtVN(mCu, 1)}</strong> gam.`
},
{
key: `c6_p3_3_${examNum}`, topic: 'Luyện gang từ Fe2O3',
q: `Khử hoàn toàn ${mFe2O3} tấn Fe<sub>2</sub>O<sub>3</sub> (M = 160) bằng CO dư (hiệu suất 100%), thu được bao nhiêu tấn sắt (Fe)?`,
ans: fmtVN(mFe, 1), tol: 0.1,
hint: 'Fe<sub>2</sub>O<sub>3</sub> + 3CO → 2Fe + 3CO<sub>2</sub>.',
guide: `m<sub>Fe</sub> = (${mFe2O3} / 160) × 2 × 56.`,
sol: `Đáp số: <strong>${fmtVN(mFe, 1)}</strong> tấn.`
},
{
key: `c6_p3_4_${examNum}`, topic: 'Tách kim loại',
q: 'Cho các kim loại: (1) Na, (2) Fe, (3) Al, (4) Cu, (5) Zn, (6) Ca. Sắp xếp các kim loại có thể điều chế bằng phương pháp nhiệt luyện (dùng CO khử oxide) theo thứ tự tăng dần (VD: 123).',
ans: '245', tol: 0,
hint: 'Nhiệt luyện bằng CO chỉ điều chế được kim loại đứng sau Al.',
guide: 'Na, Al, Ca đứng trước hoặc là Al → chỉ có (2) Fe, (4) Cu, (5) Zn.',
sol: 'Đáp số: <strong>245</strong>.'
}
];
}
},
{
id: 'ch7',
code: 'Chương 7',
shortTitle: 'Nhóm IA – IIA',
fullTitle: 'Chương 7: Nguyên tố nhóm IA và nhóm IIA',
part1Pool: [
{
key: 'c7_1', topic: 'Kim loại nhóm IA',
q: 'Nhiệt độ nóng chảy của các kim loại nhóm IA từ Li đến Cs biến đổi như thế nào?',
opts: ['Tăng dần.', 'Không đổi.', 'Không có quy luật.', 'Giảm dần.'],
ans: 3,
hint: 'Từ Li đến Cs bán kính nguyên tử tăng dần làm lực liên kết kim loại giảm.',
guide: 'Độ bền liên kết kim loại giảm dần → nhiệt độ nóng chảy giảm dần.',
exp: 'Nhiệt độ nóng chảy của kim loại nhóm IA giảm dần từ Li đến Cs.'
},
{
key: 'c7_2', topic: 'Phương pháp Solvay',
q: 'Quá trình sản xuất soda (Na<sub>2</sub>CO<sub>3</sub>) bằng phương pháp Solvay không sử dụng nguyên liệu nào sau đây?',
opts: ['Carbon dioxide.', 'Muối ăn.', 'Xút ăn da.', 'Ammonia.'],
ans: 2,
hint: 'Nguyên liệu Solvay gồm đá vôi (CO<sub>2</sub>), muối ăn (NaCl), ammonia (NH<sub>3</sub>) và nước.',
guide: 'Không sử dụng xút ăn da (NaOH).',
exp: 'Phương pháp Solvay không dùng xút ăn da (NaOH).'
},
{
key: 'c7_3', topic: 'Nhận biết ion nhóm IA',
q: 'Khi đốt nóng tinh thể LiCl trong ngọn lửa đèn khí không màu thì tạo ra ngọn lửa có màu',
opts: ['da cam.', 'tím nhạt.', 'vàng.', 'đỏ tía.'],
ans: 3,
hint: 'Màu ngọn lửa: Li (đỏ tía), Na (vàng), K (tím nhạt).',
guide: 'Hợp chất của Li<sup>+</sup> cho ngọn lửa màu đỏ tía.',
exp: 'LiCl cháy cho ngọn lửa màu đỏ tía.'
},
{
key: 'c7_4', topic: 'Độ bền nhiệt muối carbonate IIA',
q: 'Độ bền nhiệt trong dãy muối carbonate từ MgCO<sub>3</sub> đến BaCO<sub>3</sub> biến đổi như thế nào?',
opts: ['Tăng dần.', 'Giảm dần.', 'Không có quy luật.', 'Không đổi.'],
ans: 0,
hint: 'Δ<sub>r</sub>H<sup>o</sup><sub>298</sub> của phản ứng nhiệt phân MCO<sub>3</sub> tăng dần từ MgCO<sub>3</sub> đến BaCO<sub>3</sub>.',
guide: 'Nhiệt độ phân hủy tăng dần từ MgCO<sub>3</sub> đến BaCO<sub>3</sub>.',
exp: 'Độ bền nhiệt tăng dần từ MgCO<sub>3</sub> đến BaCO<sub>3</sub>.'
},
{
key: 'c7_5', topic: 'Nhận biết ion nhóm IIA',
q: 'Trong phòng thí nghiệm, dung dịch chất nào sau đây phù hợp để kiểm tra sự có mặt của ion Ca<sup>2+</sup>(aq)?',
opts: ['HCl.', 'NaNO<sub>3</sub>.', 'NaCl.', 'Na<sub>2</sub>CO<sub>3</sub>.'],
ans: 3,
hint: 'Chọn thuốc thử tạo kết tủa trắng với Ca<sup>2+</sup>.',
guide: 'Ca<sup>2+</sup> + CO<sub>3</sub><sup>2–</sup> → CaCO<sub>3</sub>↓ (trắng).',
exp: 'Dùng dung dịch Na<sub>2</sub>CO<sub>3</sub> tạo kết tủa trắng CaCO<sub>3</sub>.'
},
{
key: 'c7_6', topic: 'Nước cứng',
q: 'Nước cứng là nước có chứa nhiều các ion',
opts: ['Ca<sup>2+</sup> và Mg<sup>2+</sup>.', 'Cl<sup>–</sup> và SO<sub>4</sub><sup>2–</sup>.', 'HCO<sub>3</sub><sup>–</sup> và Cl<sup>–</sup>.', 'Na<sup>+</sup> và K<sup>+</sup>.'],
ans: 0,
hint: 'Định nghĩa nước cứng.',
guide: 'Nước chứa nhiều cation Ca<sup>2+</sup> và Mg<sup>2+</sup>.',
exp: 'Nước cứng chứa nhiều ion Ca<sup>2+</sup> và Mg<sup>2+</sup>.'
},
{
key: 'c7_7', topic: 'Làm mềm nước cứng',
q: 'Hai chất nào sau đây được dùng để làm mềm nước có tính cứng vĩnh cửu?',
opts: ['NaCl và Ca(OH)<sub>2</sub>.', 'Na<sub>2</sub>CO<sub>3</sub> và Na<sub>3</sub>PO<sub>4</sub>.', 'Na<sub>2</sub>CO<sub>3</sub> và Ca(OH)<sub>2</sub>.', 'Na<sub>2</sub>CO<sub>3</sub> và HCl.'],
ans: 1,
hint: 'Cần ion CO<sub>3</sub><sup>2–</sup> hoặc PO<sub>4</sub><sup>3–</sup> để kết tủa Ca<sup>2+</sup>, Mg<sup>2+</sup>.',
guide: 'Na<sub>2</sub>CO<sub>3</sub> và Na<sub>3</sub>PO<sub>4</sub> làm mềm được mọi loại nước cứng.',
exp: 'Dùng Na<sub>2</sub>CO<sub>3</sub> và Na<sub>3</sub>PO<sub>4</sub>.'
},
{
key: 'c7_8', topic: 'Bảo quản kim loại kiềm',
q: 'Trong phòng thí nghiệm, kim loại sodium (Na) thường được bảo quản bằng cách ngâm chìm trong',
opts: ['nước cất.', 'ethanol.', 'dầu hỏa.', 'dung dịch HCl.'],
ans: 2,
hint: 'Na phản ứng mãnh liệt với nước, O<sub>2</sub> và ethanol.',
guide: 'Ngâm trong dầu hỏa (hydrocarbon trơ) để cách li không khí và hơi ẩm.',
exp: 'Bảo quản Na bằng cách ngâm chìm trong dầu hỏa.'
},
{
key: 'c7_9', topic: 'Ứng dụng Baking soda',
q: 'Chất nào sau đây được gọi là baking soda, dùng làm bột nở trong chế biến thực phẩm và thuốc giảm đau dạ dày?',
opts: ['Na<sub>2</sub>CO<sub>3</sub>.', 'NaHCO<sub>3</sub>.', 'NaOH.', 'NaCl.'],
ans: 1,
hint: 'Sodium hydrogencarbonate dễ bị nhiệt phân tạo khí CO<sub>2</sub> và trung hòa acid dịch vị.',
guide: 'NaHCO<sub>3</sub> có tên thông thường là baking soda.',
exp: 'Baking soda là NaHCO<sub>3</sub>.'
},
{
key: 'c7_10', topic: 'Độ tan muối sulfate nhóm IIA',
q: 'Trong các muối sulfate sau đây, muối nào ít tan nhất trong nước?',
opts: ['MgSO<sub>4</sub>.', 'CaSO<sub>4</sub>.', 'SrSO<sub>4</sub>.', 'BaSO<sub>4</sub>.'],
ans: 3,
hint: 'Độ tan muối sulfate nhóm IIA giảm dần từ MgSO<sub>4</sub> đến BaSO<sub>4</sub>.',
guide: 'BaSO<sub>4</sub> hầu như không tan trong nước và trong acid.',
exp: 'BaSO<sub>4</sub> ít tan nhất.'
},
{
key: 'c7_11', topic: 'Kim loại nhóm IIA với nước',
q: 'Kim loại nhóm IIA nào sau đây không phản ứng với nước ngay cả ở nhiệt độ cao?',
opts: ['Be.', 'Mg.', 'Ca.', 'Ba.'],
ans: 0,
hint: 'Beryllium có lớp màng oxide BeO bền bảo vệ bề mặt.',
guide: 'Be không phản ứng với nước; Mg phản ứng chậm ở nhiệt độ thường, nhanh hơn khi đun nóng.',
exp: 'Be không phản ứng với nước.'
},
{
key: 'c7_12', topic: 'Màu ngọn lửa nhóm IIA',
q: 'Khi đốt muối của kim loại nhóm IIA trong ngọn lửa đèn khí, ion Ba<sup>2+</sup> cho ngọn lửa màu',
opts: ['đỏ cam.', 'đỏ son.', 'xanh lục.', 'tím nhạt.'],
ans: 2,
hint: 'Màu ngọn lửa nhóm IIA: Ca (đỏ cam), Sr (đỏ son), Ba (xanh lục).',
guide: 'Ba<sup>2+</sup> cho ngọn lửa màu xanh lục.',
exp: 'Muối của Ba<sup>2+</sup> cho ngọn lửa màu xanh lục.'
},
{
key: 'c7_13', topic: 'Nước cứng tạm thời',
q: 'Cách đơn giản nhất để làm mềm nước có tính cứng tạm thời là',
opts: ['đun sôi nước.', 'lọc qua giấy lọc.', 'cho thêm NaCl.', 'làm lạnh nước.'],
ans: 0,
hint: 'Nước cứng tạm thời chứa muối Ca(HCO<sub>3</sub>)<sub>2</sub>, Mg(HCO<sub>3</sub>)<sub>2</sub> dễ bị nhiệt phân.',
guide: 'Ca(HCO<sub>3</sub>)<sub>2</sub> → CaCO<sub>3</sub>↓ + CO<sub>2</sub>↑ + H<sub>2</sub>O khi đun sôi.',
exp: 'Đun sôi nước để kết tủa muối carbonate.'
}
],
part1Dynamic: (examNum) => {
const mNa = [2.3, 4.6, 6.9, 9.2, 1.15][examNum - 1];
const vH2 = (mNa / 23) * 0.5 * 24.79;
return [
{
key: `c7_dyn1_${examNum}`, topic: 'Kim loại kiềm tác dụng với nước',
q: `Cho ${fmtVN(mNa, 2)} gam Na (M = 23) tác dụng hoàn toàn với nước dư, thu được V lít khí H<sub>2</sub> (đkc, 24,79 L/mol). Giá trị của V (làm tròn đến hàng phần trăm) là`,
opts: [`${fmtVN(vH2, 2)}.`, `${fmtVN(vH2 * 2, 2)}.`, `${fmtVN(vH2 / 2, 2)}.`, `${fmtVN(vH2 * 1.5, 2)}.`],
ans: 0,
hint: '2Na + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub>↑.',
guide: `n<sub>H2</sub> = 0,5 × (${fmtVN(mNa, 2)} / 23) → V = n<sub>H2</sub> × 24,79.`,
exp: `V<sub>H2</sub> = 0,5 × (${fmtVN(mNa, 2)}/23) × 24,79 ≈ ${fmtVN(vH2, 2)} lít.`
}
];
},
part2Pool: [
{
key: 'c7_p2_1', topic: 'Hợp chất nhóm IA',
q: 'Xét các phát biểu về hợp chất kim loại nhóm IA:',
stmts: [
{ id: 'a', text: 'Điện phân dung dịch NaCl có màng ngăn xốp thu được NaOH, H<sub>2</sub>, O<sub>2</sub>.', ans: false, exp: 'Sai vì sản phẩm khí ở anode là Cl<sub>2</sub>.' },
{ id: 'b', text: 'NaHCO<sub>3</sub> là hợp chất lưỡng tính.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Na<sub>2</sub>CO<sub>3</sub> là nguyên liệu sản xuất thủy tinh.', ans: true, exp: 'Đúng.' },
{ id: 'd', text: 'Phương pháp Solvay sản xuất NaHCO<sub>3</sub> từ NH<sub>3</sub>, NaCl, CO<sub>2</sub> và H<sub>2</sub>O.', ans: true, exp: 'Đúng.' }
],
hint: 'Kiểm tra sản phẩm điện phân NaCl và công nghệ Solvay.',
guide: '2NaCl + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub> + Cl<sub>2</sub>.'
},
{
key: 'c7_p2_2', topic: 'Nước cứng',
q: 'Xét các phát biểu về nước cứng:',
stmts: [
{ id: 'a', text: 'Nước cứng vĩnh cửu có chứa các ion: Ca<sup>2+</sup>, Mg<sup>2+</sup>, HCO<sub>3</sub><sup>–</sup>, Cl<sup>–</sup>, SO<sub>4</sub><sup>2–</sup>.', ans: false, exp: 'Sai vì chứa cả HCO<sub>3</sub><sup>–</sup> và Cl<sup>–</sup>, SO<sub>4</sub><sup>2–</sup> là nước cứng toàn phần.' },
{ id: 'b', text: 'Nước cứng gồm ba loại: tạm thời, vĩnh cửu và toàn phần.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Na<sub>2</sub>CO<sub>3</sub> có khả năng làm mềm được nước có tính cứng vĩnh cửu.', ans: true, exp: 'Đúng.' },
{ id: 'd', text: 'Để loại bỏ lớp cặn CaCO<sub>3</sub> trong ấm đun nước lâu ngày có thể dùng dung dịch muối ăn.', ans: false, exp: 'Sai vì phải dùng dung dịch có tính acid như giấm ăn.' }
],
hint: 'Phân biệt thành phần anion của 3 loại nước cứng.',
guide: 'Giấm ăn (CH<sub>3</sub>COOH) hòa tan được cặn CaCO<sub>3</sub>.'
},
{
key: 'c7_p2_3', topic: 'Kim loại nhóm IA',
q: 'Xét các tính chất của kim loại nhóm IA (Li, Na, K, Rb, Cs):',
stmts: [
{ id: 'a', text: 'Nguyên tử các kim loại nhóm IA đều có 1 electron ở lớp ngoài cùng (ns<sup>1</sup>).', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Trong các hợp chất, kim loại nhóm IA chỉ có số oxi hóa +1.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Kim loại nhóm IA có khối lượng riêng lớn và rất cứng.', ans: false, exp: 'Sai vì chúng có khối lượng riêng nhỏ và mềm (cắt được bằng dao).' },
{ id: 'd', text: 'Khả năng phản ứng với nước tăng dần từ Li đến Cs.', ans: true, exp: 'Đúng vì tính khử tăng dần.' }
],
hint: 'Nhớ đặc điểm cấu tạo mạng tinh thể lập phương tâm khối và lực liên kết kim loại yếu của nhóm IA.',
guide: 'Kim loại kiềm nhẹ, mềm, nhiệt độ nóng chảy thấp và tính khử rất mạnh.'
},
{
key: 'c7_p2_4', topic: 'Hợp chất Calcium & Thạch cao',
q: 'Xét các hợp chất quan trọng của calcium:',
stmts: [
{ id: 'a', text: 'Đá vôi có thành phần chính là CaCO<sub>3</sub>.', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Thạch cao nung (CaSO<sub>4</sub>·0,5H<sub>2</sub>O) được dùng để bó bột khi gãy xương và đúc tượng.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Vôi sống (CaO) tác dụng với nước thu được vôi tôi (Ca(OH)<sub>2</sub>) và thu nhiệt mạnh.', ans: false, exp: 'Sai vì phản ứng tôi vôi tỏa nhiệt rất mạnh.' },
{ id: 'd', text: 'Sự hình thành thạch nhũ trong hang động liên quan đến cân bằng giữa CaCO<sub>3</sub> và Ca(HCO<sub>3</sub>)<sub>2</sub>.', ans: true, exp: 'Đúng.' }
],
hint: 'Nhớ công thức thạch cao sống, thạch cao nung và phản ứng tôi vôi.',
guide: 'CaO + H<sub>2</sub>O → Ca(OH)<sub>2</sub> là phản ứng tỏa nhiệt mạnh.'
},
{
key: 'c7_p2_5', topic: 'Tác hại & Xử lí Nước cứng',
q: 'Xét ảnh hưởng của nước cứng trong đời sống và sản xuất:',
stmts: [
{ id: 'a', text: 'Dùng nước cứng trong nồi hơi công nghiệp dễ đóng cặn, gây tốn nhiên liệu và nguy cơ nổ nồi hơi.', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Pha trà bằng nước cứng làm tăng hương vị thơm ngon của trà.', ans: false, exp: 'Sai vì nước cứng làm giảm hương vị trà và làm thức ăn lâu chín.' },
{ id: 'c', text: 'Có thể dùng nhựa trao đổi ion để làm mềm nước cứng toàn phần.', ans: true, exp: 'Đúng.' },
{ id: 'd', text: 'Dùng dung dịch Ca(OH)<sub>2</sub> vừa đủ có thể làm mềm nước có tính cứng tạm thời.', ans: true, exp: 'Đúng.' }
],
hint: 'Nhớ các phương pháp làm mềm nước cứng: kết tủa và trao đổi ion.',
guide: 'Phương pháp trao đổi ion làm mềm được cả nước cứng tạm thời, vĩnh cửu và toàn phần.'
}
],
part3Builder: (examNum) => {
const mCaCO3 = [10, 20, 50, 25, 40][examNum - 1];
const mCaO = (mCaCO3 / 100) * 56 * 0.8;
const mNaHCO3 = [16.8, 33.6, 8.4, 25.2, 42.0][examNum - 1];
const vCO2 = (mNaHCO3 / 84) * 0.5 * 24.79;
const mCa = [4, 8, 2, 6, 10][examNum - 1];
const mCaOH2 = (mCa / 40) * 74;
return [
{
key: `c7_p3_1_${examNum}`, topic: 'Phản ứng với nước',
q: 'Cho các kim loại: (1) Na, (2) Ba, (3) Mg, (4) K, (5) Fe, (6) Be, (7) Ca. Sắp xếp các kim loại tác dụng mạnh với nước ở điều kiện thường theo số thứ tự tăng dần (VD: 1234).',
ans: '1247', tol: 0,
hint: 'Kim loại nhóm IA và Ca, Sr, Ba của nhóm IIA.',
guide: 'Gồm (1) Na, (2) Ba, (4) K, (7) Ca.',
sol: 'Đáp số: <strong>1247</strong>.'
},
{
key: `c7_p3_2_${examNum}`, topic: 'Nung đá vôi',
q: `Nung ${mCaCO3} tấn đá vôi chứa 100% CaCO<sub>3</sub> với hiệu suất 80%, thu được bao nhiêu tấn vôi sống (CaO)?`,
ans: fmtVN(mCaO, 2), tol: 0.05,
hint: 'CaCO<sub>3</sub> → CaO + CO<sub>2</sub>.',
guide: `m<sub>CaO</sub> = (${mCaCO3} / 100) × 56 × 0,8.`,
sol: `Đáp số: <strong>${fmtVN(mCaO, 2)}</strong> tấn.`
},
{
key: `c7_p3_3_${examNum}`, topic: 'Nhiệt phân NaHCO3',
q: `Nhiệt phân hoàn toàn ${fmtVN(mNaHCO3, 1)} gam NaHCO<sub>3</sub> (M = 84), thu được bao nhiêu lít khí CO<sub>2</sub> (đkc, 24,79 L/mol)? (Làm tròn đến hàng phần trăm).`,
ans: fmtVN(vCO2, 2), tol: 0.02,
hint: '2NaHCO<sub>3</sub> → Na<sub>2</sub>CO<sub>3</sub> + CO<sub>2</sub> + H<sub>2</sub>O.',
guide: `n<sub>CO2</sub> = 0,5 × (${fmtVN(mNaHCO3, 1)} / 84) → V = n<sub>CO2</sub> × 24,79.`,
sol: `Đáp số: <strong>${fmtVN(vCO2, 2)}</strong> lít.`
},
{
key: `c7_p3_4_${examNum}`, topic: 'Calcium tác dụng với nước',
q: `Hòa tan hoàn toàn ${mCa} gam Ca (M = 40) vào nước dư, thu được bao nhiêu gam Ca(OH)<sub>2</sub> (M = 74)?`,
ans: fmtVN(mCaOH2, 1), tol: 0.05,
hint: 'Ca + 2H<sub>2</sub>O → Ca(OH)<sub>2</sub> + H<sub>2</sub>.',
guide: `m<sub>Ca(OH)2</sub> = (${mCa} / 40) × 74.`,
sol: `Đáp số: <strong>${fmtVN(mCaOH2, 1)}</strong> gam.`
}
];
}
},
{
id: 'ch8',
code: 'Chương 8',
shortTitle: 'KL chuyển tiếp – Phức chất',
fullTitle: 'Chương 8: Dãy kim loại chuyển tiếp thứ nhất và Phức chất',
part1Pool: [
{
key: 'c8_1', topic: 'Kim loại chuyển tiếp dãy thứ nhất',
q: 'Kim loại nào sau đây thuộc dãy kim loại chuyển tiếp thứ nhất?',
opts: ['Ti.', 'Al.', 'Ba.', 'Na.'],
ans: 0,
hint: 'Dãy kim loại chuyển tiếp thứ nhất từ Sc (Z=21) đến Cu (Z=29).',
guide: 'Ti (Z=22) là kim loại chuyển tiếp dãy thứ nhất.',
exp: 'Ti thuộc dãy kim loại chuyển tiếp thứ nhất.'
},
{
key: 'c8_2', topic: 'Cấu hình electron Cr',
q: 'Cấu hình electron của nguyên tử nguyên tố chromium (Cr, Z = 24) là',
opts: ['[Ar]3d<sup>4</sup>4s<sup>2</sup>.', '[Ar]4d<sup>5</sup>5s<sup>1</sup>.', '[Ar]3d<sup>5</sup>4s<sup>1</sup>.', '[Kr]3d<sup>5</sup>4s<sup>1</sup>.'],
ans: 2,
hint: 'Cr đạt cấu hình bán bão hòa phân lớp 3d<sup>5</sup> bền vững.',
guide: '1e từ 4s chuyển sang 3d → [Ar]3d<sup>5</sup>4s<sup>1</sup>.',
exp: 'Cấu hình electron của Cr là [Ar]3d<sup>5</sup>4s<sup>1</sup>.'
},
{
key: 'c8_3', topic: 'Cấu hình electron ion Cu2+',
q: 'Từ cấu hình electron của Cu ([Ar]3d<sup>10</sup>4s<sup>1</sup>), cấu hình electron của ion Cu<sup>2+</sup> là',
opts: ['[Ar]3d<sup>9</sup>.', '[Ar]3d<sup>8</sup>4s<sup>1</sup>.', '[Ar]3d<sup>10</sup>.', '[Ar]3d<sup>8</sup>.'],
ans: 0,
hint: 'Nhường electron ở phân lớp 4s trước, sau đó đến 3d.',
guide: 'Mất 1e ở 4s và 1e ở 3d → [Ar]3d<sup>9</sup>.',
exp: 'Cấu hình electron của Cu<sup>2+</sup> là [Ar]3d<sup>9</sup>.'
},
{
key: 'c8_4', topic: 'Số oxi hóa KL chuyển tiếp',
q: 'Trong hợp chất K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>, số oxi hóa của nguyên tử Cr là',
opts: ['+6.', '+3.', '+2.', '0.'],
ans: 0,
hint: '2(+1) + 2x + 7(–2) = 0.',
guide: '2x = 12 → x = +6.',
exp: 'Số oxi hóa của Cr trong K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> là +6.'
},
{
key: 'c8_5', topic: 'Nhận biết ion KL chuyển tiếp',
q: 'Nhỏ vài giọt dung dịch NaOH vào dung dịch FeCl<sub>3</sub> thu được kết tủa có màu',
opts: ['keo trắng.', 'nâu đỏ.', 'xanh lam.', 'tím đen.'],
ans: 1,
hint: 'Kết tủa sinh ra là Fe(OH)<sub>3</sub>.',
guide: 'Fe(OH)<sub>3</sub> có màu nâu đỏ.',
exp: 'Thu được kết tủa Fe(OH)<sub>3</sub> màu nâu đỏ.'
},
{
key: 'c8_6', topic: 'Nguyên tử trung tâm phức chất',
q: 'Nguyên tử trung tâm của các phức chất [PtCl<sub>4</sub>]<sup>2–</sup> và [Fe(CO)<sub>5</sub>] lần lượt là',
opts: ['Pt<sup>4+</sup> và Fe<sup>2+</sup>.', 'Pt<sup>2+</sup> và Fe<sup>2+</sup>.', 'Cl và CO.', 'Pt<sup>2+</sup> và Fe.'],
ans: 3,
hint: 'Cl<sup>–</sup> có điện tích –1; CO trung hòa điện (0).',
guide: '[PtCl<sub>4</sub>]<sup>2–</sup> → Pt<sup>2+</sup>; [Fe(CO)<sub>5</sub>] → Fe.',
exp: 'Nguyên tử trung tâm lần lượt là Pt<sup>2+</sup> và Fe.'
},
{
key: 'c8_7', topic: 'Dạng hình học Phức chất',
q: 'Phức chất [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> có dạng hình học là',
opts: ['vuông phẳng.', 'tứ diện.', 'bát diện.', 'đường thẳng.'],
ans: 2,
hint: 'Phức [ML<sub>6</sub>] có 6 phối tử đơn càng thường có dạng bát diện.',
guide: '6 phối tử H<sub>2</sub>O quanh Cu<sup>2+</sup> tạo dạng bát diện.',
exp: 'Phức chất [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> có dạng hình học bát diện.'
},
{
key: 'c8_8', topic: 'Phản ứng thế phối tử',
q: 'Nhỏ vài giọt dung dịch HCl đặc vào dung dịch CuSO<sub>4</sub> loãng tạo thành phức chất [CuCl<sub>4</sub>]<sup>2–</sup>. Dấu hiệu chứng tỏ phức [CuCl<sub>4</sub>]<sup>2–</sup> tạo thành là',
opts: ['Hoà tan kết tủa.', 'Đổi màu dung dịch từ màu xanh sang màu vàng.', 'Xuất hiện kết tủa.', 'Xuất hiện bọt khí không màu.'],
ans: 1,
hint: '[Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> màu xanh; [CuCl<sub>4</sub>]<sup>2–</sup> màu vàng.',
guide: 'Dung dịch đổi từ xanh sang vàng.',
exp: 'Dung dịch chuyển màu từ xanh sang vàng.'
},
{
key: 'c8_9', topic: 'Màu sắc dung dịch ion chuyển tiếp',
q: 'Dung dịch muối nào sau đây có màu tím đặc trưng do chứa ion MnO<sub>4</sub><sup>–</sup>?',
opts: ['CuSO<sub>4</sub>.', 'FeSO<sub>4</sub>.', 'KMnO<sub>4</sub>.', 'CrCl<sub>3</sub>.'],
ans: 2,
hint: 'Thuốc tím là potassium permanganate.',
guide: 'KMnO<sub>4</sub> có màu tím đậm.',
exp: 'Dung dịch KMnO<sub>4</sub> có màu tím đặc trưng.'
},
{
key: 'c8_10', topic: 'Liên kết trong Phức chất',
q: 'Trong phức chất [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup>, liên kết giữa nguyên tử trung tâm Ag<sup>+</sup> và phối tử NH<sub>3</sub> là liên kết',
opts: ['ion.', 'cho – nhận (phối trí).', 'hydrogen.', 'kim loại.'],
ans: 1,
hint: 'Phối tử NH<sub>3</sub> cho cặp electron chưa liên kết vào orbital trống của Ag<sup>+</sup>.',
guide: 'Liên kết phối trí là một dạng liên kết cộng hóa trị cho – nhận.',
exp: 'Liên kết giữa nguyên tử trung tâm và phối tử là liên kết cho – nhận.'
},
{
key: 'c8_11', topic: 'Phức chất xanh lam đậm của Cu2+',
q: 'Nhỏ từ từ dung dịch NH<sub>3</sub> đến dư vào dung dịch CuSO<sub>4</sub>, hiện tượng cuối cùng thu được là',
opts: ['dung dịch phức chất [Cu(NH<sub>3</sub>)<sub>4</sub>(H<sub>2</sub>O)<sub>2</sub>]<sup>2+</sup> màu xanh lam đậm.', 'kết tủa màu trắng.', 'dung dịch không màu.', 'kết tủa màu nâu đỏ.'],
ans: 0,
hint: 'Ban đầu tạo kết tủa xanh nhạt Cu(OH)<sub>2</sub>, sau đó tan trong NH<sub>3</sub> dư.',
guide: 'Tạo phức chất màu xanh lam đậm.',
exp: 'Thu được dung dịch phức chất màu xanh lam đậm.'
},
{
key: 'c8_12', topic: 'Cấu hình electron Fe3+',
q: 'Nguyên tử sắt (Fe, Z = 26) có cấu hình [Ar]3d<sup>6</sup>4s<sup>2</sup>. Cấu hình electron của ion Fe<sup>3+</sup> là',
opts: ['[Ar]3d<sup>6</sup>.', '[Ar]3d<sup>5</sup>.', '[Ar]3d<sup>3</sup>4s<sup>2</sup>.', '[Ar]3d<sup>4</sup>4s<sup>1</sup>.'],
ans: 1,
hint: 'Mất 2e ở 4s và 1e ở 3d.',
guide: 'Fe → Fe<sup>3+</sup> + 3e cho cấu hình bán bão hòa [Ar]3d<sup>5</sup>.',
exp: 'Cấu hình electron của Fe<sup>3+</sup> là [Ar]3d<sup>5</sup>.'
},
{
key: 'c8_13', topic: 'Ứng dụng Phức chất',
q: 'Phức chất vuông phẳng cis-[PtCl<sub>2</sub>(NH<sub>3</sub>)<sub>2</sub>] (cisplatin) được sử dụng trong y học để',
opts: ['khử trùng nước sinh hoạt.', 'điều trị một số bệnh ung thư.', 'làm chất tạo ngọt.', 'sản xuất phân bón.'],
ans: 1,
hint: 'Cisplatin là thuốc hóa trị nổi tiếng.',
guide: 'Cisplatin ngăn cản sự nhân đôi DNA của tế bào ung thư.',
exp: 'Cisplatin được dùng trong điều trị ung thư.'
}
],
part1Dynamic: (examNum) => {
const comps = [
{ f: 'KMnO<sub>4</sub>', el: 'Mn', ans: '+7' },
{ f: 'Cr<sub>2</sub>O<sub>3</sub>', el: 'Cr', ans: '+3' },
{ f: 'Fe<sub>2</sub>O<sub>3</sub>', el: 'Fe', ans: '+3' },
{ f: 'MnO<sub>2</sub>', el: 'Mn', ans: '+4' },
{ f: 'K<sub>2</sub>CrO<sub>4</sub>', el: 'Cr', ans: '+6' }
][examNum - 1];
const wrongs = ['+2', '+3', '+4', '+6', '+7'].filter(x => x !== comps.ans).slice(0, 3);
return [
{
key: `c8_dyn1_${examNum}`, topic: 'Số oxi hóa KL chuyển tiếp',
q: `Trong hợp chất ${comps.f}, số oxi hóa của nguyên tử ${comps.el} là`,
opts: [`${comps.ans}.`, `${wrongs[0]}.`, `${wrongs[1]}.`, `${wrongs[2]}.`],
ans: 0,
hint: 'Tổng số oxi hóa trong phân tử trung hòa bằng 0 (K = +1, O = –2).',
guide: `Tính x dựa trên tổng số oxi hóa của ${comps.f} bằng 0.`,
exp: `Số oxi hóa của ${comps.el} trong ${comps.f} là ${comps.ans}.`
}
];
},
part2Pool: [
{
key: 'c8_p2_1', topic: 'Chuẩn độ FeSO4 bằng KMnO4',
q: 'Tiến hành xác định hàm lượng FeSO<sub>4</sub> bằng phương pháp chuẩn độ thuốc tím (KMnO<sub>4</sub>) trong môi trường H<sub>2</sub>SO<sub>4</sub> loãng dư:',
stmts: [
{ id: 'a', text: 'Thuốc tím phải cho vào burette, không được cho vào bình tam giác.', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Cần sử dụng chất chỉ thị ngoài để nhận biết điểm kết thúc chuẩn độ.', ans: false, exp: 'Sai vì KMnO<sub>4</sub> tự chỉ thị (màu hồng nhạt bền 20 giây).' },
{ id: 'c', text: 'Iron(II) sulfate là chất khử, thuốc tím là chất oxi hóa.', ans: true, exp: 'Đúng.' },
{ id: 'd', text: 'Phải đun nóng dung dịch trong bình tam giác trước khi chuẩn độ.', ans: false, exp: 'Sai vì phản ứng xảy ra nhanh ở nhiệt độ thường.' }
],
hint: 'Nhớ nguyên tắc chuẩn độ oxi hóa – khử bằng KMnO<sub>4</sub>.',
guide: 'KMnO<sub>4</sub> là chất tự chỉ thị.'
},
{
key: 'c8_p2_2', topic: 'Cấu tạo Phức chất',
q: 'Xét phức chất [CoCl<sub>2</sub>(NH<sub>3</sub>)<sub>4</sub>]<sup>+</sup>:',
stmts: [
{ id: 'a', text: 'Nguyên tử trung tâm trong phức chất là Co<sup>2+</sup>.', ans: false, exp: 'Sai vì x + 2(–1) + 4(0) = +1 → x = +3 (Co<sup>3+</sup>).' },
{ id: 'b', text: 'Các phối tử có trong phức chất là Cl<sup>–</sup> và NH<sub>3</sub>.', ans: true, exp: 'Đúng.' },
{ id: 'c', text: 'Số lượng phối tử trong phức chất là 6.', ans: true, exp: 'Đúng: 2 + 4 = 6.' },
{ id: 'd', text: 'Điện tích của phức chất là +3.', ans: false, exp: 'Sai vì điện tích phức chất là +1.' }
],
hint: 'Tổng điện tích nguyên tử trung tâm + phối tử = điện tích phức chất.',
guide: 'Cl<sup>–</sup> mang điện tích –1, NH<sub>3</sub> trung hòa.'
},
{
key: 'c8_p2_3', topic: 'Phản ứng thế phối tử của Fe3+',
q: 'Nhỏ muối thiocyanate (SCN<sup>–</sup>) vào dung dịch muối Fe<sup>3+</sup> loãng, dung dịch chuyển từ vàng nhạt sang đỏ máu do 1 phối tử H<sub>2</sub>O trong phức aqua bát diện bị thay thế bởi 1 phối tử SCN<sup>–</sup>.',
stmts: [
{ id: 'a', text: 'Phức chất aqua có công thức là [Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>.', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Phức chất màu đỏ máu chứa 1 phối tử SCN<sup>–</sup> và 6 phối tử nước.', ans: false, exp: 'Sai vì chỉ còn 5 phối tử nước.' },
{ id: 'c', text: 'Phức chất màu đỏ máu có công thức là [Fe(H<sub>2</sub>O)<sub>5</sub>(SCN)]<sup>2+</sup>.', ans: true, exp: 'Đúng.' },
{ id: 'd', text: 'Phức chất màu đỏ máu có điện tích +3.', ans: false, exp: 'Sai vì điện tích là +2.' }
],
hint: 'Thế 1 H<sub>2</sub>O (0) bằng 1 SCN<sup>–</sup> (–1) làm điện tích phức giảm 1.',
guide: '[Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> + SCN<sup>–</sup> ⇌ [Fe(H<sub>2</sub>O)<sub>5</sub>(SCN)]<sup>2+</sup> + H<sub>2</sub>O.'
},
{
key: 'c8_p2_4', topic: 'Đặc điểm KL chuyển tiếp dãy I',
q: 'Xét các đặc điểm của kim loại chuyển tiếp dãy thứ nhất (từ Sc đến Cu):',
stmts: [
{ id: 'a', text: 'Đều có khối lượng riêng lớn và nhiệt độ nóng chảy cao hơn nhiều so với kim loại nhóm IA.', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Có xu hướng thể hiện nhiều trạng thái oxi hóa khác nhau trong hợp chất.', ans: true, exp: 'Đúng (do có các electron ở phân lớp 3d và 4s).' },
{ id: 'c', text: 'Các dung dịch muối của chúng đều không màu.', ans: false, exp: 'Sai vì đa số dung dịch muối của chúng có màu đặc trưng.' },
{ id: 'd', text: 'Nhiều kim loại chuyển tiếp và hợp chất của chúng có khả năng làm chất xúc tác.', ans: true, exp: 'Đúng (như Fe, V<sub>2</sub>O<sub>5</sub>, MnO<sub>2</sub>).' }
],
hint: 'So sánh kim loại chuyển tiếp với kim loại họ s (nhóm IA, IIA).',
guide: 'Kim loại chuyển tiếp có nhiều số oxi hóa và hợp chất thường có màu.'
},
{
key: 'c8_p2_5', topic: 'Phức chất trong tự nhiên & đời sống',
q: 'Xét vai trò của phức chất trong tự nhiên và y học:',
stmts: [
{ id: 'a', text: 'Heme B trong phân tử hemoglobin (vận chuyển oxygen trong máu) là phức chất của nguyên tử sắt.', ans: true, exp: 'Đúng.' },
{ id: 'b', text: 'Chất diệp lục (chlorophyll) ở thực vật là phức chất chứa nguyên tử trung tâm là đồng (Cu).', ans: false, exp: 'Sai vì chlorophyll chứa nguyên tử trung tâm là magnesium (Mg).' },
{ id: 'c', text: 'Trong nước, ion kim loại chuyển tiếp thường tồn tại ở dạng phức chất aqua.', ans: true, exp: 'Đúng.' },
{ id: 'd', text: 'Phức chất có thể mang điện tích dương, âm hoặc trung hòa điện.', ans: true, exp: 'Đúng.' }
],
hint: 'Hemoglobin chứa Fe; Diệp lục (chlorophyll) chứa Mg.',
guide: 'Phức chất trung hòa điện ví dụ như [Fe(CO)<sub>5</sub>], [PtCl<sub>2</sub>(NH<sub>3</sub>)<sub>2</sub>].'
}
],
part3Builder: (examNum) => {
const elList = [
{ name: 'sắt (Fe, Z = 26)', ans: '8', cfg: '[Ar]3d<sup>6</sup>4s<sup>2</sup>' },
{ name: 'chromium (Cr, Z = 24)', ans: '6', cfg: '[Ar]3d<sup>5</sup>4s<sup>1</sup>' },
{ name: 'manganese (Mn, Z = 25)', ans: '7', cfg: '[Ar]3d<sup>5</sup>4s<sup>2</sup>' },
{ name: 'cobalt (Co, Z = 27)', ans: '9', cfg: '[Ar]3d<sup>7</sup>4s<sup>2</sup>' },
{ name: 'titanium (Ti, Z = 22)', ans: '4', cfg: '[Ar]3d<sup>2</sup>4s<sup>2</sup>' }
][examNum - 1];
const vKMnO4 = [15, 10, 12, 18, 20][examNum - 1];
const cmKMnO4 = 0.265;
const vFe = 20.5;
const cmFe = (5 * vKMnO4 * cmKMnO4) / vFe;
const complexes = [
{ f: '[Fe(CN)<sub>6</sub>]<sup>3–</sup>', ans: '6' },
{ f: '[Cu(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup>', ans: '4' },
{ f: '[Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup>', ans: '2' },
{ f: '[Fe(CO)<sub>5</sub>]', ans: '5' },
{ f: '[Co(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>', ans: '6' }
][examNum - 1];
const oxiComp = [
{ f: '[Fe(CN)<sub>6</sub>]<sup>4–</sup>', m: 'Fe', ans: '2' },
{ f: '[Fe(CN)<sub>6</sub>]<sup>3–</sup>', m: 'Fe', ans: '3' },
{ f: '[CuCl<sub>4</sub>]<sup>2–</sup>', m: 'Cu', ans: '2' },
{ f: '[Cr(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup>', m: 'Cr', ans: '3' },
{ f: '[PtCl<sub>4</sub>]<sup>2–</sup>', m: 'Pt', ans: '2' }
][examNum - 1];
return [
{
key: `c8_p3_1_${examNum}`, topic: 'Electron hóa trị KL chuyển tiếp',
q: `Số electron hoá trị của nguyên tử ${elList.name} là bao nhiêu?`,
ans: elList.ans, tol: 0,
hint: `Viết cấu hình electron: ${elList.cfg}. Cộng số electron phân lớp 3d và 4s.`,
guide: 'Số electron hóa trị bằng tổng số electron ở 3d và 4s.',
sol: `Đáp số: <strong>${elList.ans}</strong>.`
},
{
key: `c8_p3_2_${examNum}`, topic: 'Chuẩn độ FeSO4 bằng KMnO4',
q: `Chuẩn độ 20,5 mL dung dịch Fe<sup>2+</sup> cần dùng vừa đủ ${vKMnO4} mL dung dịch KMnO<sub>4</sub> 0,265 M trong môi trường H<sub>2</sub>SO<sub>4</sub> loãng dư. Nồng độ mol/L của Fe<sup>2+</sup> là bao nhiêu? (Làm tròn đến hàng phần trăm).`,
ans: fmtVN(cmFe, 2), tol: 0.01,
hint: 'n<sub>Fe2+</sub> = 5 × n<sub>MnO4–</sub>.',
guide: `C<sub>M</sub>(Fe<sup>2+</sup>) = (5 × ${vKMnO4} × 0,265) / 20,5.`,
sol: `Đáp số: <strong>${fmtVN(cmFe, 2)}</strong> M.`
},
{
key: `c8_p3_3_${examNum}`, topic: 'Số lượng phối tử',
q: `Số lượng phối tử có trong một phân tử/ion phức chất ${complexes.f} là bao nhiêu?`,
ans: complexes.ans, tol: 0,
hint: 'Đếm số phối tử nằm trong dấu ngoặc vuông liên kết với nguyên tử trung tâm.',
guide: `Quan sát chỉ số của phối tử trong ${complexes.f}.`,
sol: `Đáp số: <strong>${complexes.ans}</strong>.`
},
{
key: `c8_p3_4_${examNum}`, topic: 'Điện tích nguyên tử trung tâm',
q: `Số oxi hóa (giá trị dương) của nguyên tử trung tâm ${oxiComp.m} trong phức chất ${oxiComp.f} là bao nhiêu?`,
ans: oxiComp.ans, tol: 0,
hint: 'CN<sup>–</sup> và Cl<sup>–</sup> có điện tích –1; NH<sub>3</sub> có điện tích 0.',
guide: 'Tổng điện tích nguyên tử trung tâm và các phối tử bằng điện tích phức chất.',
sol: `Đáp số: <strong>+${oxiComp.ans}</strong> (nhập ${oxiComp.ans}).`
}
];
}
}
];
const EXAM_CACHE = {};
function buildExam(chapterId, examNum) {
  const examId = `${chapterId}_de${examNum}`;
  if (EXAM_CACHE[examId]) return EXAM_CACHE[examId];
  const ch = CHAPTERS.find(c => c.id === chapterId) || CHAPTERS[0];
  const rng = mulberry32(hashSeed(examId + '_v2'));
  const letters = ['A', 'B', 'C', 'D'];
  const dynP1 = (ch.part1Dynamic ? ch.part1Dynamic(examNum) : []).map(ovItem);
  const needStatic = Math.max(0, 12 - dynP1.length);
  const pickedStatic = seededShuffle(ch.part1Pool, rng).slice(0, needStatic);
  const rawP1 = seededShuffle([...pickedStatic, ...dynP1], rng);
  const part1 = rawP1.map((item, idx) => {
    const optOrder = seededShuffle([0, 1, 2, 3], rng);
    const newOpts = optOrder.map(i => item.opts[i]);
    const newAns = optOrder.indexOf(item.ans);
    return {
      id: `${examId}_p1_${idx + 1}`,
      key: item.key,
      ord: optOrder,
      topic: item.topic,
      q: item.q,
      opts: newOpts,
      ans: newAns,
      hint: item.hint,
      guide: item.guide,
      sol: `Đáp án đúng: <strong>${letters[newAns]}. ${newOpts[newAns]}</strong><br>Giải thích: ${item.exp}`
    };
  });
  const p2Shuffled = seededShuffle(ch.part2Pool, rng).slice(0, 4);
  const part2 = p2Shuffled.map((item, idx) => ({
    id: `${examId}_p2_${idx + 1}`,
    key: item.key,
    topic: item.topic,
    q: item.q,
    stmts: item.stmts,
    hint: item.hint,
    guide: item.guide
  }));
  const rawP3 = ch.part3Builder(examNum).map(ovItem);
  const part3 = rawP3.map((item, idx) => ({
    id: `${examId}_p3_${idx + 1}`,
    key: item.key,
    topic: item.topic,
    q: item.q,
    ans: item.ans,
    tol: item.tol,
    hint: item.hint,
    guide: item.guide,
    sol: item.sol
  }));
  const built = {
    id: examId,
    chapterId: ch.id,
    chapterCode: ch.code,
    examNum,
    name: `Đề số ${examNum}`,
    shortTitle: ch.shortTitle,
    topic: `${ch.fullTitle} – Đề số ${examNum}`,
    part1,
    part2,
    part3
  };
  EXAM_CACHE[examId] = built;
  return built;
}

// ===== Sửa đề của giáo viên (ghi đè theo mã câu "key"; câu lý thuyết dùng chung cho mọi đề có câu đó) =====
let OVR = {};
const OVR_FIELDS = ['q', 'opts', 'ans', 'tol', 'exp', 'hint', 'guide', 'sol', 'stmts'];
function ovItem(item) {
  const o = OVR[item.key];
  if (!o) return item;
  const c = Object.assign({}, item);
  OVR_FIELDS.forEach(f => { if (o[f] !== undefined) c[f] = JSON.parse(JSON.stringify(o[f])); });
  return c;
}
function setOverrides(o) {
  OVR = (o && typeof o === 'object') ? o : {};
  CHAPTERS.forEach(ch => ['part1Pool', 'part2Pool'].forEach(pk => ch[pk].forEach(it => {
    if (!it.__orig) Object.defineProperty(it, '__orig', { value: JSON.parse(JSON.stringify(it)), enumerable: false });
    Object.assign(it, JSON.parse(JSON.stringify(it.__orig)));
    const o2 = OVR[it.key];
    if (o2) OVR_FIELDS.forEach(f => { if (o2[f] !== undefined) it[f] = JSON.parse(JSON.stringify(o2[f])); });
  })));
  Object.keys(EXAM_CACHE).forEach(k => delete EXAM_CACHE[k]);
}
function rawItem(key) {
  for (const ch of CHAPTERS) for (const pk of ['part1Pool', 'part2Pool']) { const it = ch[pk].find(x => x.key === key); if (it) return { item: it.__orig || it, pool: true }; }
  return null;
}
