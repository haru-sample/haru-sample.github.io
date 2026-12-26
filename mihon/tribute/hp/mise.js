/* 美容室トリビュート様 ご提案用の見本:写真を送る→ホームページに出る、の流れを見せるための小さな入れ物。
   このブラウザの中だけに残る。外へは何も送らない。 */
const M=(()=>{
const KEY='tribute-mihon-3',TEL='059-333-1818';
const d8=(n)=>{const d=new Date();d.setDate(d.getDate()+n);while(n&&[1,2].includes(d.getDay()))d.setDate(d.getDate()-1);return `${d.getMonth()+1}月${d.getDate()}日`};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* 月ごとのお題と、見本のひとこと(本当のお客さんの言葉ではない) */
const ODAI=['お正月、何を食べた?','寒い日の楽しみは?','春になったら、したいことは?','おすすめのお花見の場所は?','連休に行ってよかった所は?','雨の日の、髪の悩みは?','夏に食べたくなる物は?','暑い日の、すずみ方は?','秋になったら、したいことは?','最近、うれしかったことは?','今年中に、やっておきたいことは?','今年、がんばったことは?'];
const REI=[[['おせちより、お雑煮派です。','みかん'],['孫とおもちを焼きました。','まめ']],[['こたつで編み物。','けいと'],['熱いほうじ茶。','ゆのみ']],[['庭の草花を植えかえたいです。','すみれ'],['自転車で遠くまで行きたい。','ペダル']],[['川ぞいの道。朝がおすすめです。','さくらもち'],['近所の公園で十分です。','ベンチ']],[['家でごろごろが一番でした。','ねこ'],['朝の海。人が少なくてよかったです。','かもめ']],[['前髪がくるんとなります。','あまがえる'],['傘の中でも広がります。','てるてる']],[['冷たいそうめん。','ふうりん'],['かき氷は、いちご。','いちご']],[['夕方の水まき。','ホース'],['早起きして、昼はお昼寝。','あさがお']],[['読みかけの本を読みたい。','しおり'],['栗ごはんを炊きます。','くり']],[['ひ孫が歩きました。','ばあば'],['金木犀のにおい。','もくせい']],[['押し入れの片づけ。','ほうき'],['年賀状を早めに。','えんぴつ']],[['毎朝の散歩を続けました。','くつ'],['家計ぼが1年続きました。','そろばん']]];
const m=new Date().getMonth();
const seed=()=>({v:1,no:10,odai:ODAI[m],
 posts:[{id:'p1',img:'kami1',w:'髪質改善のあと。毛先までとかしやすく。',d:d8(-1),k:'髪質改善'},{id:'p2',img:'kami2',w:'あごの長さのボブ。後ろに丸みをつけています。',d:d8(-3),k:'カット'},{id:'p3',img:'kami5',w:'お祝いの日の、まとめ髪。',d:d8(-6),k:'まとめ髪'},{id:'p4',img:'kami3',w:'肩までのゆるいウェーブ。',d:d8(-9),k:'パーマ'}],
 box:null,words:REI[m].map((r,i)=>({id:'w'+i,t:r[0],n:r[1],ok:true})).concat([{id:'w9',t:'待っている間のお茶が、おいしかったです。',n:'たんぽぽ',ok:null}])});
let S;const read=()=>{let x=null;try{x=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!x||x.v!==1||x.odai!==ODAI[m]){x=seed();save(x)}return S=x};
const save=x=>{S=x;try{localStorage.setItem(KEY,JSON.stringify(x));return true}catch(e){return false}};
const ls=[];const change=f=>{read();f(S);const ok=save(S);ls.forEach(g=>g());return ok};
addEventListener('storage',()=>{read();ls.forEach(g=>g())});addEventListener('pageshow',e=>{if(e.persisted){read();ls.forEach(g=>g())}});
const img=(p,r='')=>/^kami\d+$/.test(p)?`${r}gazou/${p}.webp`:/^data:image\//.test(p)?p:'';
const small=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image;i.onload=()=>{const k=Math.min(1,900/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.74))};i.onerror=()=>{URL.revokeObjectURL(u);no()};i.src=u});
/* 学校の名前・電話番号・住所のような物が入っていたら知らせる */
const dame=t=>{const x=t.normalize('NFKC');return /[0-9][0-9\- ]{6,}/.test(x)?'電話番号のような数字が入っています。消してから送ってください。':/(高校|高等学校|中学|小学校|学園|幼稚園|保育園)/.test(x)?'学校や園の名前は、のせられません。消してから送ってください。':/(https?:|www\.|@|\.com|\.jp)/i.test(x)?'ホームページやメールの住所は、のせられません。':''};
/* ギャラリーに前からある12枚(見本の絵と言葉。お客さんの写真ではない) */
const MAE=[['kami7','はっきりした赤。根もとから毛先まで同じ色に。','カラー'],['kami10','髪質改善のあと。背中までまっすぐに。','髪質改善'],['kami13','えりあしをすっきり。耳も出しています。','カット'],['kami16','成人式の髪。花のかざりを横に。','まとめ髪'],['kami9','深い青緑。内側だけ明るい赤茶です。','カラー'],['kami14','はじめてのカットの、小さなお客さん。','カット'],['kami12','髪質改善と、あごまでのカット。','髪質改善'],['kami18','かんざし1本で、低めのまとめ髪。','まとめ髪'],['kami8','明るい栗色。毛先だけ、ゆるく巻いています。','カラー'],['kami15','肩にあたる所で、外にはねる形に。','カット'],['kami17','三つ編みを後ろで合わせた、半分だけのまとめ髪。','まとめ髪'],['kami11','広がりをおさえて、毛先は外へ。','髪質改善']].map((x,i)=>({id:'m'+i,img:x[0],w:x[1],k:x[2],d:d8(-12-i*4)}));
const SHU=['カット','カラー','髪質改善','パーマ','まとめ髪'];
/* ひとことの中の言葉から、種類の見当をつける(本番は、こちらが写真を見て付ける) */
const shu=w=>/髪質|トリートメント|つや|ツヤ/.test(w)?'髪質改善':/まとめ|アップ|セット|着物|成人式|編み/.test(w)?'まとめ髪':/カラー|染め|[赤青茶金紫]色|ブリーチ/.test(w)?'カラー':/パーマ|ウェーブ/.test(w)?'パーマ':/カット|切り|切っ|短く|ボブ|ショート|えりあし|前髪|刈り/.test(w)?'カット':'';
read();return{SHU,shu,zenbu:()=>[...S.posts,...MAE],get s(){return S},read,change,on:f=>ls.push(f),reset:()=>{save(seed());ls.forEach(g=>g())},esc,img,small,dame,TEL,today:()=>d8(0)};
})();
