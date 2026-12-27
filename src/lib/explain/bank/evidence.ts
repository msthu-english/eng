/**
 * Dẫn chứng chọn tay cho câu đọc, nghe mà máy không tự tìm chắc được.
 * Khóa: lớp.unit + r<bài đọc>.<câu> | t.<câu nghe hội thoại> | m.<câu Đúng/Sai>.
 * Giá trị: số thứ tự câu trong bài (từ 0), có thể kèm "=ghi chú"; chỉ có "=ghi chú" thì không trích câu.
 */
export const EVIDENCE_WHY = String.raw`
6.1r0.2 5=Ba bạn cộng với Oliver là bốn.
6.1r1.0 1=Walk nghĩa là đi bộ, bằng on foot.
6.1r1.1 2=A quarter past seven là 7:15.
6.1r1.3 7=Thứ Ba và thứ Năm là hai buổi.
6.1t.1 8
6.1t.2 10=Half past eight là 8:30. Bảy giờ mười lăm là giờ của Mai.
6.1m.2 7=Twice a week là hai lần một tuần, không phải mỗi ngày.
6.2r1.1 7
6.2t.1 6
6.2m.1 3=Trên lầu chỉ có một phòng rất lớn.
6.2m.3 9=Free là miễn phí.
6.3r0.2 9=Hai con chó và một con vẹt là ba con.
6.3m.1 3=Quiet là ít nói.
6.3m.2 4
6.4r0.4 =Bài kể cả điều thích lẫn điều không thích ở khu mình sống nên tên bài phải có đủ hai ý.
6.4t.1 8
6.4t.3 16
6.4m.1 5=Người nói đi bơi ba lần một tuần, không phải mỗi ngày.
6.5t.3 16
6.6r0.4 8=Trước đó bài kể việc té nước nên mặc đồ đẹp sẽ bị ướt.
6.6r1.4 =Them thay cho danh từ số nhiều vừa nhắc đến: ông bà của Hai.
6.6t.2 12
6.6m.1 2=Ông bà ở Nghệ An và cả nhà phải về thăm.
6.7r0.0 1=Cả bài nêu mặt tốt và mặt xấu của TV với trẻ em.
6.7t.3 12
6.7m.0 2=Half past six là 6:30.
6.7m.2 7
6.8t.1 8
6.8t.2 14=Had a cold là bị cảm, tức là ốm.
6.8m.2 8
6.9r0.3 8
6.9t.0 2
6.9t.1 4
6.9t.3 14=Trước đó hai bạn đang nói về con voi nhỏ.
6.9m.0 2
6.10t.1 5
6.11r0.3 8=Use again bằng reuse.
6.11t.1 6
6.11m.1 6=Bạn ấy đi bộ, không đi xe buýt.
6.12t.1 8
7.1r1.1 3
7.1r1.2 6=Half an hour là ba mươi phút.
7.1m.0 1
7.2r0.3 8
7.2r0.4 9=Cả bài nói về lối sống giản dị giúp dân làng sống lâu.
7.2r1.4 3=Khang mệt đến mức y tá phải nói chuyện nên dizzy (chóng mặt) gần nghĩa với unwell.
7.3r0.2 4
7.3r1.4 9
7.4r0.0 1
7.4r1.3 10
7.5r1.0 2
7.5r1.2 5=Từ sáu giờ đến chín giờ là khoảng ba tiếng.
7.5r1.3 7
7.5r1.4 10
7.5t.3 14
7.5m.3 8
7.6r0.1 2
7.6r1.4 12
7.6t.1 4
7.7r0.3 7
7.7r0.4 11
7.7r1.1 6
7.7t.2 13
7.7m.1 7
7.8t.2 13
7.8t.3 18=Linda là người nói câu này.
7.8m.1 3
7.9r0.4 10
7.10r0.0 2
7.10t.0 5
7.11r0.3 8
7.11r1.0 1
7.11r1.3 6
7.12r0.3 10
7.12r0.4 11
7.12r1.0 0
8.1r0.0 1
8.1r1.0 1
8.1t.2 15=Sau đó hai bạn hẹn tám giờ sáng.
8.1m.2 8
8.2r0.3 10=Câu tiếp theo kể cô còn dạy tiếng Anh miễn phí cho trẻ em trong làng.
8.2r0.4 9=Cả đoạn kể nhiều việc mới cô làm và yêu thích ở quê.
8.2r1.1 2
8.2r1.3 9
8.2r1.4 11=Trẻ em lại đến trường, tức là trường đã mở lại.
8.2m.2 9=Con trai út ở lại quê, không đi làm nhà máy.
8.3r0.3 8
8.3r0.4 9
8.3r1.1 3
8.3t.3 17
8.3m.1 3
8.4r0.2 4
8.4t.0 3
8.4t.3 13
8.5r0.4 9
8.5r1.4 0=Cả bài kể cách chào ở nhiều nước.
8.6r0.4 5=Cả bài cho thấy ngựa gắn bó với đời sống du mục của họ.
8.6r1.2 6
8.6m.2 6
8.7r0.0 3
8.7r1.3 9
8.7t.2 13
8.8r0.3 10=Ba lời khuyên được nêu ở đây, không có việc đi mua sắm cùng bạn.
8.8r0.4 1=Cả bài giải thích các cách cửa hàng khiến ta mua nhiều hơn.
8.8r1.1 7
8.8r1.4 11
8.8t.0 0
8.8t.1 9
8.9r0.2 12
8.9r0.4 12=Nhờ học về sóng thần mà Tilly cứu được khoảng một trăm người.
8.9r1.4 9
8.9m.3 7
8.10r0.2 7=Dying for a cup of tea nghĩa là rất thèm trà, không phải sắp chết.
8.10r0.4 11
8.10r1.1 7
8.10r1.4 15
8.10m.2 9
8.10m.3 11
8.11r0.0 2
8.11r1.3 10
8.11r1.4 5
8.11m.2 7
8.11m.3 11
8.12r0.0 2=Nơi này giống sao Hỏa nên được chọn để sống thử.
8.12r0.1 5
8.12r0.2 7
8.12r1.0 2
8.12r1.2 10
8.12r1.4 16=Sinh vật lạ vừa rời đi trong đêm nên vết cháy hẳn là do tàu vũ trụ.
8.12m.2 10
9.1r0.0 2
9.1r0.4 13
9.1r1.0 3
9.1r1.1 4
9.1t.1 6
9.2r0.2 5
9.2r0.4 3=Cả bài kể việc bỏ con đường, đưa dòng suối trở lại và thành phố tốt hơn.
9.2r1.0 1
9.2r1.4 14
9.2t.0 5
9.2t.2 12
9.3r0.1 6
9.3r0.4 14
9.3r1.1 3
9.3r1.2 =Thư trả lời khuyên ngủ đủ, bớt lớp học thêm, nói với bố mẹ và gặp chuyên viên tư vấn, không nhắc đến chuyển trường.
9.3r1.3 13
9.3t.0 5
9.3m.0 4=Cô nói một chút căng thẳng lại có ích.
9.3m.1 9
9.3m.3 15
9.4r0.0 1=Đào giếng là để lấy nước.
9.4r0.2 4
9.4r0.4 13=Ông không kể công nên là người khiêm tốn (modest).
9.4r1.4 12
9.5r0.0 0=Mười chín bạn khác cộng với người viết là hai mươi.
9.5r0.3 8
9.5r0.4 12=Những kỳ nghỉ thoải mái thì người viết đã quên gần hết.
9.5r1.1 6
9.5r1.3 15=Đó là lúc người viết nói tự nhiên, không theo bài học thuộc.
9.5r1.4 17
9.5m.0 3=Kate là người trẻ nhất.
9.5m.3 14
9.6r0.2 9=Câu sau cho biết hai người đã cưới nhau ba mươi năm.
9.6r1.3 9
9.6r1.4 11
9.6t.1 6=Mẹ của Trang đang nói, your aunt là dì của Trang.
9.6t.2 10=She là bà của Trang.
9.6t.3 13
9.7r0.3 7
9.7r0.4 12=Du khách nay được nghe kể chuyện về văn hóa của bà.
9.7r1.4 16=Các nhà khoa học chỉ giữ san hô sống tạm, phần còn lại là việc của mọi người.
9.7m.0 6=Mùa thấy rõ nhất là từ tháng Chín đến tháng Ba, không phải mùa hè.
9.7m.1 8
9.7m.2 7
9.8r0.3 12
9.8r0.4 13
9.8r1.2 9=Lúc đó trời đang mưa.
9.8r1.4 16=Hai ông bà quên cả thác nước nổi tiếng mà vẫn rất vui.
9.8t.0 5=One million two là 1,2 triệu.
9.8t.2 9
9.8m.0 5=Chín mươi phút là một tiếng rưỡi.
9.8m.1 7=Ăn trưa trong vườn nhà ông Tú, không phải nhà hàng lớn.
9.9r0.0 3
9.9r0.2 8
9.9r0.4 10
9.9r1.4 11=Ai cũng chơi được bóng đá, ai dùng tiếng Anh cũng là chủ của nó.
9.9t.0 7=Toronto là thành phố của Canada.
9.9t.1 5
9.9m.0 3
9.9m.1 3
9.9m.3 10
9.10r0.1 3
9.10r0.3 8
9.10r0.4 12
9.10r1.1 3
9.10r1.3 9
9.10r1.4 18
9.10m.2 9
9.10m.3 16
9.11r0.0 1
9.11r0.1 4=Hình chữ nhật là màn hình che mặt mọi người.
9.11r0.2 7
9.11r0.3 9
9.11r0.4 18
9.11r1.0 3
9.11r1.1 7
9.11r1.2 11
9.11r1.3 14=Hai anh em phải nhặt đồ để robot chạy được.
9.11t.1 6
9.11t.2 14=Huy chọn loại bằng nhựa.
9.11m.2 10=Người nói khuyên dùng điện thoại lâu hơn, không phải đổi sau hai năm.
9.12r0.4 13=Cụ già được người viết giúp chính là người tuyển dụng.
9.12r1.0 1
9.12r1.3 11
9.12r1.4 9
9.12t.3 17
9.12m.2 11
9.12m.3 16
10.1r0.2 10=Đó là việc phải nghĩ trước và nhớ mọi việc cần làm trong nhà.
10.1r0.4 15=Câu trước khuyên hãy tìm một việc mà người khác đã làm.
10.1r1.1 4
10.1r1.2 8
10.1r1.3 12=Ngày khác đã có người nhận nấu, tức là cả nhà muốn tiếp tục.
10.1r1.4 14
10.1m.3 13
10.2r0.0 1
10.2r0.1 5=Câu sau: "It was only the title."
10.2r0.2 9=Ông còn tin rằng người ta nghe hàng xóm hơn là nghe báo cáo.
10.2r0.4 17=Ngồi uống với nhau trước, bàn chuyện dự án sau.
10.2r1.0 2
10.2r1.1 3
10.2r1.3 10=Thói quen ăn uống ít ai để ý lại gây nhiều khí thải.
10.2r1.4 1=Lúc đầu rất tự tin, cuối cùng thấy mình không "xanh" như đã nghĩ.
10.2t.0 3
10.2t.3 10=Kate nói tiếp: "I'll call him tonight."
10.3r0.1 4
10.3r0.4 15
10.3r1.0 1
10.3r1.1 5
10.3r1.3 14=Đó là một bài hát buồn.
10.3r1.4 16=Ông muốn nghe bài hát mà người hát yêu và hiểu.
10.3m.3 12
10.4r0.0 5
10.4r0.1 11
10.4r0.3 18
10.4r0.4 20
10.4r1.1 9
10.4r1.2 13
10.4r1.3 20
10.4r1.4 17
10.4t.2 11
10.4m.1 6
10.4m.3 11
10.5r0.3 10=Ông không đăng ký bản quyền để kiếm tiền từ ý tưởng.
10.5r0.4 12
10.5r1.0 6
10.5r1.1 8
10.5r1.3 16=Bài viết về bố ốm mà máy chỉ góp ý thêm tính từ.
10.5r1.4 19
10.5m.0 4
10.6r0.4 14
10.6r1.1 2=Công việc mới của vợ có ca đêm nên anh nghỉ việc để lo cho gia đình.
10.6r1.2 12
10.6r1.3 16=Cháu chạy qua ông để tìm bố.
10.6r1.4 20
10.6t.3 12
10.6m.2 8
10.6m.3 10
10.7r0.0 2
10.7r0.1 3=72 giờ là ba ngày.
10.7r0.4 13
10.7r1.3 11
10.7r1.4 13
10.7t.2 19=Người đó là dì của Sarah: "My aunt works there."
10.7m.2 13
10.8r0.0 4
10.8r0.4 14=Nơi yên tĩnh trên cao giúp các bạn tập trung.
10.8r1.0 5
10.8r1.1 7
10.8r1.2 13
10.8r1.3 14
10.8r1.4 19
10.8t.2 12
10.8t.3 16=Vy hỏi xin đường dẫn của ứng dụng chặn trang web.
10.8m.0 3=Chỉ học ở nhà một ngày là thứ Tư.
10.9r0.2 9
10.9r0.4 14
10.9r1.0 5
10.9r1.2 16=Anh ấy nói về cái cây đang che bóng.
10.9r1.3 20
10.9r1.4 23
10.9t.2 11
10.10r0.0 3=Trang này báo trước để khách biết mình sẽ thiếu những gì.
10.10r0.3 19
10.10r0.4 22
10.10r1.1 4
10.10r1.2 9
10.10r1.3 13
10.10r1.4 15=Vịnh hồi phục sau khi giới hạn số khách.
10.10t.0 6
10.10t.1 11=Vegetarian là người ăn chay.
10.10m.3 11
11.1r0.0 3
11.1r0.1 5
11.1r0.2 6
11.1r0.3 12
11.1r0.4 17
11.1r1.2 12
11.1r1.4 =Cả bài cảnh báo việc dùng kháng sinh sai cách làm vi khuẩn mạnh lên.
11.1t.1 7
11.1t.3 12=Bác sĩ chỉ khuyên ngủ sớm và ăn sáng.
11.1m.2 11=Mới bốn tháng, chưa phải một năm.
11.1m.3 14=Cứ nửa tiếng cả nhóm lại đứng dậy đi như đàn chim cánh cụt.
11.2r0.1 6=Bà nêu cả mặt tốt và mặt nguy hiểm của việc dán nhãn.
11.2r0.3 16
11.2r0.4 10
11.2r1.2 11
11.2r1.4 22=Hai bà cháu mỗi người nhường một chút.
11.2t.3 14
11.2m.3 15
11.3r0.1 6
11.3r0.2 8
11.3r0.3 15=Họ không muốn bị theo dõi như trong phòng thí nghiệm.
11.3r0.4 18
11.3r1.1 7
11.3r1.2 18
11.3r1.3 12
11.3r1.4 24
11.3t.0 2
11.3t.1 8
11.3t.2 18
11.3m.3 14=Đó chính là chiếc xe đạp.
11.4r0.0 2
11.4r0.1 4
11.4r0.3 =Đọc lại các lợi ích trong bài, chỉ có chăm sóc sức khỏe miễn phí là không được nhắc.
11.4r0.4 18
11.4r1.1 9
11.4r1.3 14
11.4r1.4 18
11.4m.3 12
11.5r0.1 8
11.5r0.3 17
11.5r0.4 20
11.5r1.0 4
11.5r1.1 11=Câu tiếp theo nêu nguyên nhân thứ hai: "the land itself is sinking".
11.5r1.2 2=Số đo đều đặn tại chỗ là điều các nhà nghiên cứu cần.
11.5r1.3 21
11.5r1.4 24
11.5t.3 21
11.5m.0 2
11.6r0.0 2
11.6r0.1 9
11.6r0.3 11
11.6r1.2 13=Cô giữ nguyên âm nhạc, chỉ đổi cách khán giả tham gia.
11.6r1.4 18
11.6t.1 8
11.6m.0 4=Hội đồng muốn xây bãi đỗ xe, không phải chợ mới.
11.6m.1 8
11.6m.2 13
11.7r0.0 1
11.7r0.2 10
11.7r0.4 20
11.7r1.0 4
11.7r1.1 4
11.7r1.2 10
11.7r1.3 19
11.7r1.4 26=Ông coi việc nghiên cứu cũng là sửa chữa, đáng quý như nghề của mình.
11.7m.0 1
11.7m.1 3
11.8r0.1 3
11.8r0.2 7
11.8r0.4 15=Vượt được một việc nhỏ thì việc sau bớt đáng sợ.
11.8r1.1 9=Học giỏi nhưng không biết nấu ăn, giặt đồ.
11.8r1.2 10
11.8r1.3 16
11.8r1.4 21=Áo bị lem màu vì người viết đã tự giặt.
11.8m.2 10
11.8m.3 14
11.9r0.0 2
11.9r0.1 6
11.9r0.2 9
11.9r0.3 15=Nhờ vậy việc ngồi ghế trở nên bình thường.
11.9r0.4 20
11.9r1.1 9
11.9r1.2 13
11.9r1.3 14
11.9r1.4 23=Cậu bé cũng không tự tin về ngoại hình của mình.
11.9t.2 16
11.9m.2 13
11.10r0.2 12
11.10r0.3 16
11.10r0.4 21
11.10r1.0 4
11.10r1.1 7
11.10r1.2 9
11.10r1.3 13=Phải thử hàng chục công thức chúng mới chịu ăn.
11.10r1.4 21
11.10m.2 13
11.10m.3 18
12.1r0.1 9
12.1r0.2 12=Fire ở đây là ngọn lửa cảm xúc trong cuốn nhật ký.
12.1r0.4 20
12.1r1.0 0
12.1r1.3 10
12.1r1.4 16
12.1t.2 13
12.1m.0 3=Anh về đích sau khi cuộc đua đã xong hơn một tiếng.
12.1m.1 9
12.2r0.2 13
12.2r0.4 21
12.2r1.0 1
12.2r1.1 3=Hỏi chuyện con cái là quá riêng tư với người Phần Lan.
12.2r1.3 16=Im lặng là lịch sự với người này nhưng bất lịch sự với người kia.
12.2r1.4 20
12.2m.0 4
12.2m.2 13
12.2m.3 14
12.3r0.0 3
12.3r0.1 6
12.3r0.3 13
12.3r0.4 20=Chiếc radio từng là của người vợ đã mất.
12.3r1.0 0
12.3r1.1 5=Vỏ hộp còn nhiều hơn chính chiếc bút.
12.3r1.2 13
12.3r1.3 19
12.3r1.4 20=Việc đó là chuyện bình thường hằng ngày của bà.
12.3t.2 17
12.3m.3 13
12.4r0.0 7
12.4r0.2 11
12.4r0.3 14=Nhờ vậy Tokyo ngừng lún, tức là vấn đề giải quyết được.
12.4r0.4 7
12.4r1.0 3
12.4r1.2 11
12.4r1.3 13=Câu tiếp theo cho biết đây là điều làm cô lo nhất.
12.4r1.4 19
12.4t.0 1
12.4t.3 16
12.4m.2 14=Người nói cho rằng thành phố lớn không phải lúc nào cũng xấu.
12.4m.3 16
12.5r0.0 2
12.5r0.2 8
12.5r0.3 12
12.5r0.4 16
12.5r1.0 1
12.5r1.1 8=Ông xin tờ báo nhưng thật ra cần người để tâm sự.
12.5r1.2 10
12.5r1.3 14
12.5r1.4 18=Đó là điều người ta thật sự cần nhưng không nói ra.
12.5t.1 11
12.5t.2 15
12.5m.0 5=Chàng trai đó hiểu nhầm, công ty không bán giày.
12.5m.1 8=Sau đó người nói khuyên hãy kể một ví dụ cụ thể.
12.6r0.0 1=Con số này cho biết khả năng người bệnh mắc bệnh.
12.6r0.1 6
12.6r0.2 10
12.6r0.4 16
12.6r1.1 9=Câu tiếp theo là "It was exactly him."
12.6r1.2 16=Còn ông thật thì nhìn mặt là biết cháu buồn.
12.6r1.3 24
12.6r1.4 31=Kỉ niệm của mỗi người có chỗ khác nhau nhưng là kỉ niệm thật.
12.6t.1 11=Trước đó Ly lo về dữ liệu cá nhân của mình.
12.6t.3 24=Buổi nói chuyện lúc ba giờ, còn mười phút nữa nên bây giờ là ba giờ kém mười.
12.6m.0 1
12.6m.2 11
12.6m.3 13
12.7r0.1 7
12.7r0.2 12
12.7r0.3 17=Nhìn vào gương để tự xem mình phản ứng thế nào trước một tin.
12.7r0.4 19
12.7r1.0 7
12.7r1.2 13
12.7r1.3 15
12.7r1.4 21=Giọng đọc quê nhà làm chị thấy như đang ở nhà.
12.7t.1 4
12.7t.3 14=Trước đó hai bạn nói đây mới chỉ là tin đồn (rumour).
12.7m.1 7
12.7m.3 12=Bức ảnh là giả nên tờ báo không đăng.
12.8r0.1 8=Con non nhìn theo và học cách tránh rắn thật.
12.8r0.2 10
12.8r0.4 18=Kesi bị mất một bàn tay nên con cái trong ảnh chính là Kesi.
12.8r1.2 8
12.8r1.3 14
12.8r1.4 18
12.8t.2 14
12.8m.0 8
12.8m.2 13
12.9r0.0 0
12.9r0.2 13
12.9r0.3 15
12.9r0.4 20
12.9r1.0 1=Câu tiếp theo cho biết ông nghĩ về từ "waste" suốt sáu ngày.
12.9r1.1 6
12.9r1.2 9
12.9r1.3 13=Khang say mê đến mức không nghe thấy bố vào.
12.9r1.4 22
12.9m.0 4=Ngoài điểm số, họ còn phải làm việc nhóm xây một cái tháp.
12.9m.1 5
12.9m.2 15
12.9m.3 18
12.10r0.2 13
12.10r0.3 14
12.10r0.4 18=Bà vẫn học ở tuổi 88 và không nghe lời khuyên nghỉ ngơi.
12.10r1.0 4
12.10r1.1 14
12.10r1.2 21=Su không trả lời vì đã buông tay từ trước.
12.10r1.3 25
12.10r1.4 27
12.10t.0 6
12.10t.3 22
12.10m.0 3
12.10m.1 15
12.10m.3 19
6.1r0.4 11
6.1r1.4 1=There thay cho nơi vừa nhắc: her school.
6.1m.0 2
6.1m.3 10
6.9m.1 7
6.9m.3 11
6.12m.0 3
6.12m.1 4
7.3r0.4 7=Từ thứ Hai đến thứ Bảy, tức là Chủ nhật nghỉ.
7.4r0.4 9=Nhạc cụ rẻ tiền nhưng âm nhạc thì không tầm thường.
7.4m.2 7
7.5r0.3 9
7.8t.0 7
7.9m.2 6
7.10m.1 7
7.11m.0 3
8.3r1.4 11=Thứ duy nhất Diễm bỏ lỡ là ảnh đồ ăn, tức là không có gì quan trọng.
8.4m.2 6
8.7m.0 2
8.8m.3 8
8.9m.2 6
8.11m.0 2
8.12r1.1 6
9.1r0.2 8=Dòng chữ nhắc mọi người gói thủy tinh vỡ để người thu gom không bị đứt tay.
9.1m.1 5
9.3m.2 15
9.11m.0 2
10.4m.2 8
10.6r0.1 5
10.7m.1 9
11.2m.2 10
11.5m.1 5
11.6m.3 14
11.8r1.0 4=Đó là mùi cơm cháy.
11.9m.0 2
11.10r0.0 2
12.1m.2 11
12.1m.3 13
12.2r0.0 5
12.2r0.3 17
12.2m.1 7
12.3m.2 10=Resigned là đã xin nghỉ việc.
12.4m.0 3
12.4m.1 6
12.5r0.1 5
12.5m.2 14
12.6m.1 4
12.7r1.1 10=Câu tiếp theo cho biết mạng điện thoại cũng mất.
12.7t.0 5
12.7m.2 12
12.10m.2 17
`;
