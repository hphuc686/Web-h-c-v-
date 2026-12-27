/* Fan-study drawing exercises: unique hair silhouette, eyes and identity features.
   These are original authored teaching diagrams, not frames from the shows.
   A generated portrait, when verified, is displayed independently as a reference. */
const AnimeRoster=[];
const A=(id,series,name,gender,hair,eyes,skin,collar,steps,marks,notes)=>AnimeRoster.push({id:'anime-'+id,series,name,gender,hair,eyes,skin,collar,steps,marks,notes});
// Each hair path is one continuous contour or an individual fringe lock.
// Marks are [label, path, instruction, optional fill color] and unique to identity.
A('conan','Conan','Conan Edogawa','young','#34414b','#367c9e','#f2ceb2','#426eaa',[
 ['Mái tóc nhọn','M27 38 L24 28 L18 24 L30 22 L25 14 L38 17 L36 9 L47 14 L55 6 L61 16 Q77 12 79 32 L73 41','Tóc xòe nhiều chóp; đi liền theo đường gấp.'],
 ['Tóc mái giữa','M29 34 L40 24 L39 36 L51 26 L57 36 L66 27 L72 39','Gập lọn tóc xuống trán, tránh vẽ đều.']
],[
 ['Kính tròn trái','M29 43 C29 32 47 33 47 43 C47 55 29 55 29 43','Một vòng kính tròn quanh mắt trái.'],
 ['Kính tròn phải','M53 43 C53 32 71 33 71 43 C71 55 53 55 53 43','Vòng kính thứ hai cân nhau.'],
 ['Cầu kính','M47 41 Q50 39 53 41','Nối hai gọng phía trên mũi.'],
 ['Gọng kính trái','M29 41 L24 39','Kéo gọng về tai.'],
 ['Nơ cổ đỏ','M41 79 L49 84 L60 79 L60 90 L50 85 L41 90 Z','Khép hình nơ bướm hai đầu rộng.','#bc3b42'],
 ['Nút áo vest','M51 93 l.1 0','Chấm nút áo ở giữa.']
],['Tóc có nhiều chóp dựng; mắt sáng sau kính tròn.','Gọng kính, nơ đỏ và blazer xanh là ba dấu hiệu nổi bật.']);
A('ran','Conan','Ran Mouri','f','#352c32','#4d825f','#f4cdb9','#527eac',[
 ['Khối tóc dài','M25 42 Q17 18 37 12 L58 5 L62 18 Q83 20 85 47 L91 92 L70 84 L66 56 Q36 65 30 91 L16 89 Z','Tạo tóc dài với chóp tam giác đặc trưng.'],
 ['Mái nhô cao','M27 35 Q38 25 47 28 L61 9 Q60 29 70 40','Dựng chóp tóc nổi, rồi cong xuống thái dương.'],
 ['Lọn tóc trái','M27 45 Q23 64 30 84','Một lọn dài sát má.'],
 ['Lọn tóc phải','M75 43 Q82 65 74 84','Lọn còn lại chạy ra sau vai.']
],[
 ['Cổ áo tam giác trái','M33 79 L46 94 L49 82 Z','Vẽ mép cổ áo hướng vào giữa.','#faf4df'],
 ['Cổ áo tam giác phải','M67 79 L54 94 L51 82 Z','Vẽ mặt cổ áo đối diện.','#faf4df'],
 ['Nơ xanh','M44 86 L50 89 L57 86 L57 93 L50 90 L44 93 Z','Khóa nơ ở giữa cổ.','#395a92']
],['Giữ mái nhọn cao hơn hộp sọ; tóc dài ngang vai.','Mắt lớn và nét mi trên rõ; cổ áo học sinh đơn giản.']);
A('kid','Conan','Kaito Kid','m','#36434c','#4283aa','#f4cfb6','#eeeef1',[
 ['Khối tóc','M25 38 L25 25 L39 19 L52 22 L59 17 L76 27 L76 41 L68 29 L63 39 L52 29 L44 36 L36 28 Z','Các lọn tóc lộ dưới mũ.']
],[
 ['Thân mũ trắng','M27 25 L31 4 Q50 0 68 4 L73 25 Z','Dựng mũ cao với hai cạnh hơi xòe.','#f5f5ec'],
 ['Dải mũ xanh','M29 18 Q50 20 71 18 L73 25 Q51 27 27 25 Z','Một vòng băng xanh ở chân mũ.','#395d9e'],
 ['Vành mũ','M19 25 Q50 20 81 25 Q74 31 50 31 Q27 31 19 25 Z','Vành mũ elip dẹt.','#e5e6df'],
 ['Kính độc nhãn','M54 43 C54 32 70 32 70 43 C70 53 54 53 54 43','Một vòng kính ở mắt phải.'],
 ['Dây kính','M69 49 Q70 61 77 67','Kéo dây xuống bên má.'],
 ['Cà vạt đỏ','M46 80 L54 80 L56 87 L50 96 L44 87 Z','Dáng cà vạt hẹp giữa sơ mi.','#bd3441'],
 ['Ve áo trắng trái','M24 83 L39 76 L45 91 L31 100','Một nét gấp tạo ve áo.'],
 ['Ve áo trắng phải','M76 83 L61 76 L55 91 L69 100','Lặp đối diện.']
],['Mũ chóp trắng, monocle và cà vạt đỏ.','Dựng mũ trước khi thêm kính để cân tỉ lệ.']);
A('ai','Conan','Ai Haibara','young','#a96b4c','#4e849d','#f1c8b0','#a7a9bf',[
 ['Tóc bob tròn','M25 42 Q16 12 45 10 Q77 5 81 36 Q82 55 74 66 L65 57 L67 38 Q54 28 45 35 L37 43 L30 36 Z','Khối bob ngắn tròn, ôm hai má.'],
 ['Mái lệch','M27 36 Q38 22 51 23 Q58 31 58 38 Q68 29 75 38','Tóc mái lệch nhẹ về một bên.'],
 ['Mái cạnh trái','M29 43 Q24 54 32 63','Lọn bob ngang hàm.'],
 ['Mái cạnh phải','M74 41 Q80 54 72 63','Lọn bên kia ngắn tương tự.']
],[
 ['Cổ áo khoác','M35 80 L45 89 L50 83 L55 89 L65 80','Một nét gấp thấp quanh cổ.'],
 ['Đường áo giữa','M50 84 L50 100','Nét dọc mảnh dưới cổ.']
],['Tóc bob nâu đỏ, mắt xanh hơi lạnh và nghiêm.','Hạ nhịp cung mi để nét mặt ít cười.']);
A('kogoro','Conan','Kogoro Mouri','adult','#2f343a','#494543','#e5b493','#6f747e',[
 ['Tóc chải ngược','M25 39 L22 30 Q19 15 41 13 Q65 5 79 19 L75 39 L68 28 L62 18 Q49 28 29 30 Z','Tóc gọn chải ngược, ngắn hai bên.'],
 ['Đường chải tóc','M32 24 Q49 9 66 18','Nét cong dài theo hướng tóc.']
],[
 ['Ria mép trái','M42 57 Q46 54 50 58 Q48 63 41 61 Z','Vẽ một nửa ria dày dưới mũi.','#30363a'],
 ['Ria mép phải','M50 58 Q55 54 59 57 L59 61 Q53 63 50 58 Z','Nửa ria đối diện.','#30363a'],
 ['Cà vạt','M47 79 L54 79 L55 85 L50 96 L45 85 Z','Cà vạt nhỏ giữa sơ mi.','#445571'],
 ['Ve vest trái','M25 83 L38 76 L44 92 L29 100','Ve áo gấp hai đoạn.'],
 ['Ve vest phải','M75 83 L62 76 L56 92 L71 100','Ve áo đối diện.']
],['Mặt dài, ria mép đen, mắt nhỏ hơn Conan.','Góc hàm rõ và ve áo vest tạo dáng thám tử trưởng thành.']);
A('heiji','Conan','Heiji Hattori','m','#26373b','#47756b','#d3a17f','#456b83',[
 ['Tóc ngắn','M23 40 L20 30 L29 16 L44 17 L57 12 L77 23 L81 38 L72 35 L65 27 L55 36 L46 27 L36 38 L30 33 Z','Các lọn dựng ngắn quanh mũ.']
],[
 ['Khối mũ lưỡi trai','M24 28 Q24 9 43 8 Q65 4 77 16 L80 28 Z','Dựng mũ thấp hình vòm.','#f2efe2'],
 ['Lưỡi mũ quay sau','M26 22 Q12 20 14 30 L26 30 Z','Lưỡi mũ nhô về phía trái.','#517565'],
 ['Đường may mũ','M49 9 Q54 17 54 27','Một nét cong trên mũ.'],
 ['Cổ áo trái','M35 80 L44 90 L49 83','Nét gập phụ dưới cổ.'],
 ['Cổ áo phải','M65 80 L56 90 L51 83','Nét gập đối diện.']
],['Da rám nắng, tóc đen và mũ baseball ngược.','Mắt hơi sắc; áo thường xanh.']);

