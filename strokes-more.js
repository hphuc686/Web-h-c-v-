/* Additional beginner paths using landmarks from the twelve source paintings.
   One string = one path, even where a single brush wash forms a closed outline. */
function mini(id,title,sub,sets){
 book(id,title,sub,id,api=>{
  for(let k=0;k<sets.length;k++){
   const [type,entries]=sets[k];for(const e of entries){
    const [name,d,tip,col]=e;
    if(type==='wash')api.wash(name,d,tip,col,.52);
    else if(type==='brush')api.brush(name,d,tip,col,.85);
    else api[type](name,d,tip);
   }
  }
 })
}
mini('hoa','Hoa mẫu đơn','Dựng bông hoa từ hình cầu và từng cánh cong.',[
 ['guide',[
  ['Tâm hoa chính','M44 50 l.08 0','Chấm tâm bông chính hơi lệch trái.'],
  ['Khối bông chính','M17 50 C17 14 71 14 72 50 Q68 78 44 78 Q17 75 17 50','Vạch hình tròn rất nhạt, không cần đều.'],
  ['Trục hoa','M44 50 L54 96','Nét mảnh dốc xuống phải làm hướng cành.'],
  ['Khối bông phía sau','M60 34 Q58 13 77 13 Q98 13 97 36 Q95 47 75 46 Q61 46 60 34','Dựng bông nhỏ phía trên phải.'],
 ]],['line',[
  ['Cánh trung tâm 1','M37 48 Q33 41 42 37 Q53 36 51 48','Vẽ cung lõm ở tâm bông.'],
  ['Cánh trung tâm 2','M39 50 Q49 54 58 43','Cung ngắn ôm cánh trước.'],
  ['Cánh trên trái','M18 45 Q18 27 33 27 Q38 27 42 37','Cho mép cánh phồng ra rồi thu vào tâm.'],
  ['Cánh trên giữa','M34 28 Q44 16 58 24 Q66 30 51 40','Tạo cánh nhô cao, không viền đều.'],
  ['Cánh trên phải','M58 25 Q74 28 73 45 Q64 49 57 44','Cánh gập xuống ở mép phải.'],
  ['Cánh bên trái','M16 43 Q8 58 26 66 Q35 62 39 51','Đi từ mép trái và cong về tâm.'],
  ['Cánh dưới trái','M24 65 Q20 76 41 77 Q49 74 48 58','Cung bầu rộng dưới bông.'],
  ['Cánh dưới phải','M48 58 Q55 78 69 66 Q77 55 69 48','Từ tâm cong ra ngoài, nâng tay ở cuối.'],
  ['Nếp cánh trước','M28 57 Q34 66 48 58','Vẽ một đường uốn phía trong.'],
  ['Nếp cánh phải','M58 44 Q66 43 63 53','Cung nhỏ gập mép cánh.'],
  ['Mép bông phía sau','M62 30 Q60 17 76 14 Q92 10 97 30 Q103 43 84 47','Mép cong dài hơn ở đầu bông; giữ nét mảnh.'],
  ['Cánh bông sau','M67 33 Q77 21 89 33','Bổ sung một cánh cong ngang.'],
  ['Thân hoa','M43 77 Q48 87 51 96','Kéo một nét dài xuống.'],
  ['Mép thân hoa','M45 78 Q50 87 53 96','Nét song song ngắn và mảnh hơn.'],
  ['Lá trái','M47 84 Q21 70 9 82 Q24 92 47 84','Một nét khép thành hình lá nhọn.'],
  ['Gân lá trái','M12 82 Q29 83 47 84','Kéo nét gân giữa về cành.'],
  ['Lá phải','M50 88 Q73 65 94 69 Q83 88 50 88','Mép lá dài, nhọn ở đầu phải.'],
  ['Gân lá phải','M91 70 Q73 76 50 88','Đi một nét cong về cuống.'],
 ]],['shade',[
  ['Bóng tâm','M39 48 Q48 52 57 46','Nghiêng chì để tô một nét rộng quanh tâm.'],
  ['Bóng cánh dưới','M30 65 Q42 70 52 62','Nét đậm vừa ở chỗ cánh che nhau.'],
 ]],['wash',[
  ['Lót hồng bông chính','M16 49 Q14 26 34 28 Q45 15 59 25 Q74 28 73 45 Q82 66 63 72 Q43 84 23 68 Q10 61 16 49 Z','Phủ hồng rất loãng trong bông chính, chừa rìa sáng.','#d88b9f'],
  ['Lót bông sau','M62 30 Q60 17 76 14 Q92 10 97 30 Q103 43 84 47 Q65 44 62 30 Z','Dùng kem nhạt cho bông phía sau.','#e6d1b0'],
  ['Lót lá trái','M47 84 Q21 70 9 82 Q24 92 47 84 Z','Một vùng xanh nhạt, chừa gân.','#7f9963'],
  ['Lót lá phải','M50 88 Q73 65 94 69 Q83 88 50 88 Z','Phủ xanh đậm hơn lá trước.','#618651'],
 ]],['brush',[
  ['Nhấn hồng tâm','M35 48 Q48 56 57 45','Nét màu hồng đậm vừa ở chỗ cánh lõm.','#b85b78'],
  ['Viền sáng cánh trước','M24 65 Q33 75 42 74','Quệt màu kem thật mảnh.','#f8ecd7'],
 ]],
]);
mini('chim','Chim bói cá','Dựng thân, đầu, mỏ và phần cánh trước khi tô màu.',[
 ['guide',[
  ['Trục thân','M28 72 L64 27','Nét nhẹ chéo lên phải theo thân chim.'],
  ['Khối thân','M27 58 Q17 35 48 27 Q69 36 59 63 Q47 78 27 58','Phác bầu thân lớn.'],
  ['Khối đầu','M40 28 Q38 10 58 9 Q76 12 74 29 Q66 36 50 35 Q40 34 40 28','Dựng khối đầu phía trên phải.'],
  ['Đường cành','M5 82 L90 64','Đặt đường chéo làm chỗ đậu.'],
 ]],['line',[
  ['Trán chim','M43 23 Q48 10 61 10 Q70 11 74 19','Nét cong từ gáy lên đầu rồi dốc về mỏ.'],
  ['Mỏ trên','M74 19 L94 29','Nét dài nhọn, kéo về phía phải.'],
  ['Mỏ dưới','M94 29 L71 27','Kéo ngược về đầu, khép miệng mỏ.'],
  ['Má chim','M71 27 Q62 38 58 38','Một cung cong mềm bên dưới đầu.'],
  ['Gáy và lưng','M43 23 Q36 29 32 39','Kéo một nét giảm cong ở vai.'],
  ['Mép ngực','M58 38 Q67 52 55 66 Q50 71 41 73','Tạo thân bầu, thon phía cuối.'],
  ['Đầu đuôi chim','M32 39 Q25 48 27 57 Q22 68 12 77','Từ lưng qua gốc đuôi dài xuống trái.'],
  ['Cạnh đuôi','M12 77 L18 80 L33 65','Khép đuôi và thu vào thân.'],
  ['Cánh chính','M31 39 Q49 37 50 52 Q46 65 30 66','Cung cánh ôm thân, đỉnh ở vai.'],
  ['Xương cánh','M32 42 Q40 48 34 61','Gợi một đường lông cong.'],
  ['Lông cánh 1','M38 46 Q47 52 38 63','Thêm nét tả lông, ngắn hơn trước.'],
  ['Lông cánh 2','M43 46 Q51 55 43 60','Nét nhẹ cùng hướng.'],
  ['Mắt chim','M61 20 C56 20 56 27 61 27 C66 27 66 20 61 20','Khép vòng tròn nhỏ; đừng tô kín lúc đầu.'],
  ['Chân gần','M43 71 L44 76 Q48 73 49 72','Một nét gập đậu trên cành.'],
  ['Chân xa','M49 69 L52 74 L55 70','Nét ngắn hơn ở xa.'],
  ['Mép cành trên','M4 80 Q42 75 91 62','Một nét dài chéo qua chân chim.'],
  ['Mép cành dưới','M8 88 Q47 83 95 67','Kéo song song, cho cành có bề dày.'],
 ]],['shade',[
  ['Bóng dưới cánh','M30 60 Q42 67 48 60','Nét hơi rộng, hướng theo cánh.'],
  ['Bóng đuôi','M17 77 L31 64','Giữ đuôi tối gần gốc.'],
 ]],['wash',[
  ['Lót xanh đầu và lưng','M43 23 Q48 10 61 10 Q70 11 74 19 L71 27 Q62 38 58 38 Q47 37 32 39 Q36 29 43 23 Z','Phủ xanh lam nhạt một vùng; tránh mắt.','#629bad'],
  ['Lót cam lồng ngực','M58 38 Q67 52 55 66 Q50 71 41 73 L33 65 Q47 65 50 52 Q49 37 58 38 Z','Một vùng cam nhạt ở ngực.','#e8a264'],
  ['Lót cánh','M31 39 Q49 37 50 52 Q46 65 30 66 Q23 54 31 39 Z','Thêm xanh lam đậm ở cánh.','#377a8d'],
  ['Lót cành','M4 80 Q42 75 91 62 L95 67 Q47 83 8 88 Z','Phủ nâu xám trong cành.','#9a8c63'],
 ]],['brush',[
  ['Nét lông sáng','M37 43 Q43 47 43 50','Quệt lam nhạt dọc vai.','#a1d4d8'],
  ['Nhấn con ngươi','M61 23.5 l.1 0','Chấm đầu bút đậm đúng tâm mắt.','#27332c'],
 ]],
]);
mini('chan-dung','Chân dung góc nghiêng','Học tỷ lệ mặt nghiêng; tóc, cổ và phần vai.',[
 ['guide',[
  ['Khối sọ','M23 39 Q12 13 45 9 Q77 7 79 37 Q76 62 51 65 Q31 62 23 39','Phác đầu bằng bầu lớn nhẹ.'],
  ['Trục mặt','M57 11 Q66 33 68 61','Dựng đường giữa mặt theo góc nghiêng.'],
  ['Trục mắt','M34 35 L76 31','Đánh dấu độ cao hai mắt hơi xiên.'],
  ['Mốc mũi','M68 31 L77 45','Nét cực nhẹ theo sống mũi.'],
 ]],['line',[
  ['Đỉnh tóc','M24 33 Q17 15 39 9 Q62 1 73 19','Cung dài ở đỉnh, nhấc chì ở cuối.'],
  ['Đường trán','M73 19 Q77 27 75 32','Nét ngắn hướng xuống trán.'],
  ['Sống mũi','M75 32 Q73 37 81 43','Kéo mềm xuống đầu mũi nhô ra.'],
  ['Đáy mũi','M81 43 Q82 46 76 46','Một cong ngắn về phía trái.'],
  ['Nhân trung','M76 46 Q75 49 77 50','Nét nhẹ giữa mũi và môi.'],
  ['Môi trên','M77 50 Q79 51 76 53','Nét rất ngắn, không tô viền dày.'],
  ['Môi dưới','M76 53 Q79 54 76 56','Gợi môi dưới cong nhẹ.'],
  ['Đường cằm','M76 56 Q79 65 66 67','Vòng mềm tới điểm thấp của cằm.'],
  ['Đường hàm','M66 67 Q54 70 43 55','Kéo từ cằm lên trái, nhẹ dần.'],
  ['Viền má trong','M45 43 Q53 52 61 55','Gợi một nét mảnh theo chuyển khối má.'],
  ['Mi trên','M64 34 Q70 31 74 34','Một cung nhỏ, nhấn nhẹ đầu ngoài.'],
  ['Mi dưới','M74 34 Q70 37 64 35','Nét nhẹ hơn mi trên.'],
  ['Mày','M62 30 Q69 26 74 29','Nét cong nhẹ trên mắt.'],
  ['Tai','M42 37 Q35 30 36 42 Q39 49 43 45','Một nét cong như chữ C.'],
  ['Tóc cạnh thái dương','M50 13 Q62 21 55 36 Q49 44 43 46','Đi nét theo dòng tóc chứ không kẻ thẳng.'],
  ['Búi tóc','M23 29 Q9 28 11 46 Q15 63 31 55','Phác một đường bầu phía sau đầu.'],
  ['Cổ trước','M65 67 Q61 78 68 82','Từ dưới hàm kéo xuống cổ.'],
  ['Cổ sau','M43 55 Q47 73 35 81','Kéo cong xuống trái.'],
  ['Vai trái','M35 81 Q22 84 4 94','Một nét xiên nhẹ đến mép.'],
  ['Vai phải','M68 82 Q86 88 98 95','Kéo dài xuống phải mềm.'],
 ]],['shade',[
  ['Bóng dưới hàm','M44 58 Q53 70 66 67','Nghiêng chì tạo bóng ngắn dưới cằm.'],
  ['Bóng chân tóc','M26 29 Q32 46 43 46','Đi nét vừa ở vùng tóc che tai.'],
  ['Bóng bên cổ','M47 64 Q50 75 45 82','Nhẹ tay để tả khối cổ.'],
 ]],['wash',[
  ['Lót sắc da','M50 13 Q68 12 73 19 Q77 27 75 32 Q73 37 81 43 Q82 46 76 46 Q78 50 76 56 Q79 65 66 67 Q54 70 43 55 Q36 48 39 39 Q50 34 50 13 Z','Một màu da be thật nhẹ, tránh phần tóc.','#d9b9a0'],
  ['Lót tóc','M24 33 Q17 15 39 9 Q62 1 73 19 Q60 16 55 36 Q49 44 43 46 Q31 60 11 46 Q9 28 24 33 Z','Lót nâu xám mỏng cho khối tóc.','#56483c'],
  ['Lót cổ','M43 55 Q54 70 65 67 Q61 78 68 82 L35 81 Q47 73 43 55 Z','Tô vùng cổ nhẹ hơn tóc, nhất là phía sáng.','#bc967e'],
 ]],['brush',[
  ['Ánh gò má','M62 43 Q67 44 71 42','Nét kem mảnh trên gò má; tránh viền đen.','#f5d5b9'],
 ]],
]);
mini('tinh-vat','Bình gốm, lê và vải','Dựng elip, thân gốm, từng quả rồi nếp vải.',[
 ['guide',[
  ['Trục bình','M67 9 L67 77','Kẻ trục đứng hơi lệch phải.'],
  ['Trục miệng','M52 16 L80 16','Nét ngang nhỏ gần đỉnh bình.'],
  ['Mốc bàn','M1 76 L99 76','Vẽ nhẹ ranh giới mặt bàn.'],
 ]],['line',[
  ['Miệng bình trên','M52 16 Q66 9 80 16','Một cung nông như elip.'],
  ['Miệng bình dưới','M80 16 Q66 22 52 16','Vẽ cung dưới khép miệng.'],
  ['Thân trái','M53 17 Q56 26 48 39 Q40 58 51 72','Nét cong dài, phình gần giữa thân.'],
  ['Thân phải','M79 17 Q77 29 84 39 Q93 60 81 73','Cung đối diện, giữ rộng gần giữa.'],
  ['Đáy bình','M51 72 Q66 79 81 73','Nét elip thấp ôm đáy.'],
  ['Quai ngoài','M81 18 Q99 15 97 37 Q97 48 88 52','Vẽ cung lớn từ cổ xuống thân.'],
  ['Quai trong','M83 24 Q94 24 93 37 Q92 44 88 46','Cung nhỏ bên trong, không khép nhầm.'],
  ['Quả lê bên trái','M29 57 Q23 57 19 47 Q15 44 13 57 Q0 69 11 78 Q28 82 36 70 Q38 62 29 57','Một nét kín cho quả nền.'],
  ['Cuống lê trái','M19 49 Q20 43 24 41','Một nét ngắn cong lên.'],
  ['Quả lê trước','M41 61 Q35 59 32 50 Q28 47 27 61 Q15 75 27 85 Q43 91 51 78 Q54 68 41 61','Dựng quả gần lớn hơn quả sau.'],
  ['Cuống lê trước','M32 52 Q34 46 39 44','Nét ngắn hơi nghiêng.'],
  ['Mép khăn','M0 69 Q20 65 41 77 Q63 71 94 90','Một đường cong gãy, vải không song song đều.'],
  ['Nếp khăn 1','M2 79 Q15 75 29 87 Q52 98 64 90','Kéo nét lượn dài theo vải.'],
  ['Nếp khăn 2','M1 87 Q21 83 29 95','Nét gấp dừng gần mép dưới.'],
  ['Nếp khăn 3','M54 80 Q65 87 80 87 Q88 91 97 94','Vải lượn qua mặt bàn, giữ nét mảnh.'],
 ]],['shade',[
  ['Bóng thân bình','M78 33 Q87 51 79 69','Nghiêng chì đi từ vai đến đáy.'],
  ['Bóng trong miệng','M56 16 Q67 18 78 16','Nhấn một đường ngắn trong elip.'],
  ['Bóng quả lê','M30 81 Q41 86 48 76','Đậm ở phía khuất sáng.'],
  ['Bóng khăn','M31 89 Q49 96 60 91','Nét hơi rộng ở nếp sâu.'],
 ]],['wash',[
  ['Lót xanh men gốm','M53 17 Q56 26 48 39 Q40 58 51 72 Q66 79 81 73 Q93 60 84 39 Q77 29 79 17 Q66 22 53 17 Z','Phủ một vùng xanh xám trong thân bình, chừa dải sáng.','#659698'],
  ['Lót lê trái','M29 57 Q23 57 19 47 Q15 44 13 57 Q0 69 11 78 Q28 82 36 70 Q38 62 29 57 Z','Một vùng vàng đất cho quả sau.','#d9ba61'],
  ['Lót lê trước','M41 61 Q35 59 32 50 Q28 47 27 61 Q15 75 27 85 Q43 91 51 78 Q54 68 41 61 Z','Vàng cam nhạt cho quả trước.','#d8aa53'],
  ['Lót khăn','M0 69 Q20 65 41 77 Q63 71 94 90 L100 100 L0 100 Z','Dùng nâu kem mỏng; tránh phủ lên quả khi tô giấy.','#d6c9ae'],
 ]],['brush',[
  ['Sáng trên men','M56 38 Q53 49 57 57','Một nét màu kem trên phía sáng của bình.','#dce2ce'],
 ]],
]);
mini('ca','Cá koi dưới hồ sen','Từ trục cong của cá đến vây, đốm và mặt nước.',[
 ['guide',[
  ['Xương sống cá','M19 71 Q44 45 68 37 Q85 24 82 8','Dựng trục chữ S thật nhẹ, đầu dưới trái và đuôi trên phải.'],
  ['Mốc khối đầu','M9 72 Q12 52 29 58 Q37 67 20 83 Q5 82 9 72','Phác khối đầu bầu.'],
  ['Vòng lá sen','M0 23 Q10 7 30 9 Q45 15 38 37 Q21 46 0 31','Dựng vòng lá gần mép trái.'],
 ]],['line',[
  ['Lưng cá','M13 67 Q26 45 51 36 Q70 31 78 15','Một nét dài cong lên phải.'],
  ['Bụng cá','M13 67 Q8 79 24 81 Q54 65 74 39 Q81 27 78 15','Khép thân thuôn dần, giữ nét mềm.'],
  ['Mép đuôi ngoài','M78 15 Q78 5 94 1 Q98 19 88 32 Q80 40 74 39','Một nét cong dài nhô trên đuôi.'],
  ['Cạnh đuôi trong','M78 15 Q92 20 85 33','Một cung mềm trong vây đuôi.'],
  ['Vây lưng','M50 36 Q50 22 68 12 Q67 27 61 35','Tạo vây nhô bên trên thân cá.'],
  ['Vây gần đầu','M31 62 Q25 46 12 42 Q12 63 23 69','Vây mở ra trái, thu vào gốc.'],
  ['Vây bên phải','M46 67 Q65 73 63 58 Q59 51 53 55','Vẽ vây gần bên dưới thân.'],
  ['Vây sau','M64 49 Q82 51 80 39 Q74 37 70 42','Cung ngắn hơn ở gần đuôi.'],
  ['Khe mang','M26 57 Q31 65 24 74','Vẽ cung theo bầu đầu.'],
  ['Mắt','M19 65 Q14 64 14 69 Q16 73 20 69 Q22 67 19 65','Một vòng nhỏ ở đầu.'],
  ['Miệng','M10 73 Q7 76 12 77','Nét đầu mũi nhẹ.'],
  ['Râu cá','M11 76 Q5 80 5 84','Một nét râu cong mảnh.'],
  ['Mép đốm đầu','M13 65 Q22 54 29 60 Q28 66 19 67','Viền đốm nhẹ, không kẻ đậm.'],
  ['Mép đốm thân','M39 42 Q35 48 43 52 Q47 61 58 50 Q65 37 54 36','Một nét lượn tạo đốm.'],
  ['Lá trái','M0 23 Q10 7 30 9 Q45 15 38 37 Q21 46 0 31','Đi một vòng lá lớn, cạnh tự nhiên.'],
  ['Gân lá trái','M23 24 L38 37','Một nét mảnh từ tâm ra mép.'],
  ['Lá phải','M100 62 Q75 57 72 83 Q78 103 100 97','Lá bị cắt ở góc phải dưới.'],
  ['Gân lá phải','M87 81 L73 85','Từ tâm ra phía trái nét nhẹ.'],
 ]],['grain',[
  ['Vảy 1','M40 48 Q43 43 47 48','Một cung vảy nhỏ; cong theo thân.'],
  ['Vảy 2','M46 50 Q49 45 53 49','Lặp sang phải một khoảng nhỏ.'],
  ['Sợi vây','M81 19 Q89 13 94 5','Một nét dài mảnh theo vây đuôi.'],
 ]],['wash',[
  ['Lót nước','M0 0 H100 V100 H0 Z','Phủ xanh lam loãng ở nền nước; chừa phần cá và lá trên giấy.','#4b9c9e'],
  ['Thân cá trắng','M13 67 Q26 45 51 36 Q70 31 78 15 Q81 27 74 39 Q54 65 24 81 Q8 79 13 67 Z','Phủ kem nhạt giữ vùng thân sáng.','#fcf4db'],
  ['Đốm đầu','M13 65 Q22 54 29 60 Q28 66 19 67 Z','Tô cam nhạt trong đốm đầu.','#df8842'],
  ['Đốm thân','M39 42 Q35 48 43 52 Q47 61 58 50 Q65 37 54 36 Z','Tô cam đậm hơn trên lưng.','#db7136'],
  ['Lót lá trái','M0 23 Q10 7 30 9 Q45 15 38 37 Q21 46 0 31 Z','Xanh vàng cho lá sen.','#8bac5d'],
  ['Lót lá phải','M100 62 Q75 57 72 83 Q78 103 100 97 Z','Màu xanh hơi đậm hơn.','#8b9c55'],
 ]],['brush',[
  ['Gợn nước','M35 88 Q52 82 67 87','Lướt một đường màu kem trong nước.','#e1dfb8'],
 ]],
]);
mini('meo','Mèo vàng trong nắng','Luyện khối mèo nằm cuộn, mắt nhắm, tai, đuôi và ghế.',[
 ['guide',[
  ['Khối lưng','M15 61 Q12 38 59 38 Q78 43 68 66 Q45 78 15 61','Phác khối oval thân nhẹ.'],
  ['Khối đầu','M55 48 Q75 36 91 53 Q94 70 70 74 Q52 70 55 48','Dựng đầu ở bên phải của thân.'],
  ['Đường mặt ghế','M6 76 L95 76','Nét ngang nhẹ dưới mèo.'],
 ]],['line',[
  ['Tóc lưng cong','M18 60 Q10 35 48 39 Q66 39 69 48','Một cung lớn tạo dáng nằm cuộn.'],
  ['Cạnh bụng','M17 60 Q20 77 54 75 Q65 74 69 65','Kéo cong mềm dưới thân.'],
  ['Tai trái','M56 52 L57 38 Q65 40 68 48','Nhấn nhẹ góc tai.'],
  ['Tai phải','M76 48 Q83 42 89 41 L88 57','Tam giác thứ hai thấp và ngắn hơn.'],
  ['Đỉnh đầu','M68 48 Q72 46 76 48','Nét cong nhỏ giữa hai tai.'],
  ['Má phải','M88 57 Q97 65 86 72 Q81 76 71 73','Cung má phồng rồi thu xuống cằm.'],
  ['Má trái','M56 52 Q52 65 64 72 Q68 73 71 73','Nét mềm nối tới cằm.'],
  ['Mắt trái khép','M61 60 Q66 64 71 61','Nét cong rất ngắn, nhẹ như mắt ngủ.'],
  ['Mắt phải khép','M77 61 Q82 63 86 59','Nét ngắn trên má phía phải.'],
  ['Mũi','M72 65 Q76 63 78 65 L75 68 Z','Khép tam giác nhỏ.'],
  ['Mép miệng','M75 68 Q72 70 69 69','Một nét cong xuống trái.'],
  ['Chân trước','M62 71 Q53 66 48 72 Q48 76 60 76','Chân nằm dưới má, giữ dáng bầu.'],
  ['Đuôi ôm thân','M21 61 Q31 73 45 67 Q50 63 43 62','Nét cong như ôm bụng.'],
  ['Mép đuôi dưới','M21 61 Q20 76 41 75 Q49 73 49 67','Khép dải đuôi thuôn gần đầu.'],
  ['Lưng ghế','M3 56 Q5 14 44 15 Q76 12 94 27 L95 57','Một nét dài cho lưng ghế.'],
  ['Mép đệm','M4 77 Q50 85 99 77','Kéo ngang hơi cong, dưới mèo.'],
  ['Nếp khăn xuống','M28 76 Q25 88 28 100','Một đường mềm, thả xuống dưới.'],
 ]],['grain',[
  ['Sọc đầu 1','M71 50 L72 57','Nét ngắn thuôn về mắt.'],
  ['Sọc đầu 2','M77 50 L76 56','Một nét cong nhẹ kế bên.'],
  ['Sọc lưng','M33 42 Q24 50 29 54','Vẽ theo khối lông.'],
  ['Sọc đuôi','M27 67 L31 73','Nhấn nhẹ vạch đuôi.'],
 ]],['wash',[
  ['Lót đệm ghế','M4 77 Q50 85 99 77 L99 100 H0 Z','Phủ màu kem lên đệm ghế.','#cbbda4'],
  ['Lót lưng ghế','M3 56 Q5 14 44 15 Q76 12 94 27 L95 77 L4 77 Z','Một vùng vải nhạt phía sau; chừa mèo khi tô trên giấy.','#d6c7b2'],
  ['Lót thân mèo','M18 60 Q10 35 48 39 Q66 39 69 48 L69 65 Q65 74 54 75 Q20 77 17 60 Z','Lót vàng kem ở thân cuộn.','#dca564'],
  ['Lót đầu mèo','M56 52 L57 38 Q65 40 68 48 Q72 46 76 48 Q83 42 89 41 L88 57 Q97 65 86 72 Q81 76 71 73 Q52 65 56 52 Z','Phủ vàng nhạt, để khoảng trắng trên mép tai.','#e4b47b'],
 ]],['brush',[
  ['Ánh lưng','M26 46 Q42 39 55 44','Một nét sáng vàng kem trên lưng.','#fae0b0'],
 ]],
]);
mini('nha','Phố cổ Kyoto','Dựng phối cảnh một điểm tụ: vỉa hè, mái, các cửa.',[
 ['guide',[
  ['Điểm tụ','M51 58 l.08 0','Chấm điểm tụ gần giữa trang.'],
  ['Tầm mắt','M0 58 H100','Vạch đường ngang qua điểm tụ.'],
  ['Mép đường trái','M3 100 L51 58','Vạch chéo từ góc dưới trái về tụ.'],
  ['Mép đường phải','M97 100 L51 58','Tương tự bên phải.'],
 ]],['line',[
  ['Góc nhà trái','M6 31 L6 96','Kẻ đứng từ mái xuống chân nhà.'],
  ['Mép mái trái','M0 27 L51 53','Vẽ từ mép gần trái về gần điểm tụ.'],
  ['Mép dưới mái trái','M0 33 L51 55','Song song theo phối cảnh.'],
  ['Cột thứ hai trái','M23 40 L23 81','Nét đứng ngắn hơn cột trước.'],
  ['Cột thứ ba trái','M35 46 L35 72','Ngắn dần khi tiến về điểm tụ.'],
  ['Cột thứ tư trái','M43 51 L43 64','Cột nhỏ ở xa.'],
  ['Chân nhà trái','M6 96 L51 58','Vẽ thẳng xiên lên phải.'],
  ['Góc nhà phải','M95 30 L95 96','Nét đứng gần mép phải.'],
  ['Mép mái phải','M100 27 L51 53','Kẻ chéo về điểm tụ.'],
  ['Mép dưới mái phải','M100 33 L51 55','Giữ cách mép trên một khoảng nhỏ.'],
  ['Cột thứ hai phải','M77 40 L77 81','Cột đứng ngắn hơn ở xa.'],
  ['Cột thứ ba phải','M65 46 L65 71','Tiếp tục thu chiều cao.'],
  ['Chân nhà phải','M95 96 L51 58','Nối theo mép đường đã dựng.'],
  ['Cửa trái gần','M10 88 L10 51 L20 55 L20 80','Đi một nét gấp theo khung cửa.'],
  ['Cửa phải gần','M81 82 L81 50 L91 44 L91 90','Khung cửa theo hướng phối cảnh.'],
  ['Đèn giấy trái','M16 40 Q11 40 11 46 Q13 49 17 47 Q19 44 16 40','Đèn nhỏ ở gần mép mái.'],
  ['Đèn giấy phải','M85 40 Q80 41 81 46 Q85 49 88 45 Q89 42 85 40','Đèn bên phải có nét cong.'],
  ['Mái chùa xa','M44 43 L51 38 L58 43 L51 42 Z','Viền mái thấp ở cuối phố.'],
  ['Tháp chùa xa','M49 42 V55 H54 V42','Nét gấp nhỏ, lực nhẹ.'],
 ]],['grain',[
  ['Mạch đường gần','M27 86 Q50 90 73 86','Một nét ngang theo mặt đường.'],
  ['Mạch đường xa','M42 69 L60 69','Nét ngang nhỏ hơn.'],
  ['Vân gỗ trái','M15 60 L15 83','Nét dọc, cùng hướng cột.'],
 ]],['wash',[
  ['Lót trời','M0 0 H100 L100 27 L51 53 L0 27 Z','Tô trời xanh xám rất loãng.','#b5c4c4'],
  ['Lót mặt đường','M6 96 L51 58 L95 96 L99 100 H1 Z','Phủ màu be xám ở mặt đường.','#c4b59b'],
  ['Lót dãy nhà trái','M0 33 L51 55 L51 58 L6 96 H0 Z','Một vùng nâu gỗ nhạt, chừa cửa.','#a48668'],
  ['Lót dãy nhà phải','M100 33 L51 55 L51 58 L95 96 H100 Z','Nâu ấm hơn bên phải.','#92765d'],
 ]],['brush',[
  ['Mép nắng trên đường','M33 91 Q53 85 67 91','Một nét sáng kem trên mặt đường.','#eee0b9'],
 ]],
]);
mini('bien','Sóng biển và hải đăng','Dựng mũi đá, đường chân trời, các lớp sóng và tháp xa.',[
 ['guide',[
  ['Đường chân trời','M0 39 L100 39','Nét ngang nhẹ ở khoảng 2/5 trang.'],
  ['Mốc vách đá','M0 35 Q35 42 42 74','Định dáng khối đá lớn bên trái.'],
  ['Trục hải đăng','M79 25 L79 41','Chấm vị trí tháp ở xa phải.'],
 ]],['line',[
  ['Đường đất trên vách','M0 34 Q14 37 28 44 L39 48','Vẽ đường gồ ghề dẫn ra biển.'],
  ['Mé trái vách đá','M39 48 L31 62 L39 71 L29 82','Đường gấp lớn, lực vừa.'],
  ['Sườn vách đá','M15 43 L19 58 L32 63','Gợi khe vách đá nghiêng.'],
  ['Vết vách dưới','M0 75 L14 65 L26 74 L29 82','Nét gãy tạo đá tiền cảnh.'],
  ['Bờ đá xa','M40 47 Q52 43 62 42 L79 41','Nét nhỏ lùi xa.'],
  ['Thân hải đăng trái','M77 41 L78 29','Nét đứng hơi thu lên trên.'],
  ['Thân hải đăng phải','M80 41 L80 29','Nét song song cách rất ít.'],
  ['Mũi tháp','M77 29 L79 26 L81 29 Z','Tam giác nhỏ trên đỉnh.'],
  ['Vách biển xa','M61 45 Q81 43 100 46','Nét ngang mảnh ở xa.'],
  ['Sống sóng trước','M40 82 Q56 67 70 66 Q78 64 83 72','Kéo một cung dài có chóp ở phải.'],
  ['Mép bọt sóng','M37 87 Q50 84 53 77 Q61 81 72 72 Q80 71 85 79','Nét lượn không đều, giữ mềm.'],
  ['Sóng phía phải','M73 91 Q88 79 100 81','Một cung dài vào mép phải.'],
  ['Sóng tầm trung','M49 64 Q65 56 84 60','Nét nhỏ hơn sóng gần.'],
  ['Bọt tầm trung','M51 68 Q67 62 89 63','Nét đứt cong lướt qua sóng.'],
  ['Đỉnh mây','M2 18 Q12 6 22 15 Q30 9 44 18','Đường cong mềm do mây tạo.'],
  ['Mây phải','M57 15 Q64 7 71 14 Q83 4 97 14','Nhịp mây thứ hai không quá đều.'],
 ]],['shade',[
  ['Bóng đá lớn','M23 57 L18 69 L29 76','Một nét tối theo khe vách.'],
  ['Bóng chân sóng','M45 87 Q64 80 84 79','Nét rộng ở phần nước khuất.'],
 ]],['wash',[
  ['Lót trời','M0 0 H100 V39 H0 Z','Loãng xanh xám; dành vùng mây trắng.','#9eb9d8'],
  ['Lót biển','M0 39 H100 V100 H28 L39 71 L31 62 L39 48 L0 34 Z','Chỉ một vùng xanh lam dịu cho biển.','#71aab4'],
  ['Lót vách đá','M0 34 Q14 37 28 44 L39 48 L31 62 L39 71 L29 82 L0 75 Z','Phủ màu nâu xám đá; chừa bề mặt hướng sáng.','#87816c'],
  ['Lót cỏ trên vách','M0 34 Q14 37 28 44 L39 48 L31 53 L0 45 Z','Dùng vàng xanh mỏng ở đỉnh.','#aeb966'],
 ]],['brush',[
  ['Bọt sóng chính','M40 82 Q56 67 70 66 Q78 64 83 72','Quệt trắng kem đúng một đường sóng.','#f5f1df'],
  ['Bọt sóng gần','M33 92 Q50 87 60 89','Một nét trắng ngắn ở chân đá.','#f4eee0'],
  ['Ánh hải đăng','M79 40 L79 30','Nét kem nhỏ ở xa.','#f9e4a3'],
 ]],
]);
mini('rung','Lối mòn trong rừng','Học các tầng xa gần, thân cây, khe sáng và nền rừng.',[
 ['guide',[
  ['Mốc sáng','M60 40 l.08 0','Đặt đốm sáng ở phía trên giữa phải.'],
  ['Mép đường trái','M20 100 Q33 70 60 55','Một đường cong tụ về khe sáng.'],
  ['Mép đường phải','M92 100 Q80 71 60 55','Đường đối diện cong về cùng mốc.'],
 ]],['line',[
  ['Thân tiền cảnh trái','M8 100 Q16 56 12 0','Từ dưới lên mép trái thật dài.'],
  ['Mép thân trái','M22 100 Q24 53 18 0','Nét thuôn tạo độ dày thân.'],
  ['Cành trái','M15 37 Q30 23 42 9','Kéo một cung xiên lên giữa.'],
  ['Mép cành','M19 41 Q33 25 43 11','Một nét song song ngắn hơn.'],
  ['Thân giữa trái','M32 70 Q35 25 30 0','Nét mảnh hơn thân tiền cảnh.'],
  ['Mép thân giữa','M37 69 Q41 30 35 0','Cạnh đối diện, gần nhau ở trên.'],
  ['Thân xa nhất','M49 59 L48 7','Nét thẳng nhẹ ở vùng xa.'],
  ['Thân phải gần','M91 100 Q83 59 89 0','Nét cong dài bên phải.'],
  ['Mép thân phải','M98 100 Q91 56 96 0','Tạo thân dày gần mép.'],
  ['Cành phải','M91 30 Q74 18 68 6','Nét xiên ngược vào tâm.'],
  ['Mép cành phải','M88 34 Q76 20 66 10','Một cong nhẹ phía dưới.'],
  ['Thân giữa phải','M73 72 Q70 44 77 0','Nét mảnh, đặt xa hơn thân gần.'],
  ['Mép thân giữa phải','M77 72 Q75 42 81 0','Nét đối diện thu nhỏ về trên.'],
  ['Rễ gần trái','M15 85 Q14 91 3 98','Kéo cong theo mặt đất.'],
  ['Rễ gần phải','M93 85 Q77 91 74 99','Cung thấp ra khỏi gốc.'],
  ['Đá bên lối','M26 72 Q32 62 42 67 Q50 74 40 79 Q28 80 26 72','Một đường khép gồ ghề.'],
  ['Đá đối diện','M67 76 Q73 65 82 73 Q87 85 72 87 Q64 83 67 76','Khối đá trước to hơn.'],
  ['Bụi trái','M0 67 Q7 58 12 67 Q16 59 26 65','Gợi mép lá bằng nhịp cong ngắn.'],
  ['Bụi phải','M78 57 Q84 47 88 56 Q94 46 100 52','Mép tán gần, không làm đều.'],
 ]],['shade',[
  ['Bóng thân trái','M15 14 Q18 62 14 91','Nghiêng chì tả một bên tối.'],
  ['Bóng thân phải','M94 18 Q88 57 96 89','Nét rộng hơn ở phía gần.'],
  ['Bóng qua lối','M32 88 Q49 76 77 85','Một nét ngang xiên qua đường.'],
 ]],['wash',[
  ['Lót nền sương','M0 0 H100 V73 Q60 58 0 73 Z','Phủ xanh xám cực loãng ở lớp xa.','#aec2a2'],
  ['Lót thân trái','M8 100 Q16 56 12 0 L18 0 Q24 53 22 100 Z','Nâu đất thân gần.','#826f4b'],
  ['Lót thân phải','M91 100 Q83 59 89 0 L96 0 Q91 56 98 100 Z','Nâu ấm ở thân sát mép.','#736447'],
  ['Lót đường mòn','M20 100 Q33 70 60 55 Q80 71 92 100 Z','Phủ be nhạt chạy từ gần vào xa.','#d0bf82'],
  ['Lót rêu trái','M0 66 Q17 61 32 72 L20 100 H0 Z','Xanh rêu ở nền gần, không lấp đường.','#749157'],
  ['Lót rêu phải','M74 66 Q92 57 100 53 V100 H92 Z','Mảng xanh tương tự bên phải.','#77984c'],
 ]],['brush',[
  ['Tia nắng cuối đường','M63 24 L51 57','Quệt mỏng vàng kem xuống đường.','#eae6b4'],
  ['Ánh trên lối','M46 86 Q57 82 69 87','Nét vàng dịu ở nền gần.','#f2de96'],
 ]],
]);
