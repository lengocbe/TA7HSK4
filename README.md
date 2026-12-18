# Lingo · Sổ từ vựng Android

App Android học từ vựng tiếng Anh và tiếng Hoa, giao diện tiếng Việt, hoạt động ngoại tuyến. Bản cài: `output/Lingo-SoTuVung-1.16.0.apk`.

## Cập nhật 1.16.0

Thêm **Tiếng Anh 10 và 11 Global Success**: 217 và 241 mục từ/cụm từ theo Glossary cuối hai PDF, 20 Unit và 8 nhóm Review. Review theo các nhóm Unit 1–3, 4–5, 6–8, 9–10 trong sách và dùng chung tiến độ với Unit gốc. Bộ chọn lớp hiện có lớp 1–11; lớp 12 chưa có dữ liệu.

Mỗi mục mới có từ loại, nghĩa tiếng Việt được biên tập theo ngữ cảnh, trang PDF nguồn và giọng tổng hợp Anh Anh ngoại tuyến. Chưa bổ sung IPA và câu ví dụ cho lớp 10–11; thẻ học ghi rõ. Không đóng gói PDF vào APK. Giữ nguyên 20.085 mục và audio cũ; tổng mới 20.543 mục từ. Dùng cùng package và khóa ký, versionCode 17; chưa thử cài mới/cài đè trên điện thoại thật.

Dữ liệu: `content/english-grades/grade10.txt`, `grade11.txt`; dấu vết nguồn: `upper-sources.json`, `upper-source-audit.json`, `upper-ocr.json`. Tái tạo bằng `scripts/build_upper_english.py`, `scripts/generate_audio.py`, `pnpm run build:web`, `scripts/build_apk.py`. Kiểm tra giao diện/sao lưu: `tests/test_english_grades.py`; kiểm tra dữ liệu cũ, audio và chữ ký APK: `tests/test_upper_english.py`.

## Cập nhật 1.13.0

Tiếng Anh có lựa chọn **Lớp 6 · Lớp 7 · Lớp 8 · Lớp 9**. Thêm 752 mục Glossary của Global Success lớp 6 (208), lớp 8 (279), lớp 9 (265), chia 36 Unit và 12 nhóm Review. Lớp 6 gộp hai tập theo Unit 1–12. Có IPA, nghĩa tiếng Việt, trang nguồn và giọng đọc ngoại tuyến; các mục mới chưa có câu ví dụ.

Tiến độ, Kho từ, Từ hay sai, ôn đến hạn và đáp án trắc nghiệm lọc theo lớp. Giữ nguyên 18.659 mục/MP3 của 1.12.0; tổng mới 19.411 mục/MP3, 660 nhóm bài. Cùng package/khóa ký, versionCode 14; hỗ trợ sao lưu cũ. Chưa thử trên điện thoại thật. Phạm vi nguồn: `content/english-grades/README.md`.

## Cập nhật 1.12.0

Mở nhóm **HSK 5 · Luyện chuyên sâu**, đợt đầu thêm 1.300 mục từ theo 81 Unit của **HSK5词汇精讲精练.pdf**, kèm pinyin, nghĩa tiếng Việt và giọng đọc ngoại tuyến. Đây là một sách trong bộ 24 tài liệu mới; các sách còn lại đang xử lý. Chưa bổ sung bài tập hoặc câu ví dụ của bộ mới.

Giữ nguyên 17.359 mục và audio của 1.11.0; tổng app 18.659 mục/MP3, 612 nhóm bài. Cùng package/khóa ký, versionCode 13. Xem `content/hsk5-intensive/README.md` để biết phạm vi nguồn. Chưa thử cài trên điện thoại thật.

## Cập nhật 1.11.0

Thêm hai nhóm **Hán ngữ** và **Công sở** từ 7 PDF được cung cấp. Tổng **3.565 mục từ/cụm từ, 98 bài**; có pinyin, nghĩa tiếng Việt, trang nguồn và giọng đọc ngoại tuyến. Hán ngữ có sáu quyển riêng, Công sở có 22 bài. Chưa bổ sung câu ví dụ cho các mục mới.