A('tanjiro','Thanh gươm diệt quỷ','Tanjiro Kamado','m','#6a2939','#a54845','#f1c7ab','#2c544b',[
 ['Mái tóc lởm chởm','M25 42 L22 30 L17 25 L31 22 L25 15 L40 17 L42 8 L54 16 L62 9 L65 17 L78 18 L81 39 L71 34 L64 25 L55 33 L47 27 L38 37 L32 30 Z','Tóc đỏ đen dựng, đổi độ dài chóp.'],
 ['Lọn giữa','M41 17 L48 30 L53 23 L60 34','Các lọn mái hướng xuống trán.']
],[
 ['Vết sẹo trán','M29 35 L31 27 L38 26 L37 22 L44 24 L44 31 L39 34 L38 38 Z','Vẽ viền vết bớt ở trán trái.','#a74d43'],
 ['Bông tai trái','M23 52 L22 67 L27 67 L27 52 Z','Khuyên dài hình chữ nhật cạnh tai.','#f8f1da'],
 ['Mặt trời khuyên trái','M24.5 55 l.1 0','Chấm hạt tròn ở mặt khuyên.'],
 ['Bông tai phải','M73 52 L73 67 L78 67 L78 52 Z','Khuyên đối diện dài tương tự.','#f8f1da'],
 ['Cổ đồng phục','M39 78 L46 90 L54 90 L61 78','Tạo cổ áo đen.'],
 ['Ô caro 1','M17 86 L29 83 L32 94 L20 97 Z','Tô ô xanh lục trên haori.','#4a9f80'],
 ['Ô caro 2','M32 94 L44 91 L47 100 L35 100 Z','Ô lệch hàng kế tiếp.','#4a9f80'],
 ['Ô caro 3','M69 83 L81 86 L78 97 L66 94 Z','Ô đối diện.','#4a9f80'],
 ['Ô caro 4','M55 91 L66 94 L63 100 L52 100 Z','Ô phía trong.','#4a9f80']
],['Sẹo trán, bông tai hanafuda, haori caro xanh đen.','Tóc màu burgundy, mắt nâu đỏ.']);
A('nezuko','Thanh gươm diệt quỷ','Nezuko Kamado','f','#382c35','#c36b93','#f5cbb8','#9b4c60',[
 ['Tóc dài đen','M25 42 Q17 12 42 11 Q76 5 81 28 L91 96 L71 89 L69 49 L33 48 L29 92 L10 92 Z','Khối tóc dài, tỏa xuống vai.'],
 ['Mái lệch dài','M25 40 Q30 23 47 23 Q61 17 75 36 L68 44 L63 29 Q46 31 31 43','Lọn mái tách sang bên.'],
 ['Lọn bên trái','M27 43 Q19 73 23 93','Lọn kéo đến dưới vai.'],
 ['Lọn bên phải','M74 42 Q84 74 77 92','Lọn thứ hai đối diện.']
],[
 ['Nơ tóc nhỏ','M23 32 L16 26 L14 38 L23 34 L29 39 L31 28 Z','Khép nơ hồng trên tóc.','#e39aab'],
 ['Ống tre','M29 56 Q29 53 34 53 H68 Q72 53 72 58 L71 62 L33 62 Q29 62 29 56 Z','Ống tre xanh che miệng.','#8ca85f'],
 ['Khoang tre','M43 53 L43 62','Vạch lóng tre mảnh.'],
 ['Dây tre trái','M29 56 L23 48','Nét dây xiên lên tai.'],
 ['Dây tre phải','M72 56 L77 47','Dây bên kia.'],
 ['Cổ kimono','M39 77 L54 91 L66 79','Gấp cổ áo chéo.'],
 ['Vân kimono','M29 89 L37 83 L44 89 L37 96 Z','Một đường hoa văn hình thoi.']
],['Mắt hồng lớn, ống tre xanh, tóc dài đen pha cam.','Giữ dây tre ở đúng hai bên mặt, không vẽ môi qua ống.']);
A('zenitsu','Thanh gươm diệt quỷ','Zenitsu Agatsuma','young','#e3ad42','#cc8d38','#f3cbb0','#d49e42',[
 ['Khối tóc vàng','M21 38 L20 27 Q26 8 50 10 Q73 8 81 25 L81 43 L72 50 L65 41 L58 49 L50 40 L42 49 L34 39 L27 48 Z','Khối tóc dày, cắt răng cưa dạng tam giác.'],
 ['Mái tam giác trái','M29 24 L35 40 L40 24','Đi nét gấp giữa các lọn.'],
 ['Mái tam giác giữa','M46 20 L51 40 L57 21','Vẽ chóp tóc giữa rõ.'],
 ['Mái tam giác phải','M64 23 L69 41 L74 25','Lặp lọn cạnh phải.']
],[
 ['Viền cổ đen','M38 78 L47 85 L54 85 L62 78','Dựng cổ đồng phục.'],
 ['Tam giác áo trái','M20 91 L26 81 L33 91 Z','Họa tiết trắng trên haori vàng.','#fff9e6'],
 ['Tam giác áo giữa','M34 99 L40 89 L46 99 Z','Họa tiết thứ hai.','#fff9e6'],
 ['Tam giác áo phải','M69 92 L76 82 L83 92 Z','Họa tiết phía phải.','#fff9e6']
],['Tóc vàng cam dạng lớp tam giác.','Haori cam vàng có họa tiết tam giác trắng.']);
A('inosuke','Thanh gươm diệt quỷ','Inosuke Hashibira','boar','#888b90','#63a4c3','#c7b3a4','#8a8175',[],[
 ['Viền đầu lợn rừng','M22 39 Q18 18 33 12 Q49 4 68 13 Q84 19 80 43 Q85 60 68 71 Q50 82 32 71 Q15 59 22 39 Z','Dựng đầu lợn rừng bằng oval gồ ghề.','#9b9b9f'],
 ['Tai trái','M24 32 L11 14 L16 38 Z','Tai nhọn nằm ngoài khối đầu.','#ac9caa'],
 ['Tai phải','M76 32 L89 14 L84 38 Z','Tai đối xứng hơi mở rộng.','#ac9caa'],
 ['Mắt trái','M28 42 Q34 34 43 42 Q36 51 28 42 Z','Một vòng bầu mắt xanh.','#6aacc5'],
 ['Mắt phải','M57 42 Q66 34 72 42 Q64 51 57 42 Z','Mắt đối diện.','#6aacc5'],
 ['Con ngươi trái','M36 42 l.1 0','Chấm đen giữa mắt.'],
 ['Con ngươi phải','M64 42 l.1 0','Chấm thứ hai.'],
 ['Mõm mũi','M37 56 Q37 47 50 47 Q63 47 63 56 Q61 66 50 66 Q39 66 37 56 Z','Mõm bầu hình oval lớn giữa đầu.','#b9958f'],
 ['Lỗ mũi trái','M44 56 Q46 53 47 57 Q46 59 44 56 Z','Một lỗ mũi nhỏ.','#4e454d'],
 ['Lỗ mũi phải','M53 57 Q54 53 57 56 Q56 59 53 57 Z','Lỗ mũi đối diện.','#4e454d'],
 ['Nanh trái','M33 64 Q20 63 23 55 Q25 65 33 64 Z','Nanh cong nhô bên má.','#f5edcd'],
 ['Nanh phải','M67 64 Q80 63 77 55 Q75 65 67 64 Z','Nanh bên phải.','#f5edcd'],
 ['Lông má trái','M23 47 L18 53 L23 57 L19 61 L29 67','Nét zigzag tả lông.'],
 ['Lông má phải','M77 47 L82 53 L77 57 L81 61 L71 67','Lông đối diện.'],
 ['Lông cổ','M25 76 L31 82 L37 77 L43 84 L50 79 L57 84 L63 77 L69 82 L75 76','Một nét gãy quanh cổ.']
],['Mặt nạ lợn rừng, mắt xanh và hai nanh trắng.','Không dùng khuôn mặt người; dựng mõm tròn trước các chi tiết.']);
A('giyu','Thanh gươm diệt quỷ','Giyu Tomioka','m','#2c3745','#42678b','#e8bca5','#613d48',[
 ['Tóc đen nhọn','M24 40 L19 26 L30 26 L25 17 L41 16 L50 8 L56 17 L71 13 L80 26 L77 42 L68 32 L58 40 L50 30 L44 39 L34 29 Z','Tóc đen dựng, mái rời nhau.'],
 ['Lọn tóc sát vai','M27 42 L21 67 L29 62 L35 70 L32 51','Tóc dài ngắn ở gáy.']
],[
 ['Cổ đồng phục','M39 77 L46 88 L54 88 L61 77','Viền cổ đen trước haori.'],
 ['Nửa haori hoa văn','M52 84 L65 77 L95 91 L99 100 H52 Z','Khép nửa áo phải, tô xanh rêu.','#59816a'],
 ['Ô hoa văn 1','M68 85 L74 82 L80 87 L74 92 Z','Một hình thoi vàng.','#d2b45c'],
 ['Ô hoa văn 2','M83 92 L89 89 L95 94 L89 99 Z','Hình thoi thứ hai.','#d2b45c']
],['Mắt xanh đậm và tóc đen rối.','Haori chia đỏ sẫm một bên, bên kia hoa văn xanh vàng.']);
A('shinobu','Thanh gươm diệt quỷ','Shinobu Kocho','f','#594169','#8d5eaa','#f3cab7','#dfdce5',[
 ['Tóc gom đen tím','M24 42 Q16 13 45 10 Q77 6 81 34 L74 50 L66 34 L54 23 L46 34 L37 23 L29 44 Z','Khối tóc tím gom gọn với tóc mái rẽ.'],
 ['Lọn viền trái','M28 39 Q22 56 30 65','Lọn mềm cạnh má.'],
 ['Lọn viền phải','M72 39 Q79 56 70 65','Lọn đối diện.']
],[
 ['Cánh bướm tóc trên','M71 17 Q78 1 88 7 Q89 17 80 24 Z','Cánh bướm lớn phía sau tóc.','#af9acb'],
 ['Cánh bướm tóc dưới','M79 24 Q94 14 96 25 Q92 33 79 29 Z','Cánh dưới nhỏ hơn.','#c3acd9'],
 ['Thân bướm','M78 17 Q81 23 79 31','Một nét thân.'],
 ['Cổ áo','M38 79 L46 89 L54 89 L62 79','Khóa đồng phục tối.'],
 ['Viền haori trái','M13 92 Q29 80 34 100','Nét mô phỏng cánh bướm.'],
 ['Viền haori phải','M87 92 Q71 80 66 100','Nét đối diện.']
],['Kẹp tóc cánh bướm, tóc tối viền tím.','Mắt tím và haori sáng mô phỏng cánh bướm.']);

