/** Dạng đúng của từ: "lớp.unit" rồi 5 câu, mỗi câu "từ loại nghĩa". Từ loại xem FORM_KIND. */
export const FORM_KIND: Record<string, string> = {
  n: "danh từ",
  ns: "danh từ số nhiều",
  p: "danh từ chỉ người",
  ps: "danh từ chỉ người ở số nhiều",
  a: "tính từ",
  as: "tính từ ở dạng so sánh nhất",
  v: "động từ",
  d: "trạng từ",
  g: "V-ing",
};
export const FORM_WHY = String.raw`
6.1 a thú vị|p giáo viên|a đẹp|a yên bình|ps học sinh
6.2 a xinh xắn|a thoải mái|ns bức tranh|a đầy nắng|n bếp nấu
6.3 a chu đáo|a năng động|a cẩn thận|a thân thiện|a sáng tạo
6.4 a yên bình|a nguy hiểm|a thân thiện|a ồn ào|p tài xế
6.5 a tuyệt vời, gây kinh ngạc|ps khách du lịch|a cẩn thận|a tuyệt vời|a thuộc về tự nhiên
6.6 n lễ mừng|a may mắn|ns đồ trang trí|a nhiều màu sắc|a vui mừng
6.7 a thú vị|p ca sĩ|a buồn cười|ps người xem|a mang tính giáo dục
6.8 p người bơi|n cuộc thi|a giỏi thể thao|a khỏe mạnh|a hào hứng, gay cấn
6.9 a nổi tiếng|a ồn ào|a hữu ích|a có mưa|ps du khách
6.10 a hữu ích|n điện|p nhà phát minh|a thoải mái|a không dây
6.11 n sự ô nhiễm|a dùng lại được|a có hại|g tái chế, ghép thành recycling bin (thùng tái chế)|n sức khỏe
6.12 a hữu ích|n cân nặng|n chiều cao|ps nhà khoa học|a ốm
7.1 a thú vị|n hoạt động|n bộ sưu tập|a cẩn thận|p người làm vườn
7.2 a không tốt cho sức khỏe, thêm tiền tố un-|a ngoài trời|a bị cháy nắng|a có hại|a hữu ích
7.3 p tình nguyện viên|n sự quyên góp|a vô gia cư|a nhiều núi|ps thành viên
7.4 p nhạc sĩ|n buổi biểu diễn|p họa sĩ|ns điểm khác nhau|a truyền thống
7.5 a ngon, đứng sau động từ smell|p đầu bếp, khác cooker là cái bếp|a tốt cho sức khỏe|a nổi tiếng|a khác
7.6 a có tài|n thiết bị, không đếm được|a hào hứng, đuôi -ed tả cảm xúc của người|n lễ kỉ niệm|a nổi tiếng
7.7 a nguy hiểm|d một cách cẩn thận|p người lái xe|n sự an toàn|a trái luật, thêm tiền tố il-
7.8 a đáng sợ, đuôi -ing tả tính chất|a thất vọng, đuôi -ed tả cảm xúc của người|ps diễn viên, sau one of the là số nhiều|a thú vị, vui|n bạo lực, không đếm được
7.9 ns đồ trang trí|a gây thất vọng, đuôi -ing tả tính chất|n lễ mừng|n màn biểu diễn|a truyền thống
7.10 a tái tạo được|a dồi dào|n sự ô nhiễm|a nguy hiểm|a thuộc về tự nhiên
7.11 n môi trường|a tiết kiệm|p nhà phát minh|a thoải mái|a không người lái
7.12 n điểm thu hút, tourist attraction là điểm du lịch|a chính thức|a truyền thống|a tuyệt vời|a thuộc nước Úc
8.1 a thư giãn|a thú vị|a nghiện, become addicted to|a sáng tạo|a thuộc văn hóa
8.2 a hiếu khách|a nhiều màu sắc|a bất tiện, thêm tiền tố in-|n lòng tốt|d tốt, bổ nghĩa cho trained
8.3 a căng thẳng|a cô đơn|n sự tự do|p thành viên|n áp lực, under pressure
8.4 as lớn nhất, the second largest là lớn thứ hai|a truyền thống|a thuộc văn hóa|ps dân làng|g trồng, đứng sau giới từ by
8.5 n truyền thống|n lễ khai mạc|ns đồ trang trí|ps du khách|n sự tôn trọng
8.6 a lành mạnh|n sự tương tác|a khó quên|d một cách độc lập|n cách chào hỏi
8.7 a có hại|n sự phá hủy|a dùng lại được|n sự tuyệt chủng|a thuộc về môi trường
8.8 a tiện lợi|p nhân viên bán hàng, shop assistant|n quảng cáo|a nghiện|n sự đa dạng, a variety of
8.9 n thiệt hại|a vô gia cư|n sự phun trào|n lời cảnh báo|a thuộc về tự nhiên
8.10 n sự giao tiếp|n bản dịch|a phổ biến|a khó, find it + tính từ + to V|d ngay lập tức
8.11 ns phát minh, sau one of the là số nhiều|n công nghệ|p nhà khoa học|a tiện lợi|n sự khám phá
8.12 n khả năng|a khác|v sống sót, đứng sau cannot|n sự thám hiểm|a không trọng lượng
9.1 a truyền thống|n điểm thu hút|a quý giá|n sự sản xuất|n vẻ đẹp
9.2 ns điểm thu hút|n sự ô nhiễm|a đáng tin cậy|a đông đúc|n việc xây dựng
9.3 n thời gian, time management là quản lý thời gian|n sự lo lắng|a thuộc về thể chất|n điều gây xao nhãng|a cân bằng
9.4 a thuộc về lịch sử|v tuân theo, giữ gìn|n công trình|v thúc đẩy|v phá hủy, dạng V3/ed trong câu bị động
9.5 a đáng nhớ|a khó chịu, thêm tiền tố un-|n sự tự tin|n sự khám phá|n màn trình diễn
9.6 a độc lập|n sự phổ biến|a khác nhau|a dân chủ|ns thay đổi
9.7 a hùng vĩ|n sự cho phép|n vị trí|a bền vững|a thuộc về tự nhiên
9.8 ns điểm thu hút, sau one of the là số nhiều|a hay giúp đỡ|ns công ty, đại lý|ps khách du lịch|a khó đoán, thêm tiền tố un-
9.9 n cách phát âm, chú ý không viết pronounciation|d trôi chảy|a chính thức|n bản dịch|ps người nhập cư
9.10 a có hại|a nguy hiểm|a thuộc về sinh thái|n sự phá hủy|a hấp dẫn, đuôi -ing tả tính chất
9.11 a điện tử|a không dây|n lời gợi ý|a hợp thời trang|n sự vận hành
9.12 a đòi hỏi cao|n kiến thức|a quyết đoán|a thuộc về dạy nghề|ns bằng cấp, trình độ
10.1 n trách nhiệm|v trân trọng, sau learn to|d một cách sạch bong, bổ nghĩa cho clean|a thật thà|v củng cố, sau can
10.2 a toàn cầu|a bền vững|ns hoạt động|a có hại|n sự khích lệ
10.3 n màn trình diễn|a có tài|ns đồ trang trí|n cuộc thi|p nhạc sĩ
10.4 ns đồ quyên góp|a hào phóng|ps tình nguyện viên|n thông báo|a bối rối, đuôi -ed tả cảm xúc của người
10.5 n sự phát minh|a hữu ích|ns ứng dụng|a tiện lợi|n thiết bị, không đếm được
10.6 n sự bình đẳng|n sự khác biệt|a không được đi học, thêm tiền tố un-|n ca phẫu thuật|n trẻ em, child marriage là tảo hôn
10.7 ns tổ chức|a thuộc về kinh tế|ns hiệp định|ns sự tiêm chủng|n sự đầu tư
10.8 a độc lập|n sự giao tiếp|a phù hợp|n sự tập trung|d một cách hiệu quả
10.9 a có nguy cơ tuyệt chủng|n môi trường|a cực đoan, khắc nghiệt|n sự sống sót|a chịu trách nhiệm, be responsible for
10.10 a nhận thức, become aware of|a truyền thống|d một cách có trách nhiệm|n thiệt hại|a khó quên
11.1 n sức mạnh|a không tốt cho sức khỏe|n sự điều trị|n sự nhiễm trùng|a thiết yếu
11.2 ns điểm khác nhau|n sự tự do|a truyền thống|ns đặc điểm|ns cuộc cãi vã
11.3 d một cách hiệu quả|a bền vững|n dân số|a ấn tượng|a đáng sống
11.4 g tham gia, V-ing làm chủ ngữ|n khả năng lãnh đạo|n sự tôn vinh|a thuộc khu vực|n bài thuyết trình
11.5 a có hại|a tái tạo được|n sự nóng lên, global warming|n sự thải ra|n sự biến mất
11.6 a thuộc về lịch sử|v bảo tồn, sau trying to|n sự trùng tu|a thuộc văn hóa|n màn biểu diễn
11.7 ns bằng cấp, trình độ|a thuộc về học thuật|n lễ hoặc việc tốt nghiệp|a thực tế|a cạnh tranh
11.8 a độc lập|n việc ra quyết định, decision-making skills|n trách nhiệm|n sự tự tin|n thành tựu
11.9 n sự tự tin, self-confidence|a lo lắng, đứng sau feel|a thuộc về xã hội|n bạo lực|a vô gia cư
11.10 n sự phá hủy|n sự bảo tồn|n đa dạng sinh học|ns hoạt động, đi với động từ are|n sự mất đi
12.1 n nguồn cảm hứng|ns thành tựu|n lòng dũng cảm|n cái chết|a thành công
12.2 a thuộc văn hóa|n sự phổ biến|ns điểm giống nhau|a đa văn hóa|n sự bối rối
12.3 a dùng lại được|n sự nhiễm bẩn|n bao bì|d về mặt môi trường, bổ nghĩa cho friendly|n việc tái chế
12.4 n sự phát triển|n nạn thất nghiệp|a đáng tin cậy|d dần dần|a giá phải chăng
12.5 ns đơn ứng tuyển|a bõ công, đáng làm|ps nhân viên|n kinh nghiệm|a không được trả lương
12.6 n sự can thiệp|a được cá nhân hóa|n sự phát triển|n bản phân tích|n sự an toàn, bảo mật
12.7 a đáng tin cậy|a hấp dẫn|n sự ảnh hưởng|ps người xem|ns ấn phẩm
12.8 n sự bảo tồn|n sự tuyệt chủng|a dễ bị tổn hại|n sự phá hủy|n sự sống sót
12.9 n niềm đam mê|a hấp dẫn, đuôi -ing tả tính chất|n chuyên môn|a dễ thích nghi|n sự tự động hóa
12.10 v mở rộng, sau can|n sự quyết tâm|ps người lớn|n điều gây xao nhãng|ps người học
`;