Giữ nguyên 13.794 mục, 433 nhóm bài và âm thanh của bản 1.10.0. Tổng app: **17.359 mục/MP3 và 531 nhóm bài**. Bộ lọc, ôn đến hạn, Từ hay sai và sao lưu hỗ trợ từng quyển. Bản 1.11.0 dùng cùng package và khóa ký, versionCode 12. Kiểm thử trên Chromium và xác minh APK; chưa thử cài trên điện thoại thật. Chi tiết nguồn: `content/han-office/README.md`.

## Cập nhật 1.10.0

Thêm nhóm **Boya** riêng với sáu khóa: Sơ cấp, Trước trung cấp và Cao cấp, mỗi cấp hai tập. Tổng **4.154 mục từ / 107 bài**, có pinyin, nghĩa tiếng Việt, trang nguồn và giọng đọc ngoại tuyến. Các mục gồm từ, cấu trúc và tên riêng trong chỉ mục. Chưa có câu ví dụ bài khóa cho Boya.

**Cao cấp tập 2 chỉ có 605 mục đọc rõ, là dữ liệu một phần** vì PDF gốc có nhiều vùng chữ hỏng và thiếu chỉ mục cuối sách. App có banner trong khóa và từng bài; không đoán từ không đọc được. Cần PDF rõ hơn để hoàn thiện tập này. Xem `content/boya/README.md` và báo cáo phát hành để biết phạm vi nguồn.

Giữ nguyên toàn bộ 9.640 mục, 326 nhóm bài và MP3 của 1.9.0. Tiến độ, Từ hay sai, ôn đến hạn và sao lưu hỗ trợ từng tập Boya riêng. Cùng package và khóa ký, versionCode 11; cài mới hoặc cài đè được. Chưa thử trên điện thoại thật.

## Cập nhật 1.9.0

Thêm nhóm **HSK 3.0** bên cạnh **HSK đang có** và **Khẩu ngữ**. Năm quyển New HSK Course được chia theo 68 bài: cấp 1 (330 mục), cấp 2 (211), cấp 3 (483), cấp 4 tập 1 (392), cấp 4 tập 2 (407). Tổng thêm **1.823 mục từ theo bài**, có chữ giản thể, pinyin, nghĩa tiếng Việt, trang nguồn và giọng đọc ngoại tuyến. Bảng từ cuối từng sách xác định số bài; giữ từ mở rộng và từ lặp theo bài, không nhập phần tên riêng. Có 84 ví dụ trích tiêu đề bài có nhãn; các mục khác chưa có câu ví dụ bài khóa và được thông báo trong app.

Thẻ học, trắc nghiệm, Từ hay sai, Kho từ, Tiến độ và ôn đến hạn hỗ trợ riêng từng bộ mới. Giữ nguyên **7.817 mục/MP3 và 258 nhóm bài của 1.8.0**. Tổng app hiện tại **9.640 mục học/MP3, 326 nhóm bài**, cùng package/khóa ký, versionCode 10. Hỗ trợ cài mới hoặc cài đè và khôi phục sao lưu cũ. Chưa thử trên điện thoại thật. Chi tiết nguồn: `content/hsk30/README.md`; báo cáo phát hành: `output/BAO-CAO-HSK30-1.9.0.md`.

## Cập nhật 1.8.0

Bổ sung bốn bộ trong **Tiếng Hoa → Khẩu ngữ**: **Cơ sở · Tập trên** (12 bài), **Cơ sở · Tập dưới** (12 bài), **Trung cấp** (14 bài), **Nâng cao · 提高篇** (20 bài). Tổng thêm **1.761 từ/cụm từ và 174 mẫu câu** từ bốn PDF được cung cấp, chia theo 58 bài. Mỗi mục có chữ giản thể, pinyin, nghĩa tiếng Việt, trang nguồn và giọng đọc tổng hợp ngoại tuyến. Có hai tab Từ vựng/Mẫu câu trong từng bài, cùng các bộ lọc Kho từ, ôn đến hạn, Tiến độ và Từ hay sai.

Giữ nguyên **5.882 mục học, 200 nhóm bài và toàn bộ audio của 1.7.0**. Tổng app hiện có **7.817 mục học/MP3 và 258 nhóm bài**. Bản mới cùng package/khóa ký, versionCode 9; hỗ trợ cài mới, cài đè và sao lưu cũ. Chưa thử cài trên điện thoại thật. Phạm vi và lưu ý nguồn: `content/spoken-next/README.md`; báo cáo: `output/BAO-CAO-KHAU-NGU-1.8.0.md`.

