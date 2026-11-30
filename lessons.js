// NỘI DUNG KHÓA HỌC IELTS 5.5 → 6.5+ (10 tuần × 3 buổi)
// Mỗi buổi: goals (mục tiêu), teach (giáo án: [phút, hoạt động]), notes (ghi chú GV),
// content (khối nội dung cho học viên), practice (bài luyện chấm ngay), homework (bài về nhà).
// Khối nội dung: {t:"p", x:"đoạn văn"} · {t:"h", x:"tiêu đề nhỏ"} · {t:"ul", x:[...]} ·
// {t:"table", head:[...], rows:[[...]]} · {t:"tip", x:"mẹo"} · {t:"model", x:"bài mẫu (tiếng Anh)"}
// homework.kind: "writing" (nộp bài viết) · "speaking" (nộp ghi âm) · "task" (báo cáo ngắn)
window.IELTS65_LESSONS = [
{ w: 1, phase: "Vững nền band 6", topic: "Education", lessons: [
 { id: "w1a", skill: "Listening & Reading", title: "Listening Part 1 và Reading: Skim, Scan, True/False/Not Given",
   goals: ["Nhận biết 5 bẫy thường gặp ở Listening Part 1", "Phân biệt TRUE, FALSE và NOT GIVEN bằng quy tắc 3 câu hỏi", "Skim một bài đọc 700 từ trong 3 phút"],
   teach: [[10, "Khởi động: đọc chính tả 10 tên riêng và số (bẫy 13/30, 15/50, G/J, A/E/I)"], [20, "Listening Part 1: phân tích câu hỏi trước khi nghe, đoán loại từ cần điền"], [15, "Làm 1 đề Part 1 có hẹn giờ, chữa theo transcript, đánh dấu bẫy"], [10, "Reading: skim (câu đầu đoạn) và scan (tên, số, từ in hoa)"], [25, "True/False/Not Given: quy tắc 3 câu hỏi, làm 7 câu, chữa từng câu"], [10, "Tổng kết, giao bài về nhà, mở bài luyện trên web"]],
   notes: "Học viên 5.5 thường nhầm FALSE và NOT GIVEN. Yêu cầu học viên gạch chân bằng chứng trong bài đọc cho mọi đáp án TRUE/FALSE; nếu không gạch được thì là NOT GIVEN.",
   content: [
    { t: "h", x: "1. Listening Part 1: điền thông tin" },
    { t: "p", x: "Part 1 là cuộc hội thoại đời thường (đặt chỗ, đăng ký, hỏi thông tin). Đây là phần dễ lấy điểm nhất: học viên mục tiêu 6.5 nên đúng 9–10/10 câu." },
    { t: "ul", x: ["Đánh vần: nghe kỹ các cặp dễ nhầm A/E/I, G/J, B/V, M/N.", "Số: 13 và 30, 15 và 50 khác nhau ở trọng âm (thirTEEN và THIRty).", "Sửa thông tin: người nói đổi ý (Tuesday… actually Thursday). Đáp án là thông tin sau cùng.", "Số nhiều: thiếu 's' là sai.", "Giới hạn từ: ONE WORD AND/OR A NUMBER nghĩa là tối đa 1 từ và 1 số."] },
    { t: "tip", x: "Trong 30 giây đọc trước, viết nhanh bên cạnh mỗi chỗ trống loại thông tin cần nghe: tên, số, ngày, danh từ số ít hay số nhiều." },
    { t: "h", x: "2. Reading: Skim và Scan" },
    { t: "table", head: ["Kỹ thuật", "Mục đích", "Cách làm"], rows: [["Skim", "Nắm ý chính từng đoạn", "Đọc câu đầu (và câu cuối) mỗi đoạn, ghi 2–3 từ khóa bên lề"], ["Scan", "Tìm vị trí thông tin", "Tìm tên riêng, số, năm, từ in hoa, rồi đọc kỹ câu chứa nó"]] },
    { t: "h", x: "3. TRUE / FALSE / NOT GIVEN: quy tắc 3 câu hỏi" },
    { t: "table", head: ["Câu hỏi tự đặt", "Nếu đúng thì chọn"], rows: [["Bài đọc nói cùng ý với câu hỏi (có thể dùng từ khác)?", "TRUE"], ["Bài đọc nói điều ngược lại hoặc không thể cùng đúng?", "FALSE"], ["Bài đọc không nói gì đủ để kết luận?", "NOT GIVEN"]] },
    { t: "model", x: "Passage: The museum, which was built in 1985, did not open to the public until 1990.\nStatement 1: The museum opened to the public in 1990. → TRUE\nStatement 2: The museum opened as soon as it was built. → FALSE\nStatement 3: The museum was popular with tourists. → NOT GIVEN" },
    { t: "tip", x: "Cẩn thận với từ chỉ mức độ: all, most, some, always, only. Câu hỏi nói 'all students' trong khi bài đọc nói 'many students' thường là FALSE." }
   ],
   practice: [
    { q: "Passage: 'Most students prefer online lectures.' Statement: 'All students prefer online lectures.'", o: ["TRUE", "FALSE", "NOT GIVEN"], a: 1, exp: "'Most' khác 'all': bài đọc mâu thuẫn với câu hỏi nên chọn FALSE." },
    { q: "Passage: 'The course was introduced in 2019.' Statement: 'The course was very successful.'", o: ["TRUE", "FALSE", "NOT GIVEN"], a: 2, exp: "Bài đọc không nói gì về mức độ thành công." },
    { q: "Passage: 'Fees were reduced by half in 2020.' Statement: 'Students paid less in 2020 than before.'", o: ["TRUE", "FALSE", "NOT GIVEN"], a: 0, exp: "'Reduced by half' được diễn đạt lại thành 'paid less'." },
    { q: "Speaker: 'The meeting is on Monday… oh sorry, it's been moved to Wednesday.' Đáp án là:", o: ["Monday", "Wednesday", "Monday or Wednesday"], a: 1, exp: "Bẫy sửa thông tin: lấy thông tin sau cùng." },
    { q: "Yêu cầu: ONE WORD AND/OR A NUMBER. Đáp án nào hợp lệ?", o: ["the 15th of May", "15 May", "May the fifteenth"], a: 1, exp: "'15 May' gồm 1 số và 1 từ, đúng giới hạn." }
   ],
   homework: { kind: "task", prompt: "Làm 1 đề Listening Part 1 và 1 bài Reading có câu T/F/NG (giáo viên gửi qua Zalo). Báo cáo: số câu đúng, các câu sai thuộc bẫy nào, và 1 điều em sẽ làm khác ở lần sau." }
 },
 { id: "w1b", skill: "Writing", title: "Writing Task 2: nhận diện đề và viết mở bài",
   goals: ["Phân loại đúng 5 dạng đề Task 2", "Hiểu 4 tiêu chí chấm và yêu cầu ở band 6–7", "Viết mở bài 2 câu: diễn đạt lại đề và nêu quan điểm"],
   teach: [[10, "Khởi động: học viên đọc 5 đề, đoán dạng đề"], [20, "4 tiêu chí chấm: TR, CC, LR, GRA. So sánh đoạn văn band 5.5 và band 7"], [15, "5 dạng đề và câu trả lời bắt buộc cho từng dạng"], [25, "Mở bài: paraphrase đề (đổi từ, đổi cấu trúc) và thesis statement. Thực hành theo cặp"], [15, "Viết mở bài cho 2 đề, giáo viên chữa trực tiếp 3–4 bài"], [5, "Giao bài về nhà"]],
   notes: "Lỗi phổ biến ở 5.5: chép nguyên đề vào mở bài và không nêu quan điểm rõ. Nhấn mạnh: không trả lời đúng mọi phần của đề thì Task Response khó vượt band 5.",
   content: [
    { t: "h", x: "1. Năm dạng đề Task 2" },
    { t: "table", head: ["Dạng đề", "Dấu hiệu", "Bắt buộc phải làm"], rows: [["Opinion", "To what extent do you agree or disagree?", "Nêu rõ mức độ đồng ý ngay từ mở bài và giữ nhất quán"], ["Discuss both views", "Discuss both views and give your opinion.", "Bàn cả hai quan điểm và nêu ý kiến riêng"], ["Advantages and disadvantages", "Do the advantages outweigh the disadvantages?", "So sánh và kết luận bên nào nặng hơn"], ["Problem and solution", "What are the problems? What can be done?", "Nêu vấn đề và giải pháp tương ứng"], ["Two-part question", "Why…? Is this a positive development?", "Trả lời đủ cả hai câu hỏi"]] },
    { t: "h", x: "2. Bốn tiêu chí chấm" },
    { t: "table", head: ["Tiêu chí", "Band 6 thường", "Để lên band 7"], rows: [["Task Response", "Trả lời đề nhưng ý chưa phát triển đều", "Quan điểm rõ xuyên suốt, ý được giải thích và có ví dụ"], ["Coherence & Cohesion", "Có liên kết nhưng từ nối dùng máy móc", "Mỗi đoạn một ý trung tâm, liên kết tự nhiên"], ["Lexical Resource", "Đủ từ, có lỗi chính tả và lỗi dùng từ", "Có collocation và từ ít phổ biến, ít lỗi"], ["Grammar", "Có câu phức nhưng sai khá nhiều", "Nhiều câu không lỗi, cấu trúc đa dạng"]] },
    { t: "h", x: "3. Mở bài 2 câu" },
    { t: "ul", x: ["Câu 1: diễn đạt lại đề bằng từ đồng nghĩa và cấu trúc khác.", "Câu 2: nêu quan điểm hoặc hướng trả lời của bài.", "Độ dài: 40–60 từ. Không cần câu mở màn chung chung."] },
    { t: "model", x: "Đề: Some people believe that university education should be free for everyone. To what extent do you agree or disagree?\n\nMở bài: It is sometimes argued that higher education ought to be provided at no cost to all students. While I accept that this would widen access, I largely disagree, as fully free tuition would place an unsustainable burden on public finances." },
    { t: "tip", x: "Kiểm tra mở bài bằng 2 câu hỏi: người đọc có biết đề hỏi gì không? Người đọc có biết em trả lời thế nào không?" }
   ],
   practice: [
    { q: "'Some people think children should start school at 4. Others think 7 is better. Discuss both views and give your opinion.' Dạng đề:", o: ["Opinion", "Discuss both views", "Problem and solution", "Two-part question"], a: 1, exp: "Dấu hiệu 'Discuss both views and give your opinion'." },
    { q: "'More people are studying online. Why is this? Is it a positive development?' Dạng đề:", o: ["Advantages and disadvantages", "Opinion", "Two-part question", "Problem and solution"], a: 2, exp: "Hai câu hỏi riêng: Why? và Is it positive?" },
    { q: "Cách paraphrase tốt nhất cho 'University education should be free':", o: ["University education should be free of charge", "Higher education ought to be provided at no cost", "Free university education should be", "University should be education free"], a: 1, exp: "Đổi cả từ vựng và cấu trúc, giữ nguyên nghĩa." },
    { q: "Câu nào là thesis statement rõ ràng cho đề Opinion?", o: ["There are many opinions about this issue.", "This essay will discuss this topic.", "I strongly agree that schools should teach financial skills.", "Education is very important nowadays."], a: 2, exp: "Nêu rõ quan điểm và mức độ đồng ý." },
    { q: "Lỗi lớn nhất khiến Task Response bị giới hạn ở band 5:", o: ["Dùng từ nối quá nhiều", "Không trả lời đủ các phần của đề", "Viết 270 từ", "Không dùng thành ngữ"], a: 1, exp: "Thiếu phần trả lời là lỗi nặng nhất của tiêu chí Task Response." }
   ],
   homework: { kind: "writing", min: 120, prompt: "Viết mở bài (2 câu) cho 3 đề sau:\n1) Some people think that homework should be banned in primary schools. To what extent do you agree or disagree?\n2) Many students now choose to study abroad. What are the advantages and disadvantages of this?\n3) Some believe that exams are the best way to assess students; others prefer continuous assessment. Discuss both views and give your opinion." }
 },
 { id: "w1c", skill: "Speaking + Vocab & Grammar", title: "Speaking Part 1, từ vựng Education và câu phức",
   goals: ["Trả lời Part 1 bằng khung A-R-E, mỗi câu 2–4 câu nói", "Dùng 12 collocation chủ đề Education", "Tạo câu phức bằng because, although, which, so … that"],
   teach: [[10, "Khởi động: hỏi nhanh 5 câu Part 1, ghi âm câu trả lời ban đầu"], [15, "Khung A-R-E (Answer, Reason, Example). Nghe câu mẫu band 5 và band 7"], [20, "Từ vựng Education: collocation, luyện theo cặp"], [20, "Grammar in Use: 4 cách tạo câu phức, sửa lỗi câu đơn lặp"], [20, "Luyện Part 1 theo cặp, đổi vai giám khảo, nhận xét bằng checklist"], [5, "So sánh với bản ghi âm đầu buổi, giao bài về nhà"]],
   notes: "Học viên 5.5 thường trả lời quá ngắn (Yes, I do.) hoặc học thuộc. Khuyến khích nói tự nhiên, chấp nhận lỗi nhỏ để giữ độ trôi chảy.",
   content: [
    { t: "h", x: "1. Khung trả lời A-R-E" },
    { t: "table", head: ["Bước", "Làm gì", "Ví dụ"], rows: [["Answer", "Trả lời thẳng", "Yes, I really enjoyed secondary school."], ["Reason", "Giải thích vì sao", "mainly because I had some inspiring teachers"], ["Example", "Cho ví dụ hoặc chi tiết", "My maths teacher used to turn every lesson into a game."]] },
    { t: "model", x: "Q: Do you like your subject?\nA: Yes, I do, although it was not my first choice. I study English, which turned out to be more practical than I expected, because I can use it in almost every part of my life. For example, I now read news articles in English every morning." },
    { t: "h", x: "2. Collocation chủ đề Education" },
    { t: "table", head: ["Collocation", "Nghĩa", "Ví dụ"], rows: [["acquire knowledge", "tiếp thu kiến thức", "Students acquire knowledge faster through practice."], ["meet the requirements", "đáp ứng yêu cầu", "Few applicants meet the entry requirements."], ["drop out of school", "bỏ học", "Some teenagers drop out of school to work."], ["a well-rounded education", "nền giáo dục toàn diện", "Arts contribute to a well-rounded education."], ["rote learning", "học vẹt", "Rote learning rarely develops critical thinking."], ["tuition fees", "học phí", "Tuition fees have risen sharply."], ["hands-on experience", "kinh nghiệm thực tế", "Internships give students hands-on experience."], ["academic performance", "kết quả học tập", "Sleep affects academic performance."], ["lifelong learning", "học tập suốt đời", "Lifelong learning is essential today."], ["pursue a degree", "theo học một bằng cấp", "She decided to pursue a degree in law."], ["attend lectures", "dự giờ giảng", "He rarely attends lectures in person."], ["sit an exam", "dự thi", "I will sit the exam in March."]] },
    { t: "h", x: "3. Grammar in Use: 4 cách tạo câu phức" },
    { t: "ul", x: ["Lý do: because / since + mệnh đề → I chose English because it opens more job opportunities.", "Nhượng bộ: although / even though → Although online learning is flexible, it requires discipline.", "Mệnh đề quan hệ: which / who → I study at Can Tho University, which is in the Mekong Delta.", "Kết quả: so + adj + that → The course was so intensive that I had little free time."] },
    { t: "tip", x: "Mỗi câu trả lời Part 1 nên có ít nhất 1 câu phức. Đây là cách nhanh nhất để thể hiện 'a mix of simple and complex structures' ở band 6." }
   ],
   practice: [
    { q: "Many teenagers ____ of school to support their families.", o: ["drop out", "fall out", "go out", "leave out"], a: 0, exp: "Collocation: drop out of school." },
    { q: "Internships give students ____ experience.", o: ["hands-on", "hand-made", "handy", "handful"], a: 0, exp: "hands-on experience = kinh nghiệm thực tế." },
    { q: "____ online learning is flexible, it requires strong discipline.", o: ["Although", "Because", "Despite", "So"], a: 0, exp: "Nhượng bộ + mệnh đề: Although." },
    { q: "I study at Can Tho University, ____ is in the Mekong Delta.", o: ["which", "who", "where", "that"], a: 0, exp: "Mệnh đề quan hệ không xác định dùng which (không dùng that sau dấu phẩy)." },
    { q: "Câu trả lời Part 1 nào tốt nhất cho 'Do you like studying?'", o: ["Yes.", "Yes, I like studying very much.", "Yes, especially languages, because I enjoy communicating with people from other countries.", "Studying is an important activity for all students in the world."], a: 2, exp: "Có Answer và Reason, tự nhiên, đúng trọng tâm." }
   ],
   homework: { kind: "speaking", prompt: "Ghi âm câu trả lời (khung A-R-E, dùng ít nhất 3 collocation trong bài) cho 4 câu:\n1) What do you study?\n2) What was your favourite subject at school? Why?\n3) Do you prefer studying alone or with others?\n4) Is there anything you would like to learn in the future?" }
 }
]},
{ w: 2, phase: "Vững nền band 6", topic: "Work", lessons: [
 { id: "w2a", skill: "Listening & Reading", title: "Listening Part 2 (MCQ, nhiễu) và Reading: Yes/No/Not Given", goals: ["Loại phương án nhiễu trong MCQ", "Phân biệt T/F/NG với Y/N/NG (thông tin và quan điểm tác giả)"], teach: [[15, "Phân tích từ khóa MCQ"], [30, "Đề Part 2 + chữa nhiễu"], [35, "Y/N/NG: quan điểm tác giả"], [10, "Giao bài"]], homework: { kind: "task", prompt: "Làm 1 đề Part 2 và 1 bài Reading có Y/N/NG, báo cáo kết quả và lỗi." } },
 { id: "w2b", skill: "Writing", title: "Writing Task 2: đoạn thân bài theo PEEL", goals: ["Viết đoạn thân bài Point–Explain–Example–Link", "Phát triển ý đủ sâu, tránh liệt kê"], teach: [[20, "Phân tích đoạn band 5.5 và band 7"], [30, "Luyện PEEL"], [35, "Viết 1 đoạn, chữa"], [5, "Giao bài"]], homework: { kind: "writing", min: 150, prompt: "Viết 1 đoạn thân bài (PEEL) cho đề: Some people think it is better to work for a large company than a small one. To what extent do you agree or disagree?" } },
 { id: "w2c", skill: "Speaking + Vocab & Grammar", title: "Speaking Part 1 (xử lý câu hỏi khó), từ vựng Work, mệnh đề quan hệ", goals: ["Câu đệm tự nhiên khi cần thời gian nghĩ", "15 collocation chủ đề Work", "Mệnh đề quan hệ xác định và không xác định"], teach: [[20, "Câu đệm, paraphrase câu hỏi"], [25, "Từ vựng Work"], [25, "Mệnh đề quan hệ"], [20, "Luyện cặp"]], homework: { kind: "speaking", prompt: "Ghi âm trả lời 4 câu Part 1 chủ đề Work/Study (giáo viên gửi câu hỏi)." } }
]},
{ w: 3, phase: "Vững nền band 6", topic: "Technology", lessons: [
 { id: "w3a", skill: "Listening & Reading", title: "Listening map/plan và Reading: summary & sentence completion", goals: ["Theo dõi chỉ đường trên bản đồ", "Đoán từ loại cho chỗ trống, kiểm tra giới hạn từ"], teach: [[40, "Map labelling"], [40, "Summary completion"], [10, "Giao bài"]], homework: { kind: "task", prompt: "Làm 1 đề map và 1 bài summary completion, báo cáo kết quả." } },
 { id: "w3b", skill: "Writing", title: "Writing Task 2: hoàn chỉnh bài Opinion", goals: ["Dàn ý 4 đoạn trong 5 phút", "Viết bài Opinion 250+ từ trong 40 phút"], teach: [[15, "Lập dàn ý"], [45, "Viết bài có hẹn giờ"], [25, "Chữa và tự chấm theo checklist"], [5, "Giao bài"]], homework: { kind: "writing", min: 250, prompt: "Some people believe that technology has made our lives too complex. To what extent do you agree or disagree?" } },
 { id: "w3c", skill: "Speaking + Vocab & Grammar", title: "Speaking Part 2: ghi chú 1 phút, từ vựng Technology, câu bị động", goals: ["Ghi chú theo từ khóa trong 1 phút", "Nói đủ 1,5–2 phút", "Bị động trong Task 1 và Task 2"], teach: [[25, "Kỹ thuật ghi chú"], [20, "Từ vựng Technology"], [20, "Bị động"], [25, "Luyện Part 2"]], homework: { kind: "speaking", prompt: "Describe a piece of technology you use every day. Ghi âm 2 phút." } }
]},
{ w: 4, phase: "Chiến lược band 6.5–7", topic: "Environment", lessons: [
 { id: "w4a", skill: "Listening & Reading", title: "Listening Part 3 và Reading: Matching headings", goals: ["Theo dõi hội thoại 3 người", "Chọn heading theo ý chính, không theo từ trùng"], teach: [[40, "Part 3"], [40, "Matching headings"], [10, "Giao bài"]], homework: { kind: "task", prompt: "Làm 1 đề Part 3 và 1 bài Matching headings, báo cáo kết quả." } },
 { id: "w4b", skill: "Writing", title: "Writing Task 1: overview và biểu đồ đường", goals: ["Viết overview nêu 2 đặc điểm chính", "Ngôn ngữ xu hướng: rise, plateau, fluctuate"], teach: [[25, "Overview"], [30, "Ngôn ngữ xu hướng"], [30, "Viết bài line graph"], [5, "Giao bài"]], homework: { kind: "writing", min: 150, prompt: "Viết Task 1 cho biểu đồ đường giáo viên gửi qua Zalo." } },
 { id: "w4c", skill: "Speaking + Vocab & Grammar", title: "Speaking Part 2: kể chuyện, từ vựng Environment, câu điều kiện", goals: ["Kể chuyện có mở đầu, diễn biến, cảm nghĩ", "Thì quá khứ chính xác", "Câu điều kiện loại 1, 2, 3"], teach: [[25, "Cấu trúc kể chuyện"], [20, "Từ vựng Environment"], [20, "Câu điều kiện"], [25, "Luyện Part 2"]], homework: { kind: "speaking", prompt: "Describe a time when you helped protect the environment. Ghi âm 2 phút." } }
]},
{ w: 5, phase: "Chiến lược band 6.5–7", topic: "Health", lessons: [
 { id: "w5a", skill: "Listening & Reading", title: "Listening Part 3 (matching) và Reading: Matching information", goals: ["Matching trong Listening", "Tìm đoạn chứa thông tin cụ thể"], teach: [[40, "Listening matching"], [40, "Matching information"], [10, "Thi thử giữa khóa: hướng dẫn"]], homework: { kind: "task", prompt: "Thi thử giữa khóa Listening + Reading (giáo viên gửi đề), báo cáo điểm." } },
 { id: "w5b", skill: "Writing", title: "Writing Task 1: biểu đồ cột và bảng số liệu", goals: ["Nhóm số liệu để so sánh", "Cấu trúc so sánh số liệu chính xác"], teach: [[25, "Nhóm thông tin"], [30, "Ngôn ngữ so sánh"], [30, "Viết bài"], [5, "Giao bài"]], homework: { kind: "writing", min: 150, prompt: "Viết Task 1 cho bảng số liệu giáo viên gửi qua Zalo." } },
 { id: "w5c", skill: "Speaking + Vocab & Grammar", title: "Speaking Part 3: quan điểm và lý do, từ vựng Health, so sánh", goals: ["Trả lời Part 3 có lập luận", "Cấu trúc so sánh hơn, nhất, kép"], teach: [[25, "Mô hình trả lời Part 3"], [20, "Từ vựng Health"], [20, "So sánh"], [25, "Luyện"]], homework: { kind: "speaking", prompt: "Trả lời 3 câu Part 3 chủ đề Health (giáo viên gửi), mỗi câu khoảng 1 phút." } }
]},
{ w: 6, phase: "Chiến lược band 6.5–7", topic: "City & Transport", lessons: [
 { id: "w6a", skill: "Listening & Reading", title: "Listening Part 4 và Reading: MCQ, quan điểm tác giả", goals: ["Note completion trong bài giảng", "MCQ theo quan điểm tác giả"], teach: [[40, "Part 4"], [40, "MCQ"], [10, "Giao bài"]], homework: { kind: "task", prompt: "Làm 1 đề Part 4 và 1 bài Reading MCQ, báo cáo kết quả." } },
 { id: "w6b", skill: "Writing", title: "Writing Task 1: quy trình và bản đồ", goals: ["Mô tả quy trình bằng bị động và từ nối trình tự", "Mô tả thay đổi trên bản đồ"], teach: [[40, "Process"], [40, "Map"], [10, "Giao bài"]], homework: { kind: "writing", min: 150, prompt: "Viết Task 1 dạng process hoặc map giáo viên gửi qua Zalo." } },
 { id: "w6c", skill: "Speaking + Vocab & Grammar", title: "Speaking Part 3: suy đoán và giả định, từ vựng City, mạo từ", goals: ["Ngôn ngữ suy đoán (might, it is likely that)", "Mạo từ a, an, the và cụm danh từ"], teach: [[25, "Suy đoán"], [20, "Từ vựng City"], [20, "Mạo từ"], [25, "Luyện"]], homework: { kind: "speaking", prompt: "Describe a city you would like to visit + 2 câu Part 3. Ghi âm." } }
]},
{ w: 7, phase: "Chiến lược band 6.5–7", topic: "Media & Society", lessons: [
 { id: "w7a", skill: "Listening & Reading", title: "Listening: signposting trong bài giảng; Reading: matching features, sentence endings", goals: ["Nhận biết từ chuyển ý", "Matching features và sentence endings"], teach: [[40, "Signposting"], [40, "Matching"], [10, "Giao bài"]], homework: { kind: "task", prompt: "Làm 1 đề Reading đầy đủ 3 passage có hẹn giờ 60 phút, báo cáo điểm." } },
 { id: "w7b", skill: "Writing", title: "Writing Task 2: Discuss both views và Problem–Solution", goals: ["Cân bằng hai quan điểm", "Giải pháp gắn với vấn đề"], teach: [[40, "Discuss both views"], [40, "Problem–Solution"], [10, "Giao bài"]], homework: { kind: "writing", min: 250, prompt: "Some people think social media has a positive effect on society; others disagree. Discuss both views and give your opinion." } },
 { id: "w7c", skill: "Speaking + Vocab & Grammar", title: "Phát âm: trọng âm, ngắt cụm; từ vựng Media; câu nhấn mạnh", goals: ["Trọng âm từ và câu", "Ngắt cụm ý khi nói", "Câu chẻ (What I like most is…)"], teach: [[30, "Phát âm"], [20, "Từ vựng Media"], [15, "Câu nhấn mạnh"], [25, "Luyện"]], homework: { kind: "speaking", prompt: "Ghi âm lại bài Part 2 tuần 3, áp dụng trọng âm và ngắt cụm." } }
]},
{ w: 8, phase: "Luyện đề & sửa lỗi", topic: "Mock test 1", lessons: [
 { id: "w8a", skill: "Listening & Reading", title: "Thi thử 1: Listening + Reading và chữa đề", goals: ["Làm full test đúng giờ", "Phân tích lỗi theo dạng câu hỏi"], teach: [[90, "Thi và chữa"]], homework: { kind: "task", prompt: "Cập nhật sổ lỗi: liệt kê 10 câu sai, dạng câu hỏi và nguyên nhân." } },
 { id: "w8b", skill: "Writing", title: "Thi thử 1: Writing 60 phút", goals: ["Phân bổ 20/40 phút", "Tự soát lỗi 3 phút cuối"], teach: [[60, "Viết"], [30, "Tự chấm theo checklist"]], homework: { kind: "writing", min: 250, prompt: "Viết lại Task 2 của bài thi thử sau khi nhận nhận xét." } },
 { id: "w8c", skill: "Speaking", title: "Thi thử 1: Speaking 1-1", goals: ["Mô phỏng phòng thi", "Nhận band theo 4 tiêu chí"], teach: [[90, "Mock 1-1 theo lịch"]], homework: { kind: "speaking", prompt: "Nghe lại bản ghi thi thử, ghi âm lại 2 câu trả lời yếu nhất." } }
]},
{ w: 9, phase: "Luyện đề & sửa lỗi", topic: "Mock test 2", lessons: [
 { id: "w9a", skill: "Listening & Reading", title: "Thi thử 2 và phòng khám lỗi Listening, Reading", goals: ["Giảm lỗi lặp lại", "Chiến lược thời gian Reading"], teach: [[90, "Thi và chữa"]], homework: { kind: "task", prompt: "Làm lại các câu sai trong sổ lỗi, báo cáo." } },
 { id: "w9b", skill: "Writing", title: "Phòng khám lỗi Writing", goals: ["Sửa 5 lỗi ngữ pháp hay gặp nhất của bản thân", "Nâng Lexical Resource"], teach: [[90, "Chữa lỗi theo nhóm"]], homework: { kind: "writing", min: 250, prompt: "Viết 1 bài Task 2 có hẹn giờ 40 phút (đề giáo viên gửi)." } },
 { id: "w9c", skill: "Speaking", title: "Thi thử 2: Speaking", goals: ["Trôi chảy hơn ở Part 3"], teach: [[90, "Mock 1-1"]], homework: { kind: "speaking", prompt: "Ghi âm 1 bài Part 2 + 3 câu Part 3 (đề giáo viên gửi)." } }
]},
{ w: 10, phase: "Luyện đề & sửa lỗi", topic: "Mock test 3 & ngày thi", lessons: [
 { id: "w10a", skill: "Listening & Reading", title: "Thi thử 3 Listening + Reading", goals: ["Đạt mục tiêu 30/40"], teach: [[90, "Thi và chữa"]], homework: { kind: "task", prompt: "Báo cáo điểm thi thử 3 và so sánh với tuần 0, 5." } },
 { id: "w10b", skill: "Writing", title: "Thi thử 3 Writing và chiến lược ngày thi", goals: ["Viết đủ hai task đúng giờ"], teach: [[60, "Viết"], [30, "Chiến lược ngày thi"]], homework: { kind: "writing", min: 250, prompt: "Nộp bài Task 2 thi thử 3 để giáo viên chấm band." } },
 { id: "w10c", skill: "Speaking", title: "Thi thử 3 Speaking và tổng kết khóa", goals: ["Tự tin vào phòng thi"], teach: [[90, "Mock 1-1 và tổng kết"]], homework: { kind: "task", prompt: "Viết 3–5 câu: em đã tiến bộ ở đâu, còn cần luyện gì trước ngày thi." } }
]}
];
