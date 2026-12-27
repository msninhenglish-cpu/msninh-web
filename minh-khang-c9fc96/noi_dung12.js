/* Noi dung ban 12: viec nho, cam xuc, cac buoc tu lap, van dong, dong dao, truyen song ngu, mua Tet.
   KHONG doi thu tu cac dong da co (app nho theo so thu tu), them moi thi noi vao cuoi. Them xong chay lai ds_cau_viet.js va tao giong. */
const tachB=s=>s.trim().split('\n').map(l=>l.split('|'));
/* viec nho ngoai man hinh: hinh|loi co doc */
const VIECNHO={lon:tachB(`
🔴|Con đi tìm ba đồ vật màu đỏ trong nhà nhé
👟|Con xếp giày dép của cả nhà cho ngay ngắn nhé
🧸|Con cất đồ chơi vào đúng chỗ nhé
🌱|Con cùng ba mẹ tưới cây nhé
🥢|Con giúp mẹ so đũa cho cả nhà nhé
🧦|Con tìm và ghép các đôi tất giống nhau nhé
👵|Con kể cho ông bà nghe truyện hôm nay nhé
🔵|Con đi tìm bốn đồ vật màu xanh trong nhà nhé
🛏️|Con gấp chăn gối cùng ba mẹ nhé
🧼|Con rửa tay thật sạch bằng xà phòng nhé
🍽️|Con giúp mẹ lau bàn ăn nhé
🔢|Con đếm xem nhà mình có mấy cái ghế nhé
⚪|Con tìm năm đồ vật hình tròn nhé
📚|Con chọn một quyển sách rồi cùng ba mẹ đọc nhé
👕|Con tự mặc áo và cài khuy nhé
🐾|Con đi từ phòng này sang phòng kia như chú mèo thật khẽ nhé
🎨|Con vẽ một bức tranh trên giấy tặng ba mẹ nhé
🍎|Con rửa hoa quả cùng mẹ nhé
🟨|Con tìm ba đồ vật hình vuông nhé
🤗|Con ôm từng người trong nhà một cái thật chặt nhé
🍃|Con nhặt năm chiếc lá có hình khác nhau nhé
🧹|Con quét nhà cùng ba mẹ nhé
📏|Con tìm một vật dài hơn cánh tay của con nhé
🧺|Con bỏ quần áo bẩn vào giỏ nhé
🧱|Con xếp một toà tháp cao mười tầng nhé
🎵|Con hát cho cả nhà nghe một bài nhé
🧃|Con tự rót nước vào cốc nhé, ba mẹ đứng cạnh nha
👶|Con dạy em một từ mới hôm nay con học nhé
🦷|Con tự đánh răng thật kỹ tối nay nhé
🙏|Con nói lời cảm ơn với một người hôm nay nhé`),nho:tachB(`
👃|Con chỉ vào mũi của mẹ nhé
🤗|Con ôm ba một cái thật chặt nhé
🧸|Con cho gấu bông vào giỏ nhé
👋|Con vẫy tay chào ông bà nhé
⚽|Con lăn quả bóng cho ba nhé
👟|Con lấy đôi dép của con nhé
📖|Con cùng mẹ lật sách xem tranh nhé
👏|Con vỗ tay cùng cả nhà nhé
🧼|Con cùng mẹ rửa tay nhé
🥄|Con tự cầm thìa xúc ăn nhé
🌸|Con cùng mẹ ngắm một bông hoa nhé
🧦|Con tự tháo tất ra nhé
🧱|Con xếp ba khối chồng lên nhau nhé
😘|Con thơm má mẹ một cái nhé
🚶|Con nắm tay ba đi dạo một vòng nhé
🔴|Con tìm một đồ vật màu đỏ cùng mẹ nhé
👂|Con chỉ vào tai của ba nhé
🪣|Con bỏ đồ chơi vào xô nhé
🌙|Con cùng mẹ ra cửa sổ tìm ông trăng nhé
🥤|Con uống một ngụm nước nhé`)};
/* cam xuc: khoa -> mat, va mat gay nham thi khong dua vao dap an sai */
const MATCX={vui:'😀',buon:'😢',gian:'😡',so:'😱',ngu:'😴',la:'😲'},KHACCX={vui:['buon','gian','so'],buon:['vui','ngu','la'],gian:['vui','ngu','so'],so:['vui','ngu','gian'],ngu:['vui','gian','la'],la:['buon','ngu','gian']};
/* hinh|chuyen xay ra va cau hoi|khoa|cau tra loi */
const CAMXUC=tachB(`
🐰 🎁|Bạn Thỏ được tặng quà. Bạn Thỏ thấy thế nào?|vui|Bạn Thỏ rất vui!
🐻 🎈 💥|Quả bóng của bạn Gấu bị nổ mất rồi. Bạn Gấu thấy thế nào?|buon|Bạn Gấu buồn. Mình ôm bạn một cái nhé!
🐱 🧱 🐶|Bạn Cún làm đổ tháp của bạn Mèo. Bạn Mèo thấy thế nào?|gian|Bạn Mèo giận. Khi giận, mình hít thở thật sâu nhé!
🐭 ⛈️|Trời có sấm to đùng đùng. Bạn Chuột thấy thế nào?|so|Bạn Chuột sợ. Khi sợ, con gọi ba mẹ nhé!
🐼 🌙|Khuya rồi, bạn Gấu Trúc ngáp dài. Bạn Gấu Trúc thấy thế nào?|ngu|Bạn Gấu Trúc buồn ngủ. Mình đi ngủ thôi!
🐸 🎩 🐰|Chiếc mũ bỗng nhảy ra một chú thỏ. Bạn Ếch thấy thế nào?|la|Bạn Ếch ngạc nhiên quá!
👧 👵 🏡|Bé được về quê thăm bà. Bé thấy thế nào?|vui|Bé vui lắm!
🐶 🦴 ❌|Bạn Cún bị mất khúc xương. Bạn Cún thấy thế nào?|buon|Bạn Cún buồn. Mình tìm giúp bạn nhé!
🦊 🍰 🐷|Bạn Lợn ăn mất phần bánh của bạn Cáo. Bạn Cáo thấy thế nào?|gian|Bạn Cáo giận. Mình nói với bạn: Tớ không thích thế!
🐥 🌑|Gà con đi lạc trong đêm tối. Gà con thấy thế nào?|so|Gà con sợ. Khi bị lạc, con đứng yên và gọi người lớn nhé!
👦 🎂|Hôm nay là sinh nhật của bạn nhỏ. Bạn ấy thấy thế nào?|vui|Bạn ấy vui lắm!
🐨 🤒 🏠|Bạn Gấu nhỏ bị ốm, không được đi chơi. Bạn ấy thấy thế nào?|buon|Bạn ấy buồn. Mình hỏi thăm bạn nhé!
🐵 🍌 🥚|Bạn Khỉ bóc quả chuối, bên trong lại có quả trứng! Bạn Khỉ thấy thế nào?|la|Bạn Khỉ ngạc nhiên quá!
🐮 ☀️ 🥱|Bạn Bò chơi cả ngày, bây giờ mắt díp lại. Bạn Bò thấy thế nào?|ngu|Bạn Bò buồn ngủ rồi!
🐯 🚲 🐭|Bạn Hổ giành xe của bạn Chuột. Bạn Chuột thấy thế nào?|gian|Bạn Chuột giận. Mình chờ đến lượt nhé!
🐰 👻|Bạn Thỏ thấy một cái bóng to ở góc phòng. Bạn Thỏ thấy thế nào?|so|Bạn Thỏ sợ. Bật đèn lên, hoá ra chỉ là cái áo!
🐧 🤝 🐧|Bạn Cánh Cụt có thêm một người bạn mới. Bạn ấy thấy thế nào?|vui|Bạn ấy rất vui!
👧 👋 👩|Mẹ đi làm, bé chào tạm biệt mẹ. Bé hơi rơm rớm nước mắt. Bé thấy thế nào?|buon|Bé buồn. Chiều mẹ lại về với bé mà!`);
/* tu lap: ten|cau hoi|hinh=buoc ... theo dung thu tu */
const TULAP=tachB(`
các bước rửa tay|Mình rửa tay nhé. Con chạm theo thứ tự nào!|💧=Làm ướt tay|🧼=Xoa xà phòng|🚿=Rửa cho sạch|🧻=Lau khô tay
các bước đánh răng|Mình đánh răng nhé. Con chạm theo thứ tự nào!|🪥=Lấy bàn chải và kem|🦷=Chải răng thật kỹ|💦=Súc miệng|😁=Răng trắng sạch rồi
chuẩn bị đi ngủ|Mình chuẩn bị đi ngủ nhé. Con chạm theo thứ tự nào!|🧸=Cất đồ chơi|🛁=Tắm cho sạch|📖=Nghe đọc truyện|😴=Nhắm mắt ngủ ngon
trồng một cái cây|Mình trồng cây nhé. Con chạm theo thứ tự nào!|🕳️=Đào một cái hố|🌱=Đặt cây con xuống|💧=Tưới nước|🌳=Cây lớn lên
buổi sáng của bé|Buổi sáng mình làm gì nhỉ? Con chạm theo thứ tự nào!|⏰=Thức dậy|🦷=Đánh răng|🥣=Ăn sáng|🎒=Đi học
qua đường an toàn|Mình qua đường nhé. Con chạm theo thứ tự nào!|🛑=Dừng lại|🤝=Nắm tay người lớn|👀=Nhìn hai bên|🚶=Đi qua đường
gà con ra đời|Gà con ra đời thế nào nhỉ? Con chạm theo thứ tự nào!|🥚=Quả trứng|🐣=Trứng nở|🐥=Gà con|🐔=Gà lớn
đi ra ngoài trời mưa|Trời mưa mà mình phải ra ngoài. Con chạm theo thứ tự nào!|🌧️=Trời mưa rồi|🧥=Mặc áo khoác|🥾=Đi ủng|☂️=Mở ô ra`);
/* van dong theo co: hinh|loi co|kieu nhun (nhay, lac, xoay, tho) */
const VANDONG=tachB(`
👏|Vỗ tay nào! Bốp, bốp, bốp!|nhay
🐰|Nhảy như thỏ nào! Nhảy, nhảy, nhảy!|nhay
🐘|Đi như voi nào! Thình, thịch, thình, thịch!|lac
🐦|Vẫy hai tay như chim bay nào!|nhay
🦶|Giậm chân nào! Bịch, bịch, bịch!|nhay
🙆|Giơ hai tay lên thật cao nào!|tho
🌀|Xoay một vòng nào!|xoay
🐸|Ngồi xuống rồi bật lên như ếch nào!|nhay
👋|Vẫy tay chào nào! Xin chào!|lac
🐧|Đi lạch bạch như chim cánh cụt nào!|lac
🤗|Ôm ba mẹ một cái nào!|tho
🌳|Đứng im như cái cây nào!|tho
🌬️|Lắc lư như cây trong gió nào!|lac
💃|Lắc hông nhảy múa nào!|lac
🎈|Hít vào thật sâu, rồi thổi ra như thổi bóng nào!|tho
🐱|Vươn vai như mèo ngủ dậy nào!|tho
🐴|Phi như ngựa nào! Lộc cộc, lộc cộc!|nhay
👂|Tay đâu, sờ vào tai nào!|tho
👃|Tay đâu, sờ vào mũi nào!|tho
🦆|Đi như vịt nào! Cạp, cạp, cạp!|lac`);
/* dong dao dan gian: ten|hinh|cach choi (chu cho ba me)|cau|cau... */
const DONGDAO=tachB(`
Kéo cưa lừa xẻ|🪚 👨|Ba mẹ ngồi đối diện, nắm hai tay con, kéo qua kéo lại.|Kéo cưa lừa xẻ|Ông thợ nào khoẻ|Về ăn cơm vua|Ông thợ nào thua|Về bú tí mẹ
Chi chi chành chành|☝️ ✋|Ba mẹ xoè bàn tay, con chấm ngón trỏ vào. Đến câu cuối ba mẹ nắm lại, con rút tay thật nhanh.|Chi chi chành chành|Cái đanh thổi lửa|Con ngựa đứt cương|Ba vương ngũ đế|Chấp chế đi tìm|Ù à ù ập
Nu na nu nống|🦵 🦵|Cả nhà ngồi duỗi chân, vừa đọc vừa đập nhẹ vào từng bàn chân. Hết bài, chân nào trúng thì rụt lại.|Nu na nu nống|Cái cống nằm trong|Con ong nằm ngoài|Củ khoai chấm mật|Phật ngồi phật khóc|Con cóc nhảy ra|Con gà ú ụ|Nhà mụ thổi xôi|Nhà tôi nấu chè|Tay xoè chân rụt
Dung dăng dung dẻ|👫 🚶|Nắm tay con vừa đi vừa vung vẩy. Đến câu cuối cả nhà cùng ngồi thụp xuống.|Dung dăng dung dẻ|Dắt trẻ đi chơi|Đến cổng nhà trời|Lạy cậu lạy mợ|Cho cháu về quê|Cho dê đi học|Cho cóc ở nhà|Cho gà bới bếp|Xì xà xì xụp|Ngồi thụp xuống đây
Tập tầm vông|✊ ✊|Giấu một vật nhỏ trong một bàn tay rồi đố con đoán tay nào có.|Tập tầm vông|Tay không tay có|Tập tầm vó|Tay có tay không
Lộn cầu vồng|🌈 👭|Nắm hai tay con đung đưa. Đến câu cuối cùng xoay một vòng.|Lộn cầu vồng|Nước trong nước chảy|Có cô mười bảy|Có chị mười ba|Hai chị em ta|Ra lộn cầu vồng
Rồng rắn lên mây|🐉 ☁️|Cả nhà nối đuôi nhau, đi vòng quanh nhà.|Rồng rắn lên mây|Có cây núc nác|Có nhà hiển vinh|Thầy thuốc có nhà hay không?
Bà còng đi chợ|👵 🦐|Vỗ tay theo nhịp, hoặc dắt tay con đi như đưa bà đi chợ.|Bà còng đi chợ trời mưa|Cái tôm cái tép đi đưa bà còng|Đưa bà qua quãng đường đông|Đưa bà về tận ngõ trong nhà bà
Con mèo trèo cây cau|🐱 🐭|Hai ngón tay ba mẹ leo dần lên cánh tay con.|Con mèo mà trèo cây cau|Hỏi thăm chú chuột đi đâu vắng nhà|Chú chuột đi chợ đường xa|Mua mắm mua muối giỗ cha con mèo
Cái Bống|👧 🌧️|Ôm con đung đưa nhẹ theo nhịp.|Cái Bống là cái Bống bang|Khéo sảy khéo sàng cho mẹ nấu cơm|Mẹ Bống đi chợ đường trơn|Bống ra gánh đỡ chạy cơn mưa ròng
Ông giẳng ông giăng|🌙 ⭐|Bế con ra cửa sổ, chỉ lên trời tìm ông trăng.|Ông giẳng ông giăng|Xuống chơi với tôi|Có bầu có bạn|Có ván cơm xôi|Có nồi cơm nếp|Có nệp bánh chưng
Gánh gánh gồng gồng|🧺 🔥|Giả vờ gánh hai chiếc giỏ, vừa đi vừa nhún.|Gánh gánh gồng gồng|Gánh sông gánh núi|Gánh củi gánh cành|Ta chạy cho nhanh|Về xây nhà bếp|Nấu nồi cơm nếp|Chia ra năm phần|Một phần cho mẹ|Một phần cho cha|Một phần cho bà|Một phần cho chị|Một phần cho anh`);
/* truyen song ngu: =ma|ten|cau hoi tieng Anh|hinh dung hinh sai hinh sai   roi moi trang: hinh|tieng Anh|tieng Viet */
const SONGNGU=(t=>{const f=s=>s.trim().split(/\n(?==)/).map(b=>{const [d,...tr]=b.trim().split('\n'),[id,ten,hoi,ds]=d.slice(1).split('|');return{id,ten,hoi,ds:ds&&ds.split(' '),trang:tr.map(x=>{const [h,en,vi]=x.split('|'),n='~*^'.includes(h[0])?h[0]:'';return{nen:n,h:h.slice(n?1:0).split(' '),en,vi}})}});return{lon:f(t.lon),nho:f(t.nho)}})({lon:`
=sn_rabbit|Thỏ và Rùa chạy thi|Who wins the race?|🐢 🐰 🦊
🐰 🐢|The rabbit is fast. The turtle is slow.|Thỏ chạy nhanh. Rùa đi chậm.
🐰 💨|The rabbit runs and runs.|Thỏ chạy, chạy mãi.
🌳 🐰 💤|Then the rabbit sleeps under a tree.|Rồi Thỏ ngủ dưới gốc cây.
🐢 👣|The turtle walks and walks.|Rùa cứ đi, đi mãi.
🐢 🏁|The turtle wins! Good job, turtle!|Rùa thắng rồi! Giỏi lắm, Rùa ơi!
=sn_cat|Mèo con đi đâu rồi?|Where is the cat?|🐱 🐶 🐭
👧 ❓|Where is my cat?|Mèo của mình đâu rồi?
🛏️|Is it under the bed? No!|Có phải dưới gầm giường không? Không!
🚪|Is it behind the door? No!|Có phải sau cánh cửa không? Không!
📦|Is it in the box? Yes!|Có phải trong cái hộp không? Đúng rồi!
📦 🐱|Hello, little cat!|Chào mèo con nhé!
=sn_turnip|Củ cà rốt khổng lồ|What do they pull?|🥕 🍎 🍌
👴 🥕|Grandpa has a very big carrot.|Ông có một củ cà rốt rất to.
👴 💪|He pulls and pulls. It does not move.|Ông kéo, kéo mãi. Nó không nhúc nhích.
👵 👴|Grandma helps him.|Bà giúp ông.
👧 🐶 🐱|The girl, the dog and the cat help too.|Bé gái, chó và mèo cũng giúp.
🥕 🎉|Pop! The carrot is out!|Bật! Củ cà rốt lên rồi!
=sn_rain|Trời mưa rồi|What do we need in the rain?|☂️ 🕶️ 🧸
☁️|Look at the sky. It is grey.|Nhìn bầu trời kìa. Trời xám xịt.
🌧️|Drip, drop! It is raining.|Tí tách! Trời đang mưa.
👧 ☂️|I have a red umbrella.|Mình có một chiếc ô màu đỏ.
🐸 💦|The frog is very happy.|Bạn ếch vui lắm.
🌈|Now I see a rainbow!|Giờ mình thấy cầu vồng rồi!
=sn_seed|Hạt giống nhỏ|What does the seed become?|🌻 🚗 🐟
🌰|I have a little seed.|Mình có một hạt giống nhỏ.
🌱 💧|I give it water every day.|Ngày nào mình cũng tưới nước.
☀️ 🌱|The sun is warm. The plant grows.|Nắng ấm áp. Cây lớn lên.
🌿|It is tall. It is taller than me!|Cây cao quá. Cây cao hơn cả mình!
🌻|Look! A big yellow flower!|Nhìn kìa! Một bông hoa vàng to!
=sn_bear|Gấu con đi ngủ|What does the bear drink?|🥛 🍎 🍞
*🐻 🌙|It is night. Little bear is not sleepy.|Đêm rồi. Gấu con chưa buồn ngủ.
*🐻 🥛|He drinks warm milk.|Gấu uống sữa ấm.
*🐻 📖|Mommy reads him a book.|Mẹ đọc sách cho Gấu nghe.
*🐻 🧸|He hugs his teddy bear.|Gấu ôm gấu bông.
*🐻 💤|Good night, little bear.|Chúc ngủ ngon, Gấu con.
=sn_market|Đi chợ với mẹ|What is yellow?|🍌 🍎 🍆
👩 👧 🧺|I go to the market with Mommy.|Mình đi chợ với mẹ.
🍎 🍎 🍎|We buy three red apples.|Hai mẹ con mua ba quả táo đỏ.
🍌|We buy yellow bananas.|Hai mẹ con mua chuối vàng.
🐟|We buy a big fish.|Hai mẹ con mua một con cá to.
🍲 😋|Now we cook dinner. Yummy!|Giờ mình nấu bữa tối. Ngon quá!
=sn_lion|Sư Tử và Chuột Nhắt|Who helps the lion?|🐭 🐘 🐵
🦁 💤|A big lion is sleeping.|Một chú sư tử to đang ngủ.
🐭 🦁|A little mouse runs on his nose.|Chuột nhỏ chạy trên mũi sư tử.
🦁 🐭|Please let me go, says the mouse.|Chuột nói: Làm ơn thả mình ra.
🦁 🪢|One day, the lion is in a net.|Một hôm, sư tử bị mắc lưới.
🐭 🦁 ❤️|The mouse helps him. Now they are friends.|Chuột giúp sư tử. Giờ hai bạn là bạn thân.
=sn_colour|Vẽ cầu vồng|What does she draw?|🌈 🚗 🏠
👧 🖍️|I have many crayons.|Mình có nhiều bút màu.
🔴 🟠 🟡|Red, orange, yellow.|Đỏ, cam, vàng.
🟢 🔵 🟣|Green, blue, purple.|Xanh lá, xanh dương, tím.
🌈|It is a rainbow!|Đó là cầu vồng!
👩 🌈 ❤️|This is for you, Mommy.|Con tặng mẹ này.
=sn_beach|Một ngày ở biển|What walks sideways?|🦀 🐬 🐦
☀️ 🏖️|It is a hot day. We go to the beach.|Hôm nay trời nóng. Nhà mình đi biển.
👧 🏰|I make a sand castle.|Mình xây lâu đài cát.
🦀|A little crab walks by.|Một bạn cua nhỏ đi ngang qua.
~🌊 👨|Daddy swims in the sea.|Ba bơi dưới biển.
🍦 😋|We eat ice cream together.|Cả nhà cùng ăn kem.
=sn_bus|Xe buýt vui vẻ|Which one is the bus?|🚌 ✈️ ⛵
🚌|The bus is coming. Beep, beep!|Xe buýt đến rồi. Bíp, bíp!
🐱 🚌|The cat gets on the bus.|Mèo lên xe buýt.
🐶 🚌|The dog gets on the bus.|Chó lên xe buýt.
🐘 🚌|Oh no! The elephant is too big!|Ôi không! Voi to quá!
🐘 😂|The elephant walks, and we wave.|Voi đi bộ, và chúng mình vẫy tay.
=sn_birthday|Sinh nhật của Nai|What do they eat?|🎂 🍕 🥕
N 🎈|Today is my birthday.|Hôm nay là sinh nhật mình.
H 🎁|My sister gives me a present.|Chị tặng mình một món quà.
🎂 🕯️|We have a big cake.|Mình có một chiếc bánh to.
N 🌬️|One, two, three. Blow!|Một, hai, ba. Thổi nào!
H N 🎉|Happy birthday to you!|Chúc mừng sinh nhật!
=sn_duck|Vịt con khác lạ|What does he become?|🦢 🐔 🦆
🦆 🥚|Mother duck has five eggs.|Vịt mẹ có năm quả trứng.
🐥 🐥|One duckling is big and grey.|Một chú vịt con to và xám.
🐥 😢|You are different, they say. He is sad.|Mọi người bảo: Bạn khác quá. Chú buồn lắm.
❄️ 🌷|Winter goes. Spring comes.|Mùa đông qua. Mùa xuân tới.
~🦢|Look! He is a beautiful swan!|Nhìn kìa! Chú là một con thiên nga thật đẹp!
=sn_crow|Bạn Quạ thông minh|What does the crow want?|💧 🍞 🎈
🐦 ☀️|The crow is thirsty.|Quạ khát nước.
🏺|She finds some water in a jar.|Quạ thấy một ít nước trong bình.
🐦 😟|She cannot reach the water.|Quạ không uống tới nước.
🪨 🏺|She drops little stones in the jar.|Quạ thả từng viên sỏi vào bình.
💧 🐦|The water goes up. Now she can drink!|Nước dâng lên. Giờ Quạ uống được rồi!
=sn_family|Gia đình mình|Who likes to cook?|👩 👶 🐶
👨 👩 👧 👶|This is my family.|Đây là gia đình mình.
👨 📰|Daddy likes to read.|Ba thích đọc sách báo.
👩 🍳|Mommy likes to cook.|Mẹ thích nấu ăn.
👶 😂|The baby likes to laugh.|Em bé thích cười.
👪 ❤️|I love my family.|Mình yêu gia đình mình.
=sn_tet|Tết đến rồi|What is in the red envelope?|💵 🍬 🧦
🌸 🏡|Tet is here! The flowers are pink.|Tết đến rồi! Hoa nở màu hồng.
🧹 👧|We clean the house together.|Cả nhà cùng dọn nhà.
👗 👧|I wear a new dress.|Mình mặc váy mới.
👵 🧧|Grandma gives me a red envelope.|Bà cho mình một phong bao đỏ.
🎆 👪|Happy New Year, everyone!|Chúc cả nhà năm mới vui vẻ!`,nho:`
=sn_hello|Chào các bạn
🐱|Hello, cat! Meow!|Chào bạn mèo!
🐶|Hello, dog! Woof!|Chào bạn chó!
🦆|Hello, duck! Quack!|Chào bạn vịt!
🐮|Hello, cow! Moo!|Chào bạn bò!
=sn_ball|Quả bóng của em
⚽|A ball!|Quả bóng!
🔴|A red ball!|Quả bóng đỏ!
👶 ⚽|Roll the ball!|Lăn bóng nào!
👶 😄|Yay! Good job!|Hoan hô! Giỏi quá!
=sn_eat|Măm măm nào
🍎|An apple. Yummy!|Quả táo. Ngon quá!
🍌|A banana. Yummy!|Quả chuối. Ngon quá!
🥛|Some milk. Yummy!|Sữa đây. Ngon quá!
👶 😋|All done!|Ăn xong rồi!
=sn_night|Chúc ngủ ngon
*🌙|Good night, moon.|Chúc trăng ngủ ngon.
*⭐|Good night, star.|Chúc sao ngủ ngon.
*🧸|Good night, teddy bear.|Chúc gấu bông ngủ ngon.
*👶 💤|Good night, baby.|Chúc bé ngủ ngon.
=sn_face|Mắt, mũi, miệng
👁️|Eyes! Blink, blink!|Mắt! Chớp, chớp!
👃|Nose! Boop!|Mũi! Bíp!
👄|Mouth! Open wide!|Miệng! Há to nào!
👶 😄|A happy baby!|Em bé vui vẻ!
=sn_car|Đi xe nào
🚗|The car goes beep, beep!|Ô tô kêu bíp, bíp!
🚂|The train goes choo, choo!|Tàu hoả kêu tu, tu!
🚲|The bike goes ring, ring!|Xe đạp kêu reng, reng!
👶 👋|Bye-bye!|Tạm biệt nhé!
=sn_bunny|Thỏ con nhảy
🐰|A little bunny.|Một chú thỏ con.
🐰 💨|Hop, hop, hop!|Nhảy, nhảy, nhảy!
🐰 🥕|The bunny eats a carrot.|Thỏ ăn cà rốt.
🐰 💤|The bunny sleeps. Shh!|Thỏ ngủ rồi. Suỵt!
=sn_love|Con yêu mẹ
👩|I love Mommy.|Con yêu mẹ.
👨|I love Daddy.|Con yêu ba.
👵|I love Grandma.|Con yêu bà.
👪 ❤️|I love you!|Con yêu cả nhà!`});
/* mua Tet: 18 ngay truoc den 10 ngay sau mung Mot; truyen va chu de Tet duoc dua len truoc */
const TETNGAY=['2027-02-06','2028-01-26','2029-02-13','2030-02-03','2031-01-23'],muaTet=(d=new Date())=>TETNGAY.some(t=>{const [y,m,n]=t.split('-').map(Number),k=(d-new Date(y,m-1,n))/864e5;return k>=-18&&k<=10});
const TRTET=new Set('v_ongtao v_banhchung v_cayneu l_ngayxuan l_goibanh l_chohoa l_lixi l_giaothua n_tet n_banhchung n_lixi n_hoamai'.split(' '));
if(typeof module!=='undefined')module.exports={VIECNHO,CAMXUC,MATCX,TULAP,VANDONG,DONGDAO,SONGNGU};