## Cập nhật 1.7.0

Thêm **Khẩu ngữ** cạnh HSK 2–6, theo hai tập **Hán ngữ khẩu ngữ cấp tốc · Nhập môn** được cung cấp. Tập trên gồm bài 1–15, tập dưới gồm bài 16–30. Có **876 từ/cụm từ và 138 mẫu câu**, chia thành hai tab trong từng bài, kèm chữ giản thể, pinyin, nghĩa tiếng Việt và trang PDF nguồn. Giọng tổng hợp từng từ và mẫu câu được đóng gói để nghe ngoại tuyến; ví dụ phụ chưa có audio riêng. Mẫu câu là các câu/trích đoạn được chọn, không phải toàn bộ hội thoại trong sách.

Kho từ, Tiến độ, Từ hay sai và ôn đến hạn lọc riêng từng tập. Thẻ học và luyện tập theo tab Từ vựng/Mẫu câu đang chọn; đáp án trắc nghiệm cùng loại mục và cùng tập. Giữ nguyên **4.868 bản ghi từ, 170 nhóm bài và toàn bộ audio của 1.6.0**. Tổng mới **5.882 mục học/MP3 và 200 nhóm bài**. Cùng package/khóa ký, versionCode 8. Sao lưu cũ vẫn nhập được. Chưa thử cài trên điện thoại thật. Chi tiết nguồn: `content/spoken/README.md`; báo cáo: `output/BAO-CAO-KHAU-NGU-1.7.0.md`.

## Cập nhật 1.6.0

Thêm **HSK 6** bên cạnh HSK 2–5, với hai tập riêng **6.1** (bài 1–20, 922 mục từ) và **6.2** (bài 21–40, 1.041 mục từ). Tổng app có 4.868 mục từ, 170 nhóm bài học và 4.868 MP3 ngoại tuyến. Giữ nguyên toàn bộ 2.905 bản ghi từ và âm thanh của bản 1.5.0.

Từ mới lấy từ danh sách được đánh số trong hai PDF đã cung cấp, gồm từ mở rộng (*). Mỗi từ có chữ giản thể, pinyin, nghĩa tiếng Việt, câu/trích đoạn giáo trình, bản dịch và trang nguồn. Không nhập tên riêng ngoài danh sách từ mới. Từ lặp ở nhiều bài có mã riêng để theo dõi từng bài. Âm thanh tổng hợp phát từng từ; một số từ đa âm dùng cụm ngắn có chú thích. Câu ví dụ chưa có âm thanh.

Bài học, Kho từ, Tiến độ, ôn đến hạn và Từ hay sai đều hỗ trợ lọc hai tập HSK 6. Bản cài dùng package và khóa ký cũ, versionCode 7; có thể cài mới hoặc cập nhật từ bản cũ. Kiểm tra tương thích dựa trên chữ ký, metadata APK và kiểm thử Chromium; chưa thử trên điện thoại thật. Báo cáo: `output/BAO-CAO-HSK6-1.6.0.md`.

## Cập nhật 1.5.0

Thêm **HSK 2** (15 bài, 169 mục từ) và **HSK 3** (20 bài, 314 mục từ) từ hai giáo trình được cung cấp, gồm từ mở rộng được đánh số trong sách; không đưa tên riêng ngoài danh sách từ mới vào bài học. Mỗi cấp có bộ lọc Bài học, Kho từ, Tiến độ, ôn đến hạn và Từ hay sai riêng. Có pinyin, nghĩa tiếng Việt, ví dụ/trích đoạn đã đối chiếu và giọng đọc tổng hợp đóng gói sẵn. Giữ nguyên 2.422 mục từ và MP3 cũ; tổng mới 2.905 mục từ, 130 nhóm bài học. Nghĩa và bản dịch tiếng Việt được biên soạn theo ngữ cảnh; nguồn tiếng Trung được ghi trang PDF.

