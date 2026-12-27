/* 100 distinct requested additions, excluding the four courses already approved.
   Readiness is derived from actual complete ArtistLessons/ArtistMicros entries,
   not from the existence of an old reference image or a planned title. */
const LessonRoadmap=[
 ...[
 ['tanjiro','Tanjiro Kamado'],['nezuko','Nezuko Kamado'],['zenitsu','Zenitsu Agatsuma'],['inosuke','Inosuke Hashibira'],['giyu','Giyu Tomioka'],['shinobu','Shinobu Kocho'],['ran','Ran Mouri'],['ai','Ai Haibara'],['heiji','Heiji Hattori'],['kogoro','Kogoro Mouri'],['inuyasha','Inuyasha'],['kagome','Kagome Higurashi'],['sesshomaru','Sesshomaru'],['kikyo','Kikyo'],['sango','Sango'],['miroku','Miroku'],['moon','Thủy thủ Mặt Trăng'],['mercury','Thủy thủ Sao Thủy'],['mars','Thủy thủ Sao Hỏa'],['jupiter','Thủy thủ Sao Mộc'],['venus','Thủy thủ Sao Kim'],['chibiusa','Chibiusa']
 ].map(([id,title])=>['full-anime-'+id,title,'Anime']),
 ['ben-song','Bến sông sớm bình minh','Phong cảnh'],['bien','Sóng biển và hải đăng','Phong cảnh'],['ca','Cá koi dưới hồ sen','Động vật'],['cay','Cây đa cổ thụ','Thực vật'],['chan-dung','Chân dung góc nghiêng','Con người'],['chim','Chim bói cá','Động vật'],['hoa','Hoa mẫu đơn','Thực vật'],['meo','Mèo vàng trong nắng','Động vật'],['nha','Phố cổ Kyoto','Kiến trúc'],['rung','Lối mòn trong rừng','Phong cảnh'],['tinh-vat','Bình gốm, lê và vải','Tĩnh vật'],
 ...[
 ['mountain-dawn','Núi tuyết lúc bình minh'],['terrace','Ruộng bậc thang mùa vàng'],['autumn-lake','Hồ thu lá đỏ'],['waterfall','Thác rừng nhiệt đới'],['desert','Cồn cát hoàng hôn'],['rice-dyke','Đường quê giữa ruộng lúa'],['flower-meadow','Đồng hoa trên cao nguyên'],['winter-forest','Rừng thông tuyết'],['moon-coast','Bờ đá dưới trăng'],['river-village','Làng quê ven sông'],['cliff-sea','Vách đá bên biển'],['cloud-valley','Thung lũng mây']
 ].map(([id,title])=>['study-'+id,title,'Phong cảnh']),
 ...[
 ['lotus','Hoa sen và lá sen'],['rose','Bông hồng đỏ'],['orchid','Nhánh lan hồ điệp'],['sunflower','Hoa hướng dương'],['bamboo','Khóm tre nghiêng gió'],['bonsai','Cây tùng bonsai'],['sakura','Cành anh đào'],['cactus','Xương rồng trên cát'],['fern','Lá dương xỉ'],['maple-leaf','Lá phong đỏ']
 ].map(([id,title])=>['study-'+id,title,'Thực vật']),
 ...[
 ['red-fox','Cáo đỏ'],['tiger','Hổ Bengal'],['horse','Ngựa đang phi'],['dog','Chó Golden Retriever'],['rabbit','Thỏ tai dài'],['turtle','Rùa biển xanh'],['shark','Cá mập trắng'],['octopus','Bạch tuộc'],['blue-whale','Cá voi xanh'],['eagle','Đại bàng'],['owl','Cú mèo'],['butterfly','Bướm xanh'],['elephant','Voi châu Á'],['deer','Hươu trong rừng']
 ].map(([id,title])=>['study-'+id,title,'Động vật']),
 ...[
 ['apple','Quả táo đỏ'],['cup','Tách trà sứ'],['lemon','Quả chanh cắt đôi'],['grapes','Chùm nho tím'],['book','Sách cũ và kính'],['glass','Ly thủy tinh có nước'],['teapot','Ấm trà kim loại'],['lamp','Đèn dầu cổ'],['fabric','Vải lụa gấp nếp'],['bread','Ổ bánh mì và giỏ mây']
 ].map(([id,title])=>['study-'+id,title,'Tĩnh vật']),
 ...[
 ['japanese-house','Nhà Nhật mái ngói'],['vietnam-house','Nhà quê Việt Nam'],['stone-bridge','Cầu đá vòm'],['temple','Ngôi chùa cổ'],['cottage','Nhà gỗ cạnh hồ'],['cathedral','Nhà thờ đá'],['market','Góc phố chợ'],['castle','Lâu đài trên đồi']
 ].map(([id,title])=>['study-'+id,title,'Kiến trúc']),
 ...[
 ['eye','Mắt người chân thực'],['hand','Bàn tay thư giãn'],['ear','Tai người góc ba phần tư'],['male-portrait','Chân dung nam bằng chì'],['female-portrait','Chân dung nữ bằng chì'],['walking','Dáng người đang bước']
 ].map(([id,title])=>['study-'+id,title,'Con người']),
 ...[
 ['dragon','Rồng phương Đông'],['phoenix','Phượng hoàng'],['knight','Hiệp sĩ trong áo giáp'],['sailboat','Thuyền buồm trong gió'],['steam-train','Tàu hỏa hơi nước'],['motorcycle','Xe mô tô cổ điển'],['spacecraft','Tàu thám hiểm không gian']
 ].map(([id,title])=>['study-'+id,title,'Sáng tạo'])
];
const LessonBase=[['full-anime-conan','Conan Edogawa','Anime'],['full-anime-kid','Kaito Kid','Anime'],['thuyen','Ghe gỗ trên làn nước','Tĩnh vật'],['island-photo','Đảo dừa và rạn san hô','Phong cảnh']];