A('inuyasha','Inuyasha','Inuyasha','m','#e2e4ea','#bb853b','#efd0b8','#be423e',[
 ['Mái tóc bạc dài','M25 42 Q15 16 37 10 Q53 3 72 15 Q84 22 80 42 L92 99 L71 93 L64 49 L37 49 L32 93 L8 98 Z','Tóc trắng dài qua vai, cạnh gấp nhẹ.'],
 ['Tóc mái nhọn','M25 39 L36 23 L41 36 L49 19 L55 36 L64 25 L74 40','Các chóp mái rơi trước trán.'],
 ['Lọn dài trái','M27 47 Q20 70 21 95','Nét dài theo dòng tóc.'],
 ['Lọn dài phải','M73 46 Q81 70 79 96','Lọn đối diện.']
],[
 ['Tai chó trái','M29 22 L29 4 L44 18 Z','Tam giác tai trên đỉnh tóc.','#ede9ed'],
 ['Tai chó phải','M56 18 L71 4 L71 22 Z','Tai nhọn đối diện.','#ede9ed'],
 ['Lòng tai trái','M33 18 L33 9 L40 17','Nét mảnh trong tai.'],
 ['Lòng tai phải','M60 17 L67 9 L67 18','Nét đối diện.'],
 ['Dây chuỗi đeo cổ','M31 77 Q50 91 69 77','Một cung vòng qua cổ.'],
 ['Hạt chuỗi trái','M37 81 l.1 0','Chấm hạt trên dây.'],
 ['Hạt chuỗi giữa','M50 87 l.1 0','Chấm hạt tiếp theo.'],
 ['Hạt chuỗi phải','M63 81 l.1 0','Chấm hạt bên phải.'],
 ['Cổ áo đỏ','M29 79 L45 97 L57 98 L72 79','Viền áo đỏ rộng.']
],['Tai chó hai bên đỉnh, tóc bạc, mắt vàng.','Áo đỏ và chuỗi hạt quanh cổ nhận diện rõ.']);
A('kagome','Inuyasha','Kagome Higurashi','f','#33333c','#73564c','#f3cfb7','#eef0e9',[
 ['Tóc đen dài','M24 40 Q15 15 40 9 Q77 5 82 31 L89 96 L67 91 L66 43 L34 45 L29 96 L13 95 Z','Tạo khối tóc dài thẳng sau vai.'],
 ['Mái mềm','M25 39 Q35 25 38 25 L44 34 L50 23 L57 34 L64 27 L75 40','Mái ngắn mềm, có khe nhỏ.'],
 ['Lọn trái','M28 44 Q23 69 24 91','Đường lọn thẳng nhẹ.'],
 ['Lọn phải','M72 42 Q83 71 78 93','Đường tóc đối diện.']
],[
 ['Cổ sailor xanh trái','M18 86 L38 77 L50 94 L29 95 Z','Dựng cổ áo xanh lá bên trái.','#397f65'],
 ['Cổ sailor xanh phải','M82 86 L62 77 L50 94 L71 95 Z','Nửa cổ đối diện.','#397f65'],
 ['Nơ đỏ','M39 87 L49 90 L60 86 L58 96 L50 92 L41 96 Z','Nơ đỏ trước cổ.','#bc3f45']
],['Tóc đen dài, kiểu mái mềm.','Đồng phục thủy thủ xanh lá với nơ đỏ.']);
A('sesshomaru','Inuyasha','Sesshomaru','m','#e3e3e7','#c39943','#f3d6bc','#f1eee7',[
 ['Tóc bạc dài','M24 40 Q16 18 40 9 Q50 4 63 10 Q81 15 82 40 L91 97 L65 90 L62 47 L38 47 L32 92 L12 99 Z','Khối tóc bạc dài thẳng, hai bên vai.'],
 ['Mái rẽ giữa','M25 39 Q38 19 46 24 L50 19 L54 24 Q62 19 75 39','Mái rẽ cân qua trán.'],
 ['Lọn trước trái','M30 39 Q24 70 20 95','Nét dài nhẹ theo tóc.'],
 ['Lọn trước phải','M70 39 Q77 70 80 95','Nét đối diện.']
],[
 ['Dấu trăng lưỡi liềm','M46 25 Q54 17 57 25 Q53 22 51 26 Q49 30 46 25 Z','Vẽ vệt trăng tím nhỏ giữa trán.','#8675ac'],
 ['Vệt má trái thứ nhất','M28 49 L40 53 L28 54 Z','Vệt đỏ nhọn về giữa má.','#ac4864'],
 ['Vệt má trái thứ hai','M28 56 L39 58 L29 60 Z','Một vệt ngắn phía dưới.','#ac4864'],
 ['Vệt má phải thứ nhất','M72 49 L60 53 L72 54 Z','Vệt phía đối diện.','#ac4864'],
 ['Vệt má phải thứ hai','M72 56 L61 58 L71 60 Z','Vệt đỏ ngắn.','#ac4864'],
 ['Lông vai','M72 80 Q81 62 91 74 Q100 74 99 100 L72 100 Z','Viền lông xù phía vai phải.','#e6ded4'],
 ['Cổ áo','M35 77 L48 92 L57 97 L65 77','Cổ áo trắng gấp chéo.']
],['Trăng tím trên trán, hai vệt đỏ mỗi má, mắt vàng.','Tóc bạc dài và lông vai trắng.']);
A('kikyo','Inuyasha','Kikyo','f','#33313b','#62544e','#f5d2bd','#f2ebdf',[
 ['Tóc đen suôn','M24 40 Q16 14 40 10 Q75 4 81 34 L85 94 L71 92 L65 44 L35 44 L30 94 L15 96 Z','Tóc suôn dài, tránh nhiều chóp nhọn.'],
 ['Mái rẽ','M25 40 Q36 19 50 22 Q64 19 75 40','Mái rẽ mềm giữa.']
],[
 ['Dây buộc tóc','M21 77 Q27 81 33 76','Một nét cong buộc tóc thấp.'],
 ['Cổ kimono trắng trái','M29 79 L49 99 L55 94 L36 77','Nét gấp chéo.'],
 ['Cổ kimono phải','M65 78 L50 94 L63 99 L72 81','Nét gấp đối diện.'],
 ['Dải hakama đỏ','M13 95 L30 92 L46 100 H13 Z','Dải đỏ thấp dưới áo.','#b83940']
],['Tóc đen dài rẽ giữa, mặt điềm tĩnh.','Áo trắng miko và dải đỏ hakama.']);
A('sango','Inuyasha','Sango','f','#62434a','#80504f','#ebc3ae','#483945',[
 ['Tóc mái','M24 40 Q17 13 41 10 Q71 5 78 30 L74 45 L65 32 L58 39 L49 29 L41 35 L34 28 Z','Khối tóc nâu, mái lệch mềm.'],
 ['Tóc đuôi ngựa','M70 23 Q86 8 94 25 Q89 46 97 71 L87 76 Q81 45 72 40','Đuôi tóc dài buộc cao phía sau.']
],[
 ['Mí hồng trái','M30 38 Q39 32 46 39','Một nét mi màu hồng.'],
 ['Mí hồng phải','M54 39 Q61 32 70 38','Đối xứng tương tự.'],
 ['Cổ áo giáp','M34 78 L44 88 L55 88 L66 78 L70 90 L64 100 H35 L30 90 Z','Viền áo săn yêu đen hồng.','#3c3745'],
 ['Viền giáp hồng trái','M24 85 L36 83 L40 96 L29 100 Z','Mảng hồng giáp vai trái.','#b45d76'],
 ['Viền giáp hồng phải','M64 83 L76 85 L71 100 L60 96 Z','Mảng giáp phải.','#b45d76']
],['Tóc nâu đuôi ngựa và phấn mắt hồng.','Giáp săn yêu phối đen với hồng.']);
A('miroku','Inuyasha','Miroku','adult','#39323e','#5c545f','#e9bfab','#55446f',[
 ['Tóc đen ngắn','M24 41 Q18 19 38 11 Q67 5 79 23 L75 42 L68 31 L59 34 L50 25 L42 33 L32 26 Z','Tóc nam ngắn, buộc thấp sau gáy.'],
 ['Búi tóc sau','M26 45 Q17 51 20 64 Q28 65 31 53','Búi nhỏ phía sau.']
],[
 ['Khuyên tai trái','M24 51 C19 51 19 61 24 61 C29 61 29 51 24 51','Khuyên vàng nhỏ ở tai.'],
 ['Khuyên tai phải','M76 51 C71 51 71 61 76 61 C81 61 81 51 76 51','Khuyên còn lại.'],
 ['Vạt áo tu','M29 77 L51 98 L66 78','Một nét chéo của pháp y.'],
 ['Mảng vải tím','M8 91 L31 77 L57 100 H8 Z','Tô vạt áo tím một bên.','#6f568b']
],['Tóc đen buộc thấp, trang phục tu sĩ tím đen.','Khuyên tai vàng và dáng áo chéo.']);

