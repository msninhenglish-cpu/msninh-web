/* Truyen ke moi ngay. Ban 10 (22/12/2026) them 50 truyen cho Han, 50 cho Chau Anh. lon = Gia Han (mau giao), nho = Chau Anh (tap noi). Viet moi, hoac ke lai bang loi rieng truyen dan gian / ngu ngon / co tich da het ban quyen.
   Ma v_ = co tich Viet Nam, t_ = co tich the gioi, l_ = truyen khac cua Han, n_ = Chau Anh.
   Dong dau:  =ma|Ten truyen|bia[|cau hoi|hinh dung hinh sai hinh sai|cau tra loi]
   Moi trang: [~ nuoc, * dem, ^ trong nha]hinh cach nhau dau cach|loi ke.   H = chi Huou, N = em Nai.
   KHONG doi ma cua truyen da co (app nho truyen da nghe theo ma). Them truyen moi thi noi vao cuoi. */
const TRUYEN=(t=>{const f=s=>s.trim().split(/\n(?==)/).map(b=>{const [d,...tr]=b.trim().split('\n'),[id,ten,bia,hoi,ds,dap]=d.slice(1).split('|');return{id,ten,bia,hoi,ds:ds&&ds.split(' '),dap,trang:tr.map(x=>{const i=x.indexOf('|'),n='~*^'.includes(x[0])?x[0]:'';return{nen:n,h:x.slice(n?1:0,i).split(' '),t:x.slice(i+1)}})}});return{lon:f(t.lon),nho:f(t.nho)}})({lon:`
=v_giong|Thánh Gióng|👦 🐎|Gióng cưỡi con gì?|🐎 🐘 🐄|Gióng cưỡi ngựa sắt!
👴 👵 🏡|Ngày xưa ở làng Gióng, có hai ông bà hiền lành mong mãi mới sinh được một cậu bé.
👶 🤫|Lạ lắm, cậu bé lên ba tuổi mà vẫn chưa biết nói, chưa biết cười, đặt đâu nằm đấy.
📢 🐎 👨|Một hôm có giặc đến. Nhà vua cho người đi khắp nơi tìm người giỏi giúp nước.
👶 🗣️ 👵|Nghe tiếng loa, cậu bé bỗng cất tiếng nói đầu tiên: «Mẹ ơi, mẹ mời sứ giả vào đây cho con!»
👶 🐎 👨|Cậu nói: «Xin vua làm cho ta một con ngựa sắt, một áo giáp sắt và một cây roi sắt.»
🍚 🍚 🍆 👦|Từ hôm ấy Gióng ăn rất khoẻ, lớn nhanh như thổi. Cơm mấy nồi cũng hết, áo vừa mặc xong đã chật!
👩 👨 🍚 👵|Mẹ không đủ gạo, cả làng cùng góp gạo, góp cà. Ai cũng thương Gióng, ai cũng mong nước được yên.
👦 💪 ✨|Ngựa sắt tới rồi! Gióng vươn vai một cái, bỗng cao lớn thành một chàng trai khoẻ mạnh.
👦 🐎 🔥|Chàng nhảy lên lưng ngựa. Ngựa hí vang, phun lửa rực trời, phi nhanh như gió.
🎋 🐎 👦|Roi sắt gãy, chàng nhổ luôn những bụi tre bên đường mà đánh tiếp. Giặc sợ quá, bỏ chạy hết.
🐎 ⛰️ ☁️|Nước yên rồi, chàng lên đỉnh núi Sóc, chào mẹ, chào dân làng, rồi cùng ngựa bay lên trời.
🎋 🏡 ❤️|Mọi người nhớ ơn, gọi chàng là Thánh Gióng. Bé cũng ăn ngoan, chóng lớn, khoẻ như Gióng nhé!
=l_thorua|Thỏ và Rùa|🐰 🐢|Ai về đích trước?|🐢 🐰 🦊|Bạn Rùa về đích trước!
🐰 🐢|Ngày xưa, trong khu rừng xanh có bạn Thỏ chạy rất nhanh và bạn Rùa đi rất chậm.
🐰 🥕|Thỏ có đôi chân dài, nhảy một cái là qua cả bụi cỏ. Đi đâu Thỏ cũng khoe: «Không ai nhanh bằng mình đâu!»
🐰 😂 🐢|Thỏ cười: «Rùa ơi, bạn chậm quá!» Rùa bảo: «Vậy mình chạy thi nhé!»
🦉 🐿️ 🦔|Các bạn trong rừng nghe tin, kéo nhau tới xem đông lắm. Bác Cú làm trọng tài. Bạn Sóc cầm cờ. Bạn Nhím cổ vũ thật to.
🐰 💨 🐢|Một, hai, ba, chạy! Thỏ phóng vèo một cái đã xa tít. Rùa vẫn bước từng bước, từng bước.
🌳 🐰 💤|Thỏ nghĩ: «Rùa còn lâu mới tới.» Thế là Thỏ nằm dưới gốc cây, ngủ một giấc ngon lành.
🐰 🥕 🦋|Trước khi ngủ, Thỏ còn gặm củ cà rốt, đuổi theo con bướm vàng, rồi soi mình xuống vũng nước. Thỏ chẳng vội gì cả.
🌳 🐢|Rùa mệt lắm, nhưng Rùa không dừng lại. Rùa đi qua bụi hoa, đi qua cây cầu, đi mãi, đi mãi.
🐢 💧 ⛰️|Gặp con dốc cao, Rùa bám từng hòn đá mà leo. Mồ hôi rơi tí tách. Rùa tự nhủ: «Cố lên nào, mỗi bước là gần thêm một chút!»
🐢 🐰 💤|Đi ngang qua gốc cây, Rùa thấy Thỏ đang ngáy khò khò. Rùa vẫn bước tiếp, nhẹ nhàng, đều đều.
🐢 🏁 🎉|Khi Thỏ tỉnh dậy thì Rùa đã về tới đích rồi. Cả khu rừng vỗ tay: «Hoan hô Rùa!»
🐰 😮 💨|Thỏ dụi mắt, nhìn quanh, rồi cuống cuồng chạy. Nhưng muộn mất rồi! Rùa đang đứng cười ở vạch đích.
🐰 🤝 🐢|Thỏ chạy tới bắt tay Rùa: «Bạn giỏi quá! Lần sau mình không coi thường ai nữa.»
=t_lolem|Cô bé Lọ Lem|👸 👠|Bà tiên biến quả gì thành cỗ xe?|🎃 🍉 🍎|Biến quả bí ngô thành cỗ xe!
👧 🧹 🔥|Ngày xưa có cô bé hiền lành phải làm hết việc nhà. Áo em dính đầy tro bếp nên mọi người gọi em là Lọ Lem.
👧 🐭 🐦|Lọ Lem không cáu giận. Em chia bánh cho mấy bạn chuột, hát cùng mấy bạn chim.
👑 💌 🎉|Một hôm, nhà vua mở tiệc khiêu vũ. Hai người chị mặc váy đẹp đi hết, để Lọ Lem ở nhà một mình.
👧 😢 🧚|Lọ Lem ngồi khóc bên bếp. Bỗng một bà tiên hiện ra: «Đừng khóc con, con sẽ được đi dự tiệc!»
🧚 🎃 ✨|Bà vẫy đũa thần. Quả bí ngô biến thành cỗ xe vàng! Mấy bạn chuột biến thành ngựa trắng!
👗 👠 👧 ✨|Bộ áo cũ thành chiếc váy lấp lánh, dưới chân là đôi giày thuỷ tinh. Bà dặn: «Con nhớ về trước mười hai giờ đêm nhé!»
🏰 👸 🤴 🎵|Trong cung điện, hoàng tử mời Lọ Lem nhảy. Hai người nhảy hết bài này tới bài khác, vui quên cả giờ.
*🕛 👸 💨|Boong! Boong! Đồng hồ điểm mười hai giờ. Lọ Lem vội chạy về, đánh rơi một chiếc giày trên bậc thềm.
🤴 👠 💭|Hoàng tử nhặt chiếc giày: «Ta phải tìm được cô gái ấy.» Chàng đi khắp mọi nhà để thử giày.
👠 🙅 👠|Hai người chị cố nhét chân vào mà không vừa. Hoàng tử hỏi: «Nhà mình còn ai nữa không?»
👧 👠 🤴|Lọ Lem bước ra, xỏ chân vào. Vừa khít! Hoàng tử mừng rỡ nắm tay em.
👸 🤴 🎉 🐭|Lọ Lem trở thành công chúa. Em tha lỗi cho hai chị, và không quên mời các bạn chuột tới dự tiệc.
=l_quauongnuoc|Bạn Quạ thông minh|🐦 🏺|Bạn Quạ thả gì vào bình?|🪨 🍎 🌸|Bạn Quạ thả những viên sỏi!
☀️ 🐦|Hôm ấy trời nắng chang chang. Bạn Quạ bay mãi, bay mãi, khát nước ơi là khát.
🐦 🌾|Quạ bay qua cánh đồng. Ruộng khô nứt nẻ. Quạ bay qua con suối. Suối cạn trơ đáy, chỉ còn toàn đá cuội.
🐦 🏺|A, có một cái bình! Trong bình có nước. Nhưng nước ít quá, mỏ Quạ không chạm tới được.
🐦 😣 🏺|Quạ thò mỏ vào, không tới. Quạ nghiêng đầu, cũng không tới. Quạ lấy cánh đẩy, nhưng cái bình nặng quá, chẳng nhúc nhích.
🐦 💭 🏺|Quạ không khóc. Quạ đứng yên và nghĩ: «Làm sao để nước dâng lên nhỉ?»
🐦 ☁️ 💭|Quạ nhớ mẹ từng dặn: «Con cứ bình tĩnh nhìn quanh, cách hay thường ở rất gần.»
🪨 🪨 🐦|Quạ nhìn quanh, thấy nhiều viên sỏi nhỏ. Quạ gắp một viên thả vào bình. Tõm!
🏺 🪨 💧|Một viên, hai viên, ba viên. Tõm, tõm, tõm! Nước trong bình dâng lên một chút, rồi một chút nữa.
🐦 🪨 🪨 🪨|Quạ mỏi cánh, dừng lại thở một chút. Rồi Quạ lại đi nhặt sỏi. Bốn viên, năm viên, sáu viên. Bạn đếm cùng Quạ nhé!
🐦 💧 😋|Cuối cùng nước lên tới miệng bình. Quạ uống ừng ực. Mát quá đi!
🐦 🐥 🏺|Một chú chim non bay tới, cũng đang khát lắm. Quạ gọi: «Lại đây uống với mình, vẫn còn nhiều nước mà!»
🐦 💡|Gặp việc khó, mình đừng vội khóc. Mình nghĩ một chút, rồi thử nhé!
=v_cockien|Cóc kiện Trời|🐸 ☁️|Khi Cóc nghiến răng thì trời làm sao?|🌧️ 🌈 ❄️|Cóc nghiến răng thì trời mưa!
☀️ 🌾 😓|Năm ấy trời nắng mãi, không có một giọt mưa. Ruộng nứt nẻ, cây cỏ héo khô, muôn loài khát nước.
🐸 💭|Bác Cóc nhỏ xù xì ngồi trong hang nghĩ: «Mình phải lên hỏi ông Trời mới được!»
🐸 🦀 🐻|Đi một đoạn, Cóc gặp Cua. Cua bảo: «Cho tôi đi với!» Đi đoạn nữa, bác Gấu cũng xin theo.
🐸 🐯 🐝 🦊|Rồi Cọp, Ong và Cáo cũng nhập đoàn. Bạn nhỏ, bạn to, cùng nhau đi lên trời.
🚪 ☁️ 🥁|Tới cổng nhà Trời, có một cái trống to. Cóc bảo các bạn: «Cua nấp trong chum nước, Ong nấp sau cánh cửa, các bạn khác nấp hai bên nhé!»
🐸 🥁|Cóc bước lên, đánh trống: Tùng! Tùng! Tùng!
☁️ 👑 😠|Ông Trời thấy chú Cóc bé tí, giận lắm, sai Gà ra đuổi. Nhưng Cáo nhảy ra, Gà chạy mất.
🐕 🐻 ⚡|Trời sai Chó ra, bác Gấu đứng dậy, Chó cũng chạy. Trời sai Thần Sét ra thì Ong vo ve, Cua kẹp vào chân. Ái, ái!
👑 😄 🐸|Ông Trời ngạc nhiên: «Cậu Cóc bé mà giỏi quá! Cậu lên đây có việc gì?»
🐸 🙏 👑|Cóc lễ phép: «Thưa Trời, lâu lắm không có mưa. Muôn loài khổ quá, xin Trời cho mưa ạ!»
👑 🌧️ 🐸|Trời gật đầu: «Ta quên mất! Từ nay cần mưa, cậu chỉ việc nghiến răng báo cho ta là được.»
🌧️ 🌾 🐸|Mưa xuống rồi! Cây xanh trở lại. Vì thế người ta hay hát: «Con Cóc là cậu ông Trời.»
=l_kienbocau|Kiến và Bồ Câu|🐜 🕊️|Ai thả lá xuống cứu bạn Kiến?|🕊️ 🐟 🐸|Bạn Bồ Câu đã cứu bạn Kiến!
~🐜|Bạn Kiến nhỏ xíu ra bờ suối uống nước. Ôi, trượt chân rồi! Kiến rơi tõm xuống nước.
🐜 ☀️|Hôm ấy trời nóng. Kiến đã làm việc từ sáng sớm, tha được ba hạt vừng về tổ. Kiến khát khô cả cổ.
~🐜 🌊|«Cứu tôi với!» Kiến kêu. Tiếng Kiến bé lắm, nhưng bạn Bồ Câu trên cành đã nghe thấy.
~🕊️ 🍃 🐜|Bồ Câu ngắt một chiếc lá, thả xuống suối. Kiến bám vào chiếc lá như ngồi trên thuyền.
~🐜 🍃 🌊|Sóng nhỏ thôi, nhưng với Kiến thì to như quả núi. Kiến ôm chặt cuống lá, nhắm mắt lại. Chiếc lá lắc lư, lắc lư.
🐜 🍃 🕊️|Chiếc lá trôi vào bờ. Kiến nói: «Cảm ơn bạn Bồ Câu. Mình sẽ nhớ mãi.»
🕊️ 😊 🐜|Bồ Câu cười: «Có gì đâu, bạn bè giúp nhau mà.» Kiến phơi khô đôi râu rồi vẫy chào bạn, về kể cho cả tổ nghe.
🌳 🕊️ 🕸️|Mấy hôm sau, có người giăng lưới định bắt Bồ Câu. Bồ Câu đang mải hót, chẳng hay biết gì.
🐜 👀 🕸️|Kiến đang đi hái hạt thì nhìn thấy tấm lưới. Kiến gọi to: «Bồ Câu ơi, bay đi!» Nhưng ở xa quá, bạn không nghe được.
🐜 💭|Làm sao bây giờ? Kiến bé xíu, không kéo nổi lưới. À, Kiến có hàm răng khoẻ cơ mà!
🐜 🦶|Kiến thấy vậy, bò thật nhanh tới cắn vào chân người ấy. «Ái!» người ấy kêu lên.
🕊️ ☁️ 🐜|Bồ Câu giật mình, bay vút lên trời. Bồ Câu gọi: «Cảm ơn bạn Kiến!»
🕊️ ❤️ 🐜|Bạn nhỏ hay bạn lớn đều giúp được nhau. Vui biết bao!
=t_bachtuyet|Bạch Tuyết và bảy chú lùn|👸 🍎|Có mấy chú lùn?|7️⃣ 3️⃣ 5️⃣|Có bảy chú lùn!
❄️ 👸|Ngày xưa có nàng công chúa da trắng như tuyết, tóc đen như gỗ mun, ai cũng gọi là Bạch Tuyết.
👑 🪞 😠|Bà hoàng hậu có chiếc gương biết nói. Bà hỏi: «Gương ơi, ai đẹp nhất?» Gương đáp: «Bạch Tuyết đẹp nhất!» Bà giận lắm.
👸 🌳 🐿️|Bạch Tuyết chạy vào rừng. Các bạn Sóc, Thỏ, Nai dẫn nàng tới một ngôi nhà nhỏ xíu.
^🛏️ 🛏️ 🛏️ 👸|Trong nhà có bảy cái bát nhỏ, bảy cái ghế nhỏ, bảy cái giường nhỏ. Nàng dọn dẹp rồi ngủ thiếp đi.
🧔 🧔 🧔 ⛏️|Tối đến, bảy chú lùn đi làm mỏ về. «Ai ngủ trên giường mình thế này?» Các chú rón rén đứng nhìn.
👸 😄 🧔 🍲|Nghe chuyện, các chú nói: «Chị ở lại đây nhé!» Từ đó nhà nhỏ đầy tiếng cười và mùi súp thơm.
🧔 ☝️ 👸|Sáng nào đi làm, các chú cũng dặn: «Đừng mở cửa cho người lạ!»
👵 🍎 👸|Hoàng hậu giả làm bà cụ bán táo: «Táo ngon lắm, cháu ăn đi!» Bạch Tuyết quên lời dặn, cắn một miếng.
👸 💤 🧔|Nàng ngủ một giấc thật sâu, gọi mãi không dậy. Bảy chú lùn ngồi quanh, buồn rười rượi.
🤴 🐎 👸|Một hoàng tử đi qua, giúp các chú nâng nàng dậy. Miếng táo rơi ra khỏi miệng. Bạch Tuyết mở mắt!
🎉 🧔 👸 🤴|Bảy chú lùn nhảy lên vui sướng. Hoàng hậu xấu tính thì bỏ đi thật xa.
👸 🙂 🍎|Bạch Tuyết sống hạnh phúc bên bạn bè. Từ nay nàng nhớ: người lạ cho đồ ăn, mình nói «Cháu cảm ơn, cháu không ăn ạ!»
=l_sutuchuot|Sư Tử và Chuột Nhắt|🦁 🐭|Ai cắn đứt lưới cứu Sư Tử?|🐭 🐘 🐒|Bạn Chuột Nhắt bé xíu đấy!
🦁 💤 🐭|Bác Sư Tử đang ngủ trưa. Chuột Nhắt chạy chơi, lỡ leo lên mũi bác.
🐭 ⛰️|Chuột tưởng đó là một ngọn đồi vàng, lông mềm ơi là mềm. Chuột trượt từ trên đầu xuống tận chóp mũi. Vui quá!
🦁 🐭|Sư Tử tỉnh dậy, giữ lấy Chuột. Chuột run run: «Cháu xin lỗi bác! Bác tha cho cháu, cháu sẽ giúp bác.»
🐭 😢 🦁|Hai mắt Chuột tròn xoe, cái đuôi run bần bật. Sư Tử nhìn một lúc, thấy thương thương.
🦁 😄 🐭|Sư Tử bật cười: «Cháu bé tí thế này thì giúp gì được bác?» Rồi bác thả cho Chuột đi.
🐭 💨 🌾|Chuột cảm ơn rối rít rồi chạy vào bụi cỏ. Chạy một đoạn, Chuột còn ngoái lại vẫy tay: «Cháu không quên lời hứa đâu ạ!»
🦁 🕸️|Một hôm, Sư Tử vướng vào tấm lưới to. Bác vùng vẫy mãi không ra được, kêu ầm cả khu rừng.
🐘 🐒 🦁|Bác Voi tới, nhưng vòi to quá không gỡ được. Bạn Khỉ tới, nhưng dây chắc quá không giật nổi. Ai cũng lo lắng.
🐭 🕸️ 🦁|Chuột Nhắt nghe thấy, chạy tới ngay. Bạn gặm dây lưới: cắc cắc, cắc cắc!
🐭 💪 🕸️|Dây lưới to bằng cả thân Chuột. Chuột mỏi răng lắm, nhưng vẫn gặm hết dây này tới dây khác. Cả khu rừng nín thở chờ.
🦁 🐭 ✨|Phựt! Lưới đứt rồi. Sư Tử bước ra, cúi xuống nói: «Cảm ơn cháu. Cháu bé mà giỏi lắm!»
🦁 ❤️ 🐭|Từ đó, Sư Tử to và Chuột Nhắt nhỏ trở thành đôi bạn thân.
=v_banhchung|Bánh chưng, bánh giầy|🟩 ⚪|Bánh chưng hình gì?|🟩 🔺 ⭐|Bánh chưng hình vuông!
👑 👨 👨 👨|Ngày xưa, vua Hùng có rất nhiều con trai. Vua đã già, muốn chọn một người nối ngôi.
👑 🍲|Vua bảo: «Ngày Tết, ai dâng món ngon và có ý nghĩa nhất, ta sẽ truyền ngôi cho.»
👨 ⛵ 🐟|Các hoàng tử đi khắp nơi, lên rừng xuống biển, tìm món quý, món lạ.
👨 🌾 😔|Chỉ có Lang Liêu nghèo, quanh năm trồng lúa. Chàng ngồi buồn: «Mình chỉ có gạo thôi, biết làm gì đây?»
*👴 ✨ 👨 💤|Đêm ấy, chàng mơ thấy một ông tiên. Ông bảo: «Không gì quý bằng hạt gạo. Con hãy lấy gạo mà làm bánh.»
🌾 👨 😊|Tỉnh dậy, chàng chọn những hạt nếp tròn, trắng, thơm nhất, vo thật sạch.
🟩 🌿 👨|Chàng gói bánh hình vuông bằng lá xanh, bên trong có đậu vàng và thịt. Bánh vuông như mặt đất, chàng gọi là bánh chưng.
⚪ 👨|Chàng giã xôi thật dẻo, nặn bánh tròn trắng như bầu trời. Đó là bánh giầy.
👑 🍲 🍗 🐟|Ngày Tết đến, món nào cũng bày thật đẹp. Vua đi qua, đi qua, rồi dừng lại trước hai chiếc bánh.
👑 🟩 ⚪ 😋|Vua nếm thử: «Ngon quá! Bánh làm từ hạt gạo, có cả trời, có cả đất, có cả tấm lòng con cháu.»
👑 👨 🎉|Lang Liêu được nối ngôi vua. Chàng vẫn yêu ruộng lúa, vẫn thương người nghèo.
🟩 🧧 👨‍👩‍👧|Từ đó, Tết nào nhà mình cũng có bánh chưng. Bé có thích gói bánh cùng ông bà không?
=l_bachuheo|Ba chú heo con|🐷 🐷 🐷|Ngôi nhà nào chắc nhất?|🧱 🌾 🪵|Ngôi nhà bằng gạch chắc nhất!
🐷 🐷 🐷|Có ba chú heo con đã lớn. Mẹ bảo: «Các con tự xây nhà cho mình nhé!»
👩 🐷 🐷 🐷|Ba anh em khoác túi lên vai, chào mẹ rồi lên đường. Mẹ dặn thêm: «Nhớ làm thật chắc chắn, các con nhé!»
🐷 🌾|Heo anh cả lấy rơm. Xây một loáng là xong! Rồi chú đi chơi.
🐷 🪵|Heo anh hai lấy gỗ. Xây một buổi là xong! Rồi chú cũng đi chơi.
🐷 🧱 🧱|Heo út lấy gạch. Chú xếp từng viên, từng viên. Mệt lắm, nhưng chú làm thật cẩn thận.
🐷 🐷 🎵|Hai anh chạy qua gọi: «Út ơi, đi chơi thôi! Xây lâu thế!» Heo út lau mồ hôi: «Các anh chơi trước đi, em làm xong đã.»
🐷 🏠 🚪|Heo út xây tường dày, làm cửa chắc, còn xây cả ống khói nữa. Tối đến, ngôi nhà đứng vững như một bác gấu to.
🐺 💨 🌾|Một bạn Sói tinh nghịch đi tới. Sói thổi phù! Nhà rơm bay mất. Heo cả chạy sang nhà heo hai.
🐷 💨 🌾|Rơm bay khắp nơi, bay cả lên đầu Heo cả. Heo cả vừa chạy vừa gọi: «Em hai ơi, mở cửa cho anh với!»
🐺 💨 🪵|Sói lại thổi phù phù! Nhà gỗ đổ mất. Hai anh em chạy sang nhà heo út.
🐷 🐷 🏠|Hai anh em gõ cửa rầm rầm. Heo út mở ngay: «Anh vào đi! Nhà em chắc lắm, đừng lo.» Rồi chú cài then cửa.
🐺 💨 🏠|Sói thổi phù, phù, phù! Nhà gạch vẫn đứng yên. Sói thổi đến mệt lử, đành đi về.
🐺 😓|Sói đẩy cửa, cửa không lay. Sói leo lên mái, mái dốc quá, Sói trượt xuống đánh bịch một cái. Đau cả mông!
^🐷 🐷 🐷 🍲|Ba anh em ngồi trong nhà gạch, ăn súp nóng. Hai anh nói: «Từ nay mình cũng làm cẩn thận như em út!»
=t_haubau|Cô bé tóc vàng và ba chú gấu|👧 🐻|Bát cháo của ai vừa ăn nhất?|🧸 🐻 🐼|Bát cháo của Gấu con!
🐻 🐻 🧸 🏡|Trong rừng có nhà ba chú gấu: Gấu bố to, Gấu mẹ vừa và Gấu con bé xíu.
^🥣 🥣 🥣|Sáng ấy, Gấu mẹ nấu cháo. Cháo nóng quá, cả nhà đi dạo một vòng chờ cháo nguội.
👧 🏡 👀|Cô bé tóc vàng đi lạc tới. Gõ cửa không ai trả lời, cô tự mở cửa bước vào.
^👧 🥣 🔥|Cô nếm bát to: «Nóng quá!» Nếm bát vừa: «Nguội quá!» Nếm bát nhỏ: «Vừa ngon!» và ăn hết sạch.
^👧 🪑|Cô ngồi ghế to: «Cứng quá!» Ngồi ghế vừa: «Mềm quá!» Ngồi ghế nhỏ: «Vừa rồi!» Rắc! Ghế gãy mất.
^👧 🛏️ 💤|Buồn ngủ quá, cô nằm giường to, cao quá. Nằm giường vừa, rộng quá. Nằm giường nhỏ, vừa xinh! Cô ngủ luôn.
^🐻 😮 🥣|Ba chú gấu về. Gấu bố nói: «Ai đã nếm cháo của bố?» Gấu mẹ nói: «Ai đã nếm cháo của mẹ?»
^🧸 😢 🥣|Gấu con mếu máo: «Ai ăn hết cháo của con rồi? Ai làm gãy ghế của con rồi?»
^🧸 👉 🛏️ 👧|Lên phòng ngủ, Gấu con kêu: «Có bạn nào nằm trên giường con này!»
^👧 😳 🐻|Cô bé tỉnh dậy, đỏ bừng mặt: «Cháu xin lỗi ạ. Cháu vào nhà mà chưa xin phép.»
^👧 🔨 🧸|Cô giúp Gấu con sửa ghế. Gấu mẹ nấu thêm nồi cháo mới, mời cô cùng ăn.
👧 👋 🧸|Gấu bố dẫn cô ra khỏi rừng. Lần sau sang chơi, cô bé gõ cửa, chờ chủ nhà mời rồi mới vào.
=l_cucai|Nhổ củ cải|👴 🥬|Bạn nhỏ nào giúp sau cùng?|🐭 🐶 🐱|Bạn chuột bé tí giúp sau cùng!
👴 🌱|Ông trồng một cây củ cải. Ông tưới nước, bắt sâu. Củ cải lớn lên, to ơi là to!
👴 💧 🌱|Sáng nào ông cũng ra vườn, xoa xoa chiếc lá: «Củ cải ơi, lớn nhanh nhé!» Củ cải như nghe hiểu, cứ to dần, to dần.
👴 🥬|Ông ra nhổ củ cải. Nhổ mãi, nhổ mãi mà không được. Ông gọi: «Bà ơi, giúp tôi với!»
👴 😓|Ông nắm lá thật chặt, chống chân thật vững, mặt đỏ bừng bừng. Củ cải vẫn nằm im trong đất như đang ngủ.
👵 👴 🥬|Bà kéo ông, ông kéo củ cải. Hai, ba, kéo! Vẫn không được.
👧 👵 👴 🥬|Cháu gái chạy ra. Cháu kéo bà, bà kéo ông, ông kéo củ cải. Hai, ba, kéo! Vẫn không được.
👧 😄 👵|Mọi người mệt quá, ngồi phịch xuống cỏ. Cháu gái cười: «Ông ơi, củ cải này chắc to bằng cái nhà!»
🐶 👧 👵 👴 🥬|Chó con chạy tới: «Gâu gâu, cháu giúp với!» Hai, ba, kéo! Vẫn chưa được.
🐱 🐶 👧 👵 👴 🥬|Mèo con chạy tới: «Meo meo, cháu giúp với!» Hai, ba, kéo! Gần được rồi!
🐱 🐶 😓|Củ cải nhúc nhích một chút rồi lại nằm im. Chỉ còn thiếu một tí xíu sức nữa thôi. Ai giúp được bây giờ?
🐭 🐱|Chó con nhìn Chuột, hỏi: «Bạn bé thế, kéo được không?» Chuột đáp: «Bé thì góp sức bé. Mình thử nhé!»
🐭 🐱 🐶 👧 👵 👴 🥬|Chuột nhắt chạy tới: «Chít chít, cháu giúp với!» Hai, ba, kéo! Bật! Củ cải lên rồi!
👴 👵 👧 🤣|Củ cải bật lên mạnh quá, cả nhà ngã lăn ra bãi cỏ. Ông cười, bà cười, chó mèo chuột cũng cười vang.
^👴 👵 👧 🍲|Cả nhà cùng nấu một nồi canh thơm phức. Đông người cùng làm, việc khó cũng xong!
=v_hoguom|Sự tích Hồ Gươm|🐢 🗡️|Ai nhận lại thanh gươm?|🐢 🐟 🐸|Rùa Vàng nhận lại thanh gươm!
👨 🐟 🌊|Ngày xưa, có bác đánh cá tên là Thận. Đêm ấy bác kéo lưới, thấy nằng nặng.
👨 🗡️ 😮|Tưởng là cá to, hoá ra là một lưỡi gươm! Bác ném xuống nước. Kéo lưới lần nữa, lưỡi gươm lại nằm trong đó.
^👨 🗡️ ✨|Ba lần đều như vậy. Bác thấy lạ, bèn mang lưỡi gươm về nhà.
^👨 🤴 🗡️|Một hôm, chủ tướng Lê Lợi ghé thăm. Lưỡi gươm trong góc nhà bỗng sáng rực lên.
🌳 🤴 ✨|Ít lâu sau, Lê Lợi nhặt được một chuôi gươm nạm ngọc trên cành cây đa. Đem lắp vào, vừa như in!
🤴 🗡️ 🐎|Đó là gươm thần của Đức Long Quân cho mượn để giúp dân đuổi giặc. Quân ta đánh đâu thắng đó.
👑 🎉 🏡|Đất nước yên vui. Lê Lợi lên làm vua, dân làng lại cày cấy, trẻ con lại nô đùa.
~👑 🚣 🌿|Một ngày đẹp trời, vua đi thuyền trên hồ Tả Vọng. Nước hồ xanh trong như ngọc.
~🐢 👑 🚣|Bỗng một chú Rùa Vàng thật to nổi lên, bơi tới bên thuyền và cất tiếng nói.
~🐢 🗣️ 👑|«Thưa vua, giặc đã tan rồi. Xin vua trả gươm cho Long Quân ạ!»
~👑 🗡️ 🐢|Vua đưa gươm bằng hai tay. Rùa ngậm lấy, gật đầu chào, rồi lặn xuống. Ánh sáng còn lấp lánh dưới nước.
~🐢 🌳 ❤️|Từ đó, hồ có tên là Hồ Gươm, còn gọi là hồ Hoàn Kiếm. Mượn đồ thì nhớ trả, bé nhé!
=l_vitxauxi|Vịt con khác lạ|🐣 🦢|Vịt con lớn lên thành con gì?|🦢 🐔 🦆|Thành thiên nga trắng rất đẹp!
🦆 🥚 🐣|Vịt mẹ ấp trứng. Tách, tách! Các bạn vịt con vàng óng chui ra. Còn một quả trứng to nở sau cùng.
🥚 🦆|Vịt mẹ gõ nhẹ vào vỏ: «Con ơi, ra với mẹ nào!» Mẹ chờ một ngày, rồi hai ngày. Cuối cùng quả trứng cũng nứt ra.
🐥 🐥 🦆|Bạn vịt nở sau cùng to và xám, chẳng giống ai. Các bạn bảo: «Bạn lạ quá!» Vịt xám buồn lắm.
🦆 ❤️|Mẹ ôm vịt xám: «Con khác các bạn, nhưng con của mẹ vẫn rất đáng yêu.»
~🐥 🐥 🐥|Vịt xám bơi rất giỏi, lặn cũng rất giỏi. Nhưng khi chơi trốn tìm, các bạn hay quên gọi. Bạn ngồi bên đám sậy, nhìn mây bay.
🐥 🐸|Bạn Ếch xanh nhảy tới: «Bạn ơi, chơi với tớ không?» Vịt xám vui quá. Hai bạn thi nhau thổi bong bóng nước.
❄️ 🐥|Mùa đông tới, gió lạnh thổi vù vù. Vịt xám kiên nhẫn chờ, bơi một mình trên mặt hồ.
❄️ 👨 🐥|Có bác nông dân đi qua, thấy vịt con lạnh, liền mang về sưởi bên bếp lửa. Vịt xám kêu khe khẽ: «Cháu cảm ơn bác ạ.»
🌿 🐥|Ngày qua ngày, cổ vịt dài ra, lông vịt sáng lên. Nhưng bạn mải bơi, chẳng nhận ra mình đang lớn.
~🌸 🦢|Rồi mùa xuân đến. Vịt xám soi mình xuống nước. Ôi! Ai mà trắng tinh, cổ dài thế kia?
~🦢 🦢 🦢|«Bạn là thiên nga đấy!» Đàn thiên nga gọi. «Bạn bay cùng chúng mình nhé!»
🦆 😮 🦢|Các bạn vịt bơi tới, tròn mắt: «Đẹp quá! Cho chúng tớ xin lỗi vì đã bỏ quên bạn nhé.» Thiên nga cúi cổ, mỉm cười.
🦢 ☁️ 🦆|Thiên nga bay lên cao, vẫy cánh chào mẹ Vịt. Mỗi bạn đẹp theo một cách riêng.
=t_jack|Cây đậu thần|🌱 🏰|Hạt gì mọc lên tận trời?|🫘 🌽 🌻|Hạt đậu thần!
👦 👩 🐄|Có cậu bé Giắc sống với mẹ trong ngôi nhà nhỏ. Nhà nghèo, chỉ còn một con bò già.
👦 🐄 👴|Mẹ bảo Giắc mang bò ra chợ bán. Trên đường, một ông cụ nói: «Đổi cho ta, ta cho cháu năm hạt đậu thần.»
👩 😟 🫘|Giắc mang đậu về. Mẹ buồn quá, ném đậu ra ngoài cửa sổ. Hai mẹ con đi ngủ với cái bụng đói.
🌱 ☁️ 😮|Sáng ra, ôi trời! Cây đậu đã mọc cao vút, xuyên qua cả những đám mây.
👦 🌿 ☁️|Giắc leo lên, leo lên, leo mãi. Trên mây có một toà lâu đài khổng lồ!
🏰 🚪 👦|Cái cửa cao như ngọn núi, cái thìa dài bằng cả chiếc thuyền. Đây là nhà của người khổng lồ.
👣 🏰 👦|Thình, thịch, thình, thịch! Người khổng lồ về. Giắc nấp sau cái ấm trà.
🐔 🥚 ✨|Trên bàn có một cô gà mái đẻ trứng vàng. Cô gà thì thầm: «Ông ấy lấy tôi của làng cậu đấy. Đưa tôi về với!»
👦 🐔 💨|Chờ người khổng lồ ngáy khò khò, Giắc ôm cô gà, rón rén chạy ra, tụt nhanh xuống cây đậu.
👩 🪓 🌱|«Mẹ ơi, lấy rìu cho con!» Hai mẹ con chặt cây đậu. Ầm! Từ đó, người khổng lồ không xuống được nữa.
🐔 🏡 😄|Cô gà được trở về làng. Dân làng cảm ơn, tặng mẹ con Giắc một mảnh vườn xanh tốt.
👦 🌱 🫘|Giắc trồng thật nhiều đậu, loại đậu bình thường thôi. Cậu bảo: «Đậu này không lên tới trời, nhưng nấu xôi ngon lắm!»
=l_cayKhe|Cây khế và chim lớn|🌳 ⭐ 🐦|Người em may cái túi thế nào?|👝 🧳 🛒|Người em chỉ may cái túi nhỏ!
👨 👨 🏡|Ngày xưa có hai anh em. Người anh lấy hết nhà to, ruộng rộng, chỉ để cho em một cây khế.
👨 🌳 💧|Người em không giận. Ngày nào em cũng tưới cây. Cây khế ra quả chín vàng, ngọt lịm.
🌳 ⭐ 👨|Cắt ngang quả khế thì được một ngôi sao. Em hái khế mời trẻ con trong làng. Đứa nào cũng chìa tay: «Cho cháu một ngôi sao!»
🐦 🌳|Một con chim lớn bay tới ăn khế. Em nói: «Chim ơi, nhà tôi chỉ có cây khế này thôi.»
🐦 👝|Chim đáp: «Ăn một quả, trả cục vàng. May túi ba gang, mang đi mà đựng.»
👨 🧵 👝|Em lấy kim chỉ ra may. Ba gang tay, vừa đúng, không hơn. Em nghĩ: «Nhà mình ít người, bấy nhiêu là đủ.»
~🐦 🌊 👨|Chim bay qua núi, bay qua biển xanh. Em ngồi trên lưng chim, gió thổi mát rượi. Bên dưới, sóng trắng nhỏ như những sợi chỉ.
🐦 🏝️ ✨|Tới một hòn đảo đầy vàng! Em nhặt vừa đủ cái túi nhỏ rồi về, chia cho cả người nghèo.
👨 🏡 🌳|Người anh biết chuyện, nói: «Em cho anh cây khế, anh cho em cả nhà lẫn ruộng!» Em bằng lòng. Khế chín, chim lại bay tới, lại hẹn may túi ba gang.
👨 🧳 😮|Nhưng anh tham, may hẳn cái túi thật to. Tới đảo, anh nhét vàng đầy ắp.
👨 🧳 🧳|Chim giục: «Về thôi, trời sắp nổi gió!» Anh vẫn nhặt, nhét cả vào tay áo, ống quần. Đi một bước mà nặng trĩu.
~🐦 💦 👨|Nặng quá! Chim nghiêng cánh, túi vàng rơi tõm xuống biển. Anh ướt sũng, bơi vào bờ.
👨 🤝 👨|Anh ngượng lắm, xin lỗi em. Em nắm tay anh: «Mình ở với nhau, vui hơn cả vàng, anh ạ.»
=v_sontinh|Sơn Tinh, Thuỷ Tinh|⛰️ 🌊|Sơn Tinh làm cho cái gì cao lên?|⛰️ 🏠 🌳|Sơn Tinh làm núi cao lên!
👑 👸|Vua Hùng có cô con gái tên là Mị Nương, xinh đẹp và hiền dịu. Vua muốn chọn cho con một người chồng thật tốt.
⛰️ 🤴 👑|Có hai chàng trai cùng tới. Chàng thứ nhất là Sơn Tinh, ở trên núi cao. Chàng vẫy tay, núi mọc lên!
🌊 🤴 👑|Chàng thứ hai là Thuỷ Tinh, ở dưới biển sâu. Chàng gọi một tiếng, gió tới, mưa tới, sóng tới!
👑 💭|Hai chàng giỏi ngang nhau. Vua bảo: «Sáng mai, ai mang quà tới trước thì được cưới Mị Nương.»
🐘 🐓 🐎|Quà là voi chín ngà, gà chín cựa, ngựa chín hồng mao. Những con vật hiếm lắm!
☀️ 🤴 🐘 🐎|Mặt trời vừa lên, Sơn Tinh đã mang đủ quà tới. Chàng đón Mị Nương về núi.
🌊 😠|Thuỷ Tinh đến sau, không gặp được Mị Nương, giận lắm. Chàng gọi mưa to, gió lớn, nước dâng lên ào ào.
🌊 🌾 ⛰️|Nước ngập ruộng, nước lên tới chân núi. Dân làng lo quá, chạy tới nhờ Sơn Tinh.
⛰️ ⬆️ 🤴|Sơn Tinh nói: «Đừng sợ!» Nước dâng một thước, chàng làm núi cao lên một thước.
🧱 👨 👩 🤴|Dân làng cùng chàng đắp đê, chuyển đất, chuyển đá. Đông tay thì việc gì cũng xong.
🌊 😮‍💨|Mấy ngày sau, Thuỷ Tinh mệt lử, đành rút nước về biển.
🌧️ 🧱 🏡|Nhưng năm nào chàng cũng nhớ chuyện cũ, lại làm mưa bão. Vì thế mọi người luôn nhớ đắp đê thật chắc.
=l_duahau|Sự tích quả dưa hấu|🍉 🏝️|Bên trong quả dưa màu gì?|🟥 🟦 🟪|Ruột dưa màu đỏ tươi!
👨 👩 🏝️|Ngày xưa, chàng Mai An Tiêm cùng vợ con phải ra sống ở một hòn đảo vắng.
~⛵ 👨 👩 👶|Con thuyền đưa cả nhà đi rất lâu. Quanh đảo chỉ có cát trắng, sóng biển và tiếng chim kêu.
🏝️ 👨 💪|An Tiêm không buồn. Chàng nói: «Mình còn đôi tay, mình sẽ làm được.»
🏝️ 🛖 🐟|Chàng chặt cây dựng một túp lều nhỏ. Vợ chàng đan lưới, bắt cá. Các con nhặt vỏ ốc, chơi trên bãi cát.
🐦 🌱|Một hôm, đàn chim bay qua, nhả xuống mấy hạt đen bé xíu. An Tiêm gieo hạt xuống cát và tưới nước mỗi ngày.
🌱 ☀️ 👨|Một ngày, hai ngày, ba ngày. Mầm xanh nhú lên! Lá xoè ra như bàn tay nhỏ. Cả nhà ngồi quanh, ngắm mãi không chán.
🌱 🍉 🍉|Cây bò lan khắp bãi cát, rồi ra những quả xanh to tròn như quả bóng.
🍉 🐦 👶|Đàn chim xuống mổ thử, ăn ngon lành. An Tiêm nghĩ: «Chim ăn được thì người cũng ăn được.» Con trai chàng gõ vào vỏ: cộp, cộp!
🍉 😋|Bổ ra, ruột đỏ tươi, ngọt và mát. Cả nhà reo lên: «Ngon quá!»
~🍉 🌊 ⛵|An Tiêm khắc tên lên vỏ dưa rồi thả xuống biển. Sóng đưa quả dưa đến với mọi người.
⛵ 🍚 🍉|Thuyền buôn ghé vào đảo, đổi gạo, đổi vải lấy dưa. Cả nhà không còn thiếu thứ gì nữa.
⛵ 👑 🍉|Nhà vua ăn dưa, khen An Tiêm giỏi, liền cho thuyền ra đón cả nhà trở về.
👑 👨 🍉|Vua hỏi: «Quả này ở đâu mà ngon thế?» An Tiêm thưa: «Dạ, từ những hạt nhỏ, và nhờ chăm tưới mỗi ngày ạ.»
🍉 🎉|Từ đó, Tết đến nhà nào cũng có dưa hấu đỏ, mong một năm thật nhiều may mắn.
=t_nangtien|Nàng tiên cá nhỏ|🧜‍♀️ 🌊|Nàng tiên cá sống ở đâu?|🌊 ⛰️ 🌵|Nàng sống dưới biển!
~🧜‍♀️ 🐠 🐚|Dưới đáy biển xanh có cung điện bằng san hô. Nàng tiên cá nhỏ sống ở đó cùng cha và các chị.
~🧜‍♀️ 🎵 🐬|Nàng có giọng hát hay nhất đại dương. Nàng hát, cá heo múa theo, sao biển vỗ tay.
~🧜‍♀️ ⛵ 👀|Nàng rất tò mò về mặt đất. Một hôm nàng bơi lên, thấy một con thuyền có chàng hoàng tử trẻ.
~⛈️ ⛵ 🌊|Bỗng bão nổi lên, sóng cao như núi. Hoàng tử rơi xuống biển!
~🧜‍♀️ 🤴 🌊|Nàng ôm lấy chàng, bơi suốt đêm vào bờ, đặt chàng nằm trên bãi cát ấm.
🤴 😴 🧜‍♀️ 🎵|Nàng ngồi hát bên cạnh. Khi hoàng tử tỉnh dậy, nàng ngượng quá, lặn mất. Chàng chỉ nhớ mãi giọng hát ấy.
~🧜‍♀️ 💭 👣|Nàng nhớ hoàng tử, ước gì mình có đôi chân. Bà phù thuỷ biển nói: «Ta cho đôi chân, đổi lấy giọng hát.»
👧 👣 🤴|Nàng đồng ý. Nàng có đôi chân, nhưng không nói được nữa. Hoàng tử gặp nàng trên bãi biển, dắt nàng về chơi.
👧 🐥 🌼|Không có lời, nàng dùng nụ cười và đôi tay. Nàng băng cánh cho chim nhỏ, tưới từng bông hoa héo.
🤴 🐚 👧|Hoàng tử nói: «Người cứu ta chắc cũng tốt bụng như nàng.» Chàng tặng nàng một chiếc vỏ ốc.
🐚 🎵 ✨|Nàng áp vỏ ốc lên môi. Lạ quá! Giọng hát từ biển khơi bay về với nàng. Hoàng tử nhận ra ngay!
👧 🤴 🌊 🐬|Hai người làm một ngôi nhà cạnh bờ biển. Chiều chiều, cha và các chị bơi lên, cả nhà cùng hát.
=l_gachoacao|Gà Trống và Cáo|🐓 🦊|Gà Trống nói ai đang chạy tới?|🐕 🐑 🐄|Gà Trống nói có chó săn đang chạy tới!
🌳 🐓|Gà Trống đậu trên cành cây cao, gáy vang: Ò ó o!
🐓 ☀️ 🐔|Gà có bộ lông đỏ, vàng, xanh, đẹp như chiếc áo ngày Tết. Sáng nào Gà cũng gọi cả làng dậy đi làm.
🦊 🐓|Cáo đi tới, ngọt ngào nói: «Gà ơi, xuống đây mình ôm nhau một cái. Bây giờ ai cũng là bạn rồi!»
🦊 😋|Miệng thì nói ngọt, nhưng bụng Cáo sôi ùng ục. Cái đuôi Cáo cứ ve vẩy, ve vẩy, mắt thì nhìn Gà chằm chằm.
🐓 💭|Gà nghĩ: «Mình chưa quen bạn Cáo này. Mẹ dặn không đi theo người lạ.»
🐓 🦊|Gà không cãi, cũng không xuống. Gà hỏi: «Thật thế hả bác Cáo? Tin vui ấy ai bảo bác vậy?» Cáo ấp úng: «Ờ, thì ai cũng bảo thế!»
🐓 👀|Gà nhìn ra xa rồi nói: «Ồ, vui quá! Có hai bác chó săn đang chạy tới. Mình đợi các bác rồi cùng ôm nhé!»
🦊 😨|Cáo giật mình: «Thôi, thôi, tôi bận rồi!»
🐓 😄 🦊|Gà hỏi: «Ơ, sao bác không ở lại? Bây giờ ai cũng là bạn rồi cơ mà!» Cáo lắp bắp: «Chắc hai bác chó chưa nghe tin ấy đâu!»
🦊 💨|Cáo chạy biến vào rừng, chẳng dám ngoái lại.
🐓 🐔 🐥|Gà mẹ và gà con chạy ra hỏi chuyện. Gà Trống kể lại, rồi dặn các con: «Người lạ nói ngọt đến mấy, mình cũng phải hỏi ba mẹ trước nhé.»
🌳 🐓 ☀️|Gà Trống cười, vỗ cánh phành phạch và gáy: Ò ó o! Ở trên cao an toàn thật là vui.
=v_rongtien|Con Rồng cháu Tiên|🐉 🧚|Mẹ Âu Cơ sinh ra gì?|🥚 🍎 🌸|Một trăm quả trứng!
🐉 🌊|Ngày xưa, dưới biển có chàng Lạc Long Quân thuộc nòi Rồng, khoẻ mạnh và hay giúp mọi người.
🧚 ⛰️ 🌸|Trên núi có nàng Âu Cơ thuộc dòng Tiên, xinh đẹp, thích ngắm hoa thơm cỏ lạ.
🐉 ❤️ 🧚|Hai người gặp nhau, thương nhau, rồi nên vợ nên chồng. Họ sống trong một cung điện đẹp.
🧚 🥚 🥚 🥚|Ít lâu sau, Âu Cơ sinh ra một cái bọc. Trong bọc có một trăm quả trứng. Một trăm quả, nhiều ơi là nhiều!
🐣 👶 👶 👶|Tách, tách, tách! Trứng nở ra một trăm em bé hồng hào, lớn nhanh, khoẻ mạnh.
🍚 👶 👶 😄|Bữa cơm nào cũng đông vui như hội. Một trăm cái bát, một trăm đôi đũa!
🐉 🌊 😔|Nhưng Rồng thì nhớ biển, Tiên thì nhớ núi. Lạc Long Quân nói: «Chúng ta chia các con ra hai nơi nhé.»
🌊 👦 👦 🐉|Năm mươi người con theo cha xuống biển, học bơi, học chài lưới.
⛰️ 👧 👦 🧚|Năm mươi người con theo mẹ lên núi, học trồng lúa, học làm nhà.
🐉 🤝 🧚|Cha mẹ dặn: «Dù ở xa, khi có việc cần, các con nhớ giúp đỡ nhau.»
👑 ⛰️|Người con cả lên làm vua, gọi là Hùng Vương, dựng nên nước ta đầu tiên.
👧 👦 ❤️|Vì vậy, người Việt Nam mình gọi nhau là đồng bào, nghĩa là cùng sinh ra từ một bọc. Bé cũng là con Rồng cháu Tiên đấy!
=l_deconnghe|Dê con nghe lời mẹ|🐐 🐐 🚪|Dê con nhận ra mẹ nhờ gì?|🎵 🎈 🍎|Nhờ tiếng hát của mẹ!
🐐 🐐 🐐|Dê mẹ đi hái cỏ. Mẹ dặn: «Ở nhà, các con chỉ mở cửa khi nghe mẹ hát nhé!»
🐐 🌿 👋|Các con đồng thanh: «Vâng ạ!» Mẹ thơm từng đứa một, khoác giỏ lên vai rồi đi ra đồng cỏ.
🐐 🎵|Mẹ hát: «Dê con ngoan ngoãn, mau mở cửa ra, mẹ đã về nhà, cho con bú sữa.»
^🐐 🐐 🧩|Ở nhà, dê anh xếp hình, dê em tô màu. Dê út ngồi bên cửa sổ, lẩm nhẩm hát lại bài hát của mẹ cho khỏi quên.
🚪 🐺|Sói đứng ngoài cửa, giả giọng: «Mẹ về đây, mở cửa mau!» Giọng Sói ồm ồm.
^🐐 🐐 🙅|Dê con nói: «Không phải mẹ! Giọng mẹ tôi trong và ngọt cơ.»
🐺 🍯|Sói về uống mật ong cho giọng ngọt hơn. Sói quay lại, hát thử. Nhưng Sói hát sai lời, mẹ có bao giờ hát thế đâu!
🚪 🐺 🐾|Sói thò chân vào khe cửa. Dê con nhìn: «Không phải mẹ! Chân mẹ tôi trắng cơ.»
🐺 🥣|Sói chạy đi nhúng chân vào bột mì. Nhưng trời đổ mưa, bột trôi mất, bàn chân lại đen sì như cũ.
🐺 💨|Sói nói thế nào các bạn cũng không mở. Sói chán quá, bỏ đi mất.
^🐐 🤝 🐐|Các bạn dê đẩy ghế chặn cửa, rồi nắm tay nhau thật chặt. Dê anh nói nhỏ: «Mình ở cạnh nhau, không sợ gì hết.»
🐐 🎵 🐐|Rồi mẹ về, hát thật hay. Đúng giọng mẹ rồi! Các con mở cửa, ôm mẹ thật chặt.
^🐐 ❤️ 🐐 🐐|Mẹ khen: «Các con giỏi lắm! Không mở cửa cho người lạ là đúng.»
=t_nhacsi|Những nhạc sĩ thành Bremen|🐴 🐶 🐱 🐓|Bạn nào đứng trên cùng?|🐓 🐴 🐶|Bạn Gà Trống đứng trên cùng!
🐴 😔|Có bác Lừa già không kéo nổi xe nữa. Bác nghĩ: «Mình sẽ tới thành phố làm nhạc sĩ!»
🐴 🐶|Giữa đường, bác gặp anh Chó đang thở dài. «Tôi già rồi, chạy chậm rồi.» Lừa bảo: «Đi làm nhạc sĩ với tôi!»
🐴 🐶 🐱|Rồi họ gặp cô Mèo buồn thiu. «Tôi không bắt được chuột nữa.» «Đi với chúng tôi, cô hát hay mà!»
🐴 🐶 🐱 🐓|Rồi họ gặp anh Gà Trống gáy vang. Thế là bốn bạn cùng lên đường.
*🌳 🏠 💡|Trời tối, bốn bạn thấy ánh đèn trong một ngôi nhà nhỏ. Đi suốt ngày, bụng ai cũng đói.
^🥷 🥷 🍗 🍞|Nhìn qua cửa sổ, họ thấy mấy tên trộm đang ngồi ăn. Trên bàn đầy bánh, đầy thịt, toàn đồ lấy của người khác.
*🐴 🐶 🐱 🐓|Bác Lừa có một ý. Chó đứng trên lưng Lừa, Mèo đứng trên lưng Chó, Gà đậu trên đầu Mèo.
🎵 🐴 🐶 🐱 🐓|Một, hai, ba, hát! Í o! Gâu gâu! Meo meo! Ò ó o!
🥷 😱 💨|Bọn trộm tưởng có con quái vật bốn đầu. Chúng sợ quá, chạy thẳng vào rừng.
^🐴 🐶 🐱 🐓 🍞|Bốn bạn vào nhà, ăn một bữa thật no. Mèo nằm bên bếp, Chó nằm sau cửa, Lừa nằm ngoài sân, Gà đậu trên xà.
*🥷 👣 🐱 😾|Nửa đêm, một tên trộm quay lại. Mèo cào, Chó sủa, Lừa đá, Gà gáy! Hắn chạy một mạch, không dám về nữa.
🏡 🎵 😄|Bốn bạn ở lại ngôi nhà ấy, ngày nào cũng hoà nhạc. Ai cũng có việc mình làm được, dù già hay trẻ.
=l_cuoi|Chú Cuội trên cung trăng|🌕 🌳|Chú Cuội đang ở đâu?|🌕 🌊 🏠|Chú Cuội ở trên mặt trăng!
👨 🌳|Ngày xưa, chú Cuội tìm được một cây đa quý. Lá đa có thể chữa bệnh cho mọi người.
👨 🐅 🌿|Hôm ấy chú thấy một con hổ con bị đau. Hổ mẹ nhai lá đa đắp cho con. Lạ quá, hổ con khoẻ lại ngay, chạy nhảy tung tăng.
🌳 👨 🏡|Chú mang cây về trồng trong vườn. Ai ốm, chú hái lá đến cho. Ai cũng quý chú.
👧 🌳 👨|Có em bé bị ngã đau chân, chú đắp lá là đi được. Có bà cụ ho mãi, chú nấu lá là hết ho. Ai cũng gọi chú là chú Cuội tốt bụng.
🌳 💧|Chú dặn cả nhà: «Tưới cây bằng nước sạch nhé, kẻo cây bay lên trời!»
🌳 👨 😊|Chú chăm cây như chăm bạn. Đi đâu về, chú cũng ghé thăm cây trước rồi mới vào nhà.
*🌳 ☁️|Một hôm, cả nhà quên mất lời dặn. Cây đa rung rung, bật rễ, rồi từ từ bay lên.
*👨 🌳 ☁️|Chú Cuội vừa về tới. Chú chạy lại nắm lấy rễ cây. Cây kéo chú bay lên, lên cao mãi.
*👨 📢 🌳|Chú gọi: «Cây ơi, ở lại với ta!» Nhưng cây đã lên cao hơn mái nhà, cao hơn ngọn tre, cao hơn cả đám mây.
*🌕 🌳 👨|Cây bay tới tận mặt trăng. Chú Cuội ngồi dưới gốc đa, nhìn xuống mỉm cười.
*🌕 🐇 👨|Trên trăng có bạn Thỏ Ngọc trắng muốt. Thỏ chạy ra chào chú. Từ đó chú có bạn, đêm nào cũng kể chuyện cho Thỏ nghe.
*🌕 👧 🏮|Đêm rằm Trung thu, con nhìn lên trăng nhé. Có phải chú Cuội đang vẫy tay với con không?
=v_tamcam|Cô Tấm và đôi giày thêu|👧 👠|Cô Tấm đánh rơi cái gì?|👠 🧢 🎒|Cô Tấm đánh rơi một chiếc giày!
👧 🧹 🏡|Ngày xưa có cô Tấm hiền lành, chăm chỉ. Mẹ mất sớm, Tấm ở với dì và em Cám. Việc gì trong nhà Tấm cũng làm.
👧 🦐 🧺|Một hôm, hai chị em đi bắt tép. Tấm bắt được đầy giỏ, Cám mải chơi nên giỏ trống không.
👧 😢 🧺|Cám lừa chị đi gội đầu rồi trút hết tép của chị. Tấm quay lại, ngồi khóc hu hu.
👴 ✨ 👧|Ông Bụt hiện lên: «Vì sao con khóc?» Bụt bảo Tấm nhìn vào giỏ. Còn một con cá bống nhỏ!
~🐟 👧 🍚|Tấm nuôi bống trong giếng, ngày nào cũng cho bống ăn cơm và trò chuyện. Bống là bạn thân của Tấm.
👑 🎉 🥁|Nhà vua mở hội, cả làng nô nức đi xem. Dì trộn thóc với gạo, bắt Tấm nhặt xong mới được đi.
🐦 🐦 🌾 👧|Tấm lại khóc. Bụt gọi đàn chim sẻ xuống nhặt giúp. Loáng một cái, thóc ra thóc, gạo ra gạo!
👗 👠 🐎 ✨|Bụt còn cho Tấm một bộ áo đẹp, một đôi giày thêu và một con ngựa hồng.
👧 🐎 👠 🌊|Đi qua cầu, Tấm đánh rơi một chiếc giày xuống nước, không kịp nhặt lên.
👑 👠 😮|Vua nhặt được giày: «Chiếc giày xinh quá! Ai đi vừa, ta sẽ mời làm hoàng hậu.» Ai thử cũng không vừa.
👧 👠 👑|Đến lượt Tấm. Vừa như in! Tấm lấy trong túi ra chiếc giày còn lại. Đúng là một đôi!
👸 👑 🐦 ❤️|Tấm về cung, sống vui vẻ. Người hiền lành, chăm chỉ luôn có nhiều bạn tốt giúp đỡ.
=l_khanDo|Cô bé khăn đỏ|👧 🧺|Khăn đỏ mang gì cho bà?|🧺 🎈 ⚽|Một giỏ bánh thật ngon!
👧 🧺|Có một cô bé hay quàng khăn đỏ. Mẹ nhờ em mang giỏ bánh sang biếu bà.
👧 🧣 👵|Chiếc khăn ấy bà đan tặng em. Khăn mềm và ấm, em quàng cả ngày. Cả làng gọi em là Khăn Đỏ.
👩 👧|Mẹ dặn: «Con đi đường thẳng, đừng la cà và đừng nói chuyện với người lạ nhé!»
👧 🌳 🐿️|Khăn Đỏ vâng dạ rồi lên đường. Em vừa đi vừa hát. Bạn Sóc trên cây cũng nhảy theo, chuyền từ cành này sang cành khác.
🌳 🌼 👧|Trong rừng nhiều hoa đẹp quá. Khăn đỏ quên lời mẹ, rẽ vào hái hoa.
👧 💐 🦋|Một bông hồng, hai bông tím, ba bông vàng. Em nghĩ: «Mang hoa về, chắc bà thích lắm!» Em đi mỗi lúc một xa con đường.
🐺 👧|Sói đến hỏi: «Cháu đi đâu đấy?» Khăn đỏ kể: «Cháu sang nhà bà, ở cuối đường ạ.»
🐿️ 😟 👧|Sóc lo quá, gọi khẽ: «Khăn Đỏ ơi, đó là người lạ mà!» Khăn Đỏ giật mình, nhớ ra lời mẹ, liền chạy nhanh về lại con đường.
🏡 🐺|Sói chạy trước tới nhà bà. Bà nhìn qua cửa sổ, thấy Sói thì khoá cửa thật chặt rồi gọi bác thợ rừng.
🐺 🚪 👵|Cốc, cốc, cốc! Sói giả giọng: «Bà ơi, cháu đây!» Bà đáp: «Giọng cháu bà trong trẻo cơ. Bà không mở đâu!»
🧔 🐺 💨|Bác thợ rừng chạy tới, quát to một tiếng. Sói sợ quá, chạy mất hút.
^👵 👧 🧔 🧺|Khăn đỏ tới nơi, ôm chầm lấy bà. Bà cháu mời bác thợ rừng cùng ăn bánh.
^👧 ❤️ 👵|Khăn đỏ nói: «Từ nay cháu nhớ lời mẹ, đi đường không la cà nữa ạ.»
=t_thogiay|Ông thợ giày và chú tí hon|👞 🧝|Ai làm giày giúp ông ban đêm?|🧝 🐻 🤖|Các chú tí hon!
👴 👞 👵|Có ông thợ giày rất khéo tay, nhưng nghèo quá. Một hôm, trong nhà chỉ còn đủ da để làm một đôi giày.
*👴 ✂️ 💤|Ông cắt da cẩn thận, đặt lên bàn: «Mai mình khâu tiếp.» Rồi ông bà đi ngủ.
👴 👞 😮|Sáng ra, ông dụi mắt. Đôi giày đã làm xong rồi! Mũi khâu nhỏ xíu, đều tăm tắp.
👨 👞 💰|Một người khách thích quá, trả thật nhiều tiền. Ông mua được da cho hai đôi.
👞 👞 👴|Tối ấy ông cắt da cho hai đôi. Sáng ra, hai đôi giày xong xuôi! Hôm sau là bốn đôi!
👵 💭 👴|Bà nói: «Ai giúp mình thế nhỉ? Đêm nay mình thức xem sao.» Ông bà nấp sau tấm rèm.
*🧝 🧝 👞|Nửa đêm, hai chú tí hon nhảy ra: khâu, gõ, đánh bóng! Tách, tách, cộc, cộc! Loáng cái đã xong.
*👵 🥺 🧝|Bà thì thầm: «Tội nghiệp, trời rét mà các chú mặc phong phanh quá.»
👵 🧵 👕 👖|Hôm sau, bà may hai bộ áo quần bé xíu. Ông làm hai đôi giày nhỏ bằng ngón tay cái.
*🎁 🧝 😄|Tối đến, trên bàn không có da, chỉ có quà. Các chú tí hon mặc thử, vừa khít! Các chú vừa hát vừa nhảy.
*🧝 👋 🌙|Các chú vẫy tay qua cửa sổ rồi tung tăng đi dưới ánh trăng.
👴 👵 👞 ❤️|Từ đó, cửa hàng của ông bà lúc nào cũng đông khách. Được ai giúp, mình nhớ nói cảm ơn nhé!
=l_vekien|Ve Sầu và Kiến|🐜 🎻|Mùa hè, bạn Kiến làm gì?|🌾 🎻 💤|Kiến chăm chỉ tha hạt về tổ!
☀️ 🎻 🦗|Mùa hè, Ve Sầu ngồi trên cành cây, hát suốt ngày: ve ve ve!
🐜 🌾 🐜|Dưới đất, các bạn Kiến tha từng hạt gạo về tổ. Ve gọi: «Nghỉ đi, hát với mình!»
🐜 🐜 🌾|Mười bạn Kiến đi thành một hàng thẳng tắp. Bạn đi trước mệt, bạn đi sau đỡ một tay. Hây dô, hây dô!
🐜 🌾|Kiến nói: «Mình cất đồ ăn cho mùa đông đã. Bạn cũng cất đi nhé!» Ve bảo: «Còn lâu mà!»
🍂 🦗 🎻|Mùa thu, lá vàng bắt đầu rơi. Kiến nhắc: «Ve ơi, sắp lạnh rồi đấy!» Ve đáp: «Để mai mình làm!» Rồi ngày mai, Ve lại quên.
❄️ 🌬️ 🦗|Rồi mùa đông đến. Gió lạnh, cây trụi lá. Ve vừa đói vừa rét.
❄️ 🦗 😢|Ve tìm khắp nơi, không còn một chiếc lá non nào. Cây đàn cũng lạnh cóng, chẳng kêu được nữa. Ve ước gì mình đã nghe lời bạn.
🚪 🦗 🐜|Ve gõ cửa nhà Kiến: cốc, cốc, cốc. «Bạn ơi, cho mình vào với.»
^🐜 🐜 💭|Các bạn Kiến nhìn nhau. Bạn Kiến út nói: «Mùa hè, nhờ Ve hát mà mình tha gạo đỡ mệt. Mình giúp Ve nhé!»
^🐜 🍚 🦗|Kiến mở cửa, mời Ve bát cháo nóng. Ve cảm động lắm.
^🦗 🙇 🐜|Ăn xong, Ve khẽ nói: «Mình xin lỗi vì đã không nghe các bạn. Sang năm mình sẽ cùng làm.» Kiến gật đầu: «Hứa nhé!»
^🦗 🎻 🐜|Ve đàn cho cả nhà Kiến nghe. Mùa đông bỗng ấm và vui hẳn lên.
☀️ 🦗 🌾 🐜|Hè năm sau, Ve vừa hát vừa cùng Kiến tha hạt. Làm xong rồi chơi, thích hơn nhiều!
=v_sodua|Chàng Sọ Dừa|🥥 🐄|Sọ Dừa chăn con gì cho phú ông?|🐄 🐥 🐷|Sọ Dừa chăn đàn bò!
👵 🥥 ☀️|Ngày xưa có bà mẹ nghèo đi làm giữa trưa nắng. Khát quá, bà uống nước trong một cái sọ dừa bên gốc cây.
🥥 👀 👵|Về nhà, bà sinh ra một em bé tròn vo như quả dừa, không tay, không chân. Bé nói: «Mẹ ơi, mẹ đừng buồn, mẹ nuôi con nhé!»
👵 ❤️ 🥥|Bà thương con lắm, đặt tên là Sọ Dừa. Sọ Dừa lăn quanh nhà, nói cười vui vẻ.
🥥 🐄 🐄|Lớn lên, Sọ Dừa xin đi chăn bò cho phú ông. Ai cũng ngạc nhiên: không có tay chân thì chăn làm sao?
🥥 🐄 🌿 😄|Thế mà chàng chăn rất giỏi. Con bò nào cũng béo tròn, bụng no căng.
👧 👧 👧 🍚|Nhà phú ông có ba cô con gái, thay nhau mang cơm ra đồng. Hai cô chị hay chê bai. Chỉ có cô út lễ phép, tử tế.
🎵 🌳 👧|Một hôm, cô út nghe tiếng sáo véo von. Cô nhìn qua bụi cây, thấy một chàng trai khôi ngô đang thổi sáo cho bò nghe.
👨 🥥 ✨|Thì ra đó chính là Sọ Dừa! Có tiếng động, chàng lại biến thành quả dừa tròn.
👵 🎁 👧|Mẹ sang hỏi cưới cho con. Hai cô chị bĩu môi. Cô út cúi đầu, mỉm cười đồng ý.
🎉 👨 👧|Ngày cưới, Sọ Dừa bỏ lớp vỏ, thành chàng trai tuấn tú. Cả làng vỗ tay reo mừng.
👨 📖 👑|Chàng chăm học, thi đỗ trạng nguyên, được vua khen ngợi.
👨 ❤️ 👧 👵|Hai vợ chồng đón mẹ về ở cùng. Đừng nhìn vẻ ngoài mà chê ai, tấm lòng mới là điều quý, bé nhé!
=l_chancuu|Cậu bé chăn cừu|👦 🐑|Cậu bé chăn con gì?|🐑 🐷 🦆|Cậu bé chăn đàn cừu!
👦 🐑 🐑|Có một cậu bé chăn cừu trên đồi. Ngồi một mình mãi, cậu thấy buồn.
👦 🐑 🌿|Đàn cừu có mười con, lông trắng như bông. Ngày nào chúng cũng gặm cỏ, kêu be be. Cậu bé đếm cừu, đếm mây, rồi chẳng biết làm gì nữa.
👦 📢 🐺|Cậu nghĩ ra một trò. Cậu hét to: «Sói! Sói đến!» Các bác trong làng vội chạy lên đồi.
👨 💨 ⛰️|Bác thợ rèn bỏ búa, cô bán bánh bỏ khay bánh, ông cụ chống gậy. Ai cũng lo cho cậu, chạy đến toát mồ hôi.
👨 👩 😕|Không có Sói nào cả. Cậu bé cười khanh khách. Các bác mệt lắm, đi về.
👦 📢|Hôm sau cậu lại hét: «Sói đến!» Các bác lại chạy lên. Lại không có Sói.
👵 😟 👦|Bà cụ trong làng bảo: «Cháu ơi, nói dối nhiều lần, đến lúc nói thật sẽ không ai tin nữa.» Cậu bé cúi mặt, nhưng rồi lại quên.
🐺 🐑 👦|Rồi một hôm, Sói đến thật. Cậu hét: «Sói! Sói thật đấy!» Nhưng chẳng ai tin nữa.
👦 😢 📢|Cậu gọi khản cả giọng. Dưới làng, mọi người lắc đầu: «Lại đùa đấy thôi!» Cậu bé ngồi một mình, thấy sợ và buồn lắm.
🐕 🐺 🐑|May có chó nhỏ dũng cảm. Chó sủa vang: Gâu, gâu, gâu! Sói khựng lại một chút.
👦 🐑 🌳|Cậu cùng chó nhỏ lùa đàn cừu chạy nhanh về làng. May quá, cừu không mất con nào.
👦 🙇 👨|Cậu bé xin lỗi các bác: «Cháu không nói dối nữa ạ.»
👦 👨 ❤️|Các bác xoa đầu cậu. Từ đó cậu luôn nói thật, và cậu gọi là ai cũng tới.
=t_banhgung|Bánh gừng chạy trốn|🍪 🏃|Chiếc bánh làm bằng gì?|🫚 🥕 🍅|Bánh làm bằng gừng thơm!
👵 🍪 🔥|Bà cụ nướng một chiếc bánh gừng hình cậu bé: mắt bằng nho khô, khuy áo bằng kẹo đỏ.
🍪 😄 💨|Cửa lò vừa mở, bánh gừng nhảy phắt ra: «Chạy thôi, chạy thôi, chẳng ai bắt được tôi!»
👵 👴 🍪|Bà cụ chạy theo, ông cụ chạy theo. Bánh gừng chạy nhanh hơn: «Chẳng ai bắt được tôi!»
🐄 🍪|Gặp bác Bò. Bác Bò nói: «Thơm quá, đứng lại nào!» Bánh gừng cười: «Chẳng ai bắt được tôi!»
🐴 🐄 🍪|Gặp anh Ngựa. Anh Ngựa cũng chạy theo. Bánh gừng vẫn hát: «Chạy thôi, chạy thôi, chẳng ai bắt được tôi!»
~🍪 🌊 😟|Nhưng rồi trước mặt là con sông. Bánh gừng mà ướt thì mềm nhũn ra mất!
🦊 🍪 🌊|Một bạn Cáo đi tới: «Trèo lên đuôi tớ, tớ chở qua sông cho.»
~🦊 🍪|Nước sâu dần. Cáo bảo: «Trèo lên lưng tớ nào. Trèo lên mũi tớ nào.»
~🍪 💭 🦊|Bánh gừng nhìn hàm răng Cáo và nghĩ: «Ơ, sao bạn ấy cứ liếm mép thế?»
🍪 🌿 💨|Tới sát bờ, bánh gừng nhảy một cái thật xa lên bãi cỏ. Hú vía! Cáo đớp trượt, uống một ngụm nước.
🍪 👵 👴|Bánh gừng thấm mệt, chạy về với bà: «Cháu xin lỗi. Ngoài kia rộng quá, cháu nhớ nhà.»
^👵 🍪 🍪 🏡|Bà cười, nướng thêm một cô bánh gừng làm bạn với cậu, và làm cả một ngôi nhà bánh thật xinh.
=l_trikhon|Trí khôn của Thỏ|🐰 🐯|Thỏ rủ Hổ nhìn xuống đâu?|🕳️ ☁️ 🌳|Nhìn xuống cái giếng sâu!
🐯 🌳|Trong rừng có bác Hổ hay bắt nạt. Bác bắt các bạn ngày nào cũng phải mang đồ ăn tới.
🐿️ 🦌 😟|Các bạn trong rừng lo lắm. Sóc phải góp hạt dẻ, Nai phải góp cỏ non. Ai cũng đói mà không dám nói.
🐰 💭|Đến lượt Thỏ. Thỏ đi thật chậm, vừa đi vừa nghĩ một mẹo.
🐰 🌳 🕳️|Đi qua khu đất trống, Thỏ dừng lại bên một cái giếng cũ. Thỏ nhìn xuống, thấy một bạn Thỏ khác nhìn lên. À, là bóng của mình! Thỏ mỉm cười.
🐯 😠 🐰|Hổ gầm: «Sao đến muộn thế?» Thỏ đáp: «Dạ, cháu gặp một bác Hổ khác. Bác ấy bảo mình mới là chúa rừng.»
🐯 😤|Hổ dậm chân thình thịch: «Khu rừng này chỉ có một chúa rừng là ta thôi!» Lá cây rung rào rào.
🐯 🐰 💨|Hổ tức lắm: «Dẫn ta tới đó!» Thỏ dẫn Hổ đến bên một cái giếng.
🐰 ☝️ 🕳️|Thỏ chỉ tay: «Dạ, bác ấy ở dưới kia ạ. Bác nhìn thử xem.» Thỏ đứng nép sau một hòn đá, nín cười.
🕳️ 🐯|Hổ nhìn xuống. Dưới nước cũng có một bác Hổ đang nhìn lên! Hổ gầm, bác kia cũng gầm.
~🐯 💦|Hổ nhảy ùm xuống. Ôi, chỉ là bóng của mình! Hổ ướt như chuột lột.
~🐯 😰 💦|Nước lạnh ngắt. Hổ bơi vòng quanh, bám mãi vào thành giếng trơn tuột. Lúc này bác chẳng còn oai chút nào.
🐰 🪢 🐯|Hổ xin: «Kéo bác lên với, bác không bắt nạt ai nữa.» Các bạn thả dây kéo Hổ lên.
🐰 🐯 🎉|Hổ giữ lời hứa. Thỏ nhỏ mà thông minh, giúp cả khu rừng được vui.
=v_thachsanh|Thạch Sanh|🪓 🎸|Thạch Sanh gảy cái gì?|🎸 🥁 🎺|Thạch Sanh gảy cây đàn thần!
👨 🪓 🌳|Ngày xưa có chàng Thạch Sanh mồ côi, sống một mình dưới gốc đa. Chàng khoẻ mạnh, hiền lành, ngày ngày lên rừng kiếm củi.
👨 🤝 👨|Có người bán rượu tên là Lý Thông tới rủ chàng làm anh em. Thạch Sanh có người thân, mừng lắm.
🐍 😨 🏘️|Trong vùng có một con trăn khổng lồ hay phá làng. Ai cũng sợ, không dám ra khỏi nhà.
👨 🪓 🐍|Thạch Sanh cầm rìu, một mình đuổi được trăn. Nhưng Lý Thông lại nhận đó là công của mình.
🦅 👸 ☁️|Rồi một con đại bàng bắt công chúa bay đi. Thạch Sanh lần theo dấu, tìm tới tận hang sâu.
👨 🪢 👸|Chàng cứu được công chúa, buộc dây cho nàng lên trước. Lý Thông kéo công chúa lên rồi lấp cửa hang, bỏ chàng ở lại.
~👨 🤴 🐟|Trong hang, chàng cứu thêm con trai vua Thuỷ Tề. Vua cảm ơn, tặng chàng một cây đàn thần.
👸 🤐 👑|Từ ngày về cung, công chúa buồn quá, chẳng nói một lời nào. Vua lo lắm.
🎸 🎵 👨|Bỗng có tiếng đàn vang lên: tích tịch tình tang! Tiếng đàn kể hết mọi chuyện.
👸 😄 👑|Nghe tiếng đàn, công chúa mỉm cười, nói: «Cha ơi, đó mới là người đã cứu con!»
👨 👸 🎉|Vua mời Thạch Sanh vào cung. Chàng tha lỗi cho Lý Thông, rồi cưới công chúa.
🍚 👨 😋|Chàng có một niêu cơm nhỏ, ăn mãi không hết, mời ai cũng đủ. Người tốt bụng thì niềm vui cũng đầy mãi như thế.
=l_huounaimua|Hươu, Nai và cơn mưa|H N 🌧️|Hai chị em trú mưa dưới gì?|🍄 🚗 🛏️|Dưới một cây nấm thật to!
H N 🌼|Chị Hươu dắt em Nai ra đồng hái hoa. Hoa vàng, hoa trắng, hoa tím, đẹp quá!
🦋 N 🌼|Em Nai đuổi theo con bướm trắng, cười khanh khách. Chị Hươu kết một vòng hoa, đội lên đầu em. «Em giống công chúa quá!»
☁️ H N|Bỗng mây đen kéo đến. Lộp bộp! Lộp bộp! Trời mưa rồi.
💨 🌼 H|Gió thổi vù vù, hoa cỏ nghiêng ngả. Con bướm trắng cũng vội bay đi tìm chỗ trú.
🌧️ N|Em Nai sợ, mắt rơm rớm. Chị Hươu nắm tay em: «Có chị đây. Mình tìm chỗ trú nhé.»
H N 🌧️ 🌳|Chị Hươu cởi khăn che cho em. Hai chị em chạy qua gốc cây nhỏ, vẫn ướt. Chạy qua bụi cỏ, vẫn ướt.
🌧️ 🍄 H N|Kia rồi, một cây nấm to như chiếc ô! Hai chị em chui vào, ngồi sát bên nhau.
🐸 🌧️ 🍄 🐌|Bạn Ếch và bạn Ốc Sên cũng tới. «Vào đây, vẫn còn chỗ!» chị Hươu gọi.
🍄 🐸 🐌|Ếch ngồi bên trái, Ốc Sên ngồi bên phải. Chật một chút nhưng ấm lắm. Em Nai không sợ nữa, còn dạy Ốc Sên đếm giọt mưa: một, hai, ba!
🍄 🎵 🐸|Các bạn cùng hát theo tiếng mưa: tí tách, tí tách, ộp ộp!
⛈️ N H|Đùng! Có tiếng sấm. Em Nai ôm chặt chị. Chị bảo: «Đó là mây gõ trống đấy em!» Thế là cả nhóm gõ trống theo: đùng, đùng!
🌈 H N|Mưa tạnh. Trên trời hiện ra chiếc cầu vồng bảy màu. Em Nai cười: «Mưa cũng vui, chị nhỉ!»
H N 🏡 👩|Hai chị em về nhà, kể cho mẹ nghe. Mẹ lau tóc cho cả hai, rồi thơm mỗi bạn một cái thật kêu.
=t_hatdau|Công chúa và hạt đậu|👸 🫛|Dưới lớp nệm có gì?|🫛 🪨 🧸|Có một hạt đậu bé xíu!
🤴 🏰|Có chàng hoàng tử muốn tìm một nàng công chúa thật sự. Chàng đi khắp thế giới.
🤴 👸 👸 😕|Gặp ai chàng cũng thấy chưa đúng. Người thì hay cáu, người thì hay khoe. Chàng buồn bã trở về.
*⛈️ 🏰|Một đêm mưa to gió lớn, sấm chớp đùng đùng. Cốc, cốc, cốc! Có người gõ cổng lâu đài.
*👧 🌧️ 🚪|Ngoài cửa là một cô gái ướt sũng, nước chảy từ tóc xuống giày. Cô nói: «Cháu là công chúa ạ.»
👑 👵 💭|Hoàng hậu nghĩ: «Để ta thử xem.» Bà không nói gì, đi vào phòng ngủ.
^🫛 🛏️ 👵|Bà đặt một hạt đậu nhỏ xíu lên giường, rồi chồng lên trên hai mươi tấm nệm thật dày!
^🛏️ 🪜 👧|Giường cao tới nỗi cô gái phải trèo thang mới lên được. «Chúc cháu ngủ ngon!»
☀️ 👵 👧|Sáng hôm sau, hoàng hậu hỏi: «Cháu ngủ có ngon không?»
👧 🥱 🛏️|Cô gái lễ phép đáp: «Cháu cảm ơn bà cho cháu trú mưa. Nhưng có cái gì cưng cứng, cháu trở mình suốt đêm ạ.»
👵 😄 🫛|Hoàng hậu reo lên: «Qua hai mươi tấm nệm mà vẫn thấy hạt đậu! Đúng là một nàng công chúa tinh ý.»
🤴 👸 💬|Hoàng tử trò chuyện với nàng cả buổi. Nàng vừa thật thà, vừa vui tính. Chàng thích nàng lắm!
🎉 👸 🤴 🫛|Hai người làm đám cưới. Còn hạt đậu thì được đặt trong viện bảo tàng, cho mọi người tới xem.
=l_huouchiaqua|Hươu chia táo|H 🍎 N|Hươu chia cho em Nai mấy quả táo?|2️⃣ 4️⃣ 1️⃣|Mỗi bạn hai quả, bằng nhau!
H 🍎 🍎|Chị Hươu nhặt được bốn quả táo đỏ. Một, hai, ba, bốn!
🌳 🍎 H|Sáng nay gió to, táo trong vườn rụng xuống cỏ. Hươu nhặt táo, lau vào áo cho bóng loáng. Thơm ơi là thơm!
H 🍎 🍎 🍎 N 🍎|Hươu giữ ba quả, đưa em Nai một quả. Em Nai nhìn, không nói gì, mắt hơi buồn.
N 🍎 😔|Em Nai cầm quả táo, xoay đi xoay lại. Em nhìn ba quả của chị, rồi nhìn một quả của mình. Em nói nhỏ xíu: «Em cảm ơn chị.»
H 💭|Hươu nghĩ: «Nếu mình chỉ có một quả, mình cũng buồn.»
H 🍎 🍎 🍎|Hươu cắn thử một miếng táo. Lạ quá, táo ngọt mà ăn chẳng thấy ngon. Hươu bỏ xuống, nghĩ thêm một lúc nữa.
H 🍎 🍎 N 🍎 🍎|Hươu đưa thêm cho em một quả. Bây giờ chị hai quả, em hai quả. Bằng nhau rồi!
N 🥰 H|Em Nai ôm cổ chị: «Em yêu chị!» Hươu thấy trong lòng ấm áp.
H 😋 N|Hai chị em ngồi dưới gốc cây, cùng cắn táo: rộp, rộp! Bây giờ táo ngọt hơn hẳn. Nước táo dính đầy hai má em Nai.
🐿️ H N|Bạn Sóc đi qua, bụng kêu ọc ọc. Hai chị em nhìn nhau rồi mỗi người cho Sóc một quả.
🐿️ 😢 🌰|Sóc kể: «Gió to thổi bay mất hạt dẻ của mình rồi.» Hươu nghĩ một chút. Chia đi thì mình còn ít hơn, nhưng Sóc đang đói mà!
🐿️ 🌰 H N 🎉|Hôm sau Sóc mang tới cả một giỏ hạt dẻ. Biết chia cho nhau, ai cũng có phần!
=v_ongtao|Cá chép đưa ông Táo về trời|🐟 🔥|Ông Táo cưỡi con gì về trời?|🐟 🐎 🦆|Ông Táo cưỡi cá chép!
^🔥 🍲 👴|Trong bếp nhà nào cũng có ông Táo. Ông ngồi bên bếp lửa, giữ cho cơm nóng, canh thơm.
^👴 👀 👨‍👩‍👧|Ông Táo thấy hết mọi chuyện: bé nào ăn ngoan, bé nào nhường em, bé nào giúp mẹ.
🌸 👴|Sắp tới Tết, ông phải về trời kể chuyện cho Ngọc Hoàng nghe. Nhưng đường lên trời xa lắm!
~🐟 🐟 🌊|Dưới ao, chú Chép nhỏ mơ được bay. Các bạn cười: «Cá thì chỉ bơi thôi chứ!»
~🐟 💪|Chép nhỏ vẫn tập. Mỗi ngày chú nhảy cao thêm một chút. Tõm! Lại rơi xuống. Chú lại nhảy tiếp.
👩 🐟 🥣|Ngày hai mươi ba tháng Chạp, mẹ mang về một chú cá chép đỏ. Đúng là Chép nhỏ rồi!
👧 🐟 🌊|Bé và mẹ thả chú xuống sông. «Chép ơi, nhớ đưa ông Táo về trời nhé!»
~🐟 ✨ 👴|Chép nhỏ lấy đà, nhảy thật cao. Ánh sáng loé lên! Vây chú dài ra, óng ánh vàng.
🐉 👴 ☁️|Chép nhỏ hoá thành rồng! Ông Táo ngồi trên lưng, bay qua mái nhà, bay qua ngọn núi.
☁️ 👑 👴|Lên tới trời, ông Táo kể: «Nhà ấy có em bé biết yêu thương, biết dọn đồ chơi.» Ngọc Hoàng cười vui.
🐉 🌸 🏡|Đêm giao thừa, rồng đưa ông Táo trở về, mang theo thật nhiều may mắn.
^👴 🔥 😉|Vì thế, làm việc tốt thì ông Táo biết hết đấy. Hôm nay bé có chuyện gì hay để ông kể không?
=l_matrang|Ai cất ông trăng?|🌙 H|Sau đám mây có gì?|🌕 🎈 🍪|Có ông trăng tròn!
*🌕 H N|Tối nào chị Hươu và em Nai cũng chào ông trăng trước khi đi ngủ.
*🌙 H N 🏡|Hôm thì trăng cong như chiếc thuyền, hôm thì trăng tròn như cái bánh. Em Nai thích nhất là trăng tròn.
*☁️ H N|Tối nay nhìn lên, chẳng thấy trăng đâu. Em Nai hỏi: «Ai cất ông trăng rồi hả chị?»
*🛏️ N H|Em Nai tìm dưới gầm giường, không thấy. Tìm trong tủ áo, cũng không thấy. «Hay là trăng đi ngủ mất rồi?»
*🦉 🌳 H|Hươu hỏi bác Cú. Bác Cú nói: «Hu hu, bác không cất. Cháu hỏi chị Gió xem.»
*🐸 🌕 H|Hai chị em ra bờ ao. Mọi hôm trăng vẫn nằm dưới nước cơ mà! Bạn Ếch lắc đầu: «Ộp ộp, tối nay ao cũng tối om.»
*🌬️ H N|Hươu hỏi chị Gió. Chị Gió cười: «Để chị thổi cho mà xem!»
*H 🏮 N|Hươu cầm đèn lồng đi trước, em Nai nắm áo chị đi sau. Đom đóm bay theo, thắp sáng cả lối đi.
*🌬️ ☁️|Phù! Phù! Đám mây to từ từ trôi đi.
*🌬️ ☁️ ☁️|Mây kêu lên: «Ôi, mình ngủ quên trên này! Xin lỗi cả nhà nhé, mình đi ngay đây!»
*🌕 ✨ H N|Ông trăng tròn vành vạnh hiện ra. Trăng vẫn ở đó, chỉ là mây che thôi!
*🌕 😊 N|Ánh trăng chiếu xuống sân, xuống mái nhà, xuống cả chiếc mũi nhỏ của em Nai. Em giơ hai tay: «Em bắt được trăng rồi!»
*🌕 H N 💤|«Chúc ông trăng ngủ ngon!» Hai chị em chui vào chăn, ngủ thật say.
=t_tihon|Cô bé tí hon trong bông hoa|🌷 👧|Ai chở cô bé bay về nơi ấm áp?|🐦 🐸 🐛|Bạn chim Én!
👩 🌷 ✨|Có cô bé sinh ra từ một bông hoa tuy-líp. Cô chỉ nhỏ bằng ngón tay cái nên mọi người gọi là Tí Hon.
👧 🌰 🌹|Giường của cô là vỏ quả óc chó, chăn là cánh hoa hồng. Cô chèo thuyền bằng chiếc lá trong bát nước.
*🐸 👧 💤|Một đêm, bác Cóc thấy cô xinh quá, bế cô ra giữa ao, đặt trên lá súng, muốn cô ở lại với mình.
~👧 😢 🐟|Tí Hon nhớ nhà, ngồi khóc. Mấy bạn cá thương cô, cắn đứt cuống lá. Lá súng trôi đi như chiếc thuyền.
👧 🌼 🐝|Mùa hè, cô sống trong rừng, uống mật hoa, đan võng bằng cỏ, hát cùng bầy ong.
❄️ 👧 🐭|Mùa đông tới, cô rét run. Bà Chuột Đồng mở cửa: «Vào đây sưởi ấm đi cháu!»
^🐦 🤕 👧|Trong hang, Tí Hon thấy một chú Én nằm lạnh cóng. Cô đắp chăn cỏ khô, ngày ngày mang nước cho Én.
🌸 🐦 😄|Mùa xuân đến, Én khoẻ lại, vỗ cánh. «Cảm ơn Tí Hon! Bạn đi với tớ không?» Cô chưa nỡ xa bà Chuột.
🍂 🐭 👧|Sang thu, bà Chuột muốn cô ở mãi dưới đất với bác Chuột Chũi. Nhưng dưới ấy không có nắng, không có hoa.
🐦 👧 ☁️|Đúng lúc đó Én quay lại. Tí Hon ôm bà Chuột cảm ơn, rồi ngồi lên lưng Én bay qua núi, qua biển.
🌞 🌷 🧚 👧|Ở xứ ấm áp, mỗi bông hoa có một bạn nhỏ xíu có cánh. Các bạn reo lên: «Chào mừng bạn!»
👧 🦋 🐦 ❤️|Tí Hon được tặng đôi cánh trong veo. Bạn giúp Én, Én giúp bạn. Lòng tốt rồi sẽ bay trở về với mình.
=l_danhrang|Bạn sâu răng tinh nghịch|🦷 🪥|Cái gì đuổi được sâu răng?|🪥 🍭 🥄|Bàn chải và kem đánh răng!
🐻 🍭 🍫|Gấu con rất thích ăn kẹo. Ăn xong, Gấu lười đánh răng, trèo ngay lên giường.
👩 🐻 🛏️|Mẹ gọi: «Gấu ơi, đánh răng đã con!» Gấu trùm chăn kín đầu: «Con buồn ngủ lắm rồi ạ.» Thế là Gấu quên mất.
*🦷 🐛|Trong miệng Gấu có mấy bạn sâu răng tí hon. Chúng reo: «Có kẹo! Ở lại đây thôi!»
*🐛 🐛 ⛏️|Các bạn sâu nhỏ gọi thêm bạn bè tới. Chúng gõ cốc cốc, đào đào. «Chỗ này làm phòng khách nhé! Chỗ kia làm phòng ngủ nhé!»
🐻 😣 🦷|Sáng hôm sau, răng Gấu nhức quá. Gấu không ăn được bánh mật ong yêu thích.
🐻 😢 🐰|Bạn Thỏ sang rủ đi chơi, Gấu cũng không đi được. Gấu ôm má, ngồi buồn thiu bên cửa sổ.
🐻 👩‍⚕️|Mẹ đưa Gấu đến cô bác sĩ. Cô khám nhẹ nhàng, không đau chút nào.
👩‍⚕️ 🔦 🦷|Cô lấy chiếc gương nhỏ, soi từng chiếc răng: «Một chiếc, hai chiếc, ba chiếc. À, bạn sâu trốn ở đây!» Cô chữa xong, Gấu hết đau.
👩‍⚕️ 🪥|Cô nói: «Sáng một lần, tối một lần, con đánh răng thật kỹ nhé!»
🐻 🪥 🫧|Gấu chải răng: chải lên, chải xuống, chải vòng quanh. Bọt trắng xoá!
🐻 🎵 🪥|Gấu nghĩ ra một bài hát: «Chải bên trái, chải bên phải, chải mặt ngoài, chải mặt trong!» Vừa hát vừa chải, vui ơi là vui.
🐛 💨|Các bạn sâu răng kêu: «Trơn quá, chạy thôi!» rồi biến mất.
🐻 😁 🍯|Răng Gấu sạch bóng. Gấu cười toe, và lại được ăn bánh mật ong.
=l_gauchiase|Gấu con chia bánh|🐻 🍰|Gấu con mời các bạn ăn gì?|🍰 🍜 🍇|Một chiếc bánh ngọt thật to!
🐻 🎂|Hôm nay sinh nhật Gấu con. Mẹ làm cho Gấu một chiếc bánh thật to.
👩 🐻 🥚|Gấu đứng bên bếp nhìn mẹ. Mẹ đập trứng, Gấu khuấy bột. Bột dính lên mũi Gấu, trắng như tuyết. Hai mẹ con cười mãi.
🐻 💭 🎂|Gấu nghĩ: «Mình ăn hết một mình thì no lắm!» Nhưng ăn một mình lại buồn.
^🐻 🎂 🪑|Gấu dọn một cái đĩa, một cái thìa, một cái ghế. Căn phòng im lặng quá. Gấu nhìn mấy chiếc ghế trống và thở dài.
🐻 📢|Gấu ra cửa gọi: «Thỏ ơi, Sóc ơi, Nhím ơi, sang nhà mình chơi!»
🐰 🐿️ 🦔|Các bạn tới ngay. Thỏ mang cà rốt, Sóc mang hạt dẻ, Nhím mang táo đỏ.
🐰 🐿️ 🦔 🚪|Cốc, cốc, cốc! Mở cửa ra, Gấu nghe các bạn hô to: «Chúc mừng sinh nhật!» Gấu vui quá, nhảy cẫng lên.
🦔 🍎 😅|Nhím cõng táo trên lưng, quả nào cũng ghim vào gai. Các bạn phải giúp Nhím gỡ ra từng quả. Thỏ đếm được sáu quả!
^🐻 🍰 🐰 🐿️ 🦔|Mẹ cắt bánh thành những miếng bằng nhau. Mỗi bạn một miếng, vừa ăn vừa cười.
🐭 🚪 🍰|Bỗng có tiếng gõ khe khẽ. Bạn Chuột đứng ngoài, ngại không dám vào. Gấu dắt tay Chuột: «Vào đi bạn, mình để phần bánh cho bạn này!»
^🎵 🐻 🐰 🐿️|Các bạn hát chúc mừng sinh nhật. Gấu thấy bánh hôm nay ngon hơn mọi hôm.
*🐻 💤|Tối đến, Gấu nói với mẹ: «Mẹ ơi, có bạn vui hơn có bánh, mẹ ạ.»
=l_oconsen|Ốc Sên đi học|🐌 🏫|Ốc Sên mang gì trên lưng?|🐚 🎒 ☂️|Bạn mang cả ngôi nhà vỏ ốc!
🐌 🎒|Hôm nay Ốc Sên đi học buổi đầu tiên. Bạn dậy thật sớm, vì bạn đi chậm mà.
🐌 👩 🎒|Mẹ xếp vào cặp một quyển vở, một cây bút chì và một chiếc lá non để ăn giữa giờ. Mẹ dặn: «Con cứ đi vững vàng nhé.»
🐌 🐰 💨|Thỏ chạy qua: «Nhanh lên Ốc Sên ơi!» Ốc Sên đáp: «Mình đi từ từ, vẫn tới mà.»
🐌 🦗 🐸|Châu Chấu nhảy qua, Ếch cũng nhảy qua. Ai cũng vội. Ốc Sên vẫn bò đều, để lại sau lưng một vệt óng ánh như dải lụa.
🐌 🌸 🐝|Vì đi chậm, Ốc Sên ngửi được mùi hoa, chào được bạn Ong, nhìn thấy giọt sương lấp lánh.
🐌 🐜 🌾|Bạn Kiến đánh rơi hạt gạo. Ốc Sên dừng lại, đẩy giúp hạt gạo lên lưng Kiến. «Cảm ơn bạn nhé, bạn tốt quá!»
🌧️ 🐌|Bỗng trời mưa. Ốc Sên chui vào vỏ, chẳng ướt chút nào. Nhà ở ngay trên lưng!
🌧️ 🐰 🐸|Các bạn khác chạy tìm chỗ trú, ướt hết cả tóc. Còn Ốc Sên ngồi trong nhà mình, nghe mưa gõ lộp độp trên mái.
🏫 🐌 🔔|Tùng tùng tùng! Trống vào lớp vừa vang lên thì Ốc Sên cũng tới cổng trường.
🏫 🦉 🐌|Cô Cú hỏi: «Trên đường tới trường có gì đẹp?» Các bạn chạy nhanh quá, chẳng ai nhớ.
🐰 😅 🏫|Thỏ gãi đầu: «Em chỉ nhớ em chạy rất nhanh ạ.» Ếch cũng nói: «Em chỉ nhớ em nhảy rất xa ạ.»
🐌 🌸 ✨|Ốc Sên kể về bông hoa, bạn Ong và giọt sương. Cả lớp vỗ tay thật to!
🐰 🐸 🐌|Tan học, Thỏ và Ếch bảo: «Ốc Sên ơi, cho tụi mình đi chậm cùng bạn nhé!» Ba bạn vừa đi vừa ngắm. Đường về hôm nay đẹp quá.
=l_tretram|Cây tre trăm đốt|🎋 👨|Bụt giúp anh nối cái gì?|🎋 🚂 🧵|Nối các đốt tre lại với nhau!
👨 🌾|Ngày xưa có một anh nông dân hiền lành, chăm chỉ. Anh làm việc cho một ông nhà giàu.
👨 ☀️ 🌾|Trời chưa sáng anh đã ra đồng. Trời tối anh mới về. Anh cày ruộng, gánh nước, chăm trâu, việc nào cũng làm đến nơi đến chốn.
👨 🎋|Ông nhà giàu đố: «Anh tìm được cây tre có một trăm đốt thì ta thưởng to!»
🎋 👨 ⛰️|Anh vác dao lên rừng. Rừng tre xanh rì rào, cây cao, cây thấp. Anh đếm từng cây: ba mươi đốt, bốn mươi đốt, năm mươi đốt.
👨 🎋 😢|Anh vào rừng tìm mãi. Cây nào cũng chỉ mấy chục đốt. Anh ngồi xuống khóc.
👴 ✨ 👨|Ông Bụt hiện ra: «Vì sao con khóc?» Nghe xong, Bụt bảo: «Con chặt đủ một trăm đốt tre đi.»
👨 🔟 🎋|Anh chặt mãi, xếp thành đống. Mười đốt, hai mươi đốt, năm mươi đốt, rồi đủ một trăm đốt! Tay mỏi nhừ mà lòng vui.
🎋 ✨|Rồi Bụt đọc: «Khắc nhập, khắc nhập!» Các đốt tre dính liền thành một cây dài thật dài!
👴 🎋|Tre dài quá, không vác về được. Bụt đọc: «Khắc xuất, khắc xuất!» Tre lại rời ra từng đốt.
👨 🙇 👴|Anh cúi đầu cảm ơn. Ông Bụt mỉm cười, vuốt chòm râu trắng, rồi tan vào làn khói thơm.
👨 🎋 🏡|Anh gánh tre về, đọc câu thần chú. Một cây tre trăm đốt đứng sừng sững giữa sân!
👨 🎋 🤣|Ông nhà giàu không tin, sờ tay vào cây tre. Anh đọc: «Khắc nhập!» Thế là ông dính luôn vào tre, kêu oai oái! Anh vội đọc: «Khắc xuất!» và ông rời ra.
👨 🎉|Ai cũng trầm trồ. Ông nhà giàu phải giữ lời hứa. Người chăm chỉ và thật thà rồi sẽ gặp điều hay.
=l_boCua|Cáo và chùm nho|🦊 🍇|Cáo muốn ăn quả gì?|🍇 🍌 🍍|Cáo muốn ăn nho!
🦊 ☀️|Cáo đi chơi cả buổi, bụng đói meo. Cáo nhìn lên, thấy một giàn nho chín mọng.
🦊 🌳 🍃|Từ sáng tới giờ Cáo chỉ gặm được một chiếc lá đắng. Gió thoảng qua, mang theo mùi gì thơm thơm, ngọt ngọt. Cáo hít hít cái mũi.
🦊 🍇|Ôi, nho tím, tròn, thơm quá! Nhưng giàn nho cao ơi là cao.
🦊 💧 🍇|Nắng chiếu qua, từng quả nho long lanh như viên bi thuỷ tinh. Cáo nuốt nước miếng đánh ực một cái.
🦊 ⬆️ 🍇|Cáo nhảy lên một lần. Không tới! Nhảy lần hai. Vẫn không tới!
🦊 🪨 🍇|Cáo kê một hòn đá, đứng lên, kiễng chân. Vẫn thiếu một chút! Cáo lấy đà chạy từ xa, nhảy thật cao. Bịch! Cáo ngã ngồi xuống cỏ.
🦊 😤|Cáo quay đi, nói: «Nho này chua lắm, mình chẳng thèm.» Nhưng thật ra Cáo thèm lắm.
🦊 😔|Đi được mấy bước, Cáo lại ngoái nhìn. Bụng Cáo kêu ọc ọc như muốn hỏi: «Chua thật không đấy?»
🐿️ 🍇 🦊|Bạn Sóc trên cây nghe thấy: «Nho ngọt mà! Bạn không với tới thì cứ nhờ mình nhé.»
🦊 🥺 🐿️|Cáo gãi đầu: «Ừ, mình không với tới. Bạn hái giúp mình được không?»
🐿️ 🍇 🦊 😋|Sóc hái xuống một chùm to. Hai bạn cùng ăn. Ngọt lịm!
🦊 🌳 🐿️|Ăn xong, Cáo cõng Sóc trên lưng đi chơi quanh đồi. Bạn cao giúp bạn thấp, bạn nhanh giúp bạn chậm.
🦊 ❤️ 🐿️|Việc gì chưa làm được, mình cứ nói: «Giúp tớ với!» Nói thật thì dễ chịu lắm.
=l_changkhongngu|Bé Cú không chịu ngủ|🦉 🌙|Bé Cú ngủ lúc nào?|☀️ 🌙 ⭐|Cú ngủ vào ban ngày!
☀️ 🦉|Mặt trời lên. Các bạn dậy đi chơi. Mẹ Cú bảo: «Đến giờ ngủ rồi, con yêu.»
🦉 🏡 ☀️|Nhà Cú ở trong hốc cây sồi già. Nhà Cú khác nhà mình lắm: ban ngày cả nhà ngủ, ban đêm cả nhà thức dậy đi chơi.
🦉 🙅|Bé Cú lắc đầu: «Con chưa buồn ngủ! Con muốn chơi với bạn Bướm cơ.»
🦉 👀 🌼|Mẹ vừa nhắm mắt, Cú đã rón rén bay ra ngoài. Ôi, ban ngày nhiều màu quá! Hoa đỏ, cỏ xanh, bướm vàng.
🦋 🦉 🥱|Cú bay theo Bướm. Nhưng nắng chói quá, mắt Cú cứ díp lại. Cú đâm bộp vào bụi cỏ.
🦉 🌿 😵|Cú dụi mắt, bay tiếp, lại đâm vào quả bóng của bạn Thỏ. Cú cáu kỉnh, chẳng hiểu vì sao mình cứ muốn khóc.
🐿️ 🦉 🥱|Cú chơi trốn tìm với Sóc. Cú trốn trong hốc cây rồi ngáp một cái thật dài.
🌳 🦉 💤|Sóc tìm mãi mới thấy. Suỵt! Bạn Cú ngủ mất rồi!
🐿️ 🤫 🦋|Sóc bảo Bướm: «Bạn ấy mệt vì thiếu ngủ đấy.» Hai bạn đi nhẹ, nói khẽ, rồi bay đi gọi mẹ Cú.
🦉 ❤️ 🦉|Mẹ Cú bế con về tổ, đắp cho con chiếc lá ấm.
🦉 💭 ⭐|Trong mơ, Cú thấy mình bay qua những ngôi sao kẹo ngọt. Cú mỉm cười, ngủ thật sâu, thật lâu.
*🌙 🦉 ⭐|Tối đến, Cú tỉnh dậy, khoẻ khoắn, bay lượn dưới trăng. Ngủ đủ rồi chơi mới vui!
=l_daukhilon|Bầy khỉ và cái mũ|🐒 🧢|Bầy khỉ lấy gì của bác bán hàng?|🧢 👟 🍎|Bầy khỉ lấy những chiếc mũ!
👨 🧢 🧢|Bác bán mũ gánh một gánh mũ đi qua rừng. Mệt quá, bác ngồi dưới gốc cây ngủ thiếp đi.
👨 🧢 🌈|Mũ đỏ, mũ xanh, mũ vàng, mũ có cả quả bông trên chóp. Bác vừa đi vừa rao: «Ai mua mũ không?» Tiếng rao vang cả khu rừng.
🌳 🐒 🐒|Trên cây có bầy khỉ nghịch ngợm. Chúng tụt xuống, mỗi con lấy một chiếc mũ đội lên đầu.
🐒 🧢 😄|Khỉ anh đội mũ đỏ, khỉ em đội mũ xanh. Khỉ bé nhất đội cái mũ to quá, che kín cả mắt, đi va vào cành cây.
👨 😮 🐒|Bác tỉnh dậy: «Ôi, mũ của tôi đâu?» Nhìn lên cây, khỉ nào cũng đội mũ!
👨 📢 🐒|Bác gọi: «Trả mũ cho tôi với!» Bầy khỉ cũng kêu: «Khẹc khẹc khẹc!» Bác dậm chân. Bầy khỉ cũng dậm chân.
👨 ☝️ 🐒|Bác giơ tay lên. Khỉ cũng giơ tay lên. Bác gãi đầu. Khỉ cũng gãi đầu.
👨 👅 🐒|Bác thử lè lưỡi. Cả bầy khỉ lè lưỡi! Bác thử nhảy lò cò. Cả bầy khỉ nhảy lò cò trên cành!
👨 💡|A, khỉ thích bắt chước! Bác nghĩ ra một cách rồi.
👨 🧢 ⬇️|Bác lấy mũ của mình, ném xuống đất.
🐒 🧢 🧢 🧢|Cả bầy khỉ cũng ném mũ xuống đất. Bộp, bộp, bộp!
👨 🧢 😄|Bác nhặt đủ mũ, vẫy tay chào bầy khỉ rồi vui vẻ đi tiếp.
🐒 🍌 👨|Bác để lại một nải chuối dưới gốc cây. Bầy khỉ ăn chuối, rồi giơ tay vẫy, y như bác đã vẫy.
=l_hatgiong|Hạt giống nhỏ|🌱 🌻|Hạt giống lớn thành cây hoa gì?|🌻 🌵 🍄|Thành hoa hướng dương!
🌰|Có một hạt giống bé xíu nằm trong lòng đất. Tối quá, êm quá. Hạt ngủ một giấc dài.
🐛 🌰|Bác Giun bò ngang qua, thì thầm: «Ngủ ngon nhé cháu. Bác đào đất cho tơi, lúc nào dậy cháu sẽ dễ vươn lên.»
🌧️ 🌱|Mưa rơi tí tách: «Dậy đi bạn ơi!» Hạt uống nước, cựa mình, thò ra một cái rễ trắng.
🌰 😟 🌱|Hạt hơi sợ: «Trên kia có gì nhỉ? Tối thế này, biết đi đường nào?» Mưa đáp: «Cứ đi về phía ấm nhất nhé!»
☀️ 🌱|Mặt trời gọi: «Lên đây với ta!» Hạt cố vươn lên. Bật! Một chiếc mầm xanh chui khỏi mặt đất.
👧 💧 🌱|Bé ra vườn, thấy mầm cây. Ngày nào bé cũng tưới một chút nước.
🐌 🌱 👧|Có bạn Ốc Sên định gặm chiếc lá non. Bé nhẹ nhàng nhấc Ốc Sên sang bụi cỏ bên cạnh: «Bạn ăn cỏ này nhé, để mầm cây lớn đã.»
🌿 👧|Mầm cây cao bằng bàn tay, rồi cao bằng bé, rồi cao hơn cả bé!
💨 🌿 🪵|Một hôm gió to, cây nghiêng ngả. Ba giúp bé cắm một chiếc que, buộc nhẹ thân cây vào. Cây đứng thẳng lại, như muốn nói cảm ơn.
🌻 🐝|Một buổi sáng, bông hoa vàng to như cái đĩa nở ra. Hoa quay mặt theo ông mặt trời.
🌻 😊 👧|Bé reo lên: «Mẹ ơi, hoa cười kìa!» Hoa cao quá, bé phải ngửa cổ mới nhìn thấy. Ong bay tới, chim cũng bay tới chúc mừng.
🌻 🌰 🐦|Mùa thu, hoa cho thật nhiều hạt mới. Mỗi hạt nhỏ lại mơ thành một bông hoa to.
👧 ✋ 🌰|Bé nhặt một hạt, đặt vào lòng bàn tay. Hạt bé xíu, mà bên trong có cả một bông hoa đang ngủ. Mùa sau, bé lại gieo nhé!
=l_thuyengiay|Chiếc thuyền giấy|⛵ 🐜|Chiếc thuyền làm bằng gì?|📄 🧱 🍫|Thuyền làm bằng giấy!
👧 📄 ⛵|Bé gấp một chiếc thuyền giấy trắng rồi thả xuống dòng suối nhỏ.
👧 ✏️ ⛵|Gấp đôi, gấp góc, kéo nhẹ một cái, thế là thành thuyền! Chị còn vẽ lên thuyền một mặt cười thật tươi.
~⛵|Thuyền trôi bập bềnh. «Mình đi khám phá thế giới đây!»
~⛵ 🐟 🌿|Đàn cá con bơi theo, tò mò hỏi: «Bạn là cá gì mà trắng thế?» «Mình là thuyền! Mình không biết lặn, nhưng mình biết chở bạn bè.»
~🐜 ⛵|Bạn Kiến đứng bên bờ gọi: «Cho mình sang bên kia với!» «Lên đi bạn!» Thuyền chở Kiến.
🐜 🍚 ⛵|Kiến đi thăm bà ngoại ở bên kia suối. Trên lưng Kiến có hạt gạo làm quà. Kiến ngồi đằng trước, làm thuyền trưởng.
~🐞 🐜 ⛵|Bạn Bọ Rùa cũng muốn đi. «Lên đi bạn!» Thuyền chở cả Bọ Rùa.
~🐞 🐜 🎵|Hai bạn vừa đi vừa hát: «Thuyền ta lướt sóng, lướt sóng ra khơi!» Bạn Chuồn Chuồn bay phía trước dẫn đường.
~🌬️ ⛵ 🌊|Gió thổi mạnh. Thuyền chòng chành! Kiến và Bọ Rùa ngồi sát vào giữa cho thuyền khỏi nghiêng.
~🍃 🐞 🐜|Kiến gọi: «Lấy chiếc lá kia làm mái chèo đi!» Hai bạn cùng chèo, một, hai, một, hai. Thuyền đi thẳng trở lại.
~⛵ 🌼|Gió ngớt rồi. Thuyền cập bờ bên kia, nơi có thật nhiều hoa.
🐜 👵 ❤️|Bà ngoại Kiến đứng chờ trên bờ, ôm cháu vào lòng. Bà mời cả Bọ Rùa vào nhà uống mật hoa.
🐜 🐞 👋|«Cảm ơn thuyền giấy!» hai bạn vẫy tay.
*⛵ 🌙|Tối xuống, thuyền nằm nghỉ bên đám cỏ, mơ về một chuyến đi mới.
=l_chobi|Đốm tìm đồ chơi|🐶 🧸|Gấu bông ở đâu?|🛏️ 🚿 🌳|Gấu bông ở dưới gầm giường!
^🐶 😟|Chó Đốm không thấy bạn gấu bông đâu cả. Đốm đi tìm khắp nhà.
^🧸 🐶 ❤️|Gấu bông có một chiếc tai vá và cái nơ xanh. Tối nào Đốm cũng ôm gấu ngủ. Thiếu gấu thì làm sao mà ngủ được!
^🐶 📦|Có trong hộp đồ chơi không? Không có! Chỉ có quả bóng và ô tô.
^🐶 ⚽ 🚗|Đồ chơi rơi mỗi nơi một thứ. Đốm giẫm phải ô tô, trượt một cái, ngồi phịch xuống sàn. Ái chà!
^🐶 🧦|Có trong rổ quần áo không? Không có! Chỉ có đôi tất bị lẻ.
^🐶 🐱|Đốm hỏi Mèo: «Bạn có thấy gấu của mình không?» Mèo vươn vai: «Mình không thấy. Bạn nhớ xem, lần cuối bạn chơi ở đâu?»
^🐶 🍳|Có trong bếp không? Không có! Chỉ có mùi trứng rán thơm phức.
^🐶 💭|Đốm ngồi xuống nghĩ. Hôm qua mình chơi ở phòng khách. Rồi mình chơi trong phòng ngủ. Rồi mẹ gọi ăn cơm. À, đúng rồi, phòng ngủ!
^🐶 🛏️ 🧸|Đốm chui xuống gầm giường. A, gấu bông đây rồi! Bụi bám đầy mũi.
^🐶 😄 🧸|Đốm ngậm nhẹ tai gấu, kéo ra. Hắt xì! Bụi bay mù mịt. «Xin lỗi gấu nhé, mình để quên bạn ở đây cả đêm.»
^🐶 🧸 🫧|Đốm lau cho gấu thật sạch, rồi cất mọi đồ chơi vào đúng chỗ.
^🐶 🚗 ⚽ 📦|Ô tô vào bãi đỗ, bóng vào rổ, sách lên kệ. Mèo cũng giúp một tay. Loáng một cái, căn phòng gọn gàng, sáng bừng lên.
^🐶 📦 🧸|Đốm nói: «Chơi xong mình cất gọn, lần sau khỏi phải tìm!»
*🐶 🧸 💤|Đêm ấy, Đốm ôm gấu bông ngủ ngon.
=l_melonho|Bé Voi sợ nước|🐘 💦|Ai rủ Voi con xuống nước?|🐸 🦁 🐔|Bạn Ếch rủ Voi con!
~🐘 😟|Mùa hè nóng quá, cả đàn voi xuống sông tắm. Chỉ có Voi con đứng trên bờ. Voi con sợ nước.
~🐘 😄 💦|Các anh chị voi té nước vào nhau, cười vang cả khúc sông. Voi con cũng muốn chơi lắm. Nhưng dòng nước cứ lấp lánh, lấp lánh, trông lạ quá.
🐘 💭|Voi con nói với mẹ: «Con sợ ạ.» Mẹ không giục, chỉ xoa đầu con: «Sợ cũng không sao. Khi nào con muốn thử, mẹ ở ngay đây.»
~🐸 🐘|Ếch bảo: «Bạn thử nhúng một ngón chân thôi!» Voi con nhúng một ngón. Ồ, mát!
~🐘 🐸 😄|Ếch hỏi: «Mát không?» Voi con gật đầu, tai phe phẩy. Nước có cắn đâu, nước chỉ làm ngón chân buồn buồn thôi mà!
~🐘 💧|«Giờ thử cả bàn chân nhé!» Voi con bước một bước. Nước tới mắt cá, buồn cười quá!
~🐟 🐘 👣|Mấy bạn cá nhỏ bơi tới, chạm vào chân Voi con như đang chào. Voi con đứng im cho cá chơi quanh.
~🐘 🐘|Mẹ Voi đưa vòi ra: «Con nắm vòi mẹ nhé.» Voi con nắm chặt, bước thêm một bước nữa.
~🐘 💦|Nước tới bụng rồi! Voi con hút nước vào vòi, phun lên trời. Phù!
~🐘 💦 🐸 🌈|Nước bay như mưa, có cả cầu vồng nhỏ. Ếch nhảy lên reo hò.
~🐘 🦛 🎉|Bác Hà Mã đang ngủ, bị nước rơi trúng mũi, hắt hơi một cái thật to. Cả đàn voi cười nghiêng ngả. Voi con cười to nhất!
~🐘 😄 🐘|Voi con nói: «Mẹ ơi, con vẫn hơi sợ, nhưng con làm được!» Mẹ bảo: «Thế là dũng cảm đấy con.»
=l_ngayxuan|Tết ở khu rừng|🧧 🌸|Các bạn gói bánh gì?|🟩 🍩 🍕|Bánh chưng xanh!
🌸 H N|Hoa đào nở rồi! Chị Hươu gọi: «Em Nai ơi, sắp Tết rồi đấy!»
🌬️ 🌱 H|Gió xuân thổi nhè nhẹ. Cành cây nảy những mầm xanh bé xíu. Chim Én bay về, ríu rít báo tin vui.
🧹 H 🐰|Cả khu rừng cùng dọn dẹp. Hươu quét lá, Thỏ lau cửa, em Nai xếp dép cho thẳng.
🐿️ 🪟 🌸|Bạn Sóc treo dây hoa lên cửa sổ. Bạn Nhím cuốn lá khô trên lưng mang đi. Chỉ một buổi sáng, khu rừng sạch bong.
🐻 🌿 🍚|Bác Gấu gói bánh chưng: lá xanh, gạo trắng, đậu vàng. Gói vuông thật vuông!
H 🟩 N|Hươu cũng gói thử một chiếc. Chiếc bánh hơi méo một chút, nhưng bác Gấu khen: «Bánh của Hươu có cả tình yêu trong đó!»
*🔥 🍲 H N|Buổi tối, mọi người ngồi quanh nồi bánh, nghe bác Gấu kể chuyện. Lửa reo tí tách.
*N 🥱 🔥|Em Nai hỏi: «Bánh chín chưa ạ?» Lần thứ nhất, chưa. Lần thứ hai, vẫn chưa. Lần thứ ba thì em ngủ gật trên vai chị mất rồi.
*🎆 H N|Giao thừa đến, pháo hoa nở trên trời: đỏ, vàng, xanh! Em Nai vỗ tay.
🧧 👵 H N|Sáng mùng một, hai chị em khoanh tay: «Chúng cháu chúc ông bà mạnh khoẻ ạ!»
👗 H N 🐓|Hai chị em mặc áo mới, đi chúc Tết từng nhà. Nhà Thỏ có mứt cà rốt, nhà Sóc có hạt dưa, nhà Gà có xôi gấc đỏ.
🧧 🌸 🎉|Ông bà lì xì, ai cũng cười. Chúc mừng năm mới!
=v_tichchu|Tích Chu|👦 👵|Bà biến thành con gì?|🐦 🐟 🐱|Bà biến thành chim!
👵 👦 🏡|Ngày xưa có cậu bé tên là Tích Chu sống cùng bà trong một ngôi nhà nhỏ bên đồi.
👵 🍚 👦|Bà thương Chu lắm. Có miếng ngon, bà để dành cho Chu. Đêm trời nóng, bà ngồi quạt cho Chu ngủ.
👦 ⚽ 👫|Chu lớn lên, mải chơi với bạn bè. Chu chạy nhảy suốt ngày, quên cả về nhà với bà.
👵 🤒 🛏️|Một hôm bà ốm. Bà khát nước quá, gọi mãi: «Chu ơi, cho bà xin ngụm nước!» Nhưng Chu mải chơi, không nghe thấy.
👵 🐦 ✨|Bà buồn lắm. Bà biến thành một con chim nhỏ, vỗ cánh bay ra cửa sổ.
👦 😮 🐦|Chu về nhà, thấy chim nhỏ bay đi. Chim kêu: «Chu ơi, bà khát lắm, bà đi tìm nước đây!»
👦 😢 🏃|Chu khóc oà: «Bà ơi, bà đừng đi! Cháu sẽ mang nước cho bà!» Chu chạy theo, chạy mãi.
🧚 👦 🌳|Giữa đường, Chu gặp một bà tiên hiền hậu. Bà tiên bảo: «Muốn bà trở lại, cháu phải lên núi lấy nước suối tiên.»
⛰️ 👦 💧|Đường lên núi rất xa, có đá sắc, có gai nhọn. Chu mệt lắm nhưng không dừng. Chu chỉ nghĩ đến bà.
~💧 🏺 👦|Cuối cùng Chu tới suối tiên. Chu múc đầy một bình nước mát trong veo rồi vội vàng quay về.
🐦 💧 👦|Chu gọi: «Bà ơi, bà uống nước đi!» Chim nhỏ bay xuống uống một ngụm, rồi lại biến thành bà.
👵 🤗 👦|Chu ôm chầm lấy bà: «Cháu xin lỗi bà. Từ nay cháu sẽ ở bên bà, chăm sóc bà thật tốt.»
👵 👦 ❤️|Từ đó, Chu chăm ngoan, thương bà. Hai bà cháu sống vui vẻ bên nhau.
=l_giomattroi|Gió và Ông Mặt Trời|🌬️ ☀️|Ai làm bác nông dân cởi áo?|☀️ 🌬️ 🌧️|Ông Mặt Trời!
🌬️ ☀️|Ngày xưa, trên bầu trời có anh Gió và ông Mặt Trời. Hai bạn hay tranh cãi xem ai khoẻ hơn.
🌬️ 😤|Gió nói: «Tôi thổi một cái là cây đổ, sóng nổi. Tôi khoẻ nhất!» Ông Mặt Trời chỉ mỉm cười.
👨‍🌾 🧥 🛤️|Có một bác nông dân mặc áo khoác dày đi dưới đường. Ông Mặt Trời bảo: «Ai làm bác ấy cởi áo thì người ấy khoẻ hơn nhé.»
🌬️ 💨|Gió đồng ý ngay. Gió hít một hơi thật sâu rồi thổi vù vù. Lá cây bay tán loạn, bụi cuốn mù mịt.
👨‍🌾 🥶 🧥|Bác nông dân rùng mình: «Ôi lạnh quá!» Bác kéo áo chặt hơn, cài kín hết cúc.
🌬️ 🌪️ 👨‍🌾|Gió càng thổi mạnh, bác càng giữ chặt áo. Gió thổi mãi đến mệt lả mà áo vẫn không bay ra.
🌬️ 😓|Gió đành chịu thua: «Thôi, tôi không làm được. Đến lượt ông đấy.»
☀️ ✨ 👨‍🌾|Ông Mặt Trời ló ra khỏi đám mây, toả những tia nắng ấm áp, nhẹ nhàng xuống khắp cánh đồng.
👨‍🌾 😊 ☀️|Bác nông dân thấy ấm dần lên. Bác mở cúc áo ra cho mát.
👨‍🌾 🥵 🧥|Nắng ấm hơn chút nữa. Bác lau mồ hôi rồi cởi hẳn áo khoác, vắt lên vai.
👨‍🌾 🌳 💧|Bác ngồi nghỉ dưới bóng cây, uống ngụm nước mát, vui vẻ hát một bài.
🌬️ ☀️ 🤝|Gió ngạc nhiên lắm. Ông Mặt Trời cười hiền: «Nhẹ nhàng, ấm áp nhiều khi còn mạnh hơn cả sức thổi vù vù đấy.»
=t_hansel|Anh em Hansel và Gretel|👦 👧 🏠|Ngôi nhà trong rừng làm bằng gì?|🍭 🧱 🌲|Bằng bánh kẹo!
🏡 👦 👧|Ngày xưa, ở bìa rừng có hai anh em Hansel và Gretel sống cùng bố, một bác tiều phu nghèo.
🌲 👦 👧|Một hôm hai anh em vào rừng nhặt củi, mải đi theo con chim trắng nên lạc đường lúc nào không biết.
👦 🍞 🐦|Hansel đã rắc vụn bánh mì để đánh dấu đường về. Nhưng lũ chim đã ăn hết vụn bánh mất rồi!
👧 😢 👦|Gretel sợ quá, khóc thút thít. Hansel nắm tay em: «Đừng sợ, có anh đây. Mình cùng tìm đường nhé.»
🏠 🍭 🍪|Đi mãi, hai anh em thấy một ngôi nhà lạ: mái bằng bánh quy, cửa sổ bằng đường, tường gắn đầy kẹo.
👦 🍪 👧|Đói bụng quá, hai anh em bẻ một miếng bánh ăn thử. Ngon tuyệt!
🧙‍♀️ 🏠|Cửa mở ra, một bà già bước ra cười: «Vào nhà đi các cháu!» Đó là một mụ phù thuỷ gian ác.
^🧙‍♀️ 🔒 👦|Mụ nhốt Hansel vào cũi, bắt Gretel làm việc suốt ngày. Mụ muốn Hansel ăn thật béo.
^👦 🦴 🧙‍♀️|Mụ mắt kém, hay sờ tay Hansel xem đã béo chưa. Hansel chìa ra một khúc xương nhỏ. Mụ tưởng cậu vẫn gầy nhom.
^👧 🔑 👦|Một hôm mụ ngủ say, Gretel lấy chìa khoá, rón rén mở cũi cho anh.
👦 👧 🏃|Hai anh em nắm tay nhau chạy thật nhanh ra khỏi rừng, không ngoái lại.
~🦢 👦 👧|Đến bờ sông, một chị thiên nga trắng hiền lành chở hai anh em qua sông.
👨 🤗 👧|Bố đang đi tìm khắp nơi. Thấy hai con, bố ôm chầm lấy. Từ đó cả nhà không bao giờ rời xa nhau nữa.
=l_nongnoc|Nòng nọc tìm mẹ|🐸 💧|Mẹ của nòng nọc là ai?|🐸 🐟 🦆|Mẹ là Ếch!
~🐸 🥚|Mùa xuân, mẹ Ếch đẻ trứng trong ao. Ít lâu sau, trứng nở ra những chú nòng nọc đen nhánh, có cái đuôi dài.
~💧 🐟|Đàn nòng nọc bơi tung tăng. Một hôm chúng hỏi nhau: «Mẹ mình đâu nhỉ? Mình đi tìm mẹ đi!»
~🦆 🐥|Gặp mẹ Vịt dẫn đàn con, nòng nọc reo lên: «Mẹ ơi!» Vịt cười: «Không phải đâu. Mẹ các cháu có bốn chân.»
~🐟 💧|Đàn nòng nọc bơi tiếp. Lúc này chúng đã mọc ra hai chân sau bé xíu.
~🐢 🌿|Gặp bác Rùa có bốn chân, nòng nọc gọi: «Mẹ ơi!» Rùa lắc đầu: «Không phải đâu. Mẹ các cháu có cái bụng trắng.»
~🐟 🌿|Nòng nọc bơi tiếp. Bây giờ chúng mọc thêm hai chân trước nữa.
~🐠 🌸|Gặp cô Cá bụng trắng, nòng nọc gọi: «Mẹ ơi!» Cá cười: «Không phải đâu. Mẹ các cháu có cái miệng rộng và kêu ộp oạp.»
~🍃 🐸|Bỗng nghe tiếng «Ộp, ộp!» trên chiếc lá sen. Một chú Ếch xanh bụng trắng, bốn chân, miệng rộng đang ngồi đó.
~🐸 😊|Nòng nọc hỏi: «Bác có phải mẹ của chúng cháu không?» Ếch cười: «Đúng rồi, mẹ đây con ạ!»
~🐸 💧|«Nhưng sao chúng con không giống mẹ?» Ếch bảo: «Các con nhìn xuống nước xem nào.»
~🐸 🐸 🐸|Đàn nòng nọc ngó xuống mặt nước. Ôi, cái đuôi đã ngắn lại, rồi biến mất. Chúng đã thành những chú ếch con!
~🐸 ❤️ 🍃|Ếch con nhảy lên lá sen với mẹ, cùng kêu thật vui: «Ộp, ộp, ộp!»
=v_cayneu|Sự tích cây nêu ngày Tết|🎋 🧧|Bụt dạy dân làng dựng cây gì?|🎋 🌳 🌵|Cây nêu bằng tre!
🌾 👨‍🌾 👹|Ngày xưa, ruộng đất bị lũ quỷ chiếm hết. Người nông dân phải làm thuê cho quỷ, vất vả quanh năm.
👹 🌾 😢|Quỷ ranh mãnh lắm. Năm nào cũng lấy hết phần ngon, chỉ để lại cho người chút ít. Ai cũng đói.
🧓 ✨ 👨‍🌾|Ông Bụt thấy thương, hiện lên bảo: «Năm nay quỷ đòi phần ngọn thì các con trồng khoai nhé.»
🥔 👹|Đến mùa, quỷ lấy ngọn khoai, toàn lá với dây. Người lấy gốc, được bao nhiêu là củ khoai to.
👹 😠 🌾|Năm sau, quỷ tức lắm, đòi lấy gốc. Bụt bảo trồng lúa. Thế là người được hạt lúa vàng, quỷ chỉ được rơm rạ.
👹 🌽 😵|Năm sau nữa, quỷ đòi cả gốc lẫn ngọn. Bụt bảo trồng ngô. Người được bắp ngô ở giữa, quỷ lại chẳng có gì.
👹 😡 👨‍🌾|Quỷ giận quá, không cho thuê ruộng nữa. Bụt bảo: «Các con xin quỷ một mảnh đất bằng bóng chiếc áo của ta thôi.»
🎋 👘 ✨|Người dựng một cây tre cao, treo chiếc áo lên ngọn. Áo bỗng toả rộng ra, bóng phủ kín cả đất của quỷ.
👹 🌊 🏝️|Quỷ không còn chỗ ở, đành phải dắt nhau ra biển Đông.
👹 🙏|Quỷ xin cho về thăm đất cũ mấy ngày Tết. Bụt thương tình đồng ý.
🎋 🔔 🏡|Từ đó, cứ đến Tết, nhà nhà lại dựng cây nêu, treo khánh kêu leng keng để quỷ không dám vào nhà.
🧧 🌸 👨‍👩‍👧|Mọi người đón Tết bình an, ấm no. Cây nêu cao vút là dấu hiệu Tết đến xuân về.
=l_huounaibien|Hươu và Nai đi biển|H N 🏖️|Hươu và Nai xây gì trên cát?|🏰 🚗 🌳|Một lâu đài cát!
H N 🚗|Mùa hè, ba mẹ đưa chị Hươu và em Nai đi biển. Trên xe, hai chị em hát vang suốt đường.
~H N 🌊|Biển xanh mênh mông! Sóng vỗ rì rào. Nai reo lên: «Chị ơi, nước nhiều quá!»
👒 🧴 H|Mẹ bôi kem chống nắng, đội mũ cho hai chị em. Mẹ dặn: «Chơi gần ba mẹ, không ra chỗ sâu nhé.»
H N 🏰|Hai chị em lấy xô, lấy xẻng xây lâu đài cát. Hươu đắp tường, Nai cắm cờ lên đỉnh.
🦀 N 😮|Bỗng có một chú cua nhỏ bò ngang. Nai giật mình. Cua đi ngang, ngang, ngang, rồi chui tọt xuống cát.
🐚 H ✨|Hươu nhặt được một vỏ ốc xinh xinh. Áp lên tai nghe, có tiếng biển ù ù.
~🌊 🏰 N|Một con sóng lớn ào tới, cuốn mất lâu đài cát. Nai mếu máo: «Lâu đài của em!»
H 🤗 N|Hươu ôm em: «Không sao đâu, mình xây cái mới, to hơn nữa!» Hai chị em lại cười vui vẻ.
~👨 H N|Ba dẫn hai chị em ra chỗ nước nông, té nước cho nhau. Mát ơi là mát!
🍉 H N|Mệt rồi, cả nhà ngồi dưới ô ăn dưa hấu ngọt lịm.
🌅 H N|Chiều xuống, ông mặt trời đỏ rực lặn dần xuống biển. Hai chị em vẫy tay: «Tạm biệt biển nhé!»
*🚗 H N 💤|Trên đường về, hai chị em ngủ say. Trong mơ, các bé vẫn nghe sóng biển hát rì rào.
=t_rapunzel|Nàng tóc dài Rapunzel|👸 🏰|Hoàng tử leo lên tháp bằng gì?|💇‍♀️ 🎈 🐎|Bằng mái tóc dài!
👸 🏰 🌲|Ngày xưa có một cô gái tên Rapunzel sống trên ngọn tháp cao giữa rừng. Tháp không có cửa, chỉ có một cửa sổ nhỏ.
🧙‍♀️ 🏰|Một bà phù thuỷ đã mang cô đến đây từ khi cô còn bé, không cho cô đi đâu cả.
💇‍♀️ ✨|Rapunzel có mái tóc vàng dài ơi là dài, dài hơn cả ngọn tháp, óng ánh như sợi nắng.
🧙‍♀️ 💇‍♀️ 🏰|Mỗi lần đến, bà phù thuỷ gọi: «Rapunzel ơi, thả tóc xuống!» Rồi bà bám tóc mà leo lên.
👸 🎶 🐦|Ngày ngày, Rapunzel ngồi bên cửa sổ hát cho chim nghe. Giọng hát trong veo vang khắp khu rừng.
🤴 🐎 🎶|Một chàng hoàng tử cưỡi ngựa đi qua, nghe tiếng hát hay quá liền dừng lại tìm.
🤴 💇‍♀️ 🏰|Chàng học theo bà phù thuỷ, gọi: «Rapunzel ơi, thả tóc xuống!» Rồi chàng leo lên.
👸 😮 🤴|Rapunzel ngạc nhiên lắm, vì cô chưa gặp ai khác bao giờ. Hoàng tử kể cho cô nghe về núi, về biển, về những phiên chợ đông vui.
👸 🧶 🤴|Rapunzel muốn ra ngoài xem thế giới. Hai người cùng bện một chiếc thang dây thật chắc.
*👸 🧶 🌙|Một đêm trăng sáng, Rapunzel trèo theo thang xuống đất. Lần đầu tiên chân cô chạm vào cỏ mềm.
👸 🌼 🦋|Cô cười vang, chạy giữa đồng hoa, đuổi theo đàn bướm. Thế giới bên ngoài đẹp quá!
👸 🤴 🏰|Rapunzel và hoàng tử về lâu đài. Cô được sống tự do, ngày ngày hát cho mọi người nghe.
=l_saubuom|Sâu con thành bướm|🐛 🦋|Sâu con biến thành con gì?|🦋 🐝 🐞|Thành con bướm!
🍃 🥚|Trên một chiếc lá xanh có một quả trứng nhỏ xíu. Một buổi sáng, trứng nở ra một chú sâu con.
🐛 🍃|Sâu con chỉ thích một món: lá non. Sáng gặm lá, trưa gặm lá, chiều cũng gặm lá. Sâu lớn lên từng ngày.
🐛 🐞|Bạn Bọ Rùa bay qua chào: «Sâu ơi, sao bạn bò chậm thế?» Sâu buồn: «Mình không có cánh như bạn.»
🐛 🐝|Cô Ong bay qua: «Sâu ơi, đừng buồn. Rồi bạn sẽ có một điều bất ngờ đấy!»
🐛 💪|Sâu cứ ăn, cứ lớn. Bây giờ sâu đã to và mập, không còn là sâu con bé tí nữa.
🌳 🟫|Sâu làm cho mình một cái kén, cuộn tròn bên trong, ngủ một giấc thật dài.
*🟫 💤 🌙|Ngày nối ngày, sâu cứ ngủ yên trong kén. Gió thổi, mưa rơi, kén vẫn đung đưa trên cành.
🟫 ✨|Một sáng mùa xuân, cái kén khẽ rung, rung, rồi nứt ra một khe nhỏ.
🦋 🌈|Từ trong kén chui ra một cô bướm có đôi cánh rực rỡ sắc màu.
🦋 🌸 🌼|Bướm vỗ cánh bay lên, bay qua vườn hoa, chào cô Ong, chào bạn Bọ Rùa.
🦋 🐞 🐝|Bọ Rùa reo lên: «Bạn đẹp quá!» Bướm cười: «Cô Ong nói đúng. Chỉ cần chờ đợi, điều bất ngờ sẽ tới.»
=v_babe|Sự tích hồ Ba Bể|👵 🌊|Bà cụ cho mẹ con bà goá cái gì?|🌾 🍎 🌰|Một hạt thóc!
🏘️ 🎉|Ngày xưa ở vùng núi phía bắc, dân làng mở hội lớn, ai cũng ăn uống linh đình.
👵 🦯|Có một bà cụ ăn mặc rách rưới, người gầy gò, chống gậy đến xin ăn. Ai cũng xua đuổi bà.
👩 👦 🏠|Chỉ có hai mẹ con bà goá nghèo thương tình, đưa bà cụ về nhà, nấu cháo cho ăn, trải ổ cho nằm.
*🐉 ✨|Đêm ấy, hai mẹ con thấy chỗ bà cụ nằm sáng rực. Thì ra bà cụ là một vị thần.
👵 🌾 👩|Sáng ra, bà cụ đưa cho hai mẹ con một hạt thóc và hai mảnh vỏ trấu. Bà dặn: «Đêm nay có lụt, hãy rắc tro quanh nhà.»
🌧️ 🌊|Đêm đó trời mưa to, nước dâng lên ầm ầm. Cả vùng chìm trong biển nước.
🏠 ⛰️ 👩|Riêng chỗ nhà hai mẹ con, đất cứ cao lên mãi, nước không ngập được.
~🛶 👩 👦|Hai mẹ con thả mảnh vỏ trấu xuống nước, vỏ trấu hoá thành hai chiếc thuyền.
~🛶 🤝 👨|Hai mẹ con chèo thuyền đi khắp nơi cứu người bị nạn, đưa lên chỗ cao.
🌾 🍚|Hạt thóc thần gieo xuống mọc thành cánh đồng lúa vàng, ai cũng có cơm ăn.
~🏞️ 🏝️|Chỗ nước dâng ngày ấy thành hồ Ba Bể rộng mênh mông. Chỗ nhà hai mẹ con thành một hòn đảo nhỏ giữa hồ.
❤️ 👩 👦|Người ta kể chuyện này để nhắc nhau: hãy biết thương người và giúp đỡ người gặp khó khăn.
=l_chuotpho|Chuột Phố và Chuột Đồng|🐭 🏙️|Cuối cùng Chuột Đồng muốn ở đâu?|🌾 🏙️ 🌊|Ở đồng quê!
🐭 🌾 🏡|Chuột Đồng sống trong một cái hang nhỏ giữa cánh đồng lúa. Chuột Đồng có một người bạn là Chuột Phố.
🐭 🐭 🌽|Một hôm Chuột Phố về quê chơi. Chuột Đồng mời bạn ăn hạt thóc, bắp ngô, uống nước suối mát lành.
🐭 😒|Chuột Phố chê: «Ở quê buồn quá, ăn toàn thóc với ngô. Bạn lên phố với mình đi, sướng lắm!»
🐭 🚌 🏙️|Thế là Chuột Đồng theo bạn lên phố. Phố đông ơi là đông, xe chạy ầm ầm, đèn sáng lấp lánh.
^🧀 🍰 🐭|Nhà Chuột Phố ở trong một ngôi nhà to. Trên bàn có bánh ngọt, có pho mát, có cả mứt dâu.
^🐭 😋|Chuột Đồng mắt sáng lên. Hai bạn vừa mới cắn được một miếng bánh thì...
^🐱 😾|«Meo!» Một con mèo to xù lông nhảy ra. Hai bạn chạy thục mạng, chui vào lỗ tường.
^🐭 😰 🐭|Chờ mèo đi rồi, hai bạn lại rón rén ra. Bỗng có tiếng chân người đi tới. Lại phải trốn!
^🐶 🐭|Lần thứ ba, một con chó sủa ầm lên. Chuột Đồng run cầm cập, chẳng ăn được miếng nào.
🐭 🎒 👋|Chuột Đồng bảo: «Cảm ơn bạn. Nhưng mình về quê thôi. Ở đây nhiều đồ ngon, nhưng lúc nào cũng phải sợ.»
🐭 🌾 😊|Về đến cánh đồng, Chuột Đồng ăn hạt thóc ngon lành, ngủ một giấc bình yên.
*🐭 🌙 💤|Chuột Đồng nghĩ: «Nhà mình nhỏ thôi, nhưng ở đây mình được vui vẻ và yên tâm. Thế là đủ rồi.»
=t_meodihia|Chú mèo đi hia|🐱 👢|Mèo đi đôi gì?|👢 🧦 👟|Mèo đi đôi hia!
👨‍🌾 🐱|Ngày xưa, ông thợ xay bột có ba người con trai. Anh cả được cối xay, anh hai được con lừa, còn cậu út chỉ được một chú mèo.
👦 😟 🐱|Cậu út buồn thiu. Mèo nói: «Cậu chủ đừng lo. Cậu cho tôi một đôi hia và một cái túi nhé.»
🐱 👢 🐰|Có hia rồi, mèo đi oai lắm. Mèo vào rừng, bắt được một chú thỏ béo.
🐱 🏰 👑|Mèo mang thỏ đến tặng nhà vua: «Đây là quà của ông chủ tôi, Hầu tước Ca-ra-ba ạ.» Vua thích lắm.
~👦 🐱 🌊|Một hôm, mèo bảo cậu chủ xuống sông tắm. Khi xe vua đi qua, mèo kêu to: «Cứu với, ông chủ tôi bị mất quần áo rồi!»
👑 👔 👦|Vua cho người mang quần áo đẹp đến. Cậu út mặc vào trông như một chàng quý tộc. Công chúa nhìn cậu mỉm cười.
🐱 🏃 🌾|Mèo chạy trước xe vua, dặn những người gặt lúa: «Vua hỏi thì nói ruộng này là của Hầu tước Ca-ra-ba nhé!»
🏰 👹 🐱|Rồi mèo chạy đến lâu đài của một gã yêu tinh khổng lồ biết biến hoá.
👹 🐘 🐱|Mèo khen: «Nghe nói ngài biến thành voi được? Thế ngài có biến thành chuột nhắt được không?»
👹 🐭 🐱|Yêu tinh muốn khoe, biến ngay thành con chuột. Mèo vồ một cái, thế là yêu tinh biến mất.
🏰 👑 👦|Xe vua đến, mèo đứng chào: «Mời bệ hạ vào lâu đài của Hầu tước Ca-ra-ba!»
👦 👸 🐱|Cậu út cưới công chúa. Còn chú mèo thông minh được đi hia, sống sung sướng mãi mãi.
=l_sinhnhat|Sinh nhật em Nai|N 🎂|Hươu tặng Nai món quà gì?|🖼️ 🧸 🚗|Một bức tranh chị tự vẽ!
N 🎈 🏡|Hôm nay là sinh nhật em Nai. Cả nhà treo bóng bay xanh, đỏ, vàng khắp phòng.
H 🤔 🎁|Chị Hươu nghĩ mãi: «Tặng em quà gì bây giờ nhỉ?»
H 🖍️ 🖼️|Hươu lấy bút màu, vẽ một bức tranh thật đẹp: có em Nai, có chị Hươu, có ông mặt trời và vườn hoa.
👩 🎂 🍓|Mẹ làm một chiếc bánh kem to, phủ dâu đỏ, cắm nến lung linh.
👴 👵 🎁|Ông bà đến chơi, tặng Nai một chú gấu bông mềm mại.
🐰 🐿️ 🐻|Các bạn Thỏ, Sóc, Gấu cũng tới. Ai cũng mang quà, ai cũng cười tươi.
🎶 🎂 N|Cả nhà cùng hát: «Mừng sinh nhật em Nai!» Nai phồng má thổi, phù! Nến tắt hết.
H 🖼️ N|Hươu đưa bức tranh cho em: «Chị tự vẽ tặng em đấy.» Nai ôm bức tranh, mắt sáng long lanh.
N 🤗 H|«Em thích lắm! Em cảm ơn chị!» Nai ôm chầm lấy chị.
🍰 H N|Mẹ cắt bánh. Nai mang miếng to nhất mời ông bà trước, rồi chia cho các bạn.
🖼️ 🛏️ N|Tối đến, Nai treo bức tranh cạnh giường. Nai thì thầm: «Đây là món quà đẹp nhất.»
🎈 H N|Hai chị em chơi đuổi bắt với bóng bay khắp nhà, cười giòn tan.
🎁 N 😊|Nai mở quà của ông bà, của các bạn. Món nào Nai cũng nói: «Cháu cảm ơn ạ!» rồi ôm thật chặt.
*N 💤 🌙|Nai ngủ ngon, mơ thấy một bữa tiệc sinh nhật trên mây cùng chị Hươu.
=v_thayboi|Thầy bói xem voi|🐘 👴|Các ông thầy bói sờ con vật gì?|🐘 🐴 🐄|Con voi!
👴 👴 👴|Ngày xưa có năm ông thầy bói ngồi nói chuyện với nhau. Các ông đều không nhìn thấy gì.
🐘 🔔|Bỗng nghe tiếng chuông leng keng, có người dắt voi đi qua. Các ông bảo: «Ta chưa biết con voi thế nào. Ta cùng sờ thử xem!»
👴 🐘 🐍|Ông thứ nhất sờ vòi voi, nói: «Con voi dài dài, mềm mềm, giống con đỉa!»
👴 🐘 🎋|Ông thứ hai sờ ngà voi, cãi: «Không phải! Con voi cứng cứng, nhọn nhọn như cái đòn càn.»
👴 🐘 🍃|Ông thứ ba sờ tai voi: «Sai rồi! Con voi to bè bè, phe phẩy như cái quạt.»
👴 🐘 🏛️|Ông thứ tư sờ chân voi: «Các ông nói sai hết! Con voi sừng sững như cái cột đình.»
👴 🐘 🧹|Ông thứ năm sờ đuôi voi: «Chẳng ai đúng cả! Con voi tun tủn như cái chổi.»
👴 😠 👴|Năm ông cãi nhau ầm ĩ, ai cũng cho mình đúng, chẳng ai chịu ai.
👦 🐘 😊|Cậu bé dắt voi bật cười: «Mỗi ông mới sờ một chỗ thôi. Con voi có cả vòi, ngà, tai, chân và đuôi đấy ạ!»
👴 🤔|Năm ông im lặng, ngẫm nghĩ. Rồi các ông cùng sờ lại khắp người con voi.
👴 😄 🐘|«À, thì ra con voi là như thế này!» Các ông cười xoà, bắt tay làm lành.
🐘 ❤️|Câu chuyện nhắc chúng ta: muốn biết rõ một điều gì, phải xem cho thật đủ, đừng vội cãi nhau nhé.
=l_caoco|Cáo và Cò|🦊 🦩|Cò mời Cáo ăn trong cái gì?|🏺 🍽️ 🥣|Trong cái bình cổ dài!
🦊 🦩|Trong khu rừng có bác Cáo hay trêu chọc mọi người. Một hôm, Cáo mời cô Cò đến nhà ăn tối.
🦊 🍲|Cáo nấu một nồi súp thơm phức, rồi đổ súp ra hai cái đĩa thật nông.
🦩 🍽️ 😟|Cò có cái mỏ dài nhọn. Cò mổ mãi, mổ mãi mà chẳng húp được giọt súp nào.
🦊 😋 🍽️|Cáo thì liếm sạch đĩa trong nháy mắt, còn cười: «Cô Cò không thích súp của tôi à?»
🦩 🙂|Cò không giận. Cò mỉm cười: «Cảm ơn bác. Ngày mai mời bác đến nhà tôi ăn nhé.»
🦩 🏺 🐟|Hôm sau Cò nấu món cá thơm ngon, đựng trong hai cái bình cao, cổ dài và hẹp.
🦩 🏺 😋|Cò thò cái mỏ dài vào bình, ăn ngon lành.
🦊 🏺 😣|Cáo có cái mõm ngắn, thò mãi không vào được. Cáo chỉ ngửi thấy mùi thơm mà chẳng ăn được miếng nào.
🦊 😳|Cáo đỏ mặt. Cáo hiểu ra hôm qua Cò đã khó chịu thế nào.
🦊 🙏 🦩|Cáo xin lỗi: «Tôi sai rồi. Tôi không nên trêu cô như thế.»
🦩 🥣 🦊|Cò cười, mang ra một cái bát to cho Cáo. Hai bạn cùng ăn vui vẻ.
🦊 🦩 🤝|Từ đó, Cáo nhớ rằng: mình đối xử với bạn thế nào, bạn sẽ đối xử lại với mình như thế.
=t_nguongrung|Công chúa ngủ trong rừng|👸 💤|Công chúa bị cái gì đâm vào tay?|🧵 🌹 🍎|Cái kim của guồng quay sợi!
👑 👶 🎉|Ngày xưa, nhà vua và hoàng hậu sinh được một công chúa xinh xắn. Cả nước mở tiệc mừng.
🧚 🧚 🎁|Các bà tiên đến tặng quà: bà tặng sắc đẹp, bà tặng giọng hát hay, bà tặng lòng tốt.
🧙‍♀️ 😠|Bỗng một bà tiên xấu bụng không được mời, tức giận nói: «Lớn lên công chúa sẽ bị kim đâm vào tay và ngủ mãi!»
🧚 ✨|Bà tiên cuối cùng chưa tặng quà vội nói: «Đừng lo. Công chúa chỉ ngủ thôi, rồi sẽ có người đánh thức.»
👑 🧵 🔥|Nhà vua sợ lắm, ra lệnh cất hết guồng quay sợi trong nước.
👸 🗝️ 🏰|Công chúa lớn lên xinh đẹp, hiền hậu. Một hôm cô đi khám phá lâu đài, thấy một căn phòng nhỏ trên tháp.
👵 🧵 👸|Trong phòng có một bà cụ đang quay sợi. Công chúa tò mò sờ vào, kim đâm vào ngón tay. Cô ngã xuống, ngủ say.
🏰 💤 🌹|Cả lâu đài cũng ngủ theo: vua, hoàng hậu, lính gác, cả con mèo, con chó. Hoa hồng mọc kín quanh lâu đài.
🤴 🐎 🌹|Một trăm năm sau, một hoàng tử đi qua. Chàng nghe kể về nàng công chúa ngủ trong lâu đài.
🤴 🌹 ✨|Chàng bước tới, những bụi hồng gai bỗng nở hoa và tự rẽ ra mở đường cho chàng.
🤴 👸 💤|Chàng lên tháp, thấy công chúa đang ngủ. Chàng khẽ nắm tay nàng.
👸 😊 🤴|Công chúa mở mắt, mỉm cười. Cả lâu đài cũng thức dậy, con mèo vươn vai, con chó vẫy đuôi.
👑 💒 🎉|Cả nước mở hội. Hoàng tử và công chúa sống hạnh phúc bên nhau mãi mãi.
=l_giotnuoc|Giọt Nước đi du lịch|💧 ☁️|Giọt Nước bay lên trời thành cái gì?|☁️ ⭐ 🌈|Thành đám mây!
~💧 🌊|Giọt Nước bé xíu sống dưới biển xanh cùng anh chị em. Ngày nào cũng nhảy theo sóng.
☀️ 💧|Một hôm ông Mặt Trời chiếu nắng ấm. Giọt Nước thấy người nhẹ bẫng, rồi bay lên, bay lên cao.
☁️ 💧 💧|Trên trời, Giọt Nước gặp thật nhiều bạn. Các bạn nắm tay nhau, thành một đám mây trắng bồng bềnh.
☁️ 🌬️|Anh Gió thổi đám mây bay qua biển, qua đồng, qua núi. Giọt Nước nhìn xuống, thấy mọi thứ nhỏ xíu.
☁️ ❄️ ⛰️|Lên đến đỉnh núi, trời lạnh quá. Các giọt nước ôm sát nhau, đám mây trở nên nặng và xám xịt.
🌧️ 💧|Lộp độp, lộp độp! Giọt Nước rơi xuống thành mưa, đáp xuống ngọn núi.
~⛰️ 💧 🏞️|Giọt Nước chảy xuống suối, róc rách, róc rách, chơi đùa với những viên sỏi trắng.
🌾 💧 🌱|Suối chảy ra cánh đồng. Giọt Nước tưới cho cây lúa, cây rau. Cây uống nước, xanh mơn mởn.
~🐟 💧 ⛵|Rồi Giọt Nước theo dòng sông, gặp cá con, gặp con thuyền, chảy mãi, chảy mãi.
~🌊 💧 😊|Cuối cùng, Giọt Nước về lại biển xanh. Anh chị em reo lên: «Chào mừng em đã về!»
💧 ☀️ 🔁|Giọt Nước kể: «Em đã đi khắp nơi rồi!» Ông Mặt Trời lại chiếu nắng. Giọt Nước sẵn sàng cho chuyến đi mới.
💧 🚰 👧|Các con nhớ nhé: nước đi một vòng dài mới đến được với chúng ta. Hãy dùng nước tiết kiệm nha!
=v_echgieng|Ếch ngồi đáy giếng|🐸 🕳️|Lúc đầu Ếch sống ở đâu?|🕳️ 🌳 🏠|Trong cái giếng sâu!
~🐸 🕳️|Ngày xưa có một con ếch sống trong một cái giếng sâu. Quanh nó chỉ có vài con nhái, con cua.
~🐸 📢|Mỗi lần ếch kêu «Ộp, ộp!», tiếng vang khắp giếng. Nhái và cua sợ hãi, nép vào khe đá.
~🐸 😎|Ếch nghĩ: «Mình là chúa tể ở đây, oai nhất trên đời!»
🐸 ☁️ ⭕|Ếch nhìn lên miệng giếng, thấy bầu trời tròn tròn, bé tí. Ếch tưởng bầu trời chỉ to bằng cái vung nồi.
🌧️ 💧 🐸|Một năm trời mưa thật to. Nước trong giếng dâng lên, dâng lên, đưa ếch lên tận miệng giếng.
🐸 🌍 😮|Ếch nhảy ra ngoài. Ôi, bầu trời rộng mênh mông, cánh đồng xanh bát ngát!
🐸 😏|Nhưng ếch vẫn quen thói cũ. Ếch đi nghênh ngang, nhâng nháo nhìn trời, chẳng thèm để ý xung quanh.
🐃 🐸 😱|Một chú trâu đi qua. Ếch không tránh, suýt nữa bị chân trâu dẫm phải. May mà ếch nhảy kịp vào bụi cỏ.
🐸 😰 🌿|Ếch run run: «Thì ra bên ngoài còn bao nhiêu thứ to lớn mà mình chưa biết.»
🐸 🐦 🐄|Từ đó ếch chịu khó nhìn ngắm, hỏi han. Ếch học được bao nhiêu điều mới từ các bạn chim, bạn bò.
🐸 🤔 📚|Ếch hiểu ra: thế giới rộng lớn lắm. Mình biết ít thì phải chịu khó học hỏi, đừng huênh hoang.
=l_choxuong|Chó tham ăn và khúc xương|🐶 🦴|Chó thấy gì dưới nước?|🐶 🐟 🐸|Thấy cái bóng của chính mình!
🐶 🦴|Có một chú chó tên là Vàng. Một hôm Vàng tìm được một khúc xương thật to.
🐶 😋 🦴|Vàng ngậm xương chạy về nhà, định nằm gặm một mình cho sướng.
🐶 🐔 🦴|Đi qua vườn, Vàng khoe với bạn Gà: «Xương của tớ to nhất, không cho ai đâu!»
~🌉 🐶|Trên đường về, Vàng phải đi qua một cây cầu nhỏ bắc ngang dòng suối.
~🐶 💧 🐶|Vàng nhìn xuống nước, thấy một con chó khác cũng đang ngậm một khúc xương.
🐶 🤔 🦴|Vàng nghĩ: «Khúc xương của con chó kia trông to hơn của mình. Mình phải lấy nó!»
~🐶 😠 💧|Vàng nhe răng, gầm gừ. Con chó dưới nước cũng nhe răng gầm gừ lại.
~🐶 🗣️ 💦|Vàng há miệng sủa thật to: «Gâu!» Tõm! Khúc xương rơi xuống suối.
~🦴 🌊|Dòng nước cuốn khúc xương trôi đi mất. Con chó dưới nước cũng chẳng còn khúc xương nào.
🐶 😢|Vàng đứng trên cầu, buồn thiu. Thì ra con chó dưới nước chỉ là cái bóng của mình.
🐶 🏡 🍚|Vàng lủi thủi về nhà. Bạn Mèo thấy vậy liền chia cho Vàng nửa bát cơm.
🐱 🍚 🐶|Mèo bảo: «Mình có ít thôi, nhưng chia nhau ăn thì ai cũng vui.» Vàng gật đầu, ăn ngon lành.
🐶 🐱 💡|Vàng cảm ơn bạn và tự nhủ: «Có rồi thì biết đủ. Tham lam quá có khi lại mất hết.»
=t_hoangtuech|Công chúa và chàng Ếch|👸 🐸|Ếch nhặt giúp công chúa cái gì?|🟡 👑 🧸|Quả bóng vàng!
👸 🟡 🌳|Ngày xưa có một nàng công chúa nhỏ rất thích chơi với quả bóng vàng bên bờ giếng trong vườn.
~🟡 💧 👸|Một hôm, quả bóng lăn xuống giếng sâu. Công chúa ngồi khóc: «Quả bóng của ta!»
~🐸 👸|Một chú ếch xanh nhô lên: «Công chúa đừng khóc. Tôi lấy bóng giúp, nhưng công chúa cho tôi làm bạn nhé?»
👸 🤝 🐸|Công chúa vội nhận lời. Ếch lặn xuống, mang quả bóng lên. Công chúa vui quá, cầm bóng chạy về, quên mất bạn ếch.
^🍽️ 👑 🚪|Tối hôm ấy, cả nhà đang ăn cơm thì có tiếng gõ cửa: «Công chúa ơi, mở cửa cho bạn ếch với!»
^👑 👸 🐸|Nhà vua hỏi chuyện rồi bảo: «Con đã hứa thì phải giữ lời.» Công chúa đành mở cửa.
^🐸 🍽️ 👸|Ếch nhảy lên bàn, ăn chung đĩa với công chúa. Lúc đầu công chúa không vui chút nào.
^🐸 🎶 👸|Nhưng ếch kể chuyện rất hay, lại biết hát nữa. Công chúa bật cười. Ếch thật là vui tính!
👸 🐸 🌳|Ngày nào hai bạn cũng chơi với nhau. Công chúa không còn thấy ếch xấu xí nữa.
👸 💗 🐸|Một hôm công chúa nói: «Bạn ếch ơi, ta rất quý bạn.» Bỗng một làn khói hồng bay lên.
🤴 ✨|Chú ếch biến thành một chàng hoàng tử. Thì ra chàng bị phù thuỷ biến thành ếch, chỉ khi có người thật lòng quý mến mới trở lại được.
🤴 👸 🎉|Hoàng tử và công chúa trở thành đôi bạn thân, rồi lớn lên thành vợ chồng, sống hạnh phúc mãi mãi.
=l_quaduong|Hươu Nai qua đường|H N 🚦|Đèn màu gì thì được đi?|🟢 🔴 🟡|Đèn xanh!
H N 👩|Sáng nay mẹ dẫn chị Hươu và em Nai đi siêu thị. Ngoài đường xe cộ đông vui.
🚗 🛵 🚌|Ô tô bóp còi bim bim. Xe máy chạy brừm brừm. Xe buýt to đùng dừng ở trạm.
N 🏃 👩|Nai thấy bạn Thỏ bên kia đường, định chạy sang. Mẹ vội giữ tay Nai lại.
👩 ✋ N|Mẹ dặn: «Không được chạy qua đường một mình con nhé. Phải nắm tay người lớn.»
🚦 🔴|Mẹ chỉ lên cột đèn: «Đèn đỏ là dừng lại. Các con đứng chờ nhé.»
🚦 🟡|«Đèn vàng là chậm lại, chuẩn bị dừng.» Hươu đọc to: «Đỏ dừng, vàng chậm!»
🚦 🟢|«Đèn xanh thì mới được đi.» Nai vỗ tay: «Xanh là đi! Em nhớ rồi!»
🦓 🛣️|Mẹ chỉ những vạch kẻ trắng trên đường: «Đây là vạch qua đường. Mình đi trên vạch này.»
👀 ⬅️ ➡️|«Trước khi đi, nhìn trái, nhìn phải, xem có xe không.» Hai chị em cùng quay trái, quay phải.
👴 H|Bên đường có một cụ già cũng đang chờ qua. Hươu lễ phép chào: «Cháu chào ông ạ!» rồi cùng ông chờ đèn xanh.
🟢 H 👩 N|Đèn xanh bật lên. Mẹ nắm tay hai chị em, đi đều đều trên vạch trắng sang bên kia.
🐰 👋 N|Bạn Thỏ vẫy tay chào. Nai kể cho Thỏ nghe: «Đỏ dừng, vàng chậm, xanh đi nhé!»
H N 🛒|Cả nhà vào siêu thị. Hôm nay hai chị em đã học được một bài học thật hay.
=v_nhacmeo|Đeo chuông cho mèo|🐭 🔔|Lũ chuột muốn đeo cái gì cho mèo?|🔔 🎀 👑|Một cái chuông!
^🐭 🐭 🐭|Trong một ngôi nhà to có cả một họ chuột đông đúc. Đêm đêm chúng ra kiếm thức ăn.
^🐱 😾|Nhưng nhà có một con mèo rất giỏi. Mèo đi nhẹ như ru, chẳng ai nghe thấy tiếng chân.
^🐭 😰|Lũ chuột sợ lắm. Ra kiếm ăn lúc nào cũng phập phồng lo sợ.
^🐭 🧀 😢|Có đêm, chú chuột nhắt vừa thò đầu ra đã nghe tiếng mèo, sợ quá đánh rơi cả miếng bánh.
^🐭 🗣️ 🐭|Một đêm, cả họ chuột họp lại. Ông Cống, chuột già nhất, hỏi: «Làm sao để biết mèo đang tới?»
^🐭 💡 🔔|Một chú chuột nhắt đứng lên: «Ta đeo một cái chuông vào cổ mèo! Mèo đi đâu, chuông kêu leng keng là ta biết ngay.»
^🐭 🎉 🐭|Cả họ vỗ tay rầm rầm: «Hay quá! Hay quá!» Ai cũng khen ý kiến tuyệt vời.
^🐭 🔔 ❓|Ông Cống hỏi tiếp: «Thế ai sẽ đi đeo chuông cho mèo?»
^🐭 😓|Chuột Nhắt gãi đầu: «Ơ, cái này mình chưa nghĩ tới.»
^🐭 😶 🐭|Cả họ im phăng phắc. Chuột Nhắt nhìn Chuột Cống. Chuột Cống nhìn Chuột Chù.
^🐭 🙅 🐭|«Tôi bé quá, không với tới.» «Tôi chạy chậm lắm.» «Tôi bị đau chân.» Chẳng ai dám đi.
^🐱 🔔 😺|Thế là cái chuông vẫn nằm đó. Còn mèo vẫn đi nhẹ như ru.
🐭 🤔 💡|Chuyện nhắc chúng ta: nói thì dễ, làm mới khó. Nghĩ ra cách hay rồi thì phải dám làm nữa.
=l_gaudong|Gấu con ngủ đông|🐻 ❄️|Mùa đông gấu làm gì?|💤 🏊 ⚽|Gấu ngủ một giấc thật dài!
🐻 🍂|Mùa thu đến, lá vàng rơi xào xạc. Mẹ Gấu bảo Gấu con: «Sắp đến mùa đông rồi, mình ăn thật no nhé.»
🐻 🍯 🐟|Gấu con theo mẹ đi bắt cá, hái quả mọng, tìm mật ong. Ăn no căng bụng.
🐿️ 🌰 🐻|Gặp bạn Sóc đang chạy đi chạy lại. Sóc nói: «Mình cất hạt dẻ vào hốc cây để mùa đông có cái ăn.»
🦆 ☁️ 🐻|Đàn chim Ngỗng bay qua: «Tạm biệt Gấu con! Chúng mình bay về phương nam ấm áp đây!»
🐻 🤔|Gấu con hỏi mẹ: «Thế nhà mình đi đâu hả mẹ?» Mẹ cười: «Nhà mình đi ngủ con ạ.»
❄️ 🌨️ 🌲|Rồi tuyết rơi trắng xoá. Cây cối, đồi núi phủ một lớp áo trắng tinh.
🕳️ 🐻 🍂|Mẹ dẫn Gấu con vào hang, trải lá khô làm ổ thật êm.
🐻 😴 🐻|Gấu con ngáp dài: «Mẹ ơi, mình ngủ bao lâu?» Mẹ ôm con: «Ngủ đến khi hoa nở con ạ.»
*🐻 💤 ❄️|Bên ngoài gió rét căm căm. Trong hang, hai mẹ con ngủ say, ấm áp.
🌸 ☀️ 🐻|Ngày tháng trôi qua. Một sáng, nắng ấm chiếu vào hang. Tuyết tan, hoa nở khắp nơi.
🐻 🙆 🌸|Gấu con vươn vai, dụi mắt: «Mẹ ơi, mùa xuân đến rồi!»
🐻 🐿️ 🦆|Gấu con chạy ra, gặp lại bạn Sóc, gặp lại đàn Ngỗng. Cả khu rừng lại vui như hội.
=t_aovua|Bộ áo mới của nhà vua|👑 👕|Ai nói nhà vua không mặc áo?|👦 👴 👸|Một cậu bé!
👑 👗 👔|Ngày xưa có một ông vua rất thích quần áo đẹp. Mỗi giờ vua thay một bộ.
🧔 🧔 🧵|Một hôm có hai người thợ dệt lạ mặt đến: «Chúng tôi dệt được thứ vải đẹp nhất, nhưng người ngốc thì không nhìn thấy.»
👑 😃 💰|Vua thích quá, cho hai người thật nhiều vàng và sợi tơ quý để dệt áo.
🧔 🧵 ✋|Hai người ngồi bên khung cửi trống trơn, tay cứ làm như đang dệt, thật ra chẳng có sợi vải nào.
👨‍💼 👀 😰|Vua sai ông quan đến xem. Ông quan chẳng thấy gì, nhưng sợ bị chê ngốc nên khen: «Đẹp quá ạ!»
👑 👀 😳|Vua tự đến xem. Vua cũng chẳng thấy gì. Nhưng vua cũng sợ bị chê ngốc, bèn khen: «Tuyệt đẹp!»
🧔 👑 ✨|Hai người thợ làm như đang mặc áo cho vua: «Đây là áo, đây là quần, đây là áo choàng dài.»
👑 🚶 👥|Vua diễu hành trên phố. Dân chúng ai cũng thấy vua không mặc áo, nhưng ai cũng khen: «Áo đẹp quá!»
👦 😮 👑|Bỗng một cậu bé kêu to: «Ơ, nhà vua có mặc áo đâu!»
👥 😲 🗣️|Mọi người thì thầm với nhau: «Đúng rồi, cậu bé nói đúng!» Rồi cả phố cùng bật cười.
👑 😳 🧥|Vua đỏ mặt, vội lấy áo choàng thật quấn vào người. Hai người thợ dệt đã bỏ trốn mất.
👑 👦 🤝|Vua gọi cậu bé đến, cảm ơn cậu đã nói thật. Từ đó, vua không chạy theo lời khen nữa.
=l_meocauca|Mèo con đi câu cá|🐱 🎣|Mèo em mải đuổi theo con gì?|🦋 🐟 🐦|Đuổi theo bướm và ong!
🐱 🐱 🎣|Mèo anh và Mèo em mang cần ra bờ sông câu cá.
~🐱 🎣 💧|Hai anh em thả cần xuống nước, ngồi chờ. Mèo anh ngồi yên, mắt nhìn phao.
🦋 🐱 🏃|Một cô bướm vàng bay qua. Mèo em bỏ cần, đuổi theo bướm. Bướm bay mất, Mèo em quay về.
~🐱 🐟|Mèo anh đã câu được một con cá to. Mèo em tiu nghỉu, chẳng có con nào.
🐝 🐱 🏃|Một chú ong bay qua. Mèo em lại bỏ cần, đuổi theo. Ong bay mất.
~🐱 🐟 🐟|Mèo anh đã câu được con cá thứ hai. Mèo em vẫn chẳng có con nào.
☀️ 🐱 🧺|Mặt trời lên cao. Mèo anh có cả một giỏ cá, Mèo em vẫn ngồi nghịch cỏ, ngáp ngắn ngáp dài.
🐱 😿|Mèo em hỏi: «Sao anh câu được mà em không câu được?»
🐱 💬 🐱|Mèo anh bảo: «Câu cá phải kiên nhẫn, ngồi yên một chỗ. Em mải chơi thì cá bơi đi mất.»
~🐱 🎣 😤|Mèo em gật đầu. Lần này bướm bay qua, ong bay qua, Mèo em vẫn ngồi yên, mắt nhìn phao.
~🐱 🐟 🎉|Phao rung rinh, Mèo em giật cần. A, một con cá rô! Mèo em reo lên sung sướng.
🐱 🐱 🏡|Hai anh em xách cá về nhà. Mèo em nói: «Từ nay làm gì em cũng chăm chú làm cho xong.»
👩 🐟 🐱|Mẹ nấu canh cá thơm phức. Mèo em ăn ngon lành, khen: «Cá con câu ngon nhất!»
=v_chudongtu|Chử Đồng Tử và công chúa Tiên Dung|👦 👸|Chử Đồng Tử trốn ở đâu?|🏝️ 🌳 🏠|Dưới bãi cát ven sông!
🏡 👨 👦|Ngày xưa, bên bờ sông Hồng có hai cha con Chử Đồng Tử nghèo lắm, nghèo đến nỗi cả nhà chỉ có một manh áo.
👦 🎣 👨|Ngày ngày Chử Đồng Tử đi câu cá, bắt tôm. Chàng rất hiếu thảo, có gì ngon cũng để dành cho cha.
~👦 🏝️|Một hôm đang bắt cá, chàng thấy một đoàn thuyền rồng lộng lẫy đi tới. Ngại ngùng quá, chàng vùi mình xuống bãi cát.
~⛵ 👸|Đó là thuyền của công chúa Tiên Dung. Công chúa thích ngao du khắp nơi, ngắm cảnh đẹp.
👸 🏝️ ⛺|Thấy bãi cát đẹp, công chúa cho dừng thuyền, quây màn để tắm. Nước dội xuống làm trôi lớp cát.
👸 😮 👦|Công chúa giật mình thấy một chàng trai nằm dưới cát. Chàng kể hết sự tình.
👸 💗 👦|Thấy chàng thật thà, hiếu thảo, công chúa nói: «Đây là duyên trời sắp đặt.» Hai người nên vợ nên chồng.
👸 👦 🏪|Hai vợ chồng không về cung, ở lại làng mở chợ, buôn bán, giúp dân nghèo.
🧓 ✨ 👒|Chử Đồng Tử đi học đạo, được một vị sư tặng chiếc gậy và chiếc nón thần.
*🏯 ✨|Một đêm, chàng cắm gậy, úp nón xuống đất. Sáng ra, ở đó mọc lên cả một toà thành nguy nga, có lâu đài, phố xá.
🏯 👥 🌾|Dân khắp nơi kéo đến làm ăn. Vợ chồng chàng chữa bệnh, giúp đỡ mọi người.
☁️ 👸 👦|Về sau, hai vợ chồng bay về trời. Dân làng lập đền thờ, đến nay vẫn mở hội mỗi mùa xuân.
=l_bacsi|Nai đi khám bác sĩ|N 🩺|Ai khám bệnh cho Nai?|🐘 🦁 🐵|Bác sĩ Voi!
*N 🤒 🛏️|Đêm qua em Nai bị ho khụ khụ, người nóng hầm hập.
👩 🌡️ N|Sáng ra mẹ cặp nhiệt độ: «Con bị sốt rồi. Mình đi khám bác sĩ nhé.»
N 😰|Nai sợ lắm: «Em không đi đâu! Bác sĩ tiêm đau lắm!»
H 🧸 N|Chị Hươu đưa em chú gấu bông: «Chị đi cùng em. Bác sĩ hiền lắm, chỉ giúp em khỏi ốm thôi.»
🏥 🐰 🐻|Trong phòng chờ có bạn Thỏ bị đau tai, bạn Gấu bị đau răng. Ai cũng ngồi ngoan chờ đến lượt.
🏥 🐘|Đến phòng khám, bác sĩ Voi mặc áo trắng, cười thật hiền: «Chào cháu Nai!»
🐘 🩺 N|Bác áp cái ống nghe lên ngực Nai. «Hít vào nào, thở ra nào.» Mát mát, buồn buồn, chẳng đau gì cả.
🐘 👅 N|«Cháu há miệng ra, nói A nào.» Nai há thật to: «Aaaa!» Bác xem họng, gật đầu.
🐘 💊 👩|Bác bảo: «Cháu bị cảm thôi. Uống thuốc, uống nhiều nước, ngủ thật ngoan là khỏi.»
🐘 ⭐ N|Bác tặng Nai một ngôi sao dán: «Cháu dũng cảm lắm!» Nai cười tươi rói.
^N 💧 🛏️|Về nhà, Nai uống thuốc, uống nước ấm, ăn cháo mẹ nấu, rồi đi ngủ sớm.
👩 🍲 N|Mẹ nấu cháo gà nóng hổi. Chị Hươu ngồi bên kể chuyện cho em nghe.
☀️ N 🤸|Mấy hôm sau, Nai khỏi ốm, lại nhảy nhót tung tăng.
N 🧸 🩺|Nai lấy gấu bông ra chơi trò bác sĩ: «Gấu ơi, hít vào nào! Đừng sợ, bác sĩ hiền lắm!»
=t_pinocchio|Chú bé người gỗ Pinocchio|🌲 👦|Mỗi lần nói dối, cái gì của Pinocchio dài ra?|👃 👂 🦶|Cái mũi!
👴 🌲 🔨|Ngày xưa có bác thợ mộc Geppetto sống một mình. Bác đẽo một khúc gỗ thành chú bé, đặt tên là Pinocchio.
👦 ✨|Lạ chưa, chú bé gỗ bỗng chớp mắt, cử động, rồi nói được! Bác Geppetto vui lắm, coi chú như con.
👴 📚 👦|Bác bán chiếc áo khoác duy nhất để mua sách cho Pinocchio đi học.
👦 🎪 🎶|Nhưng trên đường đến trường, Pinocchio nghe nhạc rạp xiếc rộn ràng. Chú bỏ học, chạy theo xem.
🦊 🐱 👦|Chú gặp Cáo và Mèo gian xảo. Chúng lừa: «Chôn tiền xuống đất, mai sẽ mọc ra cây tiền!» Pinocchio tin ngay và bị mất tiền.
🧚 👦 👃|Bà tiên tóc xanh hỏi chuyện. Pinocchio nói dối. Cái mũi chú dài ra, dài ra mãi!
👦 😭 🧚|Pinocchio khóc, xin lỗi. Bà tiên bảo: «Nói thật thì mũi sẽ ngắn lại.» Chú nói thật, mũi ngắn lại ngay.
👦 🎠 🐴|Pinocchio lại theo bạn đến xứ Đồ Chơi, chỉ chơi không học. Chơi mãi, tai chú mọc dài ra như tai lừa!
~🐋 👴|Trong khi đó, bác Geppetto đi thuyền tìm con, bị một con cá voi khổng lồ nuốt vào bụng.
~👦 🐋 🔥|Pinocchio dũng cảm nhảy xuống biển tìm cha. Chú vào bụng cá voi, đốt lửa làm cá voi hắt hơi.
~👴 👦 🌊|Hắt xì! Cá voi hắt hai cha con ra ngoài. Pinocchio cõng cha bơi vào bờ.
🧚 ✨ 👦|Từ đó Pinocchio chăm học, chăm làm, nói thật, thương cha. Bà tiên thấy vậy, biến chú thành một cậu bé thật.
👴 🤗 👦|Bác Geppetto ôm con trai vào lòng. Hai cha con sống hạnh phúc bên nhau.
=l_donphong|Hươu Nai dọn phòng|H N 🧸|Đồ chơi cất vào đâu?|📦 🛏️ 🚪|Vào cái hộp!
^🧸 🚗 🧩|Phòng của chị Hươu và em Nai bừa bộn quá! Gấu bông nằm dưới gầm giường, xe ô tô chạy ra tận cửa.
^N 🔍 😢|Nai tìm mãi không thấy con búp bê đâu. Nai mếu máo: «Búp bê của em trốn mất rồi!»
^👩 💡|Mẹ bảo: «Mình cùng dọn phòng nhé. Dọn xong là tìm thấy hết.»
^H 🎵 N|Hươu nghĩ ra trò chơi: «Mình vừa dọn vừa hát, xem ai dọn nhanh hơn!»
^N 🧸 📦|Nai nhặt gấu bông, nhặt bóng, cho vào hộp đồ chơi. «Một, hai, ba!»
^H 📚|Hươu xếp sách lên giá: sách to bên này, sách nhỏ bên kia, ngay ngắn thẳng hàng.
^N 🧩 😊|Nai nhặt từng mảnh xếp hình rơi dưới đất, cho vào hộp nhỏ.
^N 🗑️ 🍬|Nai nhặt vỏ kẹo, giấy vụn, bỏ vào thùng rác cho sạch.
^H N 🧦|Hai chị em tìm thấy một chiếc tất lạc dưới gối, một cây bút màu trong hộp giày. Toàn là đồ thất lạc!
^H 👕 🧺|Hươu gấp áo, cho quần áo bẩn vào giỏ giặt.
^N 🎎 🎉|Nai cúi xuống gầm giường: «A, búp bê đây rồi!» Hai chị em cười vang.
^👩 😊 🏡|Mẹ vào phòng: «Ôi, phòng sạch quá! Các con giỏi lắm!»
^H N 🍪|Mẹ thưởng cho hai chị em mỗi bạn một cái bánh quy giòn tan.
*H N 💤|Tối đó, hai chị em nằm trong căn phòng gọn gàng, thơm tho. Nai bảo: «Mai em lại dọn nữa!»
=t_aladdin|Aladdin và cây đèn thần|👦 🪔|Thần Đèn hiện ra khi Aladdin làm gì?|🪔 🎈 🔔|Khi chà vào cây đèn!
👦 👩 🏘️|Ngày xưa, ở một thành phố xa có cậu bé Aladdin sống với mẹ. Nhà cậu nghèo lắm.
🧔 👦|Một hôm có một ông lạ mặt đến, nói là chú của Aladdin. Ông nhờ cậu xuống một cái hang lấy giúp một cây đèn cũ.
🕳️ 💎 👦|Trong hang có cả một vườn cây ra quả bằng đá quý lấp lánh. Aladdin tìm thấy cây đèn dầu ở cuối hang.
🧔 😠 🕳️|Ông lạ mặt đòi: «Đưa đèn lên đây trước!» Aladdin không chịu. Ông tức giận lăn tảng đá lấp cửa hang rồi bỏ đi.
🕳️ 👦 😟|Aladdin ngồi trong hang tối. Cây đèn bẩn quá, cậu lấy tay áo chà cho sạch.
🧞 ✨ 👦|Phụt! Một làn khói xanh bay ra, hiện thành một ông Thần Đèn khổng lồ: «Chủ nhân muốn gì, tôi xin làm theo!»
🧞 🏡 👩|Aladdin xin về nhà. Chỉ một cái chớp mắt, cậu đã đứng trước cửa nhà, mẹ mừng rỡ ôm cậu.
👦 🧞 🍚|Aladdin nhờ Thần Đèn giúp mẹ con có cơm ăn, áo mặc. Cậu không tham, chỉ xin vừa đủ.
👸 🏰 👦|Aladdin lớn lên, gặp công chúa. Công chúa quý cậu vì cậu hiền lành, tốt bụng.
🧔 🪔 🏰|Ông lạ mặt quay lại, giả làm người đổi đèn mới lấy đèn cũ, lừa lấy mất cây đèn thần.
👦 💍 🪔|Aladdin nhờ chiếc nhẫn thần, lẻn vào lấy lại được cây đèn.
🧞 💫|Thần Đèn đưa ông lạ mặt đi thật xa, không bao giờ quay lại nữa.
👦 👸 🧞|Aladdin cưới công chúa. Cậu còn trả tự do cho Thần Đèn. Thần Đèn vui quá, bay vút lên trời.
=l_trongcay|Cây táo của Hươu|H 🌱|Hươu trồng cây gì?|🍎 🍌 🍉|Cây táo!
H 🍎|Chị Hươu ăn một quả táo đỏ, còn lại mấy hạt nhỏ. Hươu hỏi ông: «Hạt này có trồng được không ạ?»
👴 😊 H|Ông cười: «Được chứ! Mình cùng trồng nhé.»
H 🏺 🟫|Hươu lấy một cái chậu, đổ đất vào, khoét một lỗ nhỏ, đặt hạt táo xuống rồi lấp đất lại.
H 💧 N|Hươu tưới nước. Nai cũng tưới, tưới nhiều quá, nước tràn cả ra ngoài. Hai chị em cười khúc khích.
🏺 ☀️|Ông bảo: «Cây cần nước, cần đất và cần ánh nắng.» Hươu đặt chậu ra bậu cửa sổ.
H 😟 🏺|Một ngày, hai ngày, ba ngày, chẳng thấy gì. Hươu sốt ruột: «Sao cây chưa mọc hả ông?»
👴 ⏳|Ông bảo: «Phải kiên nhẫn cháu ạ. Hạt đang ngủ dưới đất, sắp dậy rồi.»
🌱 H 🎉|Một sáng, Hươu reo lên: «Ông ơi, mầm cây nhú lên rồi!» Một mầm xanh bé tí, có hai lá non.
🌿 H|Ngày nào Hươu cũng tưới cây, nói chuyện với cây. Cây lớn dần, lá xanh mơn mởn.
👴 🌳 H|Cây lớn quá chậu rồi. Ông và Hươu đem cây ra vườn trồng xuống đất.
🌳 🌸 🍎|Nhiều năm sau, cây táo cao lớn, nở hoa trắng, rồi ra những quả táo đỏ mọng.
H N 🍎|Hươu hái táo, chia cho cả nhà. Nai cắn một miếng: «Táo của chị ngọt nhất!»
=t_cavang|Ông lão đánh cá và con cá vàng|👴 🐟|Ông lão bắt được con cá màu gì?|🟡 🔵 🟢|Cá vàng!
~👴 👵 🏚️|Ngày xưa, bên bờ biển có hai ông bà lão nghèo sống trong một túp lều nát.
~👴 🎣 🐟|Một hôm ông lão kéo lưới được một con cá vàng. Cá nói như người: «Ông thả tôi ra, ông muốn gì tôi cũng cho.»
~👴 🐟 🌊|Ông lão hiền lành thả cá về biển, chẳng đòi gì cả.
👵 😠 👴|Về nhà ông kể chuyện. Bà lão mắng: «Ông ngốc quá! Ra xin con cá một cái máng lợn mới đi!»
~👴 🐟 🐖|Ông ra biển gọi cá. Cá bảo: «Ông về đi, bà đã có máng mới rồi.»
👵 🏠|Bà lão lại đòi: «Xin một cái nhà to!» Cá lại cho. Bà đòi làm bà chủ lớn, cá cũng cho.
👵 👑 😤|Bà lão càng ngày càng tham. Bà đòi làm nữ hoàng, bắt mọi người hầu hạ. Cá vẫn cho.
~🌊 🌩️ 👴|Rồi bà đòi làm Long Vương dưới biển, bắt cá vàng hầu hạ mình. Ông lão ra biển, sóng nổi ầm ầm, trời tối sầm.
~🐟 🌊|Cá vàng nghe xong, chẳng nói gì, quẫy đuôi lặn sâu xuống biển.
🏚️ 👵 🐖|Ông lão về, thấy lâu đài biến mất. Bà lão lại ngồi trước túp lều nát với cái máng lợn sứt mẻ như xưa.
👴 👵 🤔|Bà lão ngồi im, hối hận. Thì ra tham lam quá thì chẳng còn gì cả.
👴 👵 🎣|Từ đó hai ông bà lại chăm chỉ làm lụng, sống hiền lành bên nhau.
=l_xinloi|Lời xin lỗi của Nai|N 🏰|Nai đã làm đổ cái gì của chị?|🏰 🍵 🌸|Lâu đài bằng gỗ!
^H 🧱 🏰|Chị Hươu ngồi xếp một toà lâu đài bằng những khối gỗ. Lâu đài cao ơi là cao.
^N 🚗 💨|Em Nai cầm ô tô chạy vòng quanh phòng: «Brừm, brừm!»
^🚗 🏰 💥|Rầm! Ô tô đâm vào lâu đài. Những khối gỗ đổ ào xuống sàn.
^H 😭|Chị Hươu khóc: «Lâu đài của chị! Chị xếp lâu lắm mới xong!»
^H 😟 💭|Hươu ngồi buồn, nghĩ: «Mình phải xếp lại từ đầu, lâu lắm.»
^N 😳 🙈|Nai sợ quá, chạy trốn sau rèm cửa, không dám ra.
^👩 🤗 N|Mẹ đến ngồi cạnh Nai: «Con làm đổ lâu đài của chị, chị buồn lắm. Con nên làm gì nhỉ?»
^N 🤔|Nai nghĩ một lúc, rồi thì thầm: «Con xin lỗi chị ạ.»
^N 🙏 H|Nai bước đến cạnh chị: «Em xin lỗi chị. Em không cố ý đâu. Em giúp chị xếp lại nhé?»
^H 😊 N|Hươu lau nước mắt, mỉm cười: «Ừ, chị tha lỗi cho em. Mình cùng xếp nhé!»
^H N 🧱|Hai chị em cùng xếp. Hươu xếp tường, Nai đặt cửa sổ. Lâu đài mới còn đẹp hơn lâu đài cũ.
^N 🧱 ✨|Nai còn nghĩ ra cách xây thêm một cái cầu nối hai toà tháp. Hươu khen em sáng tạo.
^H N 🎉|Nai bảo: «Lần sau em chơi ô tô ở chỗ khác.» Hươu ôm em: «Em ngoan quá!»
^👩 ❤️|Mẹ khen: «Biết xin lỗi và biết tha thứ, hai con giỏi lắm.»
=v_baluoiriu|Ba lưỡi rìu|🪓 👦|Chàng nhận lưỡi rìu nào là của mình?|🪓 🥇 🥈|Lưỡi rìu sắt cũ!
👦 🪓 🌲|Ngày xưa có một chàng tiều phu nghèo, gia tài chỉ có một lưỡi rìu sắt để đốn củi.
~👦 🪓 🏞️|Một hôm chàng đốn củi bên sông. Trượt tay một cái, lưỡi rìu rơi tõm xuống nước sâu.
👦 😢 🏞️|Chàng ngồi khóc: «Mất rìu rồi, lấy gì kiếm sống đây?»
🧓 ✨ 👦|Bỗng một cụ già râu tóc bạc phơ hiện lên. Cụ hỏi: «Vì sao con khóc?» Chàng kể hết.
~🧓 🥇 👦|Cụ lặn xuống sông, mang lên một lưỡi rìu bằng vàng sáng chói: «Đây có phải rìu của con không?»
👦 🙅 🥇|Chàng lắc đầu: «Không phải rìu của con ạ.»
~🧓 🥈 👦|Cụ lặn lần nữa, mang lên một lưỡi rìu bằng bạc lấp lánh. Chàng vẫn lắc đầu: «Cũng không phải ạ.»
~🧓 🪓 👦|Lần thứ ba, cụ mang lên lưỡi rìu sắt cũ. Chàng reo lên: «Đúng rồi! Đây là rìu của con!»
🧓 😊 👦|Cụ khen: «Con thật thà lắm. Ta tặng con cả ba lưỡi rìu.» Rồi cụ biến mất.
👦 🪓 🏡|Chàng mang ba lưỡi rìu về, kể cho bà con nghe. Ai cũng khen chàng ngay thẳng.
🧔 😏 🏞️|Một người hàng xóm tham lam bắt chước, cố ý ném rìu xuống sông rồi giả vờ khóc.
🧓 🥇 🧔|Cụ già mang lên rìu vàng. Người tham vội kêu: «Đúng rồi, của con!» Cụ lắc đầu, biến mất, mang theo cả rìu vàng.
🧔 😞 💡|Người tham mất cả rìu của mình. Thật thà thì được quý, tham lam thì mất hết.
=l_naisotoi|Nai không sợ bóng tối|N 🌙|Cái bóng đáng sợ thật ra là gì?|🧥 👻 🐻|Chiếc áo khoác treo trên móc!
*N 🛏️ 🌙|Tối nào em Nai cũng sợ tắt đèn. Nai kéo chăn trùm kín đầu.
*🌑 😨 N|Mẹ tắt đèn rồi. Phòng tối om. Nai thấy ở góc phòng có một cái bóng to đen sì.
*N 😱 📢|Nai kêu to: «Chị Hươu ơi! Có con gì ở góc phòng kìa!»
*H 🔦 N|Chị Hươu cầm đèn pin chạy sang: «Đâu? Mình cùng xem nào.»
*H 🔦 🧥|Hươu soi đèn vào góc phòng. Ôi, chỉ là chiếc áo khoác của Nai treo trên móc!
*N 😅 H|Nai bật cười: «Thì ra là áo của em!»
*H 🤚 🐰|Hươu giơ tay lên trước đèn pin, làm bóng hình con thỏ trên tường. Hai tai thỏ ngọ nguậy.
*N 🤚 🐦|Nai cũng làm thử: hình con chim vỗ cánh, hình con chó há miệng gâu gâu. Vui quá!
*H 💬 N|Hươu bảo: «Bóng tối chẳng có gì đáng sợ đâu. Trong bóng tối, mọi thứ vẫn y như ban ngày.»
*🌙 ✨ ⭐|Hươu kéo rèm. Ánh trăng chiếu vào, các ngôi sao lấp lánh như đang chào hai chị em.
*N 💬 H|Nai hỏi: «Chị ơi, chị có sợ bóng tối không?» Hươu cười: «Ngày bé chị cũng sợ, giờ thì hết rồi.»
*N 🧸 💤|Nai ôm gấu bông, nhắm mắt: «Chúc chị ngủ ngon. Em không sợ nữa đâu.»
*H 🎵 N|Hươu hát ru cho em nghe một bài thật nhẹ: «À ơi, ngủ đi em.»
*H N 💤|Hai chị em ngủ say. Ông trăng đứng gác ngoài cửa sổ suốt đêm.
=t_supda|Nồi súp hòn đá|⚪ 🍲|Anh lính bỏ cái gì vào nồi đầu tiên?|⚪ 🥕 🧅|Một hòn đá!
🧑 🎒 🏘️|Ngày xưa có một anh lính đi đường xa trở về, đói meo. Anh đến một ngôi làng nhỏ.
🧑 🚪 🙅|Anh gõ cửa xin ăn. Nhà nào cũng lắc đầu: «Năm nay mất mùa, chúng tôi chẳng có gì.»
🧑 ⚪ 💡|Anh lính nhặt một hòn đá tròn nhẵn, cười: «Không sao, tôi sẽ nấu súp đá cho cả làng!»
🧑 🍲 🔥|Anh mượn một cái nồi to, đổ nước vào, đặt lên bếp lửa, rồi thả hòn đá vào.
👥 🤔 🍲|Dân làng tò mò kéo đến xem. Súp đá là món gì nhỉ?
🧑 🥄 😋|Anh lính nếm thử: «Ngon rồi! Nhưng có thêm củ cà rốt thì ngon hơn.» Một bà cụ chạy về mang ra củ cà rốt.
🥕 🧅 👨|«Thêm củ hành thì tuyệt!» Một bác nông dân mang hành tới. Một chú khác mang bắp cải.
🥔 🍄 👩|Người mang khoai tây, người mang nấm, người mang chút muối. Ai cũng góp một ít.
🍲 💨 😍|Nồi súp sôi lục bục, thơm lừng cả làng.
👥 🍲 🎉|Anh lính múc súp mời mọi người. Cả làng ngồi quây quần, ăn uống, hát ca vui vẻ.
👵 💬 ⚪|Bà cụ hỏi: «Hòn đá ấy thần kỳ thật!» Anh lính cười: «Thần kỳ là ở chỗ mỗi người góp một chút đấy ạ.»
👥 ❤️|Từ đó, dân làng hay góp chung nấu ăn. Ai cũng thấy một mình thì ít, nhiều người góp lại thì nhiều.
=l_lacduong|Hươu bị lạc trong siêu thị|H 🛒|Bị lạc thì Hươu nhờ ai?|👮‍♀️ 🐱 🌳|Cô mặc đồng phục siêu thị!
H 👩 🛒|Chị Hươu đi siêu thị cùng mẹ. Siêu thị to lắm, có bao nhiêu là đồ.
H 🧸 😍|Hươu thấy một gian đồ chơi, có gấu bông thật to. Hươu đứng ngắm mãi.
H 😮 ❓|Quay lại thì mẹ đâu mất rồi! Hươu nhìn quanh, toàn người lạ.
H 👀 🧥|Hươu nhìn quanh tìm chiếc áo xanh của mẹ, nhưng không thấy đâu.
H 😢|Hươu sợ quá, muốn khóc. Rồi Hươu nhớ lời mẹ dặn: «Lạc thì đứng yên một chỗ, đừng chạy lung tung.»
H 🧍|Hươu hít một hơi thật sâu, đứng yên. «Mình phải bình tĩnh.»
H 👮‍♀️|Hươu thấy một cô mặc đồng phục siêu thị. Mẹ dặn: «Lạc thì nhờ cô chú mặc đồng phục.»
H 🗣️ 👮‍♀️|Hươu đến nói: «Cô ơi, cháu bị lạc mẹ. Cháu tên là Hươu. Mẹ cháu mặc áo xanh.»
👮‍♀️ 📢|Cô mỉm cười, dắt Hươu lên quầy và đọc loa: «Mẹ của bé Hươu, mời đến quầy thông tin!»
👩 🏃 H|Một lát sau mẹ chạy đến. Mẹ ôm chầm lấy Hươu: «Mẹ lo quá! Con giỏi lắm.»
H 🙏 👮‍♀️|Hươu cảm ơn cô. Mẹ khen: «Con đã nhớ: đứng yên, nhờ người mặc đồng phục, nói tên mình.»
👩 💬 H|Mẹ dặn thêm: «Không đi theo người lạ, kể cả khi họ cho kẹo nhé.» Hươu gật đầu thật mạnh.
H 🤝 👩|Từ đó, đi đâu Hươu cũng nắm chặt tay mẹ, không tự đi xa một mình nữa.
=v_trutroi|Thần Trụ Trời|🧔 ☁️|Thần đắp cái gì để chống trời?|🗼 🌳 🏠|Một cái cột thật cao!
🌫️ 🌑|Thuở xưa, khi chưa có muôn loài, trời và đất dính liền vào nhau, mù mịt, tối tăm.
🧔 💪|Bỗng xuất hiện một vị thần khổng lồ, cao lớn vô cùng. Thần chỉ bước vài bước là đi hết cả một vùng.
🧔 🙆 ☁️|Thần ngẩng đầu, đội trời lên cao, rồi đào đất, đắp đá thành một cái cột thật to để chống trời.
🧔 🗼 ⬆️|Thần đắp cột cao dần, cao dần. Trời được đẩy lên cao mãi, giống như một cái vung khổng lồ.
☁️ 🌍|Trời và đất tách ra. Trời ở trên cao trong xanh, đất ở dưới rộng mênh mông.
🧔 🔨 ⛰️|Khi trời đã cao rồi, thần phá cột đi, ném đá và đất ra khắp nơi.
⛰️ 🏝️|Những hòn đá thần ném thành núi, thành đồi. Những chỗ thần đào đất thành biển, thành sông, thành hồ.
☀️ 🌙 ⭐|Từ đó, trên trời có mặt trời, mặt trăng, các vì sao. Dưới đất có cây cỏ, chim muông.
🐦 🌳 🐟|Chim bay trên trời, cá bơi dưới nước, cây cối mọc xanh tươi khắp nơi.
👨‍👩‍👧 🌾|Con người đến ở, làm ruộng, trồng lúa, xây nhà, sống vui vẻ trên mặt đất.
⛰️ 🏔️|Người ta bảo những ngọn núi cao nhất chính là phần còn lại của cái cột chống trời ngày xưa.
🧔 ❤️ 🌏|Mỗi lần nhìn lên bầu trời cao xanh, mình hãy nhớ đến câu chuyện về vị thần khổng lồ nhé.
=l_lambanh|Hươu Nai làm bánh|H N 🍪|Hai chị em làm bánh hình gì?|⭐ 🚗 🌳|Hình ngôi sao và trái tim!
^👩 H N|Chủ nhật, mẹ bảo: «Hôm nay mình làm bánh quy nhé!» Hai chị em reo lên.
^🧼 👐|Trước tiên phải rửa tay thật sạch bằng xà phòng. Hai chị em đeo tạp dề xinh xinh.
^🥚 🥛 🧈|Mẹ lấy bột, trứng, sữa, bơ và đường. Hươu đập trứng, Nai đổ đường vào bát.
^N 🥄 💨|Nai khuấy thật mạnh, bột bay tung toé, dính cả lên mũi. Cả nhà cười ha ha.
^H 👐 🍞|Hươu nhào bột thành một khối mềm mịn, rồi lăn bột mỏng ra.
^⭐ ❤️ 🌙|Hai chị em dùng khuôn ấn bột thành hình ngôi sao, trái tim, mặt trăng.
^N 🍫 ⭐|Nai gắn hạt sô-cô-la lên làm mắt cho bánh. Bánh nào cũng như đang cười.
^👩 🔥 ⏲️|Mẹ cho bánh vào lò. Mẹ dặn: «Lò nóng lắm, các con không được chạm vào nhé.»
^👃 😋|Một lúc sau, mùi bánh thơm lừng khắp nhà. Hai chị em ngồi chờ, nuốt nước miếng.
^🍪 ⭐ ❤️|Ting! Bánh chín rồi, vàng ruộm, giòn tan. Mẹ để bánh nguội rồi mới cho hai chị em ăn.
^H N 👴 👵|Hai chị em mang bánh biếu ông bà trước. Ông bà khen: «Bánh các cháu làm ngon nhất!»
^N 🥛 🍪|Hai chị em ăn bánh với một cốc sữa ấm. Giòn giòn, thơm thơm, ngọt ngọt!
^H N 🍪|Nai thì thầm: «Bánh tự làm ngon hơn bánh mua chị nhỉ?» Hươu gật đầu cười.
^H 🧽 🍽️|Ăn xong, hai chị em giúp mẹ rửa bát, lau bàn sạch sẽ.
=t_nguoidep|Người đẹp và Quái thú|👸 🦁|Quái thú trồng hoa gì?|🌹 🌻 🌷|Hoa hồng!
👨 👧 🏡|Ngày xưa có một bác lái buôn có cô con gái út tên là Belle, xinh đẹp và rất hiếu thảo.
👨 🌲 🌨️|Một lần đi xa về, bác bị lạc trong rừng tuyết, vào trú trong một lâu đài vắng vẻ.
🌹 👨|Sáng ra, thấy vườn hồng đẹp, bác hái một bông về cho Belle như lời con dặn.
🦁 😠 👨|Bỗng một Quái thú lông lá hiện ra gầm lên: «Ai dám hái hoa của ta? Ông phải ở lại đây!»
👧 🙏 🦁|Belle thương cha, xin đến ở lâu đài thay cha. Quái thú đồng ý.
🏰 🍽️ 👧|Lâu đài có bao nhiêu phòng đẹp. Quái thú tuy trông dữ tợn nhưng đối xử với Belle rất tử tế.
🦁 📚 👧|Tối tối, hai người cùng ăn cơm, đọc sách, kể chuyện. Belle thấy Quái thú hiền lành, tốt bụng.
🔮 👨 🤒|Một hôm, nhìn vào gương thần, Belle thấy cha ốm. Quái thú cho nàng về thăm, dặn: «Bảy ngày nữa nhớ quay lại nhé.»
👧 👨 🏡|Belle chăm cha khỏi bệnh. Nhưng nàng ở lâu quá, quên mất lời hứa.
🌹 🦁 😢|Belle nằm mơ thấy Quái thú nằm buồn bã trong vườn hồng. Nàng vội vàng quay về.
👧 💧 🦁|Belle khóc: «Bạn đừng buồn. Mình quý bạn lắm!» Giọt nước mắt rơi xuống, ánh sáng toả ra rực rỡ.
🤴 ✨|Quái thú biến thành một chàng hoàng tử. Thì ra chàng bị phép thuật, chỉ có tình thương thật lòng mới phá được.
👧 🤴 🌹|Belle và hoàng tử sống hạnh phúc trong lâu đài, quanh năm hoa hồng nở thắm.
=l_veque|Về quê thăm ông bà|H N 🌾|Ở quê, hai chị em cưỡi con gì?|🐃 🐘 🐎|Con trâu!
H N 🚌|Nghỉ hè, ba mẹ cho chị Hươu và em Nai về quê thăm ông bà.
👴 👵 🏡|Ông bà đứng đợi ở cổng, cười tươi. Hai chị em chạy ào tới: «Cháu chào ông bà ạ!»
🐔 🐥 N|Sân nhà ông bà có đàn gà mái mơ dẫn gà con đi kiếm ăn. Nai rải thóc, gà kêu cục cục.
🌾 🐃|Ông dắt hai chị em ra cánh đồng lúa xanh mướt. Một chú trâu đang gặm cỏ bên bờ ruộng.
👴 🐃 H|Ông cho hai chị em ngồi lên lưng trâu. Trâu đi chậm rãi, lắc lư lắc lư. Vui ơi là vui!
~🐟 🎣 👴|Chiều, ông dẫn ra ao câu cá. Hươu câu được một con cá rô nhỏ, rồi thả về ao.
🌳 🥭 👴|Ông hái xoài trong vườn cho hai chị em. Xoài chín vàng, thơm ơi là thơm.
👵 🍠 🔥|Bà nướng khoai trong bếp rơm. Khoai thơm lừng, bóc vỏ ra vàng ươm, ăn nóng hổi.
*🌙 🦗 🐸|Tối ở quê yên tĩnh lắm. Có tiếng dế kêu ri ri, tiếng ếch kêu ộp oạp ngoài ruộng.
*✨ N|Đom đóm bay lập loè như những ngôi sao nhỏ. Nai đưa tay ra: «Sao bay xuống đây chơi với em!»
*👵 📖 H N|Bà kể chuyện cổ tích, hai chị em nằm gối đầu lên tay bà.
🚌 👋 👵|Ngày về, hai chị em ôm ông bà thật lâu: «Hè sau cháu lại về nhé!»
=v_cuctrang|Sự tích hoa cúc trắng|🌼 👧|Cô bé tìm được bông hoa màu gì?|⚪ 🔴 🟡|Hoa màu trắng!
👩 👧 🏚️|Ngày xưa, có một cô bé hiếu thảo sống cùng mẹ trong túp lều nhỏ.
👩 🤒 🛏️|Một hôm mẹ bị ốm nặng. Cô bé thương mẹ lắm, ngày đêm chăm sóc mà mẹ vẫn chưa khỏi.
👧 🧓 🌳|Cô bé đi tìm thầy thuốc. Giữa đường gặp một cụ già râu tóc bạc phơ. Cụ chính là ông Bụt.
🧓 🌼 ⛰️|Cụ bảo: «Con lên núi, tìm một bông hoa trắng. Hoa có bao nhiêu cánh, mẹ con sống thêm bấy nhiêu năm.»
⛰️ 🐦 👧|Trên đường đi, chim chóc bay theo dẫn đường, suối hát róc rách như cổ vũ cô bé.
⛰️ 👧 🌼|Cô bé trèo đèo lội suối, cuối cùng tìm thấy một bông hoa trắng nhỏ. Cô đếm: chỉ có năm cánh.
👧 😢 🌼|Cô bé buồn lắm: «Năm năm thôi sao? Con muốn mẹ sống thật lâu với con.»
👧 💡 🌼|Cô bé nghĩ ra một cách. Cô nhẹ nhàng xé mỗi cánh hoa thành thật nhiều sợi nhỏ.
🌼 ✨|Bông hoa bỗng có nhiều cánh nhỏ đến nỗi không đếm xuể nữa.
👧 🏃 🏚️|Cô bé vội ôm hoa chạy về nhà, đặt bên giường mẹ.
👩 😊 👧|Mẹ khỏi bệnh, ngồi dậy ôm con vào lòng. Hai mẹ con sống vui vẻ bên nhau rất nhiều, rất nhiều năm.
🌼 🌼 🌼|Bông hoa ấy về sau được gọi là hoa cúc trắng, nhắc mọi người nhớ đến tấm lòng hiếu thảo của cô bé.
=l_ngongvang|Con ngỗng đẻ trứng vàng|🦢 🥚|Ngỗng đẻ trứng màu gì?|🟡 ⚪ 🟤|Trứng vàng!
👨‍🌾 👩‍🌾 🦢|Ngày xưa có hai vợ chồng bác nông dân nuôi một con ngỗng trắng.
🦢 🌾 😊|Ngỗng hiền lành lắm, ngày ngày ăn thóc, bơi lội ngoài ao, tối về chuồng ngủ.
🦢 🥚 ✨|Một sáng, bác ra chuồng thấy ngỗng đẻ một quả trứng sáng lấp lánh. Thì ra đó là trứng bằng vàng!
👨‍🌾 😮 🥚|Bác mừng quá, mang trứng ra chợ bán, được bao nhiêu là tiền.
🦢 🥚 🌅|Ngày nào ngỗng cũng đẻ một quả trứng vàng. Hai vợ chồng mua được nhà mới, áo mới.
🏠 👗 💰|Bác gái mua bao nhiêu là váy áo, bác trai mua cả xe ngựa mới.
👩‍🌾 🤔 💰|Nhưng bác gái sốt ruột: «Mỗi ngày một quả thì chậm quá. Giá mà có nhiều trứng vàng ngay bây giờ!»
👨‍🌾 💭 🦢|Bác trai nghĩ: «Chắc trong bụng ngỗng có cả một kho vàng.»
🦢 😟|Hai vợ chồng đuổi bắt ngỗng, định lấy hết vàng trong bụng nó một lần.
🦢 ☁️ 💨|Ngỗng sợ quá, vỗ cánh bay vút lên trời, bay mãi, bay mãi, không bao giờ quay lại.
👨‍🌾 👩‍🌾 😢|Hai vợ chồng đứng nhìn theo, tiếc ơi là tiếc. Từ đó chẳng còn quả trứng vàng nào nữa.
👨‍🌾 👩‍🌾 🌾|Hai vợ chồng lại phải làm ruộng vất vả như xưa.
👨‍🌾 💡|Bác trai thở dài: «Giá mình biết đủ, cứ mỗi ngày một quả thì tốt biết bao.»
🦢 ❤️|Câu chuyện dạy chúng ta: đừng tham lam, nóng vội, kẻo mất cả những gì đang có.
=t_oz|Cô bé Dorothy ở xứ Oz|👧 🌪️|Bù Nhìn muốn có cái gì?|🧠 ❤️ 🦁|Một bộ óc thông minh!
👧 🐶 🏡|Cô bé Dorothy sống ở một trang trại cùng chú chó nhỏ Toto.
🌪️ 🏡|Một hôm có cơn lốc to cuốn bay cả ngôi nhà, đưa Dorothy và Toto đến xứ Oz kỳ lạ.
👧 🟡 🛣️|Muốn về nhà, Dorothy phải đi theo con đường lát gạch vàng, đến gặp phù thuỷ Oz ở thành phố Ngọc Lục Bảo.
👧 🌾 👨‍🌾|Dọc đường, cô gặp chú Bù Nhìn rơm. Bù Nhìn buồn: «Tôi muốn có một bộ óc để biết suy nghĩ.»
👧 🤖 🪓|Cô gặp bác Người Thiếc. Bác bảo: «Tôi muốn có một trái tim để biết yêu thương.»
👧 🦁 😨|Cô gặp chú Sư Tử. Sư Tử to lớn mà nhút nhát: «Tôi muốn có lòng dũng cảm.»
👧 👨‍🌾 🤖 🦁|Cả bốn bạn cùng đi. Gặp suối sâu, gặp rừng tối, gặp đồng hoa làm buồn ngủ, các bạn luôn giúp nhau.
👨‍🌾 💡|Bù Nhìn nghĩ ra cách bắc cầu qua suối. Hoá ra chú thông minh lắm!
🤖 😢 🐞|Người Thiếc khóc vì lỡ giẫm phải con bọ. Hoá ra bác giàu tình thương lắm!
🦁 💪 👧|Sư Tử đứng ra bảo vệ các bạn khi gặp nguy hiểm. Hoá ra chú dũng cảm lắm!
🏙️ 💚 🧙|Đến thành phố, phù thuỷ Oz mỉm cười: «Những điều các bạn tìm, các bạn đã có sẵn trong mình rồi.»
👠 ✨ 👧|Bà tiên tốt bảo Dorothy: «Con gõ gót đôi giày bạc ba lần và nói: không đâu bằng nhà mình.»
👧 🏡 🤗|Dorothy làm theo. Vụt một cái, cô đã về đến nhà, ôm chầm lấy cô chú và chú chó Toto.
=l_ruatay|Bạn Vi Khuẩn tí hon|🦠 🧼|Diệt vi khuẩn bằng gì?|🧼 🍭 🧸|Rửa tay bằng xà phòng!
N 🌳 🟫|Em Nai chơi ngoài vườn, đào đất, nghịch cát, vuốt ve chú chó Mực. Đôi tay lấm lem.
🦠 🦠 ✋|Trên tay Nai có những bạn Vi Khuẩn tí hon. Bé tí, mắt thường không nhìn thấy được.
🦠 😈|Vi Khuẩn cười khúc khích: «Hì hì, chờ Nai ăn bánh là bọn mình chui vào bụng!»
N 🍪|Nai chạy vào nhà, định cầm bánh ăn ngay.
H ✋ N|Chị Hươu kêu lên: «Khoan đã em ơi! Phải rửa tay trước khi ăn chứ!»
N 🚰 💧|Nai mở vòi nước, làm ướt tay. Vi Khuẩn bám chặt: «Nước không thôi thì chẳng sao!»
🧼 ✨ ✋|Hươu đưa xà phòng: «Xoa xà phòng nào!» Bọt trắng sủi lên. Vi Khuẩn hoảng hốt: «Ối, trơn quá!»
✋ 🔄 ✋|Hai chị em xoa lòng bàn tay, mu bàn tay, từng kẽ ngón, cả móng tay, vừa xoa vừa hát hết một bài.
🚰 🦠 💨|Xả nước ào ào. Vi Khuẩn bị cuốn trôi xuống ống: «Thôi, chạy thôi!»
🦠 😭|Vi Khuẩn mếu máo: «Bọn mình sợ nhất là xà phòng!»
N 🧻 ✨|Nai lau tay bằng khăn sạch. Đôi tay thơm tho, sạch bong.
N 🍪 😋|Bây giờ Nai mới ăn bánh. Ngon quá!
H 🦷 🌙|Hươu nhắc thêm: «Tối nay mình đánh răng thật kỹ nữa nhé!»
H N 🧼|Hai chị em nhớ nhé: đi chơi về, đi vệ sinh xong và trước khi ăn đều phải rửa tay bằng xà phòng.
=t_hoami|Chim hoạ mi và nhà vua|🐦 👑|Ai hát cho nhà vua khỏi ốm?|🐦 🤖 🐸|Chim hoạ mi thật!
🏯 👑|Ngày xưa ở một đất nước xa xôi có một ông vua sống trong cung điện bằng sứ trắng.
🌳 🐦 🎶|Trong khu rừng cạnh cung điện có một chú chim hoạ mi nhỏ, lông nâu giản dị, nhưng hát hay tuyệt vời.
👑 🐦 😊|Vua mời chim vào cung hát. Nghe tiếng hát, vua cảm động rơi nước mắt.
🎁 🐦 ✨|Một hôm có người tặng vua một con chim máy bằng vàng, gắn đầy kim cương. Lên dây cót là nó hát.
👑 🤖 🎶|Vua thích chim máy lắm, vì nó đẹp lại hát lúc nào cũng được. Mọi người quên mất chim thật.
🐦 🌳|Chim hoạ mi lặng lẽ bay về rừng xanh.
🤖 💥 🔇|Một năm sau, chim máy hỏng, kêu rè rè rồi im bặt, không sửa được nữa.
👑 🤒 🛏️|Rồi nhà vua ốm nặng. Vua nằm một mình, buồn bã: «Giá có ai hát cho ta nghe.»
*🐦 🎶 🌙|Bỗng ngoài cửa sổ vang lên tiếng hát trong trẻo. Chim hoạ mi đã bay về.
*🐦 🎶 👑|Chim hát suốt đêm, hát về vườn hoa, về dòng sông, về những người thương yêu nhau.
☀️ 👑 😊|Sáng ra, vua khoẻ hẳn. Vua nói: «Cảm ơn chim. Ở lại cung với ta nhé!»
🐦 🌳 👑|Chim bảo: «Cháu thích sống ở rừng. Nhưng tối tối cháu sẽ đến hát cho vua nghe.»
👑 🐦 ❤️|Từ đó, tối nào chim cũng đến hát. Vua hiểu ra: thứ quý nhất không phải là vàng bạc mà là tấm lòng.
=l_banmoi|Nai đi lớp mẫu giáo|N 🏫|Ở lớp, Nai làm quen với bạn nào?|🐧 🐯 🐙|Bạn Chim Cánh Cụt!
N 🎒 👩|Hôm nay là ngày đầu tiên em Nai đi lớp mẫu giáo. Nai đeo chiếc cặp nhỏ xinh.
🏫 N 😟|Đến cổng trường, Nai níu chặt tay mẹ: «Mẹ ơi, con muốn về nhà.»
👩 🤗 N|Mẹ ôm Nai: «Chiều mẹ đến đón con nhé. Ở lớp có cô giáo và nhiều bạn lắm.»
👩‍🏫 😊 N|Cô giáo Thỏ dắt Nai vào lớp: «Chào Nai! Lớp mình có nhiều đồ chơi lắm đấy.»
🐧 😢 🧸|Trong góc lớp, bạn Chim Cánh Cụt cũng đang khóc vì nhớ mẹ.
N 🧸 🐧|Nai rụt rè lại gần, đưa bạn con gấu bông: «Bạn ôm gấu này đi, đỡ buồn đấy.»
🐧 😊 N|Cánh Cụt nín khóc, mỉm cười: «Cảm ơn bạn! Mình tên là Cụt. Bạn tên gì?»
N 🐧 🧱|Hai bạn cùng xếp hình, cùng tô màu, cùng hát bài «Cả nhà thương nhau».
👩‍🏫 📖 🐰|Cô giáo kể chuyện Thỏ và Rùa. Cả lớp ngồi im nghe, mắt tròn xoe.
🍚 N 🐧|Đến giờ ăn, hai bạn ngồi cạnh nhau, ăn hết sạch bát cơm. Cô khen cả hai.
N 🐧 💤|Giờ ngủ trưa, Nai nằm cạnh Cụt, ngủ một giấc ngon lành.
🎶 💃 N|Giờ ra chơi, cả lớp cùng múa hát. Nai múa đẹp, cô cho cả lớp vỗ tay.
👩 🏫 N|Chiều mẹ đến đón. Nai chạy ra khoe: «Mẹ ơi, con có bạn mới rồi! Mai con lại đi học nhé!»
=t_noichao|Nồi cháo thần kỳ|🍲 👧|Câu thần chú để nồi dừng là gì?|✋ 🔥 🎶|Nồi ơi, dừng lại!
👧 👩 🏚️|Ngày xưa có một cô bé nghèo sống cùng mẹ. Một hôm nhà hết sạch gạo.
👧 🌲 👵|Cô bé vào rừng hái quả, gặp một bà cụ tốt bụng. Bà tặng cô một cái nồi nhỏ.
👵 🍲 💬|Bà dặn: «Cháu nói: Nồi ơi, nấu đi! thì nồi nấu cháo. Nói: Nồi ơi, dừng lại! thì nồi thôi nấu.»
👧 🍲 😋|Về nhà, cô bé nói: «Nồi ơi, nấu đi!» Nồi sôi lục bục, đầy ắp cháo ngọt thơm. Hai mẹ con ăn no nê.
👧 🍲 👵|Cô bé còn mang cháo biếu bà cụ hàng xóm đang ốm. Bà cảm ơn cô bé mãi.
👧 🚶 🏘️|Một hôm cô bé đi vắng. Mẹ đói, cũng nói: «Nồi ơi, nấu đi!» Nồi lại nấu đầy cháo.
👩 🍲 😮|Ăn no rồi, mẹ muốn nồi dừng, nhưng lại quên mất câu thần chú.
🍲 🌊 🏠|Nồi cứ nấu mãi, cháo tràn ra bàn, tràn xuống sàn, tràn ra cả cửa.
🍲 🏘️ 😱|Cháo chảy ra đường, chảy sang nhà hàng xóm. Cả làng chạy ra xem, ai cũng ngạc nhiên.
👧 🏃 🍲|Vừa lúc ấy cô bé về. Cô nói to: «Nồi ơi, dừng lại!»
🍲 ✋|Nồi im bặt, thôi không nấu nữa.
👥 🥣 😂|Dân làng mang bát ra múc cháo, ăn chung vui vẻ. Ai cũng no căng bụng!
👧 👩 🍲|Từ đó, mẹ ghi câu thần chú lên tường để không bao giờ quên nữa.
=l_sutucon|Sư Tử con tập gầm|🦁 📢|Sư Tử con gầm thật to để giúp bạn nào?|🐵 🐘 🐭|Bạn Khỉ con!
🦁 🦁|Sư Tử con sống cùng bố mẹ trên đồng cỏ. Bố Sư Tử gầm một tiếng, cả đồng cỏ rung rinh.
🦁 🐭|Sư Tử con cũng muốn gầm. Sư Tử con há miệng: «Meo!» Chuột nhắt bật cười.
🦁 😞|Sư Tử con buồn: «Sao mình chỉ kêu được meo meo thôi?»
🦁 🐘|Sư Tử con đi hỏi bác Voi. Bác Voi bảo: «Cháu hít một hơi thật sâu, rồi thở mạnh ra nhé.»
🦁 💨|Sư Tử con hít thật sâu: «Gừ!» To hơn một chút rồi!
🦁 🦒|Chị Hươu Cao Cổ bảo: «Cháu đứng thật vững, ngẩng cao đầu lên.» Sư Tử con thử: «Gừừ!»
🦁 🐦|Bạn Chim Sẻ bảo: «Cậu thử gầm trên đỉnh đồi, tiếng sẽ vang xa.» Sư Tử con lên đồi: «Gừ, gừ!»
🦁 🌳 🐵|Bỗng nghe tiếng kêu cứu. Bạn Khỉ con bị một con trăn quấn chặt trên cành cây.
🐍 🐵 😱|Khỉ con khóc: «Cứu tớ với!»
🦁 💪 📢|Sư Tử con chẳng nghĩ gì nữa. Sư Tử con đứng vững, hít thật sâu, rồi gầm: «Gào!»
🐍 😨 💨|Tiếng gầm vang cả khu rừng. Con trăn hoảng sợ, buông Khỉ ra, trườn đi mất.
🐵 🤗 🦁|Khỉ con ôm Sư Tử con: «Cảm ơn bạn! Bạn gầm to quá!»
🦁 🦁 😊|Bố mẹ chạy tới, khen: «Con giỏi lắm! Khi biết thương bạn, con sẽ dũng cảm và mạnh mẽ.»
*🦁 🌙 💤|Tối ấy, Sư Tử con ngủ ngon, mơ thấy mình gầm vang cả khu rừng.
=t_alice|Alice ở xứ sở thần tiên|👧 🐰|Alice đuổi theo con gì?|🐰 🐱 🐛|Chú Thỏ trắng!
👧 🌳 📖|Một buổi chiều, cô bé Alice ngồi bên bờ sông, buồn ngủ quá.
🐰 ⏱️ 👧|Bỗng một chú Thỏ trắng mặc áo gi-lê chạy qua, rút đồng hồ ra xem: «Ôi muộn mất rồi!»
👧 🏃 🕳️|Alice tò mò chạy theo, nhảy xuống một cái hang thỏ. Cô rơi xuống, rơi mãi, rơi chầm chậm như chiếc lá.
🚪 🔑 👧|Dưới đáy hang có một căn phòng với một cánh cửa bé xíu và một chiếc chìa khoá vàng.
🧃 👧 🤏|Alice uống một chai nước có chữ «Uống tôi đi». Thế là cô bé tí như con búp bê!
🍰 👧 🦒|Cô ăn một miếng bánh có chữ «Ăn tôi đi». Thế là cô cao vụt lên, đầu đụng trần nhà!
🐛 🍄 👧|Alice gặp chú Sâu ngồi trên cây nấm. Sâu bảo: «Ăn bên này nấm thì cao lên, bên kia thì thấp xuống.»
🐱 😁 🌳|Alice gặp chú Mèo cứ cười toe toét. Mèo biến mất dần, cuối cùng chỉ còn nụ cười lơ lửng trên cây.
🎩 ☕ 🐰|Alice dự một bữa tiệc trà kỳ lạ với ông Mũ và chú Thỏ, ai cũng nói những câu thật buồn cười.
👑 🃏 🌹|Alice đến vườn của Nữ hoàng Cơ, nơi những lá bài biết đi đang sơn hoa hồng trắng thành đỏ.
👑 😠 👧|Nữ hoàng hay quát tháo. Alice không sợ: «Các người chỉ là một bộ bài thôi!»
🃏 🍂 💨|Cả bộ bài bay vù lên, rơi lả tả xuống người Alice như những chiếc lá.
👧 🌳 😊|Alice mở mắt. Thì ra cô ngủ quên bên bờ sông. Cô chạy về kể cho chị nghe giấc mơ kỳ diệu.
=l_bonmua|Bốn chị em mùa|🌸 ☀️ 🍂 ❄️|Mùa nào có tuyết rơi?|❄️ ☀️ 🌸|Mùa đông!
🌸 ☀️ 🍂 ❄️|Ngày xưa có bốn chị em: chị Xuân, chị Hạ, chị Thu và em Đông. Mỗi chị em đến với mặt đất một lúc.
🌸 🌱 🐝|Chị Xuân đến, mang theo mưa phùn ấm áp. Cây đâm chồi, hoa đua nở, ong bướm rộn ràng.
🌸 🧧 👨‍👩‍👧|Mùa xuân có Tết. Mọi người mặc áo mới, đi chúc Tết ông bà.
☀️ 🏖️ 🍉|Chị Hạ đến, ông mặt trời chói chang. Trời nóng, các bạn nhỏ đi bơi, ăn dưa hấu mát lành.
☀️ 🌳 🌺|Mùa hạ có tiếng ve kêu râm ran, có hoa phượng đỏ rực sân trường.
🌧️ ☔ 🐸|Mùa hạ còn có những cơn mưa rào. Ếch nhái kêu vang, các bạn nhỏ đội ô đi học.
🍂 🍁 🌬️|Chị Thu đến, gió heo may mát rượi, lá vàng rơi xào xạc.
🌕 🏮 🥮|Mùa thu có Tết Trung thu. Các bạn rước đèn ông sao, ăn bánh nướng, phá cỗ dưới trăng.
❄️ 🧣 🧥|Em Đông đến, gió lạnh thổi về. Mọi người mặc áo ấm, quàng khăn len.
❄️ 🏔️ ⛄|Ở những nơi rất lạnh, tuyết rơi trắng xoá, các bạn nặn người tuyết.
🔥 🍠 👵|Mùa đông, cả nhà quây quần bên nhau, ăn khoai nướng nóng hổi.
🌸 ☀️ 🍂 ❄️|Bốn chị em lần lượt đến rồi đi, cứ thế quay vòng mãi mãi.
H N ❤️|Chị Hươu thích mùa xuân, em Nai thích mùa hè. Còn {ten}, con thích mùa nào nhất?
=l_goibanh|Nồi bánh chưng của bà|BC 👵|Bà gói bánh gì?|BC 🎂 🍕|Bà gói bánh chưng!
👵 🍃 🍚|Sắp Tết rồi. Bà bày ra sân nào lá dong xanh, nào gạo nếp trắng, nào đỗ vàng và thịt.
H N 👵|Hươu và Nai chạy tới: «Bà ơi, cho chúng cháu gói bánh với!»
🍃 🍃 H|Bà dạy Hươu xếp lá thật vuông. Lá bên này, lá bên kia, thành một chiếc hộp xanh xinh xinh.
🍚 🥩 👵|Bà đổ gạo, rải đỗ, đặt thịt vào giữa, rồi lại phủ đỗ, phủ gạo lên trên.
N 🎀|Nai giữ sợi lạt cho bà buộc. Nai giữ chặt lắm, không để lạt tuột ra đâu!
N 😄 🍃|Nai còn tự gói một chiếc bánh tí hon, méo méo, trông ngộ nghĩnh vô cùng.
*🔥 🍲 👴|Tối đến, ông nhóm lửa. Nồi bánh to sôi ùng ục. Cả nhà ngồi quanh bếp, ấm ơi là ấm.
*👵 📖 H N|Bà kể chuyện ngày xưa. Mắt Nai díp lại, rồi Nai ngủ trong lòng bà lúc nào không hay.
☀️ 👵 H|Sáng ra, bánh đã chín. Bà bóc chiếc bánh tí hon của Nai trước tiên.
😋 H N 👪|Bánh méo mà thơm lắm! Cả nhà cùng ăn, cùng cười. Tết đến thật rồi!
=l_chohoa|Đi chợ hoa ngày Tết|🌸 🌼|Hoa đào màu gì?|🌸 🌼 🍀|Hoa đào màu hồng!
👨 H N 🛵|Hai mươi tám Tết, ba đưa Hươu và Nai đi chợ hoa. Chợ đông vui như hội.
🌸 🌸 🌸|Bên này là những cành đào hồng thắm. Nụ hoa tròn như những viên kẹo nhỏ.
🌼 🌼 🌼|Bên kia là những cây mai vàng rực rỡ, như có nắng đậu trên cành.
🍊 🌳 N|Nai reo lên: «Chị ơi, cây này có nhiều quả tròn quá!» À, đó là cây quất.
👨 ❓ 🌸|Ba hỏi: «Nhà mình chọn cây nào đây?» Hươu thích đào, Nai lại thích quất.
H 🤔 N|Hươu nghĩ một lát rồi nói: «Mình chọn cành đào nhỏ và cây quất nhỏ, được không ba?»
👨 👍 🌸 🍊|Ba gật đầu: «Hay quá! Thế là ai cũng vui.»
H N 🤝|Hai chị em cùng ôm chậu quất bé xíu, đi thật chậm để quả không rơi.
🏡 🌸 👩|Về nhà, mẹ cắm đào vào lọ. Căn nhà bỗng sáng bừng, thơm mùi Tết.
=l_lixi|Phong bao lì xì đỏ|🧧 👵|Bà cho Nai cái gì?|🧧 🚗 🍎|Bà cho Nai phong bao lì xì!
☀️ 👗 N|Sáng mùng Một, Nai mặc áo mới, tóc buộc nơ hồng.
H N 👴 👵|Hươu và Nai khoanh tay thưa: «Chúng cháu chúc ông bà mạnh khoẻ, sống lâu trăm tuổi ạ!»
👵 🧧 N|Bà cười hiền, tặng mỗi cháu một phong bao đỏ. Nai nhận bằng hai tay: «Cháu cảm ơn bà ạ!»
N 🧧 ❓|Nai lắc lắc phong bao, tò mò lắm. «Mở ra luôn được không chị?»
H 🤫 N|Hươu nói nhỏ: «Mình về nhà rồi mở nhé. Mở trước mặt người tặng thì chưa lịch sự đâu.»
N 😊 🧧|Nai gật đầu, cất phong bao vào túi áo. Thỉnh thoảng Nai lại sờ xem còn không.
🐷 🪙 N|Về nhà, hai chị em bỏ tiền vào chú lợn đất. Leng keng, leng keng!
N 🐷 🎁 👵|Nai bảo: «Đầy lợn, em sẽ mua tặng bà một chiếc khăn ấm.» Bà nghe được, vui ơi là vui!
=l_giaothua|Đêm giao thừa|🎆 🌙|Trên trời có gì?|🎆 🌈 🎈|Trên trời có pháo hoa!
*🏡 🏮 👪|Đêm nay là đêm giao thừa. Nhà nào cũng sáng đèn, ai cũng về bên gia đình.
^👩 🍲 👨|Mẹ nấu canh măng. Ba lau lại lọ hoa. Ông bày mâm ngũ quả thật đẹp.
^H N 🍌 🍊|Hươu và Nai giúp ông xếp quả. Chuối xanh ở dưới, quả quất vàng ở trên.
*N 🥱 H|Đêm khuya rồi, Nai ngáp dài. Nhưng Nai nhất định chờ xem pháo hoa cơ!
*🕛 👪|Kim đồng hồ nhích dần. Cả nhà cùng đếm: năm, bốn, ba, hai, một!
*🎆 🎇 🎆|Đùng! Đoàng! Pháo hoa nở bung trên trời, xanh, đỏ, tím, vàng.
*H N 👪 ❤️|Cả nhà ôm nhau: «Chúc mừng năm mới!» Ai cũng cười thật tươi.
*N 💤 🌙|Ngoảnh lại, Nai đã ngủ khì. Trong mơ, Nai thấy pháo hoa biến thành ngàn bông hoa nhỏ.`,nho:`
=n_ga|Gà con đi tìm mẹ|🐥 🐔
🐥|Gà con đi tìm mẹ. Chiếp chiếp!
🐥 🐮|Bò ơi, mẹ tớ đâu? Bò kêu: Ùm bò! Không phải mẹ rồi.
🐥 🐶|Chó ơi, mẹ tớ đâu? Chó kêu: Gâu gâu! Không phải mẹ rồi.
🐥 🐔|Cục ta cục tác! A, mẹ đây rồi!
🐔 ❤️ 🐥|Gà con ôm mẹ. Yêu mẹ quá!
=n_meo|Mèo con rửa mặt|🐱 💧
🐱|Mèo con ngủ dậy. Meo meo!
🐱 💧|Mèo con rửa mặt. Rửa mắt này, rửa mũi này.
🐱 🪥|Mèo con đánh răng. Chải chải chải!
🐱 ✨|Mặt sạch rồi. Mèo con xinh quá!
=n_oa|Ú oà!|🙈 🐵
🙈|Ai trốn đấy nhỉ?
🐵|Ú oà! Bạn khỉ đây!
🌳|Ai trốn sau cây nhỉ?
🌳 🐰|Ú oà! Bạn thỏ đây!
📦|Ai trốn trong hộp nhỉ?
📦 🐱|Ú oà! Bạn mèo đây!
👶 ❤️|Còn {ten} đâu? Ú oà! Đây rồi!
=n_xe|Xe đi chơi|🚗 🚌
🚗|Xe ô tô đi chơi. Bim bim!
🚌|Xe buýt đi chơi. Píp píp!
🚂|Tàu hoả đi chơi. Tu tu, xình xịch!
🚒|Xe cứu hoả đi chơi. Í o, í o!
🚗 🏡|Xe về nhà rồi. Xe ngủ thôi. Suỵt!
=n_bong|Quả bóng đỏ|🔴 🐶
🔴|Quả bóng đỏ. Tròn tròn tròn.
🔴 🐶|Bóng lăn, lăn, lăn. Lăn tới bạn chó.
🔴 🐱|Bóng lăn, lăn, lăn. Lăn tới bạn mèo.
🔴 👶|Bóng lăn, lăn, lăn. Lăn tới bé rồi!
👶 🎉|Bé bắt được bóng. Hoan hô!
=n_an|Măm măm|🍚 🥕
🥣|Đến giờ ăn rồi. Măm măm!
🐰 🥕|Thỏ ăn cà rốt. Rộp rộp!
🐵 🍌|Khỉ ăn chuối. Măm măm!
🐱 🐟|Mèo ăn cá. Nhăm nhăm!
👶 🍚|Bé ăn cơm. Bé giỏi quá!
=n_ngu|Chúc ngủ ngon|🌙 🐻
*🌙|Trăng lên rồi. Đi ngủ thôi.
*🐻 💤|Gấu ngủ rồi. Chúc Gấu ngủ ngon.
*🐰 💤|Thỏ ngủ rồi. Chúc Thỏ ngủ ngon.
*N 💤|Nai ngủ rồi. Chúc Nai ngủ ngon.
*👶 ❤️|Bé cũng ngủ nhé. Ba mẹ yêu con.
=n_mua|Mưa rơi|🌧️ 🐸
☁️|Mây đen kéo đến.
🌧️|Mưa rơi. Tí tách, tí tách!
🌧️ 🐸|Ếch thích mưa. Ộp ộp ộp!
🌧️ 🐥 ☂️|Gà con che ô. Chiếp chiếp!
🌈 ☀️|Mưa tạnh rồi. Cầu vồng đẹp quá!
=n_tay|Hai bàn tay|👐 👏
👐|Tay của bé đâu? Tay đây!
👏|Vỗ tay nào. Bộp bộp bộp!
👋|Vẫy tay nào. Chào bạn!
🐘 👋|Voi vẫy vòi. Chào voi!
🤗|Hai tay ôm mẹ. Ôm thật chặt!
=n_ca|Cá con bơi|🐟 🌊
~🐟|Cá con bơi, bơi, bơi.
~🐟 🐢|Chào bạn rùa! Rùa bơi chậm chậm.
~🐟 🐙|Chào bạn bạch tuộc! Bạn nhiều chân quá.
~🐟 🐋|Ôi, bác cá voi to quá! Chào bác ạ!
~🐟 🐠|Cá con về với mẹ. Bơi, bơi, bơi.
=n_tomau|Hoa màu gì?|🌷 🌻
🌹|Hoa màu đỏ. Thơm quá!
🌻|Hoa màu vàng. To quá!
🌷|Hoa màu hồng. Xinh quá!
🌻 🐝|Ong bay tới. Vo ve, vo ve!
💐 👩|Hoa tặng mẹ. Con yêu mẹ!
=n_thochay|Thỏ con nhảy|🐰 🥕
🐰|Thỏ con nhảy. Nhảy, nhảy, nhảy!
🐰 🌼|Nhảy qua bông hoa. Hấp!
🐰 🪨|Nhảy qua hòn đá. Hấp!
🐰 💦|Nhảy qua vũng nước. Ùm! Ướt rồi!
🐰 😄|Thỏ cười ha ha. Vui quá!
=n_giay|Đôi giày của Nai|N 👟
N 👟|Giày của Nai đâu? Giày đây!
👟|Một chiếc giày. Hai chiếc giày.
N 👟|Nai đi giày vào. Xỏ chân nào!
N 🌳|Nai đi chơi. Bộp bộp bộp!
H N|Chị Hươu ơi, chờ em với!
=n_tam|Tắm mát|🛁 🦆
🛁|Đi tắm thôi. Nước ấm quá!
🛁 🦆|Vịt con cũng tắm. Cạp cạp!
🫧|Bong bóng bay. Bụp! Vỡ rồi!
👶 🛁|Rửa tay, rửa chân, rửa cái bụng tròn.
👶 ✨|Bé thơm tho rồi. Thơm một cái nào!
=n_bupbe|Gấu bông của bé|🧸 ❤️
🧸|Đây là gấu bông. Gấu mềm mềm.
🧸 🍪|Gấu đói bụng. Bé cho gấu ăn. Măm măm!
🧸 😢|Gấu khóc rồi. Bé dỗ gấu. Nín đi nào!
*🧸 💤|Gấu buồn ngủ. Bé ru gấu. À ơi!
🧸 ❤️ 👶|Gấu yêu bé. Bé yêu gấu.
=n_vuon|Vườn của bà|👵 🍅
👵 👶|Bé ra vườn với bà.
🍅|Quả cà chua đỏ. Tròn tròn!
🥕|Củ cà rốt cam. Dài dài!
🥬|Cây rau xanh. Xanh xanh!
👵 🧺 👶|Bà hái đầy rổ. Bé giúp bà nhé!
=n_choido|Con gì kêu?|🐄 🐖
🐄|Con gì kêu ùm bò? Con bò!
🐖|Con gì kêu ụt ịt? Con heo!
🦆|Con gì kêu cạp cạp? Con vịt!
🐑|Con gì kêu be be? Con cừu!
🐓|Con gì kêu ò ó o? Con gà trống!
=n_trongan|Trốn tìm|🐻 🌳
🐻 🙈|Gấu đi tìm. Một, hai, ba!
🌳 🐿️|Ai sau cây? Bạn sóc!
🌼 🐞|Ai trong hoa? Bạn bọ rùa!
🏠 🐭|Ai trong nhà? Bạn chuột!
🐻 🐿️ 🐞 🐭|Tìm thấy hết rồi! Vui quá!
=n_mattroi|Ông mặt trời|☀️ 🌻
☀️|Ông mặt trời dậy rồi. Chào ông ạ!
☀️ 🐓|Gà dậy rồi. Ò ó o!
☀️ 🌻|Hoa dậy rồi. Hoa cười!
☀️ 👶|Bé dậy rồi. Bé cười!
*🌙 💤|Tối rồi. Ông mặt trời đi ngủ. Tạm biệt ông!
=n_mu|Cái mũ to|🎩 🐭
🎩|Cái mũ to quá!
🐘 🎩|Voi đội mũ. Vừa rồi!
🐱 🎩|Mèo đội mũ. To quá!
🐭 🎩|Chuột đội mũ. Ơ, chuột đâu rồi?
🐭 😄|Ú oà! Chuột ở trong mũ!
=n_taimat|Mắt, mũi, miệng|👀 👃
👀|Mắt đâu? Mắt đây! Mắt nhìn.
👃|Mũi đâu? Mũi đây! Mũi ngửi.
👂|Tai đâu? Tai đây! Tai nghe.
👄|Miệng đâu? Miệng đây! Miệng cười.
👶 😘|Má đâu? Má đây! Thơm má nào!
=n_bay|Bay lên cao|🐦 🎈
🐦|Chim bay. Vù vù!
🦋|Bướm bay. Phấp phới!
🎈|Bóng bay. Lên cao, lên cao!
✈️|Máy bay bay. Ù ù ù!
👨 👶 😄|Ba bế bé bay. Vù! Cười khanh khách!
=n_banh|Cái bánh tròn|🍪 🐶
🍪|Cái bánh tròn. Thơm quá!
🍪 🐶|Chó xin một miếng. Cho bạn này!
🍪 🐱|Mèo xin một miếng. Cho bạn này!
🍪 👶|Bé ăn một miếng. Ngon quá!
👶 🐶 🐱|Hết bánh rồi. Ai cũng vui!
=n_nonla|Đi chợ với mẹ|👩 🧺
👩 🧺 👶|Mẹ dắt bé đi chợ.
🍌|Mua chuối này. Chuối vàng!
🍎|Mua táo này. Táo đỏ!
🐟|Mua cá này. Cá quẫy quẫy!
👩 👶 🏡|Về nhà thôi. Tạm biệt cô bán hàng!
=n_nong|Nóng và lạnh|☀️ ❄️
☀️|Trời nắng. Nóng quá!
🍉|Ăn dưa hấu. Mát quá!
❄️|Trời rét. Lạnh quá!
🧣|Quàng khăn vào. Ấm quá!
🤗|Ôm mẹ một cái. Ấm nhất!
=n_dem|Một, hai, ba|⭐ 🦆
🦆|Một bạn vịt. Cạp!
🦆 🦆|Hai bạn vịt. Cạp cạp!
🦆 🦆 🦆|Ba bạn vịt. Cạp cạp cạp!
~🦆 🦆 🦆|Vịt xuống nước. Ùm, ùm, ùm!
🦆 🦆 🦆 🏡|Vịt về nhà. Một, hai, ba!
=n_chihuou|Chị Hươu, em Nai|H N
H|Đây là chị Hươu. Chào chị!
N|Đây là em Nai. Chào em!
H 🍎 N|Chị cho em táo. Em nói: Ạ!
H 🎵 N|Chị hát. Em nhảy. Vui quá!
H ❤️ N|Chị yêu em. Em yêu chị.
=n_kien|Bạn kiến bé xíu|🐜 🍞
🐜|Bạn kiến bé xíu xiu.
🐜 🍞|Kiến tha bánh mì. Nặng quá! Hây dô!
🐜 🐜 🍞|Bạn kiến nữa tới. Hây dô, hây dô!
🐜 🐜 🐜 🍞|Nhiều kiến quá. Hây dô, hây dô, hây dô!
🐜 🏠 🎉|Tới nhà rồi. Giỏi quá!
=n_dienthoai|A lô, ai đấy?|📞 👵
📞|Reng reng! Điện thoại kêu!
📞 👶|A lô! Ai đấy ạ?
👵 📞|Bà đây! Bà nhớ bé lắm!
👶 😘|Bé thơm bà. Chụt!
👵 👋 👶|Tạm biệt bà! Bé vẫy tay.
=n_saodem|Ngôi sao nhỏ|⭐ 🌙
*⭐|Ngôi sao nhỏ. Lấp lánh, lấp lánh!
*⭐ ⭐ ⭐|Thêm nhiều sao nữa. Lấp lánh!
*🌙 ⭐|Sao chơi với trăng. Vui quá!
*🏡 ⭐|Sao nhìn xuống nhà bé. Chào bé!
*👶 💤|Bé nhắm mắt lại. Sao hát ru. À ơi!
=n_tet|Tết đến rồi|🌸 🧧
🌸|Hoa đào nở. Hồng hồng!
👗 👶|Bé mặc áo mới. Đẹp quá!
👴 👵 👶|Bé chào ông bà. Ạ!
🧧 👶|Bà cho bé lì xì. Bé cảm ơn ạ!
*🎆|Pháo hoa kìa! Bùm, bùm! Đẹp quá!
=n_vit|Vịt con bơi|🦆 💧
~🦆|Vịt con xuống ao. Cạp cạp!
~🦆 🐟|Vịt con gặp cá. Chào cá!
~🦆 🐸|Vịt con gặp ếch. Ộp ộp!
~🦆 🦆|Vịt mẹ gọi. Cạp cạp! Về nhà thôi!
=n_heo|Heo con ăn no|🐷 🍚
🐷|Heo con đói bụng. Ụt ịt!
🐷 🍚|Heo con ăn cơm. Măm măm!
🐷 🍎|Heo con ăn táo. Ngon quá!
🐷 💤|No rồi, heo con đi ngủ. Khò khò!
=n_cho|Cún con|🐶 🦴
🐶|Cún con vẫy đuôi. Gâu gâu!
🐶 ⚽|Cún con đuổi bóng. Chạy, chạy!
🐶 🦴|Cún con gặm xương. Ngon quá!
🐶 👶|Cún con liếm má bé. Nhột quá! Hi hi!
=n_bo|Bò sữa|🐮 🥛
🐮|Con bò kêu: Ùm bò!
🐮 🌿|Bò ăn cỏ xanh. Nhai, nhai!
🐮 🥛|Bò cho bé sữa. Cảm ơn bò!
👶 🥛|Bé uống sữa. Bé lớn nhanh!
=n_voi|Voi con|🐘 💦
🐘|Voi con to quá! Voi có cái vòi dài.
~🐘 💦|Voi hút nước. Phun! Mát quá!
🐘 🍌|Voi ăn chuối. Măm măm!
🐘 👋|Voi vẫy vòi. Chào bé!
=n_khi|Khỉ con leo cây|🐵 🍌
🐵 🌳|Khỉ con leo cây. Leo, leo, leo!
🐵 🍌|Khỉ hái chuối. Một quả, hai quả!
🐵 😋|Khỉ ăn chuối. Ngon quá!
🐵 🤸|Khỉ đu cành. Úm ba la! Vui quá!
=n_sutu|Sư tử ngủ|🦁 💤
🦁|Sư tử kêu: Gào!
🦁 😴|Sư tử buồn ngủ. Ngáp một cái. Oáp!
🦁 💤|Sư tử ngủ. Suỵt! Khẽ thôi nào.
🦁 😊|Sư tử dậy rồi. Chào sư tử!
=n_ech|Ếch xanh nhảy|🐸 🍃
~🐸|Ếch xanh kêu: Ộp ộp!
~🐸 🍃|Ếch nhảy lên lá. Nhảy!
~🐸 🦟|Ếch bắt muỗi. Tách!
~🐸 💦|Ếch nhảy xuống nước. Tõm!
~🐸 😊|Ếch ngồi phơi nắng. Ộp ộp! Vui quá!
=n_ong|Ong vàng|🐝 🌼
🐝|Ong vàng bay. Vo ve, vo ve!
🐝 🌼|Ong đậu lên hoa. Ong hút mật.
🐝 🍯|Ong làm mật ngọt.
👶 🍯|Bé ăn mật ong. Ngọt quá!
=n_buom|Bướm xinh|🦋 🌸
🦋|Con bướm xinh. Bay, bay!
🦋 🌸|Bướm đậu bông hoa hồng.
🦋 🌻|Bướm đậu bông hoa vàng.
👶 🦋|Bé vẫy tay. Bướm ơi, chào bướm!
=n_chim|Chim hót|🐦 🎶
🐦 🌳|Chim đậu trên cây. Chíp chíp!
🐦 🎶|Chim hót líu lo. Hay quá!
🐦 🐦|Chim mẹ, chim con. Chíp chíp!
🐦 ☁️|Chim bay lên trời. Tạm biệt chim!
=n_danhrang|Đánh răng|😁 🦷
😁|Sáng rồi! Bé đánh răng nào.
🦷 🧴|Bàn chải, kem đánh răng. Xoẹt xoẹt!
🦷 ✨|Răng trên, răng dưới. Sạch bong!
😁 💧|Súc miệng. Ục ục! Phì!
😁 ⭐|Răng trắng tinh. Bé cười thật tươi!
=n_mac|Bé mặc áo|👕 👶
👕|Áo đây rồi. Chui đầu vào. Ú oà!
👖|Quần đây rồi. Một chân, hai chân.
🧦|Tất đây rồi. Một bên, hai bên.
👟|Giày đây rồi. Bé đi chơi nào!
=n_ruatay|Rửa tay|🧼 👐
👐|Tay bé bẩn rồi.
🚰 💧|Mở nước. Ào ào!
🧼|Xoa xà phòng. Xoa, xoa, xoa!
👐 ✨|Tay sạch rồi. Thơm quá!
🧻 👐|Lau tay khô. Bé ăn cơm nào!
=n_uongsua|Uống sữa|🥛 👶
🥛|Cốc sữa trắng.
👶 🥛|Bé cầm cốc bằng hai tay.
👶 😋|Ực, ực, ực. Ngon quá!
👶 💪|Uống sữa cho bé khoẻ!
👶 🥛 😁|Hết sữa rồi. Bé có râu sữa. Hi hi!
=n_congvien|Đi công viên|🎠 🌳
🌳 👶|Bé đi công viên.
🎢 👶|Bé chơi cầu trượt. Vèo!
🎠 👶|Bé ngồi đu quay. Vòng vòng!
🐦 👶|Bé xem chim bồ câu. Gù gù!
🏡 👶|Về nhà thôi. Vui quá!
=n_cat|Xúc cát|🏖️ 🏰
🏖️ 👶|Bé chơi cát.
👶 🥄|Bé xúc cát. Xúc, xúc!
🏰|Bé xây lâu đài. To quá!
🌊 🏰|Sóng đến! Ào! Đổ rồi! Xây lại nào!
=n_tauhoa|Tàu hoả|🚂 🛤️
🚂|Tàu hoả đến rồi. Tu tu!
🚂 🛤️|Tàu chạy xình xịch, xình xịch.
🚂 ⛰️|Tàu qua núi. Tàu qua sông.
🚂 👋|Tàu dừng lại. Xuống tàu thôi!
=n_maybay|Máy bay|✈️ ☁️
✈️|Máy bay trên trời. Ù ù!
✈️ ☁️|Máy bay bay qua mây trắng.
👶 👋 ✈️|Bé vẫy tay. Chào máy bay!
✈️ 🌙|Máy bay bay xa. Tạm biệt!
=n_thuyen|Thuyền nhỏ|⛵ 🌊
~⛵|Thuyền nhỏ trên sông.
~⛵ 🌬️|Gió thổi. Vù vù! Thuyền đi.
~⛵ 🐟|Cá bơi theo thuyền. Chào cá!
~⛵ 🏝️|Thuyền cập bờ rồi. Xuống thôi!
=n_cuuhoa|Xe cứu hoả|🚒 🔥
🚒|Xe cứu hoả màu đỏ. Bíp bo, bíp bo!
🚒 💨|Xe chạy thật nhanh.
👨‍🚒 💦|Chú lính cứu hoả phun nước. Xè xè!
🚒 👍|Lửa tắt rồi. Cảm ơn chú!
=n_trong|Đánh trống|🥁 👶
🥁|Cái trống. Tùng tùng!
👶 🥁|Bé đánh trống. Tùng tùng tùng!
🎺|Kèn kêu. Tò te tí te!
👶 💃|Bé nhảy múa. Vui quá!
=n_om|Ôm một cái|🤗 ❤️
👶 👩|Bé ôm mẹ. Ôm thật chặt!
👶 👨|Bé ôm bố. Bố nhấc bổng bé lên!
👶 H|Bé ôm chị Hươu. Thương chị!
👶 🧸|Bé ôm gấu bông. Yêu quá!
=n_embe|Em bé|👶 🍼
👶|Em bé nhỏ xíu.
👶 🍼|Em bé bú sữa. Chụt chụt!
👶 😭|Em bé khóc. Oe oe!
👩 👶 🎶|Mẹ ru em bé. À ơi! Em bé ngủ rồi.
=n_chuoi|Quả chuối|🍌 🐵
🍌|Quả chuối màu vàng.
👐 🍌|Bóc vỏ chuối. Bóc, bóc!
👶 🍌|Bé ăn chuối. Măm măm!
🐵 🍌|Khỉ cũng thích chuối. Chia khỉ một miếng!
=n_cauvong|Cầu vồng|🌈 ☀️
🌧️|Mưa rơi. Tí tách!
☀️|Mưa tạnh. Ông mặt trời ra rồi.
🌈|Cầu vồng kìa! Đỏ, vàng, xanh. Đẹp quá!
👶 👆 🌈|Bé chỉ cầu vồng. Oa!
=n_gio|Gió thổi|🌬️ 🍃
🌬️|Gió thổi. Vù vù!
🍃 🍃|Lá bay. Bay, bay!
🪁 👶|Bé thả diều. Diều bay cao!
🎈 🌬️|Bóng bay cũng bay theo gió.
=n_trang|Ông trăng|🌙 ⭐
*🌙|Ông trăng tròn. Sáng quá!
*🌙 👶|Trăng nhìn bé. Bé nhìn trăng.
*🌙 ☁️|Trăng trốn sau mây. Đâu rồi? Ú oà!
*👶 💤|Bé ngủ. Trăng ơi, chúc ngủ ngon!
=n_camon|Cảm ơn|🙏 🎁
👵 🍪 👶|Bà cho bé bánh. Bé nói: Cháu cảm ơn bà!
👨 🎈 👶|Bố cho bé bóng bay. Con cảm ơn bố!
H 🧸 👶|Chị cho bé gấu. Em cảm ơn chị!
👶 😊|Bé ngoan quá!
=n_xinloi|Xin lỗi|🙏 👶
👶 🧱 💥|Ối! Bé làm đổ đồ chơi của chị.
H 😢|Chị Hươu buồn.
👶 🙏 H|Bé nói: Em xin lỗi chị!
H 🤗 👶|Chị ôm bé. Không sao đâu!
=n_donchoi|Cất đồ chơi|🧸 📦
🧸 🚗 ⚽|Đồ chơi nằm khắp nơi.
🧸 📦|Gấu vào hộp. Bịch!
🚗 📦|Ô tô vào hộp. Bịch!
⚽ 📦|Bóng vào hộp. Bịch! Gọn gàng rồi!
=n_bongbong|Bong bóng xà phòng|🧼 ✨
👶 💨|Bé thổi. Phù!
✨ ✨|Bong bóng bay ra. Nhiều quá!
👶 👆|Bé chọc bong bóng. Bụp!
✨ 👶|Bụp, bụp, bụp! Vui quá!
✨ 🌈|Bong bóng có cầu vồng. Lấp lánh!
=n_xephinh|Xếp khối|🧱 👶
🧱|Một khối.
🧱 🧱|Hai khối.
🧱 🧱 🧱|Ba khối. Cao quá!
🧱 🧱 🧱 🧱|Bốn khối. Cao hơn nữa! Bé giỏi quá!
💥|Ầm! Đổ rồi! Xếp lại nào!
👶 😂|Bé cười khanh khách. Xếp nữa nào!
=n_rau|Rau xanh|🥕 🥦
🥕|Cà rốt màu cam. Giòn giòn!
🥦|Bông cải màu xanh. Như cái cây nhỏ.
🍅|Cà chua màu đỏ. Tròn tròn!
👶 💪|Bé ăn rau. Bé khoẻ!
=n_ngua|Ngựa phi|🐴 💨
🐴|Con ngựa. Hí hí!
🐴 💨|Ngựa phi nhanh. Lộc cộc, lộc cộc!
🐴 🥕|Ngựa ăn cà rốt. Rộp rộp!
👶 🐴|Bé cưỡi ngựa gỗ. Nhong nhong!
=n_de|Dê con|🐐 🌿
🐐|Dê con kêu: Be be!
🐐 🌿|Dê ăn cỏ. Nhai, nhai!
🐐 ⛰️|Dê leo đồi. Giỏi quá!
🐐 🐐|Dê con về với mẹ. Be be!
=n_gatrong|Gà trống gáy|🐓 ☀️
*🐓|Trời còn tối. Gà trống ngủ.
🐓 ☀️|Ông mặt trời lên. Gà trống gáy: Ò ó o!
👶 😮|Bé thức dậy. Chào buổi sáng!
🐓 👶|Cảm ơn gà trống gọi bé dậy!
=n_cu|Cú mèo|🦉 🌙
*🦉|Cú mèo mắt tròn xoe.
*🦉 🌙|Cú thức ban đêm. Cú cú!
*🦉 🌳|Cú đậu trên cây cao.
🦉 💤|Sáng rồi, cú đi ngủ. Ngủ ngon nhé cú!
=n_rua|Rùa đi chậm|🐢 🌿
🐢|Bạn rùa đi chậm. Chậm, chậm!
🐢 🏠|Rùa mang nhà trên lưng.
🐢 😴|Rùa mệt. Rụt đầu vào. Trốn rồi!
🐢 👋|Rùa thò đầu ra. Ú oà!
=n_cua|Cua bò ngang|🦀 🏖️
🦀|Con cua có hai cái càng.
🦀 ↔️|Cua bò ngang. Ngang, ngang!
🦀 ✂️|Càng cua kêu: Kẹp, kẹp!
🦀 🕳️|Cua chui xuống cát. Trốn rồi!
=n_bachtuoc|Bạch tuộc|🐙 🌊
~🐙|Bạch tuộc có nhiều chân. Đếm nào: một, hai, ba!
~🐙 👋|Bạch tuộc vẫy chân chào. Chào bạn!
~🐙 🐠|Bạch tuộc chơi với cá.
~🐙 😊|Bạch tuộc vui quá!
=n_hat|Bé hát|🎶 👶
👶 🎶|Bé hát. La la la!
🐦 🎶|Chim hát cùng bé. Chíp chíp!
🐸 🎶|Ếch hát cùng bé. Ộp ộp!
👶 👏|Bé vỗ tay. Bốp bốp! Hay quá!
=n_tuoicay|Tưới cây|🌱 💧
🌱|Cây con nhỏ xíu.
👶 💧 🌱|Bé tưới cây. Rào rào!
☀️ 🌱|Ông mặt trời chiếu nắng.
🌻|Cây lớn rồi. Ra hoa. Đẹp quá!
=n_kem|Kem mát lạnh|🍦 ☀️
☀️|Trời nóng quá!
🍦|Bé ăn kem. Mát lạnh!
🍓 🍦|Kem dâu màu hồng. Bé thích lắm!
🍦 👶|Kem chảy rồi! Liếm nhanh nào!
👶 😋|Hết kem rồi. Ngon quá!
=n_o|Cái ô|☂️ 🌧️
🌧️|Mưa rồi! Tí tách!
☂️|Bé mở ô. Bụp!
☂️ 👶 💧|Mưa rơi trên ô. Lộp độp!
👶 😊|Bé không bị ướt. Cảm ơn ô!
=n_hinh|Tròn, vuông|⚪ 🟦
⚪|Hình tròn. Như quả bóng.
🟦|Hình vuông. Như cái hộp.
🔺|Hình tam giác. Như mái nhà.
⭐|Ngôi sao. Lấp lánh!
=n_docsach|Đọc sách|📖 👶
📖|Quyển sách đây.
👩 📖 👶|Mẹ đọc sách cho bé.
🐻 📖|Trong sách có gấu. Gừ gừ!
🐰 📖|Có cả thỏ nữa. Thỏ nhảy, nhảy!
👶 😊|Bé thích đọc sách lắm!
=n_ve|Bé vẽ|🖍️ 👶
🖍️|Bút màu đây.
👶 🖍️ ☀️|Bé vẽ ông mặt trời. Tròn tròn!
👶 🖍️ 🏡|Bé vẽ ngôi nhà.
🖼️ 👶|Tranh đẹp quá! Treo lên nào.
=n_chao|Chào buổi sáng|☀️ 👋
☀️|Chào ông mặt trời!
🐦|Chào chim nhỏ!
🌸|Chào bông hoa!
🐶|Chào cún con! Gâu gâu!
👩 👶|Chào mẹ! Mẹ ôm bé một cái.
🏫|Chào cô giáo! Bé đi học nào.
=n_tuyet|Tuyết rơi|❄️ ⛄
❄️|Tuyết rơi. Trắng xoá!
❄️ 👶|Bé hứng tuyết. Lạnh quá!
⛄|Bé nặn người tuyết.
⛄ 🥕|Mũi cà rốt. Người tuyết cười!
🧤 👶|Bé đeo găng tay. Ấm quá!
=n_banhchung|Bánh chưng xanh của bà|BC 👶
👵 🍃|Bà gói bánh. Lá xanh xanh!
🍚 👶|Bé xúc gạo. Rào rào!
🔥 🍲|Nồi bánh sôi. Ùng ục, ùng ục!
👶 😋|Bánh chín rồi. Thơm quá!
=n_lixi|Lì xì đỏ|🧧 👶
👵 🧧|Bà cho bé phong bao đỏ.
👶 🙏|Bé khoanh tay. Cháu cảm ơn bà ạ!
🐷 🧧|Bé bỏ vào lợn đất. Leng keng!
👶 👵 🤗|Bé ôm bà. Yêu bà lắm!
=n_hoamai|Hoa Tết|🌸 🌼
🌸|Hoa đào màu hồng. Đẹp quá!
🌼|Hoa mai màu vàng. Đẹp quá!
🐝 🌼|Bạn ong bay tới. Vo ve!
👶 👃 🌸|Bé ngửi hoa. Thơm ơi là thơm!
`});