**Giới hạn tài liệu HSK 3:** PDF nguồn thiếu trang sách 168–169 của bài 18. Từ vựng và thứ tự bài này được khôi phục từ mục lục (PDF trang 14), đối chiếu thêm bảng từ vựng tổng hợp khi có. Thứ tự này không được trình bày là số thứ tự đã xác minh trên trang từ mới. Ví dụ dùng các trang còn lại trong sách; ba câu hoàn thành bài tập điền từ được ghi rõ **Câu bài tập đã điền đáp án**. Hai từ **万** và **嘴** chưa có ví dụ đã đối chiếu, có thông báo trên thẻ. Các từ này vẫn có nghĩa, pinyin, audio và đầy đủ cách luyện. Khi có bản PDF đầy đủ có thể bổ sung ví dụ mà giữ nguyên mã từ và tiến độ.

Bản 1.5.0 dùng cùng package/khóa ký, versionCode 6, Android 8.0 trở lên. Cài mới hoặc cài đè được; giữ tiến độ, lịch sử sai và sao lưu cũ. Chưa thử trên điện thoại thật. Chi tiết nằm trong `output/BAO-CAO-HSK23-1.5.0.md`.

## Cập nhật 1.4.0

Cuối mỗi lượt trắc nghiệm, app hiện các từ trả lời sai và nút **Luyện lại câu sai**. Lượt luyện lại chỉ gồm các từ đó, giữ cách luyện vừa dùng. **Từ hay sai** có trên Trang chủ và Kho từ, cho luyện tất cả, chọn nhiều từ hoặc luyện từng từ; lọc theo Tiếng Anh, HSK 4.1, 4.2, Luyện theo đề, HSK 5.1 và 5.2.

App lưu số lần sai và thời điểm sai gần nhất theo mã từ, ưu tiên từ sai nhiều. Trả lời đúng không xóa lịch sử. **Đã nắm vững** chuyển từ sang mục riêng và giữ lịch sử; có thể đưa về cần luyện, hoặc app tự đưa lại khi trả lời sai lần sau. Bấm lặp đáp án không tăng số lần sai. Đánh giá Quên trong thẻ học vẫn cập nhật lịch ôn, không tính là câu trắc nghiệm sai.

Lịch sử mới bắt đầu từ bản 1.4.0. Khôi phục sao lưu cũ giữ tiến độ và khởi tạo lịch sử sai rỗng; sao lưu mới giữ cả lịch sử và trạng thái nắm vững. Không suy ra lỗi trắc nghiệm cũ từ lịch ôn. Bản này giữ nguyên 2.422 mục từ và MP3 của 1.3.0, cùng package/khóa ký, versionCode 5. Cài mới hoặc cài đè bản trước đều được. Đã kiểm tra giao diện, lưu/khôi phục, tài nguyên APK và chữ ký; chưa thử cài trên điện thoại thật.

## Cập nhật 1.3.0

Trong HSK 5, chọn **Giáo trình 5.1** (723 mục từ, bài 1–18) hoặc **Giáo trình 5.2** (665 mục từ, bài 19–36). Bộ lọc bài học, kho từ, tiến độ, bài gần nhất, đáp án luyện tập và lượt ôn đến hạn đều tách theo tập. Trang chủ vẫn cho ôn chung. Từ và câu trích lấy từ giáo trình; nghĩa và bản dịch tiếng Việt được biên soạn cho ngữ cảnh. Mỗi mục có pinyin, số từ mới và trang PDF nguồn, bao gồm từ mở rộng (*), không gồm danh sách tên riêng. Ba mục dùng tiêu đề có nhãn rõ.

Giọng đọc tổng hợp nằm sẵn trong APK. Những từ đa âm như 薄, 系, 朝 được đọc trong cụm ngắn để đúng âm, có chú thích trên thẻ. Bản 1.3.0 giữ nguyên 1.757 mục cũ và mã từ, dùng cùng package/khóa ký với 1.0–1.2, versionCode 4. Cài mới hoặc cài đè đều được; không gỡ bản cũ trước khi nâng cấp. Các luồng đã kiểm tra trong Chromium và kiểm tra chữ ký, tài nguyên APK; chưa chạy trên điện thoại Android thật.

## Cập nhật 1.2.0

HSK 4 có ba lựa chọn: **Giáo trình 4.1** (bài 1–10, 309 mục từ), **Giáo trình 4.2** (bài 11–20, 311 mục từ), và **Luyện theo đề** (bộ 150 từ cũ). Từ mới gồm cả mục mở rộng (*) theo sách. Câu trích lấy từ nội dung giáo trình, kèm bản dịch tiếng Việt, pinyin và trang PDF. Giọng đọc nằm sẵn trong APK; riêng 得, 干, 倒 dùng cụm ngắn để xác định cách đọc và có chú thích trên thẻ.

Cài mới hoặc cài đè bản 1.0/1.1 đều được. Package và khóa ký giữ nguyên, versionCode tăng lên 3. Không gỡ ứng dụng trước khi cập nhật; nên xuất sao lưu tiến độ. HSK 5 và dữ liệu cũ giữ nguyên mã từ. Đã kiểm tra trên Chromium và kiểm tra chữ ký APK, chưa thử trên điện thoại Android thật.

## Nội dung và tính năng

- Tiếng Anh: 264 mục từ trọng tâm theo Glossary của **Tiếng Anh 7 Global Success**, chia đúng 12 Unit, có 4 nhóm Review. Các mục đồng nghĩa ghi chung trong sách được tách để thuận tiện nghe và luyện.
- Tiếng Hoa giản thể, mục Luyện theo đề: 150 từ/cụm từ chia 10 bài chủ đề, đối chiếu trên 13 PDF HSK 4. Có 13 bộ từ theo mã đề; tiến độ dùng chung với bài chủ đề.
- Mỗi từ có phiên âm/pinyin, loại từ, nghĩa tiếng Việt và nguồn; ví dụ hiển thị khi đã có câu đối chiếu. Ví dụ tiếng Anh được biên soạn bổ sung. Ví dụ tiếng Hoa lấy từ đề khi tìm được câu khớp; câu bổ sung ghi rõ “Ví dụ biên soạn”.
- HSK 5.1: mục riêng cạnh HSK 4, gồm 723 mục từ mới của 18 bài, theo đúng số thứ tự trong giáo trình; gồm cả từ mở rộng đánh dấu (*). Câu/trích đoạn lấy từ giáo trình, có pinyin, bản dịch tiếng Việt và trang nguồn.
- 19.411 file MP3 phát âm từ và mẫu câu, đóng gói trong APK, gồm giọng tổng hợp Anh Anh và tiếng phổ thông Trung Quốc. Không dùng giọng đọc cài trên điện thoại; không gọi dịch vụ mạng lúc học. Tốc độ bình thường hoặc chậm; hiện chưa có âm thanh cho câu ví dụ.
- Thẻ học, ẩn pinyin trước khi trả lời, bốn mức nhớ, chọn nghĩa, chọn từ theo nghĩa, nghe chọn từ, nhập từ tiếng Anh/chữ Hán.
- Lịch ôn: Quên sau 10 phút; Khó sau 1 ngày; Nhớ lần đầu 2 ngày rồi giãn khoảng hai lần; Dễ lần đầu 4 ngày rồi giãn khoảng ba lần; tối đa 365 ngày.
- Tìm kiếm bằng từ, nghĩa, IPA/pinyin; lưu từ yêu thích; tiến độ mỗi bài; mục tiêu ngày và chuỗi ngày học.
- Chế độ sáng/tối; sao lưu và khôi phục tiến độ qua file JSON.
- Không tài khoản, quảng cáo, quyền truy cập mạng, quyền microphone hoặc quyền lưu trữ rộng.

## Cài đặt

1. Chép APK vào điện thoại **Android 8.0 trở lên**.
2. Mở APK bằng ứng dụng quản lý file và cho phép ứng dụng đó cài đặt ứng dụng từ nguồn này nếu Android yêu cầu.
3. Cài rồi mở **Lingo • Sổ từ vựng**. Chọn Tiếng Anh hoặc Tiếng Hoa trên Trang chủ. Trong Tiếng Hoa, chọn HSK 2–6 hoặc Khẩu ngữ; chọn tiếp tập giáo trình nếu có.
4. Chọn bài, nhấn Học từ mới. Bấm nút loa để nghe. Mở nghĩa rồi chọn mức độ nhớ để lưu lịch ôn.

Bài học, Kho từ và Tiến độ có nút đổi ngôn ngữ, đồng thời có bộ lọc cấp và tập giáo trình. Lượt ôn đến hạn trong mỗi tập chỉ lấy từ của tập đó; ôn chung ở Trang chủ có thể gồm cả hai ngôn ngữ.

Kho từ và Bài học có nút đổi ngôn ngữ. Bài học cho phép chọn mọi Unit/bài dù Trang chủ ưu tiên bài đã học gần nhất.

Android System WebView là bộ phận hiển thị có sẵn của Android. Mã giao diện đã được chuyển đổi để tương thích cú pháp với Chromium 60 trở lên; trên máy dùng WebView rất cũ, nên cập nhật WebView nếu giao diện hiển thị bất thường.

Để nhập chữ Hán khi luyện chính tả, dùng bàn phím tiếng Trung của điện thoại. Các bài chọn đáp án và thẻ học không yêu cầu bàn phím tiếng Trung.

## Dữ liệu và cập nhật

Tiến độ lưu riêng trên máy bằng Android SharedPreferences. Đóng/mở app vẫn giữ tiến độ. Gỡ app sẽ xóa dữ liệu app; xuất sao lưu trong Cài đặt trước khi gỡ hoặc đổi điện thoại. Khôi phục yêu cầu xác nhận và kiểm tra cấu trúc file trước khi thay dữ liệu.

Khóa ký phát hành và mật khẩu ở thư mục `signing/`, được loại khỏi Git. **Giữ nguyên thư mục này** và sao lưu riêng để bản cập nhật tiếp tục dùng cùng chữ ký. Không đưa khóa này lên kho mã công khai. APK đã ký có thể gửi đến điện thoại; không cần gửi thư mục signing.

## Mã nguồn

| Đường dẫn | Vai trò |
| --- | --- |
| `android/` | Activity Android, MediaPlayer, lưu tiến độ và chọn file sao lưu |
| `www/app.js` | Logic giao diện, thẻ học, bài luyện và ôn ngắt quãng |
| `www/app.compat.js` | Bản chuyển đổi tương thích dùng trong APK |
| `www/style.css` | Giao diện điện thoại, sáng/tối |
| `www/audio/` | 5.882 file MP3 ngoại tuyến |
| `content/hsk6/` | Từ, trích đoạn, bản dịch và nguồn của 40 bài HSK 6.1/6.2 |
| `content/hsk5/` | Từ, câu trích, bản dịch và nguồn của 18 bài HSK 5.1 |
| `content/spoken/` | Từ vựng, mẫu câu và trang nguồn của 30 bài Khẩu ngữ |
| `content/english.tsv` | Nội dung tiếng Anh đã đối chiếu Glossary |
| `content/chinese.tsv` | Nội dung tiếng Hoa theo chủ đề |
| `content/catalog.json` | Dữ liệu bài học và nguồn trang PDF |
| `content/audio-manifest.json` | Văn bản, giọng, kích thước và hash của mỗi MP3 |
| `scripts/` | Chuẩn bị SDK, dữ liệu, âm thanh và build APK |
| `tests/` | Kiểm tra các luồng học, dữ liệu và âm thanh đóng gói |
| `output/` | APK, hướng dẫn và báo cáo kiểm tra |

## Build lại

Môi trường: Windows, Python 3.12+, Node.js, pnpm và JDK 17+. Máy hiện dùng JDK 23. Script build trực tiếp bằng SDK 35, không cần Android Studio hay Gradle. `JAVA_HOME` có thể dùng để chọn JDK khác.

```powershell
python -m pip install -r requirements-build.txt
pnpm install
python scripts/setup_sdk.py
python scripts/build_hsk5.py
python scripts/build_hsk4.py
python scripts/build_hsk52.py
python scripts/build_hsk23.py
python scripts/build_hsk6.py
python scripts/build_spoken.py
python scripts/build_spoken_next.py
python scripts/build_hsk30.py
# Chỉ chạy generate_audio.py nếu cần tạo mới hoặc thay đổi âm thanh:
python scripts/generate_audio.py
pnpm build:web
python scripts/build_apk.py
python tests/test_app.py
python tests/test_assets.py
python tests/test_bridge.py
python tests/test_hsk5.py
python tests/test_hsk4.py
python tests/test_hsk52.py
python tests/test_mistakes.py
python tests/test_hsk23.py
python tests/test_hsk6.py
python tests/test_spoken.py
python tests/test_spoken_next.py
python tests/test_hsk30.py
python tests/test_upgrade.py
```

`build_content.py` dùng PDF tại các đường dẫn đã cung cấp trong cuộc thảo luận. Khi chuyển dự án sang máy khác, cập nhật các đường dẫn hoặc dùng `www/data.js` và `content/catalog.json` đã tạo sẵn nếu không đổi nội dung. Để build lại APK với nội dung hiện tại, chỉ cần `pnpm build:web` và `python scripts/build_apk.py`; MP3 đã có sẵn, không cần tạo lại.

Tạo âm thanh cần mạng ở máy build; app đã cài không cần mạng. Script bỏ qua file đã khớp văn bản/giọng và tạo lại các từ thay đổi.

## Nâng cấp và phạm vi bản 1.1

Cài APK 1.1.0 đè lên 1.0.0 để giữ dữ liệu; không gỡ bản cũ. Bản phát hành dùng cùng package và khóa ký, versionCode tăng từ 1 lên 2. Nên xuất bản sao lưu trước khi cập nhật.

HSK 5.1 dùng toàn bộ 723 mục của danh sách từ mới trong 18 bài thuộc PDF đã cung cấp, không bao gồm danh sách tên riêng/từ chuyên ngành riêng biệt hoặc tập 5.2. Các từ trùng giữa bài/cấp có ID riêng để theo dõi theo bài; các mục cũ giữ nguyên ID và dữ liệu. Những phần trong ngoặc như 屋（子） được hiển thị dạng đầy đủ 屋子 và chấp nhận cả 屋 khi luyện nhập.

Sáu mục dùng trích tiêu đề có nhãn rõ; mục 投篮 ở bài 13 chưa có câu ví dụ phù hợp, được đánh dấu ngay trên thẻ. Không thay bằng câu tự viết. Bản dịch tiếng Việt được biên soạn theo câu trích; các thông tin lịch sử, số liệu và quan điểm trong câu giữ bối cảnh giáo trình.

Tiếng Anh ưu tiên bộ từ Glossary, chưa tách danh sách theo từng tiết Getting Started/Skills. Tiếng Hoa là bộ từ học được chọn từ các đề, không phải toàn bộ danh mục HSK 4 và không phải mô phỏng đầy đủ một kỳ thi. Chưa có luyện viết nét chữ, đồng bộ nhiều máy, tự thêm từ hoặc giọng đọc câu ví dụ. Các chức năng này có thể mở rộng trên nền dữ liệu hiện tại.

## Kiểm tra bản giao

- Build Java/Dex, đóng gói APK và kiểm tra chữ ký v2/v3: đạt.
- Các luồng học, ôn, trắc nghiệm, nhập từ, tìm kiếm, từ yêu thích, sáng/tối, lưu tiến độ, sao lưu và khôi phục: đạt trên Chromium, với kiểm tra chiều ngang màn hình 320–700 px.
- Giao tiếp JavaScript với các phương thức Android: đạt kiểm tra hợp đồng bằng bridge giả lập, bao gồm lần cài mới và dữ liệu trống.
- 9.640 MP3: đối chiếu hash và byte trong APK, lưu không nén để MediaPlayer mở trực tiếp; kết quả giải mã được ghi trong `output/asset-test-report.json`.
- Chưa chạy trên điện thoại Android thật. Máy ảo Android trên máy build bị lỗi khởi động ở QEMU, trước khi cài app; kiểm tra Android trực tiếp chưa thực hiện được. Phần inset Android 15 và trải nghiệm trên từng dòng điện thoại vẫn cần kiểm tra thiết bị.

- HSK 5.1: kiểm tra bộ lọc cấp học, thứ tự 723 từ, ôn đến hạn, đáp án cùng cấp, cách viết rút gọn, tiến độ và sao lưu từ bản 1.0: đạt.

Các báo cáo nằm trong `output/*-test-report.json`; ảnh giao diện được chụp từ kiểm tra Chromium, không phải ảnh điện thoại thật.