A('moon','Thủy thủ Mặt trăng','Sailor Moon · Usagi','f','#e3bd58','#507ac2','#f4cbb3','#f4f3ed',[
 ['Khối tóc vàng','M24 41 Q18 12 42 10 Q76 5 81 34 L74 44 L64 31 Q50 20 36 31 Z','Mái vàng, rẽ mềm trên trán.'],
 ['Búi trái','M21 21 C4 21 4 3 21 3 C36 3 36 21 21 21 Z','Búi tròn ở phía trên trái.'],
 ['Búi phải','M79 21 C64 21 64 3 79 3 C96 3 96 21 79 21 Z','Búi tròn đối diện.'],
 ['Đuôi tóc trái','M17 18 Q1 51 5 96 L19 98 Q11 59 25 21 Z','Đuôi tóc vàng dài bên trái.'],
 ['Đuôi tóc phải','M75 21 Q89 59 81 98 L95 96 Q99 51 83 18 Z','Đuôi tóc đối diện.']
],[
 ['Vương miện vàng','M29 33 L50 39 L71 33 L69 37 L50 43 L31 37 Z','Vương miện cong chữ V.','#d7b45d'],
 ['Ngọc giữa trán','M48 37 Q50 33 52 37 Q50 41 48 37 Z','Viên đá nhỏ.','#b73956'],
 ['Cổ thủy thủ trái','M18 85 L38 77 L50 94 L31 97 Z','Cổ áo xanh dương bên trái.','#4267ac'],
 ['Cổ thủy thủ phải','M82 85 L62 77 L50 94 L69 97 Z','Cổ áo bên phải.','#4267ac'],
 ['Nơ đỏ','M39 88 L50 92 L61 88 L62 99 L50 95 L38 99 Z','Nơ đỏ trước áo.','#b93750']
],['Hai búi tròn vàng và tóc đuôi dài, mắt xanh.','Vương miện giữa trán, cổ xanh và nơ đỏ.']);
A('mercury','Thủy thủ Mặt trăng','Sailor Mercury · Ami','f','#4e90c9','#3f6ba9','#f1ceb9','#f4f2eb',[
 ['Tóc bob xanh','M23 42 Q17 14 40 10 Q76 3 82 31 Q86 55 73 67 L65 55 L68 40 L58 29 L49 36 L39 26 L29 43 Z','Bob xanh ngắn ôm hàm, mái gợn.'],
 ['Lọn mái trái','M26 37 Q35 20 45 25 L43 36','Một lọn mái cong.'],
 ['Lọn mái phải','M49 33 Q55 20 74 39','Lọn rủ cạnh mắt.']
],[
 ['Trán tiara','M29 33 L50 39 L71 33 L69 37 L50 43 L31 37 Z','Vương miện chữ V.','#d8bc65'],
 ['Ngọc xanh','M48 37 Q50 33 52 37 Q50 41 48 37 Z','Đá xanh nhỏ ở giữa.','#4d81c1'],
 ['Cổ thủy thủ trái','M18 85 L38 77 L50 94 L31 97 Z','Cổ áo xanh lam.','#4c8ad4'],
 ['Cổ thủy thủ phải','M82 85 L62 77 L50 94 L69 97 Z','Nửa đối diện.','#4c8ad4'],
 ['Nơ xanh đậm','M39 88 L50 92 L61 88 L62 99 L50 95 L38 99 Z','Nơ xanh dương thẫm.','#31549f']
],['Tóc xanh ngắn, mắt xanh dịu.','Sailor Mercury mang cổ và nơ tông xanh.']);
A('mars','Thủy thủ Mặt trăng','Sailor Mars · Rei','f','#493955','#836096','#f1cdb5','#f8f3ed',[
 ['Khối tóc đen tím','M24 41 Q16 14 40 9 Q75 5 82 32 L91 97 L68 90 L65 44 L35 45 L28 94 L10 98 Z','Tóc dài màu đen tím tỏa xuống vai.'],
 ['Mái rẽ trái','M26 40 Q35 21 48 20 L47 33','Một lọn tóc mềm ở trái.'],
 ['Mái rẽ phải','M49 27 Q64 17 75 40','Lọn đối diện kéo xuống thái dương.']
],[
 ['Tiara','M29 33 L50 39 L71 33 L69 37 L50 43 L31 37 Z','Vương miện chữ V.','#d8b654'],
 ['Ngọc đỏ','M48 37 Q50 33 52 37 Q50 41 48 37 Z','Đá đỏ ở giữa.','#a73a50'],
 ['Cổ sailor trái','M18 85 L38 77 L50 94 L31 97 Z','Cổ áo đỏ.','#b93e4f'],
 ['Cổ sailor phải','M82 85 L62 77 L50 94 L69 97 Z','Nửa đối diện.','#b93e4f'],
 ['Nơ tím','M39 88 L50 92 L61 88 L62 99 L50 95 L38 99 Z','Nơ tím đậm.','#704e8d']
],['Tóc đen tím dài, mắt tím.','Cổ đỏ và nơ tím phân biệt Sailor Mars.']);
A('jupiter','Thủy thủ Mặt trăng','Sailor Jupiter · Makoto','f','#845749','#5a9161','#f1cdb4','#f7f2e7',[
 ['Khối mái nâu','M23 41 Q16 15 40 10 Q76 5 81 33 L72 43 L62 29 L53 35 L42 25 L30 42 Z','Khối tóc nâu, mái mềm lệch.'],
 ['Đuôi ngựa cao','M69 17 Q79 0 91 11 Q101 31 88 49 L94 74 Q80 80 79 53 Q88 31 69 27 Z','Đuôi ngựa sau đầu kéo cong dài.'],
 ['Buộc tóc','M71 15 Q78 19 81 23','Nét ngắn tại nút buộc.']
],[
 ['Tiara','M29 33 L50 39 L71 33 L69 37 L50 43 L31 37 Z','Vương miện chữ V.','#d7af5d'],
 ['Ngọc xanh','M48 37 Q50 33 52 37 Q50 41 48 37 Z','Đá xanh lá.','#488d66'],
 ['Khuyên tai trái','M24 53 l.1 0','Chấm hạt khuyên.'],
 ['Cổ sailor trái','M18 85 L38 77 L50 94 L31 97 Z','Cổ xanh lá.','#47825b'],
 ['Cổ sailor phải','M82 85 L62 77 L50 94 L69 97 Z','Cạnh cổ đối diện.','#47825b'],
 ['Nơ hồng','M39 88 L50 92 L61 88 L62 99 L50 95 L38 99 Z','Nơ hồng trước cổ.','#ca7793']
],['Tóc nâu đuôi ngựa buộc cao, mắt xanh lục.','Cổ xanh lá và nơ hồng.']);
A('venus','Thủy thủ Mặt trăng','Sailor Venus · Minako','f','#e5c46d','#4f81bc','#f4cbb6','#f5f1e6',[
 ['Khối tóc vàng dài','M24 41 Q16 14 40 10 Q75 5 82 32 L89 96 L68 91 L65 45 L35 45 L29 95 L10 97 Z','Tóc vàng dài thẳng sau vai.'],
 ['Mái tóc','M25 40 Q34 23 46 26 L50 21 L55 27 Q66 20 75 40','Rẽ mái mềm.']
],[
 ['Nơ đỏ tóc trái','M50 14 L28 2 L27 20 L50 16 Z','Cánh nơ đỏ lớn trên tóc.','#bd3c4c'],
 ['Nơ đỏ tóc phải','M50 14 L72 2 L73 20 L50 16 Z','Cánh nơ đối diện.','#bd3c4c'],
 ['Nút nơ tóc','M47 11 H53 V18 H47 Z','Nút nơ nhỏ.','#a83243'],
 ['Tiara','M29 33 L50 39 L71 33 L69 37 L50 43 L31 37 Z','Vương miện chữ V.','#d8b35c'],
 ['Cổ sailor trái','M18 85 L38 77 L50 94 L31 97 Z','Cổ cam nhạt.','#d79b46'],
 ['Cổ sailor phải','M82 85 L62 77 L50 94 L69 97 Z','Nửa đối diện.','#d79b46'],
 ['Nơ xanh','M39 88 L50 92 L61 88 L62 99 L50 95 L38 99 Z','Nơ xanh dương.','#3f70b0']
],['Tóc vàng dài cùng chiếc nơ đỏ lớn.','Cổ cam và nơ xanh.']);
A('chibiusa','Thủy thủ Mặt trăng','Chibi Moon · Chibiusa','young','#df8cac','#a64571','#f4cdb9','#f8f3ec',[
 ['Tóc hồng','M24 40 Q18 11 43 10 Q78 5 81 34 L74 44 L64 30 L52 35 L42 24 L31 42 Z','Mái hồng tỏa xuống trán.'],
 ['Búi nhọn trái','M13 23 L21 2 L31 23 Q22 31 13 23 Z','Búi hình nón phía trái.'],
 ['Búi nhọn phải','M69 23 L79 2 L87 23 Q78 31 69 23 Z','Búi đối diện.'],
 ['Đuôi hồng trái','M18 24 Q3 50 9 91 L20 92 Q12 55 25 27 Z','Đuôi ngắn hơn Usagi.'],
 ['Đuôi hồng phải','M75 27 Q88 55 80 92 L91 91 Q97 50 82 24 Z','Đuôi đối diện.']
],[
 ['Tiara','M29 33 L50 39 L71 33 L69 37 L50 43 L31 37 Z','Vương miện chữ V nhỏ.','#d7b45f'],
 ['Ngọc hồng','M48 37 Q50 33 52 37 Q50 41 48 37 Z','Đá hồng ở trán.','#c95a83'],
 ['Cổ sailor trái','M18 85 L38 77 L50 94 L31 97 Z','Cổ hồng đậm.','#d06b9b'],
 ['Cổ sailor phải','M82 85 L62 77 L50 94 L69 97 Z','Nửa còn lại.','#d06b9b'],
 ['Nơ đỏ hồng','M39 88 L50 92 L61 88 L62 99 L50 95 L38 99 Z','Nơ trước ngực.','#bd426f']
],['Tóc hồng búi nhọn hai bên và mắt hồng đỏ.','Cổ hồng và vương miện nhỏ.']);