/* truyen cua Bap */{const D={"l_huounaimua":{"ten":"Bắp, Thỏ và cơn mưa","hoi":"Hai bạn trú mưa dưới gì?","dap":"Dưới một cây nấm thật to!","t":{"0":"Bắp rủ bạn Thỏ ra đồng hái hoa. Hoa vàng, hoa trắng, hoa tím, đẹp quá!","1":"Thỏ đuổi theo con bướm trắng, cười khanh khách. Bắp kết một vòng hoa, đội lên đầu bạn. «Bạn giống công chúa quá!»","4":"Thỏ sợ, mắt rơm rớm. Bắp nắm tay bạn: «Có mình đây. Mình tìm chỗ trú nhé.»","5":"Bắp cởi khăn che cho bạn. Hai bạn chạy qua gốc cây nhỏ, vẫn ướt. Chạy qua bụi cỏ, vẫn ướt.","6":"Kia rồi, một cây nấm to như chiếc ô! Hai bạn chui vào, ngồi sát bên nhau.","7":"Bạn Ếch và bạn Ốc Sên cũng tới. «Vào đây, vẫn còn chỗ!» Bắp gọi.","8":"Ếch ngồi bên trái, Ốc Sên ngồi bên phải. Chật một chút nhưng ấm lắm. Thỏ không sợ nữa, còn dạy Ốc Sên đếm giọt mưa: một, hai, ba!","10":"Đùng! Có tiếng sấm. Thỏ ôm chặt Bắp. Bắp bảo: «Đó là mây gõ trống đấy!» Thế là cả nhóm gõ trống theo: đùng, đùng!","11":"Mưa tạnh. Trên trời hiện ra chiếc cầu vồng bảy màu. Thỏ cười: «Mưa cũng vui, bạn nhỉ!»","12":"Bắp về nhà, kể cho mẹ nghe. Mẹ lau khô cho Bắp, rồi thơm một cái thật kêu."}},"l_huouchiaqua":{"ten":"Bắp chia táo","hoi":"Bắp chia cho Thỏ mấy quả táo?","dap":"Mỗi bạn hai quả, bằng nhau!","t":{"0":"Bắp nhặt được bốn quả táo đỏ. Một, hai, ba, bốn!","1":"Sáng nay gió to, táo trong vườn rụng xuống cỏ. Bắp nhặt táo, lau vào khăn cho bóng loáng. Thơm ơi là thơm!","2":"Bạn Thỏ sang chơi. Bắp giữ ba quả, đưa Thỏ một quả. Thỏ nhìn, không nói gì, mắt hơi buồn.","3":"Thỏ cầm quả táo, xoay đi xoay lại. Thỏ nhìn ba quả của Bắp, rồi nhìn một quả của mình. Thỏ nói nhỏ xíu: «Mình cảm ơn bạn.»","4":"Bắp nghĩ: «Nếu mình chỉ có một quả, mình cũng buồn.»","5":"Bắp cắn thử một miếng táo. Lạ quá, táo ngọt mà ăn chẳng thấy ngon. Bắp bỏ xuống, nghĩ thêm một lúc nữa.","6":"Bắp đưa thêm cho Thỏ một quả. Bây giờ Bắp hai quả, Thỏ hai quả. Bằng nhau rồi!","7":"Thỏ ôm cổ Bắp: «Bạn tốt quá!» Bắp thấy trong lòng ấm áp.","8":"Hai bạn ngồi dưới gốc cây, cùng cắn táo: rộp, rộp! Bây giờ táo ngọt hơn hẳn. Nước táo dính đầy hai má Thỏ.","9":"Bạn Sóc đi qua, bụng kêu ọc ọc. Bắp và Thỏ nhìn nhau rồi mỗi bạn cho Sóc một quả.","10":"Sóc kể: «Gió to thổi bay mất hạt dẻ của mình rồi.» Bắp nghĩ một chút. Chia đi thì mình còn ít hơn, nhưng Sóc đang đói mà!"}},"l_matrang":{"ten":"Ai cất ông trăng?","hoi":"Sau đám mây có gì?","dap":"Có ông trăng tròn!","t":{"0":"Tối nào Bắp cũng chào ông trăng trước khi đi ngủ.","1":"Hôm thì trăng cong như chiếc thuyền, hôm thì trăng tròn như cái bánh. Bắp thích nhất là trăng tròn.","2":"Tối nay nhìn lên, chẳng thấy trăng đâu. Bắp hỏi: «Ai cất ông trăng rồi nhỉ?»","3":"Bắp tìm dưới gầm giường, không thấy. Tìm trong tủ áo, cũng không thấy. «Hay là trăng đi ngủ mất rồi?»","4":"Bắp hỏi bác Cú. Bác Cú nói: «Hu hu, bác không cất. Cháu hỏi chị Gió xem.»","5":"Bắp ra bờ ao. Mọi hôm trăng vẫn nằm dưới nước cơ mà! Bạn Ếch lắc đầu: «Ộp ộp, tối nay ao cũng tối om.»","6":"Bắp hỏi chị Gió. Chị Gió cười: «Để chị thổi cho mà xem!»","7":"Bắp cầm đèn lồng đi trước, Ếch nhảy theo sau. Đom đóm bay theo, thắp sáng cả lối đi.","11":"Ánh trăng chiếu xuống sân, xuống mái nhà, xuống cả chiếc mũi nhỏ của Bắp. Bắp giơ hai tay: «Mình bắt được trăng rồi!»","12":"«Chúc ông trăng ngủ ngon!» Bắp chui vào chăn, ngủ thật say."}},"l_ngayxuan":{"ten":"Tết ở khu rừng","hoi":"Các bạn gói bánh gì?","dap":"Bánh chưng xanh!","t":{"0":"Hoa đào nở rồi! Bắp gọi: «Thỏ ơi, sắp Tết rồi đấy!»","2":"Cả khu rừng cùng dọn dẹp. Bắp quét lá, Thỏ lau cửa, Sóc xếp dép cho thẳng.","5":"Bắp cũng gói thử một chiếc. Chiếc bánh hơi méo một chút, nhưng bác Gấu khen: «Bánh của Bắp có cả tình yêu trong đó!»","7":"Bắp hỏi: «Bánh chín chưa ạ?» Lần thứ nhất, chưa. Lần thứ hai, vẫn chưa. Lần thứ ba thì Bắp ngủ gật trên vai bác Gấu mất rồi.","8":"Giao thừa đến, pháo hoa nở trên trời: đỏ, vàng, xanh! Bắp vỗ tay.","9":"Sáng mùng một, Bắp khoanh tay: «Cháu chúc ông bà mạnh khoẻ ạ!»","10":"Bắp mặc áo mới, đi chúc Tết từng nhà. Nhà Thỏ có mứt cà rốt, nhà Sóc có hạt dưa, nhà Gà có xôi gấc đỏ."}},"l_huounaibien":{"ten":"Bắp đi biển","hoi":"Bắp xây gì trên cát?","dap":"Một lâu đài cát!","t":{"0":"Mùa hè, ba mẹ đưa Bắp đi biển. Trên xe, Bắp hát vang suốt đường.","1":"Biển xanh mênh mông! Sóng vỗ rì rào. Bắp reo lên: «Mẹ ơi, nước nhiều quá!»","2":"Mẹ bôi kem chống nắng, đội mũ cho Bắp. Mẹ dặn: «Chơi gần ba mẹ, không ra chỗ sâu nhé.»","3":"Bắp lấy xô, lấy xẻng xây lâu đài cát. Đắp tường xong, Bắp cắm cờ lên đỉnh.","4":"Bỗng có một chú cua nhỏ bò ngang. Bắp giật mình. Cua đi ngang, ngang, ngang, rồi chui tọt xuống cát.","5":"Bắp nhặt được một vỏ ốc xinh xinh. Áp lên tai nghe, có tiếng biển ù ù.","6":"Một con sóng lớn ào tới, cuốn mất lâu đài cát. Bắp mếu máo: «Lâu đài của con!»","7":"Mẹ ôm Bắp: «Không sao đâu, mình xây cái mới, to hơn nữa!» Bắp lại cười vui vẻ.","8":"Ba dẫn Bắp ra chỗ nước nông, té nước cho nhau. Mát ơi là mát!","10":"Chiều xuống, ông mặt trời đỏ rực lặn dần xuống biển. Bắp vẫy tay: «Tạm biệt biển nhé!»","11":"Trên đường về, Bắp ngủ say. Trong mơ, Bắp vẫn nghe sóng biển hát rì rào."}},"l_sinhnhat":{"ten":"Sinh nhật Bắp","hoi":"Thỏ tặng Bắp món quà gì?","dap":"Một bức tranh bạn tự vẽ!","t":{"0":"Hôm nay là sinh nhật Bắp. Cả nhà treo bóng bay xanh, đỏ, vàng khắp phòng.","1":"Bên nhà mình, bạn Thỏ nghĩ mãi: «Tặng Bắp quà gì bây giờ nhỉ?»","2":"Thỏ lấy bút màu, vẽ một bức tranh thật đẹp: có Bắp, có Thỏ, có ông mặt trời và vườn hoa.","4":"Ông bà đến chơi, tặng Bắp một chú gấu bông mềm mại.","6":"Cả nhà cùng hát: «Mừng sinh nhật Bắp!» Bắp phồng má thổi, phù! Nến tắt hết.","7":"Thỏ đưa bức tranh cho Bắp: «Mình tự vẽ tặng bạn đấy.» Bắp ôm bức tranh, mắt sáng long lanh.","8":"«Mình thích lắm! Mình cảm ơn bạn!» Bắp ôm chầm lấy Thỏ.","9":"Mẹ cắt bánh. Bắp mang miếng to nhất mời ông bà trước, rồi chia cho các bạn.","10":"Tối đến, Bắp treo bức tranh cạnh giường. Bắp thì thầm: «Đây là món quà đẹp nhất.»","11":"Các bạn chơi đuổi bắt với bóng bay khắp nhà, cười giòn tan.","12":"Bắp mở quà của ông bà, của các bạn. Món nào Bắp cũng nói: «Cháu cảm ơn ạ! Mình cảm ơn nhé!» rồi ôm thật chặt.","13":"Bắp ngủ ngon, mơ thấy một bữa tiệc sinh nhật trên mây cùng các bạn."}},"l_quaduong":{"ten":"Bắp qua đường","hoi":"Đèn màu gì thì được đi?","dap":"Đèn xanh!","t":{"0":"Sáng nay mẹ dẫn Bắp đi siêu thị. Ngoài đường xe cộ đông vui.","2":"Bắp thấy bạn Thỏ bên kia đường, định chạy sang. Mẹ vội giữ tay Bắp lại.","4":"Mẹ chỉ lên cột đèn: «Đèn đỏ là dừng lại. Con đứng chờ nhé.»","5":"«Đèn vàng là chậm lại, chuẩn bị dừng.» Bắp đọc to: «Đỏ dừng, vàng chậm!»","6":"«Đèn xanh thì mới được đi.» Bắp vỗ tay: «Xanh là đi! Con nhớ rồi!»","8":"«Trước khi đi, nhìn trái, nhìn phải, xem có xe không.» Hai mẹ con cùng quay trái, quay phải.","9":"Bên đường có một cụ già cũng đang chờ qua. Bắp lễ phép chào: «Cháu chào ông ạ!» rồi cùng ông chờ đèn xanh.","10":"Đèn xanh bật lên. Mẹ nắm tay Bắp, đi đều đều trên vạch trắng sang bên kia.","11":"Bạn Thỏ vẫy tay chào. Bắp kể cho Thỏ nghe: «Đỏ dừng, vàng chậm, xanh đi nhé!»","12":"Hai mẹ con vào siêu thị. Hôm nay Bắp đã học được một bài học thật hay."}},"l_bacsi":{"ten":"Bắp đi khám bác sĩ","hoi":"Ai khám bệnh cho Bắp?","dap":"Bác sĩ Voi!","t":{"0":"Đêm qua Bắp bị ho khụ khụ, người nóng hầm hập.","2":"Bắp sợ lắm: «Con không đi đâu! Bác sĩ tiêm đau lắm!»","3":"Mẹ đưa Bắp chú gấu bông: «Mẹ đi cùng con. Bác sĩ hiền lắm, chỉ giúp con khỏi ốm thôi.»","5":"Đến phòng khám, bác sĩ Voi mặc áo trắng, cười thật hiền: «Chào cháu Bắp!»","6":"Bác áp cái ống nghe lên ngực Bắp. «Hít vào nào, thở ra nào.» Mát mát, buồn buồn, chẳng đau gì cả.","7":"«Cháu há miệng ra, nói A nào.» Bắp há thật to: «Aaaa!» Bác xem họng, gật đầu.","9":"Bác tặng Bắp một ngôi sao dán: «Cháu dũng cảm lắm!» Bắp cười tươi rói.","10":"Về nhà, Bắp uống thuốc, uống nước ấm, ăn cháo mẹ nấu, rồi đi ngủ sớm.","11":"Mẹ nấu cháo gà nóng hổi. Rồi mẹ ngồi bên kể chuyện cho Bắp nghe.","12":"Mấy hôm sau, Bắp khỏi ốm, lại nhảy nhót tung tăng.","13":"Bắp lấy gấu bông ra chơi trò bác sĩ: «Gấu ơi, hít vào nào! Đừng sợ, bác sĩ hiền lắm!»"}},"l_donphong":{"ten":"Bắp dọn phòng","hoi":"Đồ chơi cất vào đâu?","dap":"Vào cái hộp!","t":{"0":"Phòng của Bắp bừa bộn quá! Gấu bông nằm dưới gầm giường, xe ô tô chạy ra tận cửa.","1":"Bắp tìm mãi không thấy chú rô bốt đâu. Bắp mếu máo: «Rô bốt của con trốn mất rồi!»","3":"Bắp nghĩ ra trò chơi: «Mình vừa dọn vừa hát, dọn sẽ nhanh hơn!»","4":"Bắp nhặt gấu bông, nhặt bóng, cho vào hộp đồ chơi. «Một, hai, ba!»","5":"Bắp xếp sách lên giá: sách to bên này, sách nhỏ bên kia, ngay ngắn thẳng hàng.","6":"Bắp nhặt từng mảnh xếp hình rơi dưới đất, cho vào hộp nhỏ.","7":"Bắp nhặt vỏ kẹo, giấy vụn, bỏ vào thùng rác cho sạch.","8":"Bắp tìm thấy một chiếc tất lạc dưới gối, một cây bút màu trong hộp giày. Toàn là đồ thất lạc!","9":"Bắp gấp áo, cho quần áo bẩn vào giỏ giặt.","10":"Bắp cúi xuống gầm giường: «A, rô bốt đây rồi!» Bắp cười vang.","11":"Mẹ vào phòng: «Ôi, phòng sạch quá! Con giỏi lắm!»","12":"Mẹ thưởng cho Bắp một cái bánh quy giòn tan.","13":"Tối đó, Bắp nằm trong căn phòng gọn gàng, thơm tho. Bắp bảo: «Mai con lại dọn nữa!»"}},"l_trongcay":{"ten":"Cây táo của Bắp","hoi":"Bắp trồng cây gì?","dap":"Cây táo!","t":{"0":"Bắp ăn một quả táo đỏ, còn lại mấy hạt nhỏ. Bắp hỏi ông: «Hạt này có trồng được không ạ?»","2":"Bắp lấy một cái chậu, đổ đất vào, khoét một lỗ nhỏ, đặt hạt táo xuống rồi lấp đất lại.","3":"Bắp tưới nước, tưới nhiều quá, nước tràn cả ra ngoài. Hai ông cháu cười khúc khích.","4":"Ông bảo: «Cây cần nước, cần đất và cần ánh nắng.» Bắp đặt chậu ra bậu cửa sổ.","5":"Một ngày, hai ngày, ba ngày, chẳng thấy gì. Bắp sốt ruột: «Sao cây chưa mọc hả ông?»","7":"Một sáng, Bắp reo lên: «Ông ơi, mầm cây nhú lên rồi!» Một mầm xanh bé tí, có hai lá non.","8":"Ngày nào Bắp cũng tưới cây, nói chuyện với cây. Cây lớn dần, lá xanh mơn mởn.","9":"Cây lớn quá chậu rồi. Ông và Bắp đem cây ra vườn trồng xuống đất.","11":"Bắp hái táo, chia cho cả nhà. Mẹ cắn một miếng: «Táo của Bắp ngọt nhất!»"}},"l_xinloi":{"ten":"Lời xin lỗi của Bắp","hoi":"Bắp đã làm đổ cái gì của Thỏ?","dap":"Lâu đài bằng gỗ!","t":{"0":"Bạn Thỏ sang nhà Bắp chơi. Thỏ ngồi xếp một toà lâu đài bằng những khối gỗ. Lâu đài cao ơi là cao.","1":"Bắp cầm ô tô chạy vòng quanh phòng: «Brừm, brừm!»","3":"Thỏ khóc: «Lâu đài của mình! Mình xếp lâu lắm mới xong!»","4":"Thỏ ngồi buồn, nghĩ: «Mình phải xếp lại từ đầu, lâu lắm.»","5":"Bắp sợ quá, chạy trốn sau rèm cửa, không dám ra.","6":"Mẹ đến ngồi cạnh Bắp: «Con làm đổ lâu đài của Thỏ, bạn buồn lắm. Con nên làm gì nhỉ?»","7":"Bắp nghĩ một lúc, rồi thì thầm: «Con sẽ xin lỗi bạn ạ.»","8":"Bắp bước đến cạnh Thỏ: «Mình xin lỗi bạn. Mình không cố ý đâu. Mình giúp bạn xếp lại nhé?»","9":"Thỏ lau nước mắt, mỉm cười: «Ừ, mình không giận nữa. Mình cùng xếp nhé!»","10":"Hai bạn cùng xếp. Thỏ xếp tường, Bắp đặt cửa sổ. Lâu đài mới còn đẹp hơn lâu đài cũ.","11":"Bắp còn nghĩ ra cách xây thêm một cái cầu nối hai toà tháp. Thỏ khen Bắp sáng tạo.","12":"Bắp bảo: «Lần sau mình chơi ô tô ở chỗ khác.» Thỏ ôm Bắp: «Bạn tốt quá!»"}},"l_naisotoi":{"ten":"Bắp không sợ bóng tối","hoi":"Cái bóng đáng sợ thật ra là gì?","dap":"Chiếc áo khoác treo trên móc!","t":{"0":"Tối nào Bắp cũng sợ tắt đèn. Bắp kéo chăn trùm kín đầu.","1":"Mẹ tắt đèn rồi. Phòng tối om. Bắp thấy ở góc phòng có một cái bóng to đen sì.","2":"Bắp kêu to: «Ba ơi! Có con gì ở góc phòng kìa!»","3":"Ba cầm đèn pin chạy sang: «Đâu? Ba con mình cùng xem nào.»","4":"Ba soi đèn vào góc phòng. Ôi, chỉ là chiếc áo khoác của Bắp treo trên móc!","5":"Bắp bật cười: «Thì ra là áo của con!»","6":"Ba giơ tay lên trước đèn pin, làm bóng hình con thỏ trên tường. Hai tai thỏ ngọ nguậy.","7":"Bắp cũng làm thử: hình con chim vỗ cánh, hình con chó há miệng gâu gâu. Vui quá!","8":"Ba bảo: «Bóng tối chẳng có gì đáng sợ đâu. Trong bóng tối, mọi thứ vẫn y như ban ngày.»","9":"Ba kéo rèm. Ánh trăng chiếu vào, các ngôi sao lấp lánh như đang chào Bắp.","10":"Bắp hỏi: «Ba ơi, ba có sợ bóng tối không?» Ba cười: «Ngày bé ba cũng sợ, giờ thì hết rồi.»","11":"Bắp ôm gấu bông, nhắm mắt: «Chúc ba ngủ ngon. Con không sợ nữa đâu.»","12":"Ba hát ru cho Bắp nghe một bài thật nhẹ: «À ơi, ngủ đi con.»","13":"Bắp ngủ say. Ông trăng đứng gác ngoài cửa sổ suốt đêm."}},"l_lacduong":{"ten":"Bắp bị lạc trong siêu thị","hoi":"Bị lạc thì Bắp nhờ ai?","dap":"Cô mặc đồng phục siêu thị!","t":{"0":"Bắp đi siêu thị cùng mẹ. Siêu thị to lắm, có bao nhiêu là đồ.","1":"Bắp thấy một gian đồ chơi, có gấu bông thật to. Bắp đứng ngắm mãi.","2":"Quay lại thì mẹ đâu mất rồi! Bắp nhìn quanh, toàn người lạ.","3":"Bắp nhìn quanh tìm chiếc áo xanh của mẹ, nhưng không thấy đâu.","4":"Bắp sợ quá, muốn khóc. Rồi Bắp nhớ lời mẹ dặn: «Lạc thì đứng yên một chỗ, đừng chạy lung tung.»","5":"Bắp hít một hơi thật sâu, đứng yên. «Mình phải bình tĩnh.»","6":"Bắp thấy một cô mặc đồng phục siêu thị. Mẹ dặn: «Lạc thì nhờ cô chú mặc đồng phục.»","7":"Bắp đến nói: «Cô ơi, cháu bị lạc mẹ. Cháu tên là Bắp. Mẹ cháu mặc áo xanh.»","8":"Cô mỉm cười, dắt Bắp lên quầy và đọc loa: «Mẹ của bé Bắp, mời đến quầy thông tin!»","9":"Một lát sau mẹ chạy đến. Mẹ ôm chầm lấy Bắp: «Mẹ lo quá! Con giỏi lắm.»","10":"Bắp cảm ơn cô. Mẹ khen: «Con đã nhớ: đứng yên, nhờ người mặc đồng phục, nói tên mình.»","11":"Mẹ dặn thêm: «Không đi theo người lạ, kể cả khi họ cho kẹo nhé.» Bắp gật đầu thật mạnh.","12":"Từ đó, đi đâu Bắp cũng nắm chặt tay mẹ, không tự đi xa một mình nữa."}},"l_lambanh":{"ten":"Bắp làm bánh","hoi":"Bắp làm bánh hình gì?","dap":"Hình ngôi sao và trái tim!","t":{"0":"Chủ nhật, mẹ bảo: «Hôm nay mình làm bánh quy nhé!» Bắp reo lên.","1":"Trước tiên phải rửa tay thật sạch bằng xà phòng. Bắp đeo tạp dề xinh xinh.","2":"Mẹ lấy bột, trứng, sữa, bơ và đường. Bắp đập trứng, mẹ đổ đường vào bát.","3":"Bắp khuấy thật mạnh, bột bay tung toé, dính cả lên mũi. Cả nhà cười ha ha.","4":"Bắp nhào bột thành một khối mềm mịn, rồi lăn bột mỏng ra.","5":"Bắp dùng khuôn ấn bột thành hình ngôi sao, trái tim, mặt trăng.","6":"Bắp gắn hạt sô-cô-la lên làm mắt cho bánh. Bánh nào cũng như đang cười.","7":"Mẹ cho bánh vào lò. Mẹ dặn: «Lò nóng lắm, con không được chạm vào nhé.»","8":"Một lúc sau, mùi bánh thơm lừng khắp nhà. Bắp ngồi chờ, nuốt nước miếng.","9":"Ting! Bánh chín rồi, vàng ruộm, giòn tan. Mẹ để bánh nguội rồi mới cho Bắp ăn.","10":"Bắp mang bánh biếu ông bà trước. Ông bà khen: «Bánh cháu làm ngon nhất!»","11":"Bắp ăn bánh với một cốc sữa ấm. Giòn giòn, thơm thơm, ngọt ngọt!","12":"Bắp thì thầm: «Bánh tự làm ngon hơn bánh mua mẹ nhỉ?» Mẹ gật đầu cười.","13":"Ăn xong, Bắp giúp mẹ rửa bát, lau bàn sạch sẽ."}},"l_veque":{"ten":"Về quê thăm ông bà","hoi":"Ở quê, Bắp cưỡi con gì?","dap":"Con trâu!","t":{"0":"Nghỉ hè, ba mẹ cho Bắp về quê thăm ông bà.","1":"Ông bà đứng đợi ở cổng, cười tươi. Bắp chạy ào tới: «Cháu chào ông bà ạ!»","2":"Sân nhà ông bà có đàn gà mái mơ dẫn gà con đi kiếm ăn. Bắp rải thóc, gà kêu cục cục.","3":"Ông dắt Bắp ra cánh đồng lúa xanh mướt. Một chú trâu đang gặm cỏ bên bờ ruộng.","4":"Ông cho Bắp ngồi lên lưng trâu. Trâu đi chậm rãi, lắc lư lắc lư. Vui ơi là vui!","5":"Chiều, ông dẫn ra ao câu cá. Bắp câu được một con cá rô nhỏ, rồi thả về ao.","6":"Ông hái xoài trong vườn cho Bắp. Xoài chín vàng, thơm ơi là thơm.","9":"Đom đóm bay lập loè như những ngôi sao nhỏ. Bắp đưa tay ra: «Sao bay xuống đây chơi với mình!»","10":"Bà kể chuyện cổ tích, Bắp nằm gối đầu lên tay bà.","11":"Ngày về, Bắp ôm ông bà thật lâu: «Hè sau cháu lại về nhé!»"}},"l_ruatay":{"ten":"Bạn Vi Khuẩn tí hon","hoi":"Diệt vi khuẩn bằng gì?","dap":"Rửa tay bằng xà phòng!","t":{"0":"Bắp chơi ngoài vườn, đào đất, nghịch cát, vuốt ve chú chó Mực. Đôi tay lấm lem.","1":"Trên tay Bắp có những bạn Vi Khuẩn tí hon. Bé tí, mắt thường không nhìn thấy được.","2":"Vi Khuẩn cười khúc khích: «Hì hì, chờ Bắp ăn bánh là bọn mình chui vào bụng!»","3":"Bắp chạy vào nhà, định cầm bánh ăn ngay.","4":"Mẹ kêu lên: «Khoan đã con ơi! Phải rửa tay trước khi ăn chứ!»","5":"Bắp mở vòi nước, làm ướt tay. Vi Khuẩn bám chặt: «Nước không thôi thì chẳng sao!»","6":"Mẹ đưa xà phòng: «Xoa xà phòng nào!» Bọt trắng sủi lên. Vi Khuẩn hoảng hốt: «Ối, trơn quá!»","7":"Bắp xoa lòng bàn tay, mu bàn tay, từng kẽ ngón, cả móng tay, vừa xoa vừa hát hết một bài.","10":"Bắp lau tay bằng khăn sạch. Đôi tay thơm tho, sạch bong.","11":"Bây giờ Bắp mới ăn bánh. Ngon quá!","12":"Mẹ nhắc thêm: «Tối nay con đánh răng thật kỹ nữa nhé!»","13":"Bắp nhớ nhé: đi chơi về, đi vệ sinh xong và trước khi ăn đều phải rửa tay bằng xà phòng."}},"l_banmoi":{"ten":"Bắp đi lớp mẫu giáo","hoi":"Ở lớp, Bắp làm quen với bạn nào?","dap":"Bạn Chim Cánh Cụt!","t":{"0":"Hôm nay là ngày đầu tiên Bắp đi lớp mẫu giáo. Bắp đeo chiếc cặp nhỏ xinh.","1":"Đến cổng trường, Bắp níu chặt tay mẹ: «Mẹ ơi, con muốn về nhà.»","2":"Mẹ ôm Bắp: «Chiều mẹ đến đón con nhé. Ở lớp có cô giáo và nhiều bạn lắm.»","3":"Cô giáo Thỏ dắt Bắp vào lớp: «Chào Bắp! Lớp mình có nhiều đồ chơi lắm đấy.»","5":"Bắp rụt rè lại gần, đưa bạn con gấu bông: «Bạn ôm gấu này đi, đỡ buồn đấy.»","10":"Giờ ngủ trưa, Bắp nằm cạnh Cụt, ngủ một giấc ngon lành.","11":"Giờ ra chơi, cả lớp cùng múa hát. Bắp múa đẹp, cô cho cả lớp vỗ tay.","12":"Chiều mẹ đến đón. Bắp chạy ra khoe: «Mẹ ơi, con có bạn mới rồi! Mai con lại đi học nhé!»"}},"l_bonmua":{"ten":"Bốn chị em mùa","hoi":"Mùa nào có tuyết rơi?","dap":"Mùa đông!","t":{"12":"Bắp thích mùa xuân, Thỏ thích mùa hè. Còn {ten}, con thích mùa nào nhất?"}},"l_goibanh":{"ten":"Nồi bánh chưng của bà","hoi":"Bà gói bánh gì?","dap":"Bà gói bánh chưng!","t":{"1":"Bắp chạy tới: «Bà ơi, cho cháu gói bánh với!»","2":"Bà dạy Bắp xếp lá thật vuông. Lá bên này, lá bên kia, thành một chiếc hộp xanh xinh xinh.","4":"Bắp giữ sợi lạt cho bà buộc. Bắp giữ chặt lắm, không để lạt tuột ra đâu!","5":"Bắp còn tự gói một chiếc bánh tí hon, méo méo, trông ngộ nghĩnh vô cùng.","7":"Bà kể chuyện ngày xưa. Mắt Bắp díp lại, rồi Bắp ngủ trong lòng bà lúc nào không hay.","8":"Sáng ra, bánh đã chín. Bà bóc chiếc bánh tí hon của Bắp trước tiên."}},"l_chohoa":{"ten":"Đi chợ hoa ngày Tết","hoi":"Hoa đào màu gì?","dap":"Hoa đào màu hồng!","t":{"0":"Hai mươi tám Tết, ba đưa Bắp đi chợ hoa. Chợ đông vui như hội.","3":"Bắp reo lên: «Ba ơi, cây này có nhiều quả tròn quá!» À, đó là cây quất.","4":"Ba hỏi: «Nhà mình chọn cây nào đây?» Bắp thích đào, mà cũng thích cả quất.","5":"Bắp nghĩ một lát rồi nói: «Mình chọn cành đào nhỏ và cây quất nhỏ, được không ba?»","6":"Ba gật đầu: «Hay quá! Thế là nhà mình có cả hai.»","7":"Hai ba con cùng ôm chậu quất bé xíu, đi thật chậm để quả không rơi."}},"l_lixi":{"ten":"Phong bao lì xì đỏ","hoi":"Bà cho Bắp cái gì?","dap":"Bà cho Bắp phong bao lì xì!","t":{"0":"Sáng mùng Một, Bắp mặc áo mới, đứng ngắm mình trong gương.","1":"Bắp khoanh tay thưa: «Cháu chúc ông bà mạnh khoẻ, sống lâu trăm tuổi ạ!»","2":"Bà cười hiền, tặng Bắp một phong bao đỏ. Bắp nhận bằng hai tay: «Cháu cảm ơn bà ạ!»","3":"Bắp lắc lắc phong bao, tò mò lắm. «Mở ra luôn được không mẹ?»","4":"Mẹ nói nhỏ: «Mình về nhà rồi mở nhé. Mở trước mặt người tặng thì chưa lịch sự đâu.»","5":"Bắp gật đầu, ôm phong bao vào lòng. Thỉnh thoảng Bắp lại nhìn xem còn không.","6":"Về nhà, Bắp bỏ tiền vào chú lợn đất. Leng keng, leng keng!","7":"Bắp bảo: «Đầy lợn, cháu sẽ mua tặng bà một chiếc khăn ấm.» Bà nghe được, vui ơi là vui!"}},"l_giaothua":{"ten":"Đêm giao thừa","hoi":"Trên trời có gì?","dap":"Trên trời có pháo hoa!","t":{"2":"Bắp giúp ông xếp quả. Chuối xanh ở dưới, quả quất vàng ở trên.","3":"Đêm khuya rồi, Bắp ngáp dài. Nhưng Bắp nhất định chờ xem pháo hoa cơ!","7":"Ngoảnh lại, Bắp đã ngủ khì. Trong mơ, Bắp thấy pháo hoa biến thành ngàn bông hoa nhỏ."}}};for(const t of TRUYEN.lon){const d=D[t.id];if(d){t.ten=d.ten;t.hoi=d.hoi;t.dap=d.dap;for(const p in d.t)t.trang[p].t=d.t[p]}}}

TRUYEN.nho.length=0;