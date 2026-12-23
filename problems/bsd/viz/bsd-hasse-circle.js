/* a_p = 2 sqrt(p) cos(theta_p): one prime as an angle whose multiples give the counts over the fields with p^j
   elements, beside a_p / (2 sqrt p) for every good prime below 5,000. a_p embedded, two letters each: 20u + v - 200. */
Kit.register('bsd-hasse-circle', {
  tex: { ang: 'e^{ij\\theta_p}', con: 'e^{-ij\\theta_p}', cos: '\\cos(j\\theta_p)', th: '\\theta_p', A: 'A(p^j)', p: 'p', j: 'j', norm: '\\dfrac{a_p}{2\\sqrt p}', normS: 'a_p/2\\sqrt p', ap: 'a_p' },
  init: function (fig) {
    var AP = {
      n34: 'KAKAJSKAKAJOKAKAKAJKKAJSJKKAKAJGKAJKKAKAKGKAKAKKJCKCKAKAKGKOKAKAISKAJGKAISKAKAIOKAJCKAKOJSKAKAKAKAIKIOKALKKAKCKAIOKAJCKKKALOKAKAIOLCKAJCKAKK' +
        'LOKAKAJGKAKALOLSJSJOKAIKKALOKAKAKOMCICKAKAKAKAKAKAKAKKLCKAHSKAICKALGKAKCKAHOKAJKKALOLSKAKAHKKAKAIOKAMKMGJSKAKAKKLKKAKAHGKAKAKAKSICMKLOKAISJK' +
        'KAHKKAKAHGKAMGHCKAKAHCHKKAKAKAKAKAMGICHCKALGKAKAGSKAKANCLKMGKAISKAJOKAJKKANCKALGKAKAGOMSKAMKHSKAMOKAGOKAKAKKKAIOHKMONCKANKKAKSIKKAISKAKANKKA' +
        'JSMKKAKAKAJKKAGSKANOIKKAMKKAKAHOGGKAKAKAJOKAKAGKKAKAGOKOKAKAKAKAKAGKMGKAKAKAKAKAMCJSKAKGLGKANSKANCICKAKALKGGFSKAGKISKALOHCKAHGKAGCKAKAKKGKKA' +
        'KAKAKAGSKAKAGOFSKALONKKAFOKAIOOGKAHOKAKAFOMSKAKAKAJCKAFKKALOKAHKFSKAKAOKKAKAGOHOKAHCKKKAGGIKKAKAKAOOFKLCKAKAKAKANOOOFKKAHOICOOKAFOKALKKAKAFS' +
        'KAHSGKKAMKNOKAKAFCKAFCHCKAKAKALGLSKANKKAKAKAJGKAHSKAKALOFGESLCFOKAFCKAKAKAGCKAKAGOOOKAKAKAKGKAKKKAMKOGJGKAHCLOKAESOSKAKAMGOCKAKAESLSKAKANCKA' +
        'PGJSKAKAEOMSKAGGKAKAESKAKAKALCEKFKEKKAKAKAPKFGKANSKCKAKAPKOKKAKAKAPGKSEKHGKAEGLCKAKAKAFCKAPOKAKAHKKAKAKAKALKKAKGJKKAKAJGHGFONSNCKAKAOKKAKAKA' +
        'ECKANKIOKAHKKAOSKAKAPSKAEOKAFOOCKAKAGCKAKAKANOPSKAOSPKEOKAKAEGKAMKKAIOKANGFSKAQCKAPGKAKAKGKAGSPSLOKAKADSKAKAGKKAKAKAKAHKFCKAKALGKAGCKAPKKAPS' +
        'GGKAKAHGKAKAKAHOLOKAOGECKAJCESKAISKAQKKAQKKAEOKADKKAEGKADKQCKAOSKAOGJSKAHOKADSEOQKKAMSKAKALSKADKKAQOKAFGFCKAKAKADKNCKAKAKAFSKADSECKAKAKKKAGC' +
        'KAJGKAKAKAHKKAFKGGKAKAKAKAPKLGKADKDGFSKAQSKAQCQOKAJOKAKAGOHCKAKADCKAGGDGKAQGKA',
      c11: 'JSJTKBJSKBKEJSKAJTKAKHKDJMJOKIJOKFKMJNJRKEJKJOKPJNKCJEKSKKKJKIJCJNKKJKKCJNKEJIJOJFKHKRKEJSKAKMKTKSKPLEIKJMIRJSKOKKIMJSJCKELEKIKMJTKNKHISLILK' +
        'ITJAJDIOJPJTJFJSKCIKLALCJCJJMAJJLPJIKMJJINLALDJMLAIOKPJRJEJMKIJSKEKAIMLNLIMEMAKCISJEKSIPKHIHLJJNHTKKLRKOHSJEKRKCIPKPKDIEMKKEIRISKMLAJOIIMNKA' +
        'ICLCLTHILFJPKOKIJFLEJIHRKEISJIKMKKIKKIMCINLOIIMHINLTJMLSJKLTJKLCLMJEKFHFKCJHMEJAKIHCHJHSHJIKMILEMKKCIJLOJRJCJIITKCHTHSKONAJCKSMAIPHNJFIEKAJM' +
        'MILHLTLIIKMHNIKMGILTGMNAJFLJJIGKMOKALIMMGJJALCLMMJMSJFIEMPLRHTLMIEJFHEHAHIIMIKLOIIKCLNJKJOJALCNSLNJSKEMIMKJOHSMAHPJRHOJOKRHDLOIAKIMTHDKKMMKM' +
        'HEHRHINCLIJRJOKSIFNKNRHIIEJCMOIAIRNTLKISGOGIJAKEJHJDNDMFNAOELENKJCOJMIJKLPICFOLAGMNNHCFJIOJHHPJTMIKELCNSGKHEHMONLFKEKHLSLJHDNAJHMTKKNHIDHMHD' +
        'IMKDJCIEHKMOGFNCISIJFSMCKDHKKDJJMIKONMMRKALOJAFCKNLAHCKOIKKSLCLTLSLSMALTNMJNJELDKFHTHFJDOHHEGKLKGMHCMKMJMIHSJAMCHSMMMEIPJOGSKEKCFSGRIAHDLSMO' +
        'IPOIGIHKFOKDFTNKHHGALHNCOFLTKNMCIALRKNJALJLFOAFKLCKIIOKSMFLMJSJMJOJKLDERNKHMNOMSHAJRPAGHOSKEKAGEFAHRMEJDHPFMERKEKPOMKSKJGOMAHDICFELSFPKRPAKM' +
        'ISKSIFLELAMCMNINKAIMLMFEIOMSIONDKELMGILOLKGCGEGSOMLDPCLAHFLDPOHAFMINMAIKLOFSNOJROEKTHSGHNOMOMSKHGKISKMHDKAMOHAPHFEENFIFKPCHOIIMOKPLCLILFDRPD' +
        'IJHAOMOOLANCMIIPKELAIEHSOFOIFCGRLNKKHFGMOMNEJENKEHHHHTLTHAGSENJSMPIKEDJOOEMCPIIKNMMJMCODPCNSGOOCEOLJFSMTKIKFIEJIJKPMEIIEJMHIOJQCKSLAFTGAGHNN' +
        'NEPOLFKRIELCFELKQJHMLKETKIPKIEPFNRGEDIGMFMNMONKFDOPPLKLMOOHSGEHMOSHIPAJTLIMEMA',
      c37: 'JSJRJSJTJPJSKAKAKCKGJQJTJLKCJLKBKIJMKIKJJTKEJFKEKEKDKSJIJEJCKBJIJOKEJPKQLDJCJIKJKSKFJQIOKDKCJHJDJEKHKGJOKOJSKAKTJOIJKMKMKEJSJDKALCLCJSIPJKKG' +
        'KIJFKIJBKPLAKEJPKSLAKHIQIKKJLIKBLQKSLKISJSKOIQIMKMKQIJIHISLAKIJCIKIQKHKAIIJPKBISIIKPKRJTIMJTKOJMIQJFIMLHJJKSJAJIMALTKQKHJLLBLFHKIFLGJLJPMMKC' +
        'MHHNJELCJQMELGHMJAIQMKJGMILFMMLGHCKSLRJKKMNBJGJMLIKJJCHSHNLQMGGSJQKDHBJQJEGSKHIKKMLKIELQJMIFLNISMKIPKSIEISMRIHJJMEJIHTLKHMJBHSJHKIIQNEIEMILP' +
        'ICLKMQLQJQLPJSNGNCJSNDIPJTIGIJIQHGHHHDLCMHIDJTKNIBJRISKGGOIKJMKQJTJGKOHSKOKMLLHQLIHONMJQHGIHKRHQMNIOKIHIMOGSNMNFJRIAJPMENILIKKLCGSLQJQJEKDLO' +
        'JLGCKMOBKCJDLGLCGKNGHAHCJRKJHNKTHRHGNCGPLGNRLTKMHEJGGKMCNPICGJMBGJJLJILQHFKIHRHSGMNDLGHAHRKANILIHSJOLJIILSKAMMHIGJJLIALEIBKLHSMAHKOKNBJJLQMH' +
        'MAILGIKOGKFKLEHMMHHOFCJFKGFKMTLOKGOCLKOCJGJMNGJCLRJQLTHKKKHNFQHQIANCNQLBPDIKHOOKOLIOHSJOLBKCNIMRIPIOIBJKNIPCMKKLKCNSMMKLITITMGLIGMKOGINBJOEQ' +
        'NEHSLELRHGFHKELNHQMCMDJOMEFLMPIBGAGHGJNKHBKQNFGQHKHALILCIQJKIAJBJLMFIIMIIFICKFHCJQLIOANEGCOIFJIBKNJHNAJAMAHSMQOMNKJMHTLBKEEOGPLALEIBLLNMIDKA' +
        'IQGDKQESGOETJCNMMPFEIIMELFNGJOONLEFONONMFHKSPBKSOMICIKOKIMPMNHOEIELLLIKMKMEMFQMGKRIILIGLMEIQJMINJFKQKLGGGJJLHRNLKLEJJMKBESKEKROIOEHHKEKLFIGG' +
        'ORILGHMIHCMLHSFIJRMCJGMENKMBLOPRLSOEKOGQLKLPGOJQHKKEKKNRHFKCOIGSFNIILRGLJDIHOIGCMIFQDSIFLFMQIQHKNEFNEPMDIPKEMHMHOQHDPIKMGRIGQCORKLOEHQHEMMMK' +
        'ILOHLSNAQANAHSHHMFPOOIIBGCFTEMHMFPIRMPMNFOLKLLEEHAMGISMLMRLRHKMJGSHAERMOOCLCGQ',
      c389: 'JSJSJRJPJQJRJOKFJQJOKEJMJRKMJSJOKDJMJPJKJNJHJIJMJLJQJOKAKCKJKLKCJSKQKKJKJOJAKIKPJBKPJQJCKIJSKHJPKMJMJOKFIKLCKIIQKDJMKRJIJLJKLGJNKTISKEJCKJJK' +
        'KOJAKCISKEJNKBLEISJTIFJEKLLJKQLPIQJLJGINLILQLAINIEJLLKKILSJAKIKGJKJFKMJKIQMEKAIAKHJIJOLEIKKHHMKKLKINJDKCLCITJDLOJBJBIOHRLCKPICIQITKFINLMJCKK' +
        'KQLOLMHIJSKEJGLTKBKNIRJGHKJAJEIQMHIKKJJOLIJLKIKFIQIPHHISNCLQLQHGKMMALEKANEMOJGJCGTIEITHIKQIJISHMNGIEKGMDJRHMKDIKMKKBNALGJTLAJOLIJGHILIJQLFLG' +
        'ICHQJCNJKGKCJIJSJEJTKRJAKGNNLAJPIOJPLOJKMELLIJGOHIGIJRKBIEGILMGMJPKKIEIGMHJOHQKGIGGFIIHMJQIFIOHAHSHCNCKTISLGNCLPNDMOIEIALEHEISLAKHIEJQLMINMC' +
        'MQKHMANKIHMFKKGLJJJOKOHAIKLKNOLLKBKNKSMPOEJFMALHFPICGIGAODJCNIMMKSMQHJMNKGOIHHFTLCJANPICLJNOMKNELHGJHFKCFTJDHIJMLPIEKONCHJLQNKGSKRLQJTOILNGQ' +
        'KEISKOKJMDINGLJPNSLKIMHMMRGPHNGOJCFEKBNMNPMRFKKELOKPLGIIIGJPNRHMLPIHKRFSIAMCMMIBICIKMJILMKHKMAGOGEFELCOJMBGTMPFJERNGMQNQLIOHMIJCLCIMIKMNGIGQ' +
        'GOKCNKFLHLKAKQJCJHLFISHQFRFSKKISMOOIFFNEFGMSIKMRLPORHSLEOCICISGRNLNPFIPGNBFSJBJEIAOIGLGSMKPALSOTMMLOKOGSFHLBMELQGFNKKDJIKNJOKCLKOCFKNGNAPAII' +
        'HBFMIGHQNGMGGHHKHPOSNDGIKSINKHGCIALCIIFBLEKCKOGPPKMHFIGJKDOOGTMAHLMINHNPKFMLHMLKHMKMHQNOPIIGORLPIFLHOIKQNQMILMGQIGLQHMPTHFIPPMJGFQGQLTHFHGNM' +
        'ILOOJIGMPQKJKSGNLMMBFQJRNLHKKFPPFTIMHMGEGQKEIKORLMMOLGNBOQNGHQKHLOECLKFOEOLFIEIKILODIQLMGQJFFTNPGKPLGQICNGIMFIEHHLFCLEITGAMIIDFSOCKOEBLHMDHT' +
        'IRKJDJOKDMJIJRGAILFKNBHQFNLJHRJAFSEMEQKKLPLOHBJKIOGSHCIKGQKJKJFFJJLEFALKKMJSNA',
      c5077: 'JSJRJQJQJOJQJQJNJOJOJSKAKAJMJLJLJJJSJIJMJGKJJSKLKGKEKAKMKHJPKHJNJRKEKGKJKEJQJMJLKJKTJEJHJAJHJILBIOJKKPJFILKIJCKCJGKSJHLEJEKJJDIIJGISJQKIKMIF' +
        'IGJFLMKAKPINJRKKJCIJJAKKIKKMKKIIKOITJOKQJJIOIQMAKIHTMCKSKGKKKJKRIHKCIJISIOKFKQJKLOKKJQJRMHJCJIJRLEKOKKKQHMHPKCLEJMJKIHJCMEKQJQIHICHKKDJTLTHG' +
        'KQIQIJLEIAKPKPISHTLBIIIHISKBIMIQIPIMLRKOJDMIIRJSKKKRJHMJIRHOLFJIJQKIJPLLHRIKKIHNMPKRMGMSLQMJKSMFMDLEKRIGNEILKMIIISJBIMHPKSJGMGMLKQJCNCKDKTHS' +
        'ISIKLEHJINIOJMMGNFHPHMLAKLGQJIKKJCMFHTIQLQKPHEMFIQINJFJMMPLEIRIJHMICHJJNISISLLJDJGIKKHHKLBMRHOLDHCLAIRNDMTNCLIGINQKLMGLMMKLINLHGHSKSMHJAGQHP' +
        'OCGIHINSGTJLGOKAKEHHHPHIMBJLIAISHQKGIMGDMOKQJAMBIJLKHSKEILJTJRKJJLJIGDJAGONRHGFKHTNAKJNQKJKCLAGTJAOGIGKSNINHKTKIIDMCJJIGNOLFIJIALEMGGRHOKPLE' +
        'MQKPKBLPNGLKHMMGOKMIHSJIJSJQMGGQHNFOJNKINSLSLKKCKOKKLQHKLGLHKCLGIPHGJCGFINKOIKMNFKMOHQMIJOMKJSOEGKGGLIKSOELQIKNSOCGCHKKINBHMITHMHRIALTHAKCLO' +
        'OOIOGQJIHPLNIEJTFPKGLDFFIGMELOMCJTHKIGJNNOPDFEKJJDHMHSMEIGKEHAKILKIFHKLCJNKALQIKJNLFHMEIKELKKIMBIKLMLEEMISIKGOLOKAFMKKFBLFJOPKKIESKMKFFNOAJP' +
        'NMIPICGOMGIOGILSNAONIKLRKJPBMAJOIQEKHDJAIEKAMEIIPFENOHKIOMOSGOKEGFNJJDKNGJJQFNKOONLGJIIDLFGIPHPCFMGSLTKAFKEBJAJRKCIHMCKGHBGQKLIINSOJPGIKLCNK' +
        'PEGHKSIDPEHJNAGJMFKAFGFANFFCFEIJGCJOEONAGCNLNAKGJIFKKAGNLAMOHLIBKFNGIANFKGMAFMKMLKEIMJMDNPHRNQMGJQNOOFLKISJTNSIBJSLGEMOROELPMIGMHMFFGHLBGAPK' +
        'KMFENSJSJODNIGNMJJESIAJAIEEOMPMANAGCOPGAHMIOKCKKEIPAOQKELGPILTJSPJNQKTEGIPLFLL'
    };
    var BAD = { n34: [2, 17], c11: [11], c37: [37], c389: [389], c5077: [] }, TAU = 2 * Math.PI, fmt = Kit.fmt;
    var PR = Kit.math.primes(5000).filter(function (p) { return p <= 5000; }), pos = {}, memo = {}, curve;
    PR.forEach(function (p, i) { pos[p] = i; });
    function table(c) {
      if (memo[c]) return memo[c];
      var s = AP[c], ps = [], as = [], ts = [], bins = new Float64Array(28);
      for (var i = 0; i < PR.length; i++) {
        if (BAD[c].indexOf(PR[i]) >= 0) continue;
        var a = 20 * (s.charCodeAt(2 * i) - 65) + s.charCodeAt(2 * i + 1) - 265, t = a / (2 * Math.sqrt(PR[i]));
        ps.push(PR[i]); as.push(a); ts.push(t); bins[Math.min(27, Math.floor((t + 1) * 14))]++;
      }
      return (memo[c] = { p: ps, a: as, t: ts, bins: bins, top: Math.max.apply(null, bins) });
    }
    function good(p) { while (BAD[curve ? curve.value : 'n34'].indexOf(p) >= 0) p = PR[pos[p] + 1]; return p; }
    var prime = fig.slider({ label: 'Prime p', values: PR, value: 5, format: function (v) { return fmt(good(v)); } });
    var power = fig.slider({ label: 'Power j', min: 1, max: 12, step: 1, value: 1 });
    curve = fig.select({ label: 'Curve', options: [['n34', 'y² = x³ − 34²x'], ['c11', 'conductor 11'], ['c37', 'conductor 37'], ['c389', 'conductor 389'], ['c5077', 'conductor 5077']], value: 'n34',
      onInput: function () { prime.set(good(prime.value)); } });
    table('n34');                              // built here to keep the first frame short
    var J = fig.follow(1, { tau: 0.16 }), TH = fig.follow(Math.acos(-1 / Math.sqrt(5)), { tau: 0.12 });
    function split(w) { return w < 560 ? 0.47 * w : Math.min(0.42 * w, 460); }
    var S = fig.plane({ x: [2, 5000], y: [-1.1, 1.1], xLog: true, pad: { t: 26, r: 0, b: 28, l: 36 }, box: function (w, h) { return [split(w), w < 560 ? 44 : 0, w - (w < 560 ? 34 : 90), h]; } });   // a phone keeps a band above for the readout
    function near(x, y) {
      var d = table(curve.value), k = Kit.lowerBound(d.p, x), b = -1, bd = Infinity;
      for (var i = Math.max(0, k - 25); i < Math.min(d.p.length, k + 25); i++) { var e = Math.hypot(S.X(d.p[i]) - S.X(x), S.Y(d.t[i]) - S.Y(y)); if (e < bd) { bd = e; b = i; } }
      return b;
    }
    fig.probe({ plane: S, crosshair: false, color: 'blue', snap: function (x, y) { var d = table(curve.value), i = near(x, y); return [d.p[i], d.t[i]]; },
      rows: function (x) { var d = table(curve.value), i = Kit.lowerBound(d.p, x); return [[{ tex: 'p' }, fmt(d.p[i])], [{ tex: 'ap' }, fmt(d.a[i]), 'blue'], [{ tex: 'th' }, fmt(Math.acos(d.t[i]) * 180 / Math.PI, 1) + '°', 'blue']]; },
      pick: function (x, y) { prime.set(table(curve.value).p[near(x, y)]); } });
    /* A(p^j) by its recurrence, in whole numbers. */
    function trace(a, p, j) {
      var u = BigInt(2), v = BigInt(a), A = v, P = BigInt(p);
      for (var i = 1; i < j; i++) { var w = A * v - P * u; u = v; v = w; }
      var n = Number(v); return Math.abs(n) < 1e9 ? fmt(n) : fmt.sci(n);
    }

    return function draw() {
      var d = table(curve.value), p = good(prime.value), k = Kit.lowerBound(d.p, p), small = fig.w < 560, ctx = fig.ctx, i;
      var j = J.to(power.value).value, th = TH.to(Math.acos(d.t[k])).value, w = split(fig.w);
      /* The circle, and under it the projection traced downward as j grows. */
      var top = small ? 20 : 34, R = Math.min((fig.h - top) * 0.29, w / 2 - (small ? 26 : 52)), cx = w / 2, cy = top + R, y0 = cy + R + (small ? 10 : 20), y1 = fig.h - (small ? 12 : 22), dy = (y1 - y0) / 12;
      var c = Math.cos(j * th), sn = Math.sin(j * th), px = cx + R * c;
      fig.line(cx - R, y0, cx - R, y1, { color: 'violet', width: 1, alpha: 0.55 }); fig.line(cx + R, y0, cx + R, y1, { color: 'violet', width: 1, alpha: 0.55 });
      fig.line(cx, cy - R, cx, y1, { color: 'grid', width: 1 }); fig.line(cx - R - 12, cy, cx + R + 12, cy, { color: 'muted', width: 1 });
      fig.circle(cx, cy, R, { fill: false, ring: 'muted', ringWidth: 2 });
      fig.circle(cx - R, cy, 3.5, { fill: 'violet' }); fig.circle(cx + R, cy, 3.5, { fill: 'violet' });
      var full = Math.round(j), turn = j * th;  // the angle as j equal turns, spiraling outward
      ctx.setLineDash([]); ctx.lineWidth = 2.4; ctx.strokeStyle = fig.color('blue', 0.75); ctx.beginPath();
      for (i = 0; i <= 120; i++) { var q = turn * i / 120, rr = R * (0.2 + 0.03 * q / TAU * 2); ctx.lineTo(cx + rr * Math.cos(q), cy - rr * Math.sin(q)); }
      ctx.stroke();
      for (i = 0; i < full; i++) {              // the earlier powers stay as small marks
        fig.circle(cx + R * Math.cos(i * th), cy - R * Math.sin(i * th), small ? 2.2 : 3, { fill: 'blue', alpha: 0.4 });
      }
      fig.line(cx, cy, px, cy - R * sn, { color: 'blue', width: 2.4 }); fig.line(cx, cy, px, cy + R * sn, { color: 'blue', width: 1.6, alpha: 0.45 });
      var yj = y0 + (j - 0) * dy;
      fig.line(px, cy - R * Math.abs(sn), px, yj, { color: 'blue', width: 1.4, dash: [3, 4], alpha: 0.8 });
      ctx.beginPath(); ctx.lineWidth = 1.2; ctx.strokeStyle = fig.color('blue', 0.28);
      for (i = 0; i <= 240; i++) ctx.lineTo(cx + R * Math.cos(i / 20 * th), y0 + i / 20 * dy);
      ctx.stroke(); ctx.beginPath(); ctx.lineWidth = 2.6; ctx.strokeStyle = fig.c.blue;
      for (i = 0; i <= 240; i++) ctx.lineTo(cx + R * Math.cos(i / 240 * j * th), y0 + i / 240 * j * dy);
      ctx.stroke();
      for (i = 0; i <= 12; i++) fig.circle(cx + R * Math.cos(i * th), y0 + i * dy, i <= full ? 3 : 2, { fill: 'blue', alpha: i <= full ? 1 : 0.35 });
      if (!small) for (i = 0; i <= 12; i += 4) fig.text(String(i), cx - R - 10, y0 + i * dy, { color: 'muted', size: 11, align: 'right', baseline: 'middle' });
      fig.label('j', cx - R - (small ? 9 : 28), (y0 + y1) / 2, { anchor: 'c', color: 'muted', size: 14 });
      fig.circle(px, cy - R * sn, 14, { fill: 'blue', alpha: 0.17 });
      fig.circle(px, cy - R * sn, 7, { fill: 'blue', ring: 'stage', ringWidth: 2 }); fig.circle(px, cy + R * sn, 7, { fill: 'stage', ring: 'blue', ringWidth: 2.4 });
      fig.circle(px, cy, 5, { fill: 'blue', ring: 'stage', ringWidth: 2 }); fig.circle(px, yj, 6, { fill: 'blue', ring: 'stage', ringWidth: 2 });
      if (!small) {
        var o = R + 13, side = c >= 0 ? 'w' : 'e';
        fig.label('ang', cx + o * c, cy - o * sn, { anchor: side, color: 'blue', size: 15 });
        if (Math.abs(sn) > 0.2) fig.label('con', cx + o * c, cy + o * sn, { anchor: side, color: 'blue', size: 15 });
      }

      /* Every good prime, on a logarithmic axis. */
      var b = S.box;
      S.fillBetween(1, -1, 2, 5000, { color: 'violet', alpha: 0.06 });
      S.grid({ yStep: 0.5 });
      S.axes({ edge: true, yTicks: small ? [[-1, '−1'], [0, '0'], [1, '1']] : [[-1, '−1'], [-0.5, '−0.5'], [0, '0'], [0.5, '0.5'], [1, '1']] });
      fig.label('p', b.r, b.b + 15, { anchor: 'e', color: 'muted', size: 13 });
      S.hline(1, { color: 'violet', width: 2.4 }); S.hline(-1, { color: 'violet', width: 2.4 });
      ctx.fillStyle = fig.color('blue', 0.62); ctx.beginPath(); var dr = small ? 1.4 : 2.2;
      for (i = 0; i < d.p.length; i++) { var X = S.X(d.p[i]), Y = S.Y(d.t[i]); if (i % 48 === 47) { ctx.fill(); ctx.beginPath(); } ctx.moveTo(X + dr, Y); ctx.arc(X, Y, dr, 0, TAU); }
      ctx.fill();
      var hx = b.r + 6, hw = fig.w - hx - (small ? 4 : 24), bh = (S.Y(-1) - S.Y(1)) / 28;
      ctx.fillStyle = fig.color('blue', 0.5); ctx.beginPath();
      for (i = 0; i < 28; i++) if (d.bins[i]) ctx.rect(hx, S.Y(-1) - (i + 1) * bh + 0.75, hw * d.bins[i] / d.top, bh - 1.5);
      ctx.fill(); fig.line(hx, S.Y(1), hx, S.Y(-1), { color: 'muted', width: 1 });
      var qx = S.X(p), qy = S.Y(d.t[k]);
      fig.line(qx, S.Y(0), qx, qy, { color: 'blue', width: 1.6, alpha: 0.7 }); fig.circle(qx, qy, 12, { fill: 'blue', alpha: 0.2 }); fig.circle(qx, qy, 6, { fill: 'blue', ring: 'fg', ringWidth: 2 });
      fig.label(small ? 'normS' : 'norm', b.l + 8, small ? b.t - 12 : S.Y(1) + 8, { anchor: small ? 'w' : 'nw', color: 'blue', size: small ? 12 : 14 });
      fig.panel([[{ tex: 'th' }, fmt(Math.acos(d.t[k]) * 180 / Math.PI, 2) + '°', 'blue'], [{ tex: 'A' }, trace(d.a[k], p, power.value), 'blue']], { plane: small ? { box: { l: 0, t: 2, r: b.r, b: 60, w: b.r - (0), h: 58 } } : S, at: small ? 'ne' : 'sw', margin: small ? 0 : 26, id: 'one' });
    };
  }
});