// Authored common face construction as a lesson in proportions. Individual
// hairstyles, clothing and accessories above are explicitly drawn, not recolors.
for(const r of AnimeRoster)book(r.id,r.name,r.series+' · '+r.notes[0],null,({guide,line,grain,shade,wash,brush})=>{
 const isBoar=r.gender==='boar',child=r.gender==='young',f=r.gender==='f',adult=r.gender==='adult';
 if(isBoar){
  guide('Trục đầu','M50 8 L50 76','Dựng trục dọc ở giữa mặt nạ.');
  guide('Trục mắt','M22 42 H78','Kẻ ngang thật nhẹ qua hai mắt.');
  guide('Dáng vai','M10 95 Q50 73 90 95','Đặt khối vai dưới mặt nạ.');
  for(const m of r.marks)line(m[0],m[1],m[2]);
  for(const m of r.marks.filter(m=>m[3]))wash('Tô '+m[0].toLowerCase(),m[1],m[2]+' Tô một lớp mỏng.',m[3],.8);
  return;
 }
 const jaw=adult?'M25 42 Q23 62 36 71 L50 77 L64 71 Q77 62 75 42':child?'M25 40 Q23 60 36 68 Q50 79 64 68 Q77 60 75 40':'M25 39 Q23 60 37 70 L50 76 L63 70 Q77 60 75 39';
 guide('Khung đầu','M24 40 C20 5 80 5 76 40 Q77 65 50 76 Q23 65 24 40','Dựng hình bầu thật nhẹ, không tô đậm.');
 guide('Trục mặt','M50 10 L50 77','Đi nét dọc giữa đầu để hai mắt cân.');
 guide('Trục mắt','M25 44 L75 44','Kéo đường ngang thật nhẹ.');
 guide('Mốc vai','M8 97 Q50 72 92 97','Phác vai lớn dưới cổ.');
 line('Đường má và cằm',jaw,'Bắt đầu ở má trái, lượn xuống cằm rồi lên má phải.');
 line('Tai trái','M25 43 Q17 40 19 49 Q21 56 26 53','Một nét cong nhỏ cạnh gò má.');
 line('Tai phải','M75 43 Q83 40 81 49 Q79 56 74 53','Vẽ tai bên phải tương tự.');
 const ey=f||child?[[30,39,45,50],[55,39,70,50]]:[[31,40,46,49],[54,40,69,49]];
 for(const [idx,e] of ey.entries()){
  const [x,y,x2,y2]=e,m=(x+x2)/2,lr=idx===0?'trái':'phải';
  line('Mi trên '+lr,'M'+x+' '+(y+3)+' Q'+m+' '+(y-3)+' '+x2+' '+(y+3),'Vẽ cung mi trên, cong nhất ở giữa; nhấc bút ở đuôi.');
  line('Mi dưới '+lr,'M'+x2+' '+(y+3)+' Q'+m+' '+(y2+3)+' '+x+' '+(y+3),'Mi dưới nhẹ hơn mi trên.');
  line('Tròng mắt '+lr,'M'+m+' '+(y-1)+' C'+(m-7)+' '+(y-1)+' '+(m-6)+' '+(y2+2)+' '+m+' '+y2+' C'+(m+6)+' '+(y2+2)+' '+(m+7)+' '+(y-1)+' '+m+' '+(y-1),'Dựng tròng mắt bầu nằm trong khe mi.');
  line('Đồng tử '+lr,'M'+m+' '+(y+2)+' L'+m+' '+(y2-2),'Nhấn một nét nhỏ ở giữa mắt.');
  line('Chân mày '+lr,'M'+x+' '+(y-4)+' Q'+m+' '+(y-7)+' '+x2+' '+(y-4),'Một cung mảnh phía trên mắt.');
 }
 line('Mũi','M50 48 L47 55 L51 56','Một nét gấp ngắn ở giữa mặt.');
 if(r.id!=='anime-nezuko')line('Miệng','M44 62 Q50 '+(adult?60:65)+' 56 62','Nét miệng nhỏ, không vẽ quá dày.');
 line('Cổ trái','M41 72 L40 81','Kéo nét đứng xuống từ hàm.');
 line('Cổ phải','M59 72 L60 81','Nét song song của cổ.');
 line('Vai trái','M40 81 Q23 80 8 96','Nét cong dài từ cổ ra vai.');
 line('Vai phải','M60 81 Q77 80 92 96','Cung đối diện.');
 for(const s of r.steps)line(s[0],s[1],s[2]);
 for(const m of r.marks)line(m[0],m[1],m[2]);
 shade('Bóng dưới cằm','M38 70 Q50 78 62 70','Một nét rộng, hạ lực dần ở cuối.');
 shade('Bóng tóc trên mặt','M28 37 Q35 30 43 35','Nét bóng nhẹ, cùng chiều tóc.');
 // Paint order: paper -> face -> hair -> clothing -> identity accents.
 wash('Lót da mặt',jaw+' L75 28 Q50 14 25 28 Z','Phủ màu da một lớp mỏng; chừa sáng trên trán.',r.skin,.85);
 wash('Lót cổ và vai','M41 72 L40 81 Q23 80 8 96 L8 100 H92 V96 Q77 80 60 81 L59 72 L50 76 Z','Màu nền áo và vai; dùng cọ mềm.',r.collar,.75);
 if(r.steps[0])wash('Lót màu tóc',r.steps[0][1]+' Z','Tô một lớp theo khối tóc; khi dùng giấy giữ lại khe sáng.',r.hair,.82);
 for(const step of r.steps.slice(1).filter(s=>/^(Búi|Đuôi|Tóc đuôi)/.test(s[0])))wash('Lót '+step[0].toLowerCase(),step[1]+' Z',step[2]+' Phủ màu thật nhẹ.',r.hair,.72);
 for(const [i,x] of [37.5,62.5].entries())wash('Màu tròng mắt '+(i?'phải':'trái'),'M'+x+' 38 Q'+(x-6.4)+' 38 '+(x-6.4)+' 45 Q'+x+' 52 '+(x+6.4)+' 45 Q'+(x+6.4)+' 38 '+x+' 38 Z','Một vùng màu tròng mắt, không phủ trắng.',r.eyes,.7);
 for(const m of r.marks.filter(m=>m[3]))wash('Tô '+m[0].toLowerCase(),m[1],m[2]+' Tô một lớp mỏng.',m[3],.86);
 brush('Điểm sáng mắt trái','M35.5 42 l.1 0','Chấm trắng sống động trong mắt.', '#fff8e8',1.2);
 brush('Điểm sáng mắt phải','M60.5 42 l.1 0','Một chấm trắng tương ứng.', '#fff8e8',1.2);
});
