/* Hand-placed teaching paths in the native pixel coordinates of the APPROVED
   ImageGen panel for each stage. One continuous pen stroke for type=line.
   Type=paint shows an example brush direction; type=erase/check is an action.
   These are overlays only, not the underlying lesson illustration. */
const AM=(title,d,tip,kind='line')=>({title,d,tip,kind});
const P=(title,d,tip)=>AM(title,d,tip,'paint');
const X=(title,d,tip)=>AM(title,d,tip,'check');
const R=(title,d,tip)=>AM(title,d,tip,'erase');
const ArtistMicros={
'full-anime-conan':[
 [
 AM('Trục giữa người','M130 23 L130 446','Kẻ thật nhẹ từ đỉnh đầu xuống mặt đất, chừa chỗ cho tóc ở trên.'),
 AM('Vòng dựng đầu','M130 34 C163 34 187 61 187 91 C187 121 157 147 129 147 C96 147 72 122 72 91 C72 60 98 34 130 34 Z','Vẽ một vòng tròn lớn, hơi bầu. Xoay cổ tay từ chấm 1 quanh vòng rồi về chấm 2.'),
 AM('Trục mắt ngang','M75 105 Q131 106 184 105','Kẻ ngang, nhẹ tay; hai mắt sau này nằm trên đường này.'),
 AM('Mặt dưới của đầu','M85 125 Q130 157 174 125','Nét cong thấp để định vị cằm; chưa nhấn đường mặt.'),
 AM('Khối ngực','M130 155 C157 154 169 173 164 194 Q158 221 130 233 Q103 222 95 194 C91 169 106 156 130 155 Z','Oval đứng dưới đầu; đừng làm vai ngang quá rộng.'),
 AM('Khối hông','M130 225 C150 224 165 240 164 255 Q162 281 130 283 Q98 281 93 255 C91 238 109 225 130 225 Z','Dựng oval hông nhỏ hơn đầu, chạm khối áo.'),
 AM('Xương cánh tay trái','M92 173 L77 226 L69 283','Kéo từ vai, gập nhẹ ở khuỷu rồi xuống cổ tay.'),
 AM('Xương cánh tay phải','M166 173 L180 226 L190 283','Lặp lại bên kia, để bàn tay ngang hông.'),
 AM('Trục chân trái','M110 281 L99 334 L89 407','Chân thẳng hơi dạng; đánh dấu gối ở chỗ cong.'),
 AM('Trục chân phải','M151 281 L157 334 L169 408','Giữ hai đầu gối cùng cao và hai chân hơi mở.'),
 AM('Khối giày trái','M89 408 L104 409 L110 447 L52 447 L54 434 Z','Dựng khối hộp chéo sang trái, đáy ngang.'),
 AM('Khối giày phải','M169 408 L177 409 L207 434 L208 447 L150 447 L156 410 Z','Dựng khối tương tự bên phải, đáy cùng cao.')
 ],[
 AM('Má và cằm','M84 98 Q82 124 109 140 Q137 157 160 140 Q183 126 193 101','Vẽ một đường cong từ má trái xuống cằm, lên má phải; cằm chỉ hơi nhọn.'),
 AM('Đỉnh tóc','M89 40 C121 9 179 10 198 55 Q205 72 195 101','Tóc ôm vòng đầu nhưng cao hơn trán; cong rộng, không vẽ gai nhỏ.'),
 AM('Lọn tóc vểnh trái','M106 38 Q70 19 42 46 Q68 32 90 43','Kéo lọn tóc thành cung rộng, bẻ lại nhọn ở đầu.'),
 AM('Lọn tóc dài bên trái','M94 44 Q55 50 43 84 Q76 61 85 59','Lọn thứ hai thấp hơn, đầu nhọn hướng xuống trái.'),
 AM('Lọn tóc sát tai','M85 59 Q51 80 65 112 Q65 87 87 73','Tạo một nhánh tóc dài cong ôm má, giữ đầu nét nhọn.'),
 AM('Chỏm tóc phía trên phải','M182 28 L187 7 L202 20 L191 39 L214 25 L199 46','Vẽ hai chỏm gấp góc, nối vào đỉnh tóc.'),
 AM('Mái chéo qua trán','M121 52 Q111 79 135 104 L138 61 Q142 91 151 113','Kéo mái xuống trán bằng đường cong, chừa chỗ đặt mắt.'),
 AM('Lọn mái phải','M147 64 Q171 82 181 91 L174 77 Q193 94 195 95','Vẽ vài lọn dài chéo sang phải, chưa tô đen.'),
 AM('Vai và cổ','M87 172 Q100 158 124 151 Q138 150 151 151 Q175 156 193 170','Đường vai xuôi từ dưới cằm, vẫn giữ nét dựng nhạt.')
 ],[
 AM('Mí mắt trái','M98 103 Q111 89 128 101','Đi nét trên cong hơi xếch, từ đuôi mắt về phía mũi.'),
 AM('Mí mắt phải','M153 101 Q171 88 184 101','Vẽ mí trên theo hướng đối xứng; không vẽ mắt tròn như bi.'),
 AM('Mí dưới trái','M100 107 Q113 121 127 111','Nét mảnh, cong nhẹ nối hai khóe mắt.'),
 AM('Mí dưới phải','M154 110 Q170 121 183 107','Kéo ngắn theo khuôn mắt, nhẹ tay hơn mí trên.'),
 AM('Mống mắt trái','M117 96 C126 96 126 111 118 114 Q108 112 110 103 Q111 97 117 96 Z','Vẽ oval nhỏ trong lòng mắt, chừa điểm sáng.'),
 AM('Mống mắt phải','M166 96 C175 96 177 111 167 114 Q158 112 159 103 Q160 97 166 96 Z','Giữ mống mắt cùng cao với bên trái.'),
 AM('Gọng kính trái','M94 100 Q109 88 128 97 Q141 107 130 121 Q113 132 99 118 Q94 111 94 100 Z','Tạo một vòng kính cong rộng bao ngoài mắt, không đè mí.'),
 AM('Gọng kính phải','M149 99 Q167 90 184 98 Q193 111 179 122 Q160 132 151 115 Q148 107 149 99 Z','Vẽ gọng bên phải cùng kích cỡ, bầu phía dưới.'),
 AM('Cầu nối kính','M132 106 Q140 101 149 106','Một nét cong ngắn nối hai gọng qua mũi.'),
 AM('Mũi','M138 120 L143 124 L139 126','Chạm bút nhẹ, chỉ dùng nét gấp nhỏ.'),
 AM('Miệng','M131 134 Q142 134 152 133','Đường ngang rất nhẹ, hai đầu không kéo quá dài.'),
 AM('Viền tai phải','M187 98 Q202 92 202 104 Q197 119 185 126','Một nét cong từ tóc đến má, nối gọn tai.')
 ],[
 AM('Cổ bên trái','M126 146 L123 156','Nét ngắn xuống từ cằm để đặt cổ áo.'),
 AM('Cổ bên phải','M150 146 L153 156','Giữ cổ thanh, không vẽ quá rộng.'),
 AM('Vai áo trái','M123 154 L92 165 L83 191','Kéo xiên đến vai, gập nhẹ xuống bắp tay.'),
 AM('Tay áo trái ngoài','M83 191 L90 209 L83 220 L70 273','Vẽ nét gấp ở khuỷu rồi kéo dài đến cổ tay.'),
 AM('Tay áo trái trong','M102 180 Q100 228 92 273','Nét trong gần thân, hơi cong khi xuống cổ tay.'),
 AM('Vai áo phải','M153 154 L185 163 L200 193','Đường vai xiên tương tự bên trái.'),
 AM('Tay áo phải ngoài','M200 193 L193 207 L201 221 L209 271','Chừa góc khuỷu và cổ tay; không kéo thẳng như ống.'),
 AM('Tay áo phải trong','M184 180 Q182 222 192 273','Nét trong mềm hơn nét ngoài.'),
 AM('Thân áo bên trái','M101 222 Q114 240 94 277','Chạm eo, mở áo ra ở hông.'),
 AM('Thân áo bên phải','M179 222 Q168 238 184 277','Lặp phom bên kia nhưng giữ lệch tự nhiên.')
 ],[
 AM('Cánh nơ trái','M132 153 Q120 144 118 153 L116 164 Q121 171 133 161 Z','Nơ đỏ dạng cánh bướm nhỏ, một nét vòng kín.'),
 AM('Cánh nơ phải','M141 153 Q152 145 159 152 L160 165 Q150 170 141 161 Z','Giữ hai cánh nơ cân đối.'),
 AM('Nút thắt nơ','M133 152 Q137 149 141 153 L141 162 Q137 165 133 162 Z','Vẽ khối nút nhỏ ở giữa, không phải vòng tròn lớn.'),
 AM('Ve áo bên trái','M119 145 L109 164 L120 171 L111 178 L132 213','Kẻ nét xiên gấp theo ve, nhấc ở gần ngực.'),
 AM('Ve áo bên phải','M158 145 L169 168 L157 177 L167 184 L136 219','Đường ve phải dài, chéo xuống gần cúc áo.'),
 AM('Sơ mi giữa','M132 165 Q131 188 134 207','Kéo đường mảnh dọc giữa tam giác sơ mi.'),
 AM('Cúc tròn','M133 219 C141 218 143 229 134 230 C126 231 125 222 133 219 Z','Vẽ vòng nhỏ trên đường vạt áo.'),
 AM('Vạt áo trái','M130 231 L122 275 Q116 288 91 278','Đi xiên xuống rồi bo gấu; giữ nếp eo.'),
 AM('Vạt áo phải','M135 231 L147 282 Q168 285 185 278','Vạt phải mở xuống phần quần, không khép kín ở giữa.'),
 AM('Nếp áo trái','M103 226 Q112 239 125 226','Nét cong ngắn ở eo, lực nhẹ, không tô bóng.')
 ],[
 AM('Viền bàn tay trái','M76 269 L72 288 Q72 299 86 302 Q93 302 92 292 L90 272','Vẽ bàn tay nhỏ từ cổ tay áo xuống, ngón gập.'),
 AM('Ngón cái trái','M81 286 Q78 291 83 296 Q86 298 87 292','Một nét cong gọn để tách ngón cái.'),
 AM('Viền bàn tay phải','M190 272 L186 289 Q183 300 196 305 Q210 294 209 286 L205 270','Vẽ tay kia, cao gần bằng tay trái.'),
 AM('Ngón cái phải','M194 287 Q190 294 194 299 L198 295','Tách ngón cái bằng nét ngắn; không đếm từng ngón.'),
 AM('Gấu quần trái','M95 283 L92 310 Q115 319 139 315 L139 280','Ống buông thẳng xuống đùi rồi cong ngang.'),
 AM('Gấu quần phải','M141 282 L142 315 Q169 318 190 312 L185 282','Hai gấu quần ngang nhau nhưng chừa khe giữa.'),
 AM('Nếp giữa ống trái','M114 282 L112 313','Kéo một nét thẳng nhẹ theo ống quần.'),
 AM('Nếp giữa ống phải','M162 283 L167 315','Một nếp dài hơi xiên, không tô dày.')
 ],[
 AM('Cẳng chân trái phía ngoài','M102 316 Q97 353 98 388','Kéo dài từ gấu quần đến mắt cá, cong nhẹ.'),
 AM('Cẳng chân trái phía trong','M128 316 Q122 350 119 388','Vẽ nét còn lại, thu nhỏ dần ở cổ chân.'),
 AM('Cẳng chân phải phía trong','M153 316 Q160 356 165 388','Đường chân trong hơi xiên ra phải.'),
 AM('Cẳng chân phải phía ngoài','M178 316 Q179 350 188 388','Thu chân về cổ tất, không làm hai chân thẳng đơ.'),
 AM('Vòng tất trái','M97 388 Q109 392 119 387 Q125 392 119 397 L116 401 Q126 407 116 413 Q101 417 89 408 Q85 402 94 399 Q84 391 97 388 Z','Nét gợn quanh cổ chân; nhấc bút khi vòng khép.'),
 AM('Vòng tất phải','M166 388 Q180 392 188 387 Q198 392 191 397 L187 401 Q199 408 189 413 Q176 418 163 409 Q159 402 167 399 Q156 391 166 388 Z','Dựng tương tự bên phải, tất nhăn nhẹ.'),
 AM('Mũi giày trái','M92 412 Q83 418 72 426 Q59 431 58 442 Q82 452 120 441 L119 413','Vẽ form giày cong hướng ra trái.'),
 AM('Mũi giày phải','M165 413 L162 437 Q179 452 220 445 Q219 432 207 426 L191 413','Vẽ form giày hướng ra phải.'),
 AM('Đế giày trái','M58 443 L58 449 Q86 457 120 445','Nét dài dưới sát đáy, tạo độ dày đế.'),
 AM('Đế giày phải','M162 440 L162 447 Q192 457 220 450 L220 445','Đế giày kia cùng cao mặt đất.'),
 AM('Dây giày trái','M82 425 Q97 419 106 430','Vẽ một sợi dây cong chéo qua mu giày.'),
 AM('Dây giày phải','M184 428 Q196 421 207 429','Kéo sợi dây tương tự, chừa mũi giày trắng.')
 ],[
 AM('Đi mực viền tóc','M85 39 C125 4 182 9 199 52 Q209 73 198 99','Bút mực lực vừa, đi nét cong dài quanh đầu; nhìn cả hình để giữ tỷ lệ.'),
 AM('Đi mực đường cằm','M84 100 Q84 124 112 139 Q140 155 165 136 Q190 120 194 100','Mực mảnh hơn nét tóc, bo má và cằm.'),
 AM('Đi mực mí mắt', 'M99 99 Q111 87 127 99','Dùng mực mảnh, giữ nét mặt tinh nghịch.'),
 AM('Đi mực ve áo','M158 146 L167 168 L156 176 L166 183 L136 217','Viền ve áo thành các nét gấp gọn.'),
 AM('Đi mực tay áo','M83 193 L87 208 L80 221 L72 268','Nét ngoài đậm hơn nếp vải.'),
 AM('Đi mực gấu quần','M94 283 L93 309 Q115 317 138 313','Chốt chiều dài quần đùi.'),
 AM('Đi mực giày','M59 441 Q83 452 121 441','Đi một nét cong đậm ở đế, giữ dây giày mảnh.'),
 R('Xóa trục dựng','M138 53 L138 143','Sau khi mực khô, tẩy các trục chì còn thừa ở đầu và cơ thể. Đường đứt là hướng tẩy, không phải nét mực.')
 ],[
 P('Tô mảng tóc','M90 64 C122 30 164 28 193 64','Dùng nâu đen, tô theo các lọn, chừa vùng sáng. Đường tô chỉ hướng cọ.'),
 P('Tô da mặt','M101 119 Q138 135 176 119','Màu đào nhạt, chừa lòng mắt trắng và không tràn ra tóc.'),
 P('Tô tay trái','M82 278 L82 294','Tô nhẹ theo chiều dài bàn tay trái.'),
 P('Tô tay phải','M198 279 L198 296','Giữ tông màu như mặt.'),
 P('Tô chân trái','M112 321 Q107 357 108 384','Tô đều theo chiều dọc, dừng ở tất trắng.'),
 P('Tô chân phải','M165 322 Q174 359 176 384','Tô mảng còn lại, không cần tạo bóng nhỏ.')
 ],[
 P('Tô nơ đỏ','M122 156 Q137 159 155 157','Tô nơ đỏ, chừa viền mực và điểm sáng.'),
 P('Tô thân áo trái','M112 190 Q108 233 114 270','Xanh navy; chừa sơ mi trắng ở giữa.'),
 P('Tô thân áo phải','M170 186 Q171 224 164 271','Giữ màu xanh đều, không tô cúc vàng.'),
 P('Tô tay áo trái','M91 195 Q83 234 78 262','Kéo màu theo chiều dài tay áo.'),
 P('Tô tay áo phải','M192 195 Q200 234 204 262','Tô mảng tay áo kia, chừa cổ tay trắng.'),
 P('Tô quần nâu','M101 300 Q139 306 178 300','Nâu xám, chừa khe giữa quần.'),
 P('Tô thân giày trái','M91 423 Q112 426 113 439','Đỏ gạch; chừa dây, mũi và đế trắng.'),
 P('Tô thân giày phải','M166 436 Q167 424 186 424','Tô tương tự; đừng tô kín cả giày.'),
 P('Tô cúc vàng','M136 220 L136 228','Chấm vàng ấm nhỏ ngay cúc tròn.')
 ],[
 P('Tô mống mắt trái','M117 96 Q121 102 115 109','Xanh dương nhạt ở mống, điểm sáng để giấy trắng.'),
 P('Tô mống mắt phải','M169 96 Q175 103 167 110','Dùng cùng màu, đồng tử đậm hơn.'),
 P('Tóc phản sáng','M89 44 Q135 11 185 38','Kéo nâu nhạt thành dải cong mảnh, không vẽ từng sợi tóc.'),
 P('Bóng ve áo','M169 174 L143 211','Xanh đậm hơn một tông ở phần khuất của ve.'),
 P('Bóng dưới cằm','M129 142 Q139 149 150 144','Đào sẫm nhẹ ngay dưới cằm, không phủ cả mặt.'),
 P('Bóng quần','M145 287 L148 309','Thêm một mảng nâu tối nhỏ theo nếp quần.')
 ],[
 X('So lại khuôn mặt','M102 91 Q140 78 183 94 Q181 133 140 141 Q105 134 102 91 Z','Nhìn hai mắt, kính và miệng; sửa dáng lớn nếu lệch. Đây là vùng kiểm tra, không vẽ vòng này.'),
 AM('Nhấn dây giày','M83 426 Q95 421 109 430','Chỉ nhấn một nét dây giày vừa đủ; giữ nền sáng.'),
 P('Bóng đổ dưới giày','M45 447 Q129 459 226 448','Tô xám loãng ngang mặt đất. Không cần vân nhỏ.'),
 X('Kiểm toàn thân','M132 21 L132 447','Đối chiếu trục người, hai chân chạm đất, tóc và nơ rõ. Không kẻ thêm đường kiểm tra này.')
 ]
],
'full-anime-kid':[
 [
 AM('Trục người từ mũ đến chân','M139 3 L139 460','Kẻ nhẹ một trục dọc, để mũ cao phía trên.'),
 AM('Khung đầu','M139 47 Q119 47 115 65 Q114 88 138 99 Q161 89 164 65 Q159 47 139 47 Z','Oval đứng, thu dần ở cằm; tỉ lệ đầu nhỏ hơn Conan.'),
 AM('Thân mũ chóp','M116 52 L107 13 Q137 5 166 10 L162 52','Kẻ hai cạnh mũ cao hơi cong, nối đỉnh bằng cung nhẹ.'),
 AM('Mặt phẳng vành mũ','M99 61 Q138 52 179 52','Vành xiên rất nhẹ, không nằm ngang tuyệt đối.'),
 AM('Đường vai','M87 124 Q137 103 193 124','Định hai vai, chú ý vai trái và phải ngang nhau.'),
 AM('Khung thân','M102 124 L116 179 L108 215 L169 215 L157 179 L178 124','Vẽ hình thân thu ở eo; đây là nét dựng nhạt.'),
 AM('Trục tay trái','M101 125 L89 186 L85 253','Từ vai xuống khuỷu, tiếp đến cổ tay.'),
 AM('Trục tay phải','M179 125 L187 185 L184 253','Tay bên kia; giữ khuỷu cùng cao.'),
 AM('Trục chân trái','M122 238 L108 323 L99 425','Chân hơi xiên ra trái, đầu gối nằm ở giữa.'),
 AM('Trục chân phải','M152 238 L164 322 L176 425','Phân trọng lượng đều hai chân.'),
 AM('Viền áo choàng trái','M98 116 Q44 244 26 387 L58 412','Chỉ phác nét lớn cho áo choàng rủ.'),
 AM('Viền áo choàng phải','M184 116 Q230 243 238 391 L209 412','Dựng phần áo choàng còn lại cùng chiều cao.')
 ],[
 AM('Đỉnh và thân mũ','M115 53 L103 19 Q132 0 166 9 L164 48','Vẽ khối mũ cao hơi nghiêng, đường đỉnh cong nhẹ.'),
 AM('Dải mũ','M116 53 Q139 44 163 45 L168 54 Q139 61 118 62 Z','Một dải cong quanh chân mũ, chừa trắng phía trên.'),
 AM('Vành mũ','M97 63 Q134 58 179 51 Q188 51 176 58 Q138 70 99 69 Q94 67 97 63 Z','Vẽ hình oval dẹt và nghiêng; vành nhô hai bên.'),
 AM('Tóc bên trái','M113 69 L103 81 L116 77 L111 88','Tạo hai chỏm tóc nhỏ dưới vành mũ.'),
 AM('Tóc bên phải','M162 65 L176 62 L168 72 L176 74 L164 84','Tóc nhọn hướng ra ngoài, không kéo dài như tóc Conan.'),
 AM('Má và cằm','M115 76 Q116 91 139 100 Q157 94 165 76','Khuôn mặt thanh, cằm hơi nhọn.'),
 AM('Mái tóc trên trán','M125 67 Q131 74 136 78 L138 68 Q145 76 152 73','Lọn mái ngắn chéo trán, chừa chỗ mắt.'),
 AM('Dây kính monocle','M115 76 C101 93 104 115 113 121','Một nét mảnh cong xuống vai, không vẽ như tóc.')
 ],[
 AM('Mí mắt qua monocle','M118 72 Q126 65 134 71','Vẽ mí trên nhỏ, nhẹ vì sẽ đặt vòng kính bên ngoài.'),
 AM('Mí mắt còn lại','M145 68 Q153 62 160 68','Nét sắc, hơi xếch về phía tóc.'),
 AM('Mí dưới','M145 71 Q153 77 160 69','Nét dưới mảnh và ngắn hơn mí trên.'),
 AM('Mống mắt phải','M152 65 Q158 66 157 70 Q152 74 149 69 Q150 65 152 65 Z','Oval nhỏ trong mắt; chừa điểm sáng.'),
 AM('Mống mắt qua kính','M128 69 Q134 73 128 76 Q123 77 123 72 Q123 69 128 69 Z','Đặt trong gọng kính, không tô kín.'),
 AM('Vòng monocle','M126 63 C135 63 140 71 137 78 Q131 85 123 79 Q115 74 120 67 Q122 64 126 63 Z','Vòng tròn bao mắt bên trái hình. Chỉ một kính.'),
 AM('Mũi','M139 79 L137 83 L141 84','Nét nhỏ chéo xuống và gấp ở đầu mũi.'),
 AM('Miệng cười nhẹ','M138 90 Q148 91 152 88','Cong nhẹ một phía; không kéo dài hết khuôn mặt.'),
 AM('Nét tai','M161 75 Q169 72 163 83','Gợi tai sau tóc bằng nét ngắn.')
 ],[
 AM('Cổ áo trái','M132 98 L126 107','Nét nhỏ nối cằm với vai.'),
 AM('Cổ áo phải','M146 98 L154 108','Giữ cổ vừa rộng, không kéo xuống sâu.'),
 AM('Cầu vai trái','M87 119 Q95 110 107 111 Q119 111 122 116 Q110 125 98 125 Q88 125 87 119 Z','Đệm vai theo đường cong tầng, giữ hình gọn.'),
 AM('Cầu vai phải','M155 110 Q168 107 180 112 Q195 117 197 119 Q189 127 177 124 Q166 122 155 110 Z','Vẽ bên kia, hơi cao thấp tự nhiên.'),
 AM('Tay áo trái ngoài','M96 124 Q85 174 77 213 L79 235','Từ vai kéo xuống cổ tay; chừa độ cong khuỷu.'),
 AM('Tay áo trái trong','M111 125 Q100 182 98 221 L96 237','Nét trong nằm gần eo, thu ở cổ tay.'),
 AM('Tay áo phải ngoài','M191 123 Q198 171 200 213 L198 237','Kéo cạnh ngoài tay áo, giữ vai xuôi.'),
 AM('Tay áo phải trong','M177 126 Q181 170 181 221 L183 238','Tay áo có một nếp nhẹ ở khuỷu.'),
 AM('Sườn áo trái','M110 147 Q110 178 103 203 L99 234','Đường vest ôm eo; tách khỏi tay áo.'),
 AM('Sườn áo phải','M168 146 Q166 182 171 201 L179 232','Nét tương tự bên phải, không làm bụng phình.')
 ],[
 AM('Cổ sơ mi trái','M128 103 L116 122 L131 112','Góc cổ nhọn hướng về cà vạt.'),
 AM('Cổ sơ mi phải','M150 103 L159 124 L145 113','Giữ hai đỉnh cổ khác cao một chút theo vạt áo.'),
 AM('Nút cà vạt','M138 108 L143 107 L147 118 L140 122 L135 117 Z','Nút nhỏ hình thoi, ngay dưới cổ.'),
 AM('Thân cà vạt','M138 122 L129 155 L133 169 L145 126','Từ nút xuống thành mũi nhọn; chiều dài đến ngực.'),
 AM('Ve áo bên trái','M116 113 L110 133 L121 143 L111 148 L129 174','Vẽ ve gấp gọn, hướng xuống giữa.'),
 AM('Ve áo bên phải','M158 112 L165 136 L155 141 L173 146 L129 181','Đường ve chéo qua thân, đến gần cúc.'),
 AM('Cúc áo','M132 179 C139 179 139 188 132 188 Q125 186 128 181 Z','Một vòng tròn nhỏ trên vạt áo.'),
 AM('Khăn túi','M159 136 L169 144 L154 144 Z','Tam giác thấp nhô khỏi túi ngực.'),
 AM('Túi áo trái','M106 198 L113 201 L111 208 L101 205 Z','Hình chữ nhật xiên nhỏ theo sườn áo.'),
 AM('Túi áo phải','M155 200 L169 198 L171 205 L157 208 Z','Vẽ túi ngang bên phải, mảnh hơn viền vest.'),
 AM('Vạt áo trái','M131 190 L125 246 Q108 245 94 238','Đi một nét dài để tạo vạt dài, khép ở eo.'),
 AM('Vạt áo phải','M134 191 Q139 222 144 246 Q161 245 179 238','Hai vạt tách nhau, gặp nhau gần cúc.')
 ],[
 AM('Cổ găng trái','M79 238 Q87 231 99 237 L97 244 L79 244 Z','Khối cổ tay áo mỏng, hình vòng.'),
 AM('Bàn tay găng trái','M80 243 Q74 254 80 265 Q89 274 96 268 Q100 261 95 245','Nét cong mềm tạo ngón gập; đừng vẽ dạng hộp.'),
 AM('Ngón cái trái','M89 254 Q93 257 90 264 L94 267','Một nét nhỏ trong bàn tay.'),
 AM('Bàn tay găng phải','M198 245 Q205 258 197 268 Q185 275 176 264 Q175 253 182 243','Tạo bàn tay kia, nhỏ gọn như bên trái.'),
 AM('Ngón cái phải','M185 255 Q180 259 185 266','Tách ngón bằng nét cong ngắn.'),
 AM('Ống quần trái ngoài','M104 242 Q98 292 99 324 Q89 380 84 430','Kéo nét dài theo chân, hơi thu ở đầu gối.'),
 AM('Ống quần trái trong','M130 247 Q121 286 119 322 Q115 377 107 432','Giữ khoảng cách ống quần, không thu quá nhỏ.'),
 AM('Ống quần phải trong','M136 246 Q149 287 151 325 Q156 378 171 433','Kéo từ khe quần xuống gấu, hơi cong ra ngoài.'),
 AM('Ống quần phải ngoài','M174 242 Q177 291 177 326 Q183 382 191 429','Ống quần đứng thẳng tự nhiên.'),
 AM('Nếp gối trái','M113 309 L105 328 L102 351','Gợi nếp nhẹ, không vẽ nhiều nếp vụn.'),
 AM('Nếp gối phải','M158 312 L166 331 L175 345','Một nét theo chuyển khối chân.')
 ],[
 AM('Mép áo choàng trái','M97 119 Q48 241 27 391 L61 417','Kéo dài một nét lớn, mở áo về phía sau.'),
 AM('Mép áo choàng phải','M189 118 Q240 244 245 396 L214 420','Tạo mép dài tương ứng bên phải.'),
 AM('Viền áo choàng trong trái','M89 135 Q50 246 56 391 L61 417','Đường cong bên trong, giữ dải ngoài trắng.'),
 AM('Viền áo choàng trong phải','M192 137 Q226 264 216 391 L214 420','Nối về gần gấu; tránh giao với chân.'),
 AM('Gấu áo choàng sau','M57 392 Q82 384 95 390 Q142 391 168 391 Q192 383 216 394','Đường võng sau chân, chỉ vẽ đoạn thấy được.'),
 AM('Gấu quần trái','M91 412 L86 430 L94 437 L110 430','Vẽ nếp gấp nhẹ ở mắt cá trái.'),
 AM('Gấu quần phải','M172 414 L188 432 L173 438','Nét gập theo chân, chừa gót.'),
 AM('Giày trái','M94 433 Q90 443 69 452 L67 461 Q91 466 116 453 L113 433','Vẽ mũi và gót giày kiểu giày tây, thấp.'),
 AM('Giày phải','M173 435 L192 431 Q202 447 213 454 L215 462 Q192 468 173 455 Z','Giày kia cùng mặt đất, hướng ra phải.'),
 AM('Đế giày trái','M67 460 Q87 467 116 455','Nét mảnh dưới đế, không thêm sọc.'),
 AM('Đế giày phải','M173 455 Q192 468 215 462','Nhấn đường đế ở chân còn lại.')
 ],[
 AM('Đi mực thân mũ','M116 53 L103 19 Q138 0 166 9 L164 48','Chốt viền mũ rõ, nét mực đều.'),
 AM('Đi mực vành mũ','M97 63 Q138 55 183 51 Q187 52 176 59 Q136 70 97 68','Đi theo cung dẹt, giữ mặt và tóc thoáng.'),
 AM('Đi mực vòng kính','M126 64 C138 62 142 78 129 81 C116 82 115 68 126 64 Z','Mực mảnh ở monocle; đừng tô cả vòng đen.'),
 AM('Đi mực đường ve','M158 113 L168 135 L155 141 L172 147 L130 181','Nét xiên gọn tạo dáng vest thanh lịch.'),
 AM('Đi mực mép áo choàng','M190 118 Q242 246 253 397 L218 423','Đi một nét dài từ vai xuống gấu, ôm dáng.'),
 AM('Đi mực chân quần','M109 246 Q104 289 102 327 Q99 379 90 430','Mực nhẹ hơn viền áo choàng, giữ nếp quần.'),
 R('Tẩy trục thân','M139 101 L139 244','Chỉ tẩy nét dựng chì sau khi mực khô.'),
 X('Kiểm lại hai mắt','M120 64 Q140 57 161 66 Q156 86 137 90 Q119 84 120 64 Z','Hai mắt và monocle phải nhìn tự nhiên. Đây là vùng kiểm, không vẽ vòng cam.')
 ],[
 P('Tô dải xanh mũ','M119 56 Q139 50 162 51','Tô navy đều theo dải cong, giữ thân mũ trắng.'),
 P('Tóc đen nâu','M163 66 L174 71','Tô tóc dưới vành, chừa điểm sáng nhỏ.'),
 P('Tô da mặt','M124 81 Q139 93 155 80','Đào nhạt, không tô kính hoặc lòng mắt.'),
 P('Tô mắt','M151 68 L155 70','Xanh xám nhẹ, giữ điểm sáng trắng.')
 ],[
 P('Tô áo sơ mi xanh','M134 119 Q127 139 129 154','Xanh navy, chừa ve vest trắng.'),
 P('Tô cà vạt đỏ','M141 113 Q138 142 133 163','Kéo màu đỏ xuống theo thân cà vạt.'),
 P('Tô khăn túi xanh','M158 141 L166 141','Chấm navy gọn trong tam giác túi.'),
 P('Tô lòng áo choàng trái','M78 182 Q65 280 78 381','Dùng tím xám nhạt, tô mảng lớn phía sau chân.'),
 P('Tô lòng áo choàng phải','M206 182 Q221 284 205 388','Giữ cùng màu với phần trong bên trái.'),
 P('Tô phần lòng giữa chân','M139 270 L139 389','Tô phía sau hai chân, không lấn lên quần trắng.')
 ],[
 P('Bóng thân mũ','M159 14 L160 43','Tím xám nhạt ở cạnh mũ bên khuất.'),
 P('Bóng ve và vai','M171 123 Q179 142 176 158','Tô bóng nhẹ dọc vai và nếp áo.'),
 P('Bóng tay áo trái','M91 180 Q84 212 84 231','Xám tím loãng, phần sáng giữ trắng.'),
 P('Bóng ống quần trái','M111 275 Q108 331 92 416','Bóng thưa theo nếp quần, không tô kín ống.'),
 P('Bóng ống quần phải','M171 269 Q172 348 187 421','Nét bóng dài theo chân.'),
 P('Bóng lòng áo choàng','M206 229 Q217 320 205 388','Thêm một mảng tím xám đậm hơn ở phần khuất.')
 ],[
 X('Đối chiếu mũ và kính','M103 17 Q138 0 164 10 L162 51 Q177 58 179 67 L160 90 Q138 104 116 86 L102 68 Z','Đảm bảo mũ, tóc, mắt và monocle vẫn rõ; vòng cam chỉ vùng kiểm tra.'),
 AM('Nhấn nếp cổ tay','M179 238 Q189 232 199 239','Đi mực mảnh ở viền găng tay.'),
 P('Bóng dưới hai giày','M46 457 Q132 468 242 460','Xám loãng theo mặt đất, kéo ngang.'),
 X('Kiểm dáng toàn thân','M139 4 L139 462','So lại vai, eo, chân và độ rủ áo choàng. Không kẻ thêm trục cam.')
 ]
],
'thuyen':[
 [
 AM('Đường chân trời','M4 128 Q176 124 347 120','Kẻ nhẹ ngang tầm một phần ba tờ giấy; không cần vẽ cỏ hoặc mây ở lượt này.'),
 AM('Đường xiên mạn xa','M38 213 Q171 158 331 163','Kẻ nhẹ từ mũi trái lên đuôi phải. Đuôi xa cao hơn mũi.'),
 AM('Đường cong miệng ghe gần','M38 213 C129 236 247 232 331 163','Một cung võng dài: gần như ngang ở phía trái, cong lên ở đuôi.'),
 AM('Mốc đứng mũi ghe','M37 182 L37 308','Đường dựng đứng ở mũi trái, giới hạn bề cao của thân.'),
 AM('Mốc đứng đuôi ghe','M332 141 L332 247','Đặt đuôi nhỏ ở xa; dùng nét nhẹ.'),
 AM('Mốc giữa thân','M189 132 L189 306','Mốc giữa giúp ước lượng khối lòng ghe.'),
 AM('Đường xiên đáy','M22 308 Q166 287 264 263 Q316 232 331 163','Vẽ dáng đáy sâu về trái và nâng dần lên đuôi.'),
 AM('Cạnh mũi cong','M38 213 Q41 255 69 304','Cong hơi về phía trong, không vẽ mũi đứng như hộp.')
 ],[
 AM('Mặt cọc mũi','M16 194 L29 189 L44 194 L29 200 Z','Vẽ mặt cắt nhỏ như hình thang nghiêng, ở mũi gần.'),
 AM('Cạnh cọc mũi gần','M16 194 Q26 253 54 305','Kéo từ đầu cọc xuống tận đáy ghe, cong nhẹ.'),
 AM('Cạnh cọc phía trong','M29 200 Q39 256 67 305','Nét song song để tạo khối gỗ có bề dày.'),
 AM('Viền mạn xa','M42 210 Q175 183 300 155','Kéo đường xiên hơi cong từ mũi đến đuôi, không vẽ ngang.'),
 AM('Nắp gỗ đuôi','M297 150 Q314 147 330 150 L333 157 L297 155 Z','Một khối nhỏ ở đuôi, thu theo phối cảnh.'),
 AM('Viền mạn gần','M40 215 C152 244 306 226 330 156','Một cung dài, nhấc ở đuôi cao. Đây là đường đẹp nhất của ghe.'),
 AM('Viền đáy ghe','M65 305 C158 297 267 274 305 231 Q330 201 330 158','Từ đáy mũi, đi cong dài hướng lên đuôi; giữ thân kín.')
 ],[
 AM('Mép trên mạn gần','M41 213 C144 240 299 221 329 157','Kéo đường cong sát viền miệng ghe.'),
 AM('Mép dưới thanh mạn gần','M41 219 C148 248 303 226 333 158','Nét thứ hai song song phía dưới để thấy độ dày gỗ.'),
 AM('Mép trên mạn xa','M48 211 Q174 177 298 153','Nét dài phía xa nhẹ hơn nét mạn trước.'),
 AM('Mép trong mạn xa','M62 214 Q182 181 299 157','Dựng đường song song ở phía trong lòng ghe.'),
 AM('Mép đuôi','M298 148 Q316 145 333 148 L334 154 L298 154 Z','Chốt độ dày thanh ngang ở đuôi.'),
 AM('Nối viền với cọc mũi','M40 212 L48 220','Nét ngắn nối thanh mạn vào mặt cọc, tránh khe hở.')
 ],[
 AM('Đường ván thứ nhất','M45 246 C160 274 296 246 328 188','Ván chạy cong theo thân, thu lên đuôi; không phải đường thẳng.'),
 AM('Đường ván thứ hai','M52 276 C158 297 290 261 320 213','Vẽ song song với ván trên, khoảng cách nhỏ dần ở xa.'),
 AM('Đường ván sát đáy','M61 296 Q210 289 289 249','Đường gỗ thấp, nhẹ hơn viền đáy.'),
 AM('Nét dày cọc mũi','M29 201 Q42 259 67 305','Nhấn cọc gỗ phía mũi; không thêm vân vụn.'),
 AM('Chốt mép đuôi','M332 153 Q332 187 319 210','Một nét cong ngắn nối ván vào đuôi.')
 ],[
 AM('Sườn gỗ đầu tiên','M105 204 L111 222','Sườn gỗ trong lòng là đoạn chéo ngắn; bắt đầu ở mạn xa.'),
 AM('Cạnh sườn thứ nhất','M110 203 L117 223','Vẽ đường song song tạo bề dày sườn.'),
 AM('Sườn giữa','M152 192 L161 225','Nét dài hơn, đặt cạnh các ván, hướng xuống lòng ghe.'),
 AM('Cạnh sườn giữa','M159 190 L168 225','Đường song song cách nhỏ, nhấc bút ở mạn gần.'),
 AM('Sườn phía sau','M197 180 L207 215','Dựng sườn tiếp theo, giữ khoảng cách theo phối cảnh.'),
 AM('Ván lòng ghe','M65 215 Q150 194 236 178','Nét dài mảnh ở mặt trong thân, nằm giữa sườn.'),
 AM('Ghế ngang gần','M216 188 Q246 186 287 201 L275 207 L215 195 Z','Vẽ mặt ghế thang xiên, nhìn như ván dày.'),
 AM('Bề dày ghế gần','M216 195 L218 201 L275 212 L275 207','Thêm cạnh thấp để ghế có thể tích.'),
 AM('Ghế ngang xa','M265 174 L304 174 L318 182 L267 180 Z','Ghế xa nhỏ và hẹp hơn ghế trước.'),
 AM('Sườn đuôi','M302 157 L294 175','Một nét chéo ngắn ở phía đuôi, nhẹ tay.')
 ],[
 AM('Cạnh mái chèo thứ nhất','M137 226 L247 112','Kéo một nét chéo dài từ lòng ghe lên phải, bút nhẹ.'),
 AM('Cạnh còn lại của mái chèo','M247 112 Q258 105 253 117 L155 226','Bo đầu chèo tròn, kéo nét song song xuống lòng.'),
 AM('Mái chèo thứ hai, cạnh trên','M158 225 L265 124','Chèo thứ hai hơi thấp hơn và nghiêng tương tự.'),
 AM('Cạnh dưới của chèo thứ hai','M265 124 Q279 116 273 130 L169 226','Bo tròn đầu, nối về lòng ghe.'),
 AM('Vòng dây quanh cọc','M21 214 Q29 237 50 209 Q60 215 44 231 Q27 242 22 231','Cong dây ôm cọc gỗ; chừa khối cọc nổi phía trên.'),
 AM('Dây thừng xuống nước','M33 237 Q19 284 7 327','Kéo xiên dài từ cọc xuống nước, hơi cong.'),
 AM('Bề dày dây','M39 235 Q25 288 14 327','Nét thứ hai sát dây, không cần vẽ từng sợi xoắn.'),
 AM('Vòng nước đầu dây','M4 327 Q13 322 24 327 Q19 333 6 331','Một gợn nước nhỏ nơi dây chạm mặt nước.')
 ],[
 AM('Miệng giỏ','M192 198 C199 181 229 181 245 199 Q218 211 192 198 Z','Oval hơi dẹt phía trên của giỏ, một vòng kín.'),
 AM('Thân giỏ','M192 198 Q183 216 189 226 Q219 232 248 218 Q251 208 245 199','Tạo thân phình nhẹ; chừa chỗ lưới bên phải.'),
 AM('Vân đan giỏ ngang','M192 211 Q218 219 246 210','Một vòng đan lớn, đặt trên mặt cong.'),
 AM('Vân đan giỏ dọc','M217 188 Q211 201 215 224','Một đường cong dọc, lặp vài lần tùy ý trên giấy.'),
 AM('Nếp lưới trái','M243 220 Q250 235 238 280 Q244 289 254 286','Nét mềm rủ theo trọng lực, không cần từng mắt lưới.'),
 AM('Nếp lưới phải','M270 209 Q288 218 295 251 Q307 275 314 280 Q308 288 299 285','Đi cong từ trên mạn xuống, chốt mép lưới.'),
 AM('Nếp lưới giữa','M258 217 Q279 244 278 263 Q286 279 294 288','Một nếp dài, giữ nhịp cong tự nhiên.'),
 AM('Cột treo đèn','M274 181 L285 36','Kéo nét dài hơi nghiêng, nhỏ dần lên cao.'),
 AM('Cạnh cột đèn','M281 182 L291 36','Nét thứ hai song song để thấy cột có bề dày.'),
 AM('Móc treo đèn','M280 42 Q299 29 309 33 Q318 36 310 44','Vẽ móc cong nhỏ ở đỉnh cột.'),
 AM('Viền thân đèn','M307 49 Q297 55 300 80 Q308 90 318 81 Q321 61 313 50 Z','Đèn nhỏ dạng oval, không vẽ chi tiết kim loại li ti.'),
 AM('Đáy đèn','M300 81 Q309 86 320 82 L318 88 Q307 91 299 87 Z','Gợi đế đèn nhỏ, khép nét.')
 ],[
 AM('Nhấn viền mạn gần','M42 218 C151 253 311 219 332 157','Bút chì 2B, kéo mượt đường cong lớn. Nhấn đậm hơn mạn xa.'),
 AM('Nhấn đáy ghe','M68 306 Q191 294 272 256','Nét đậm ngay đáy, tạo cảm giác khối nặng.'),
 AM('Nét vân gỗ dài','M56 261 Q130 273 204 260','Một vân gỗ dài cong theo thân; đừng sao từng vết xước.'),
 AM('Nhấn cạnh ghế','M218 193 L275 205 L276 211','Tăng nét tối ở cạnh khuất của ghế.'),
 AM('Vân giỏ ngang','M191 210 Q220 218 248 208','Nhấn một vòng đan rõ; lược vân quá nhỏ.'),
 AM('Nếp lưới mềm','M269 219 Q279 242 283 267 Q290 280 295 284','Một nếp cong tự nhiên; giữ lưới sáng.'),
 AM('Nét cỏ vút','M22 122 Q27 103 38 86','Gợi một lá cỏ cong, có thể lặp thêm vài lá lớn.'),
 AM('Gợn nước dưới ghe','M42 315 Q97 325 157 315 Q209 303 272 310','Vẽ sóng ngang mềm dưới ghe, không chi chít.'),
 P('Đánh bóng lòng ghe','M88 215 Q160 205 229 213','Chì nhẹ, kéo theo vùng khuất trong lòng ghe.'),
 P('Đánh bóng dưới đáy','M69 308 Q159 319 244 289','Chì 2B theo đáy, nhạt dần ra nước.')
 ],[
 P('Màu trời','M23 27 Q155 10 312 28','Cọ mềm xanh dương loãng, quét thành mảng lớn; chừa mây.'),
 P('Màu cỏ bờ','M10 110 Q82 101 159 116','Màu xanh vàng nhạt, kéo theo dải ven bờ.'),
 P('Nước phía xa','M11 143 Q169 137 340 140','Quét xanh lam nhạt theo phương ngang.'),
 P('Nước bên mũi','M9 266 Q14 248 26 239','Tô vùng nước bên trái, tránh thân ghe và dây thừng.'),
 P('Nước trước ghe','M25 332 Q156 341 330 325','Quét xanh loãng ngang; giữ vài gợn trắng.')
 ],[
 P('Tô lòng ghe nâu','M78 215 Q150 192 226 193','Tô gỗ nâu vàng ở lòng, để bề mặt ghế sáng hơn.'),
 P('Tô ghế','M219 191 L275 203','Tô nâu sáng theo mặt ván ngang.'),
 P('Tô mái chèo','M156 222 L245 115','Nâu gỗ nhạt theo chiều chèo, chừa viền sáng.'),
 P('Tô cọc mũi','M28 199 Q41 252 63 301','Màu nâu ấm trên cọc mũi gần.'),
 P('Tô ván thân trên','M49 233 Q145 252 238 238','Xanh ngọc xám, kéo màu theo độ cong ván.'),
 P('Tô ván thân giữa','M55 266 Q148 281 236 259','Dùng tông xanh cùng họ, nhẹ ở vùng sáng.'),
 P('Tô ván thân dưới','M64 292 Q152 296 237 271','Mảng xanh sẫm hơn ở sát đáy.')
 ],[
 P('Tô giỏ','M200 207 Q221 190 241 209','Nâu vàng ở giỏ; chừa vân đan sáng.'),
 P('Tô dây thừng','M14 327 L35 235','Nâu nhạt theo dây; một đường cọ nhỏ.'),
 P('Tô cột đèn','M280 180 L287 39','Nâu gỗ, kéo dọc thân cột.'),
 P('Tô thân đèn','M306 60 L310 80','Đồng nâu và vàng nhạt; giữ điểm sáng giữa kính.'),
 P('Bóng nhẹ trong lưới','M262 224 Q283 248 276 279','Be loãng theo nếp rủ, phần lớn lưới để trắng.'),
 P('Bóng nước dưới ghe','M63 312 Q158 322 253 283','Xanh xám đậm ngay dưới thân, kéo ngang và nhạt dần.')
 ],[
 AM('Vân gỗ nhấn','M68 260 Q134 272 200 259','Một vệt nâu mảnh theo ván, không cần nhiều đốm nhỏ.'),
 AM('Nét nhấn viền mạn','M48 224 Q152 250 235 230','Chì màu nâu sẫm nhẹ theo thanh mạn.'),
 P('Phản chiếu ánh vàng','M76 323 Q157 329 245 304','Cọ vàng loãng theo gợn ngang phía gần ghe.'),
 P('Bóng sát đáy','M72 306 Q174 303 249 266','Tăng nhẹ một dải tối ngay mép đáy.'),
 X('Đối chiếu hình ghe','M42 215 Q160 246 330 158 Q330 247 67 305 Q42 258 42 215 Z','Kiểm tra miệng, lòng và đáy ghe tạo thành khối cong 3D. Vòng cam chỉ vùng kiểm, không phải nét thêm.')
 ]
],
};
