# IELTS 5.5 → 6.5+ · Website khóa học, test đầu vào và lớp học

Trang web: https://npbtran.github.io/ielts-65/

## Có gì trong site
- **#home**: giới thiệu khóa học, hình thức học.
- **#lotrinh**: lộ trình 10 tuần (3 giai đoạn), mục tiêu từng kỹ năng, tuần học mẫu.
- **#test**: test đầu vào miễn phí, cần mã giáo viên cấp (Listening, Reading, Writing, Speaking, Vocabulary, Grammar in Use).
- **#hoc**: lớp học, học viên vào bằng mã lớp (HV-xxxxxx): bài học theo tuần, bài luyện, nộp bài tập, xem nhận xét.
- **#teacher**: lớp học & mã lớp, chấm bài tập, giáo án, mã test đầu vào, chấm test đầu vào.

Khi `config.js` chưa có thông tin Supabase, site chạy ở **chế độ thử** (mã DEMO-65 cho test, HOC-65 cho lớp học; dữ liệu chỉ lưu trên trình duyệt).

## Kết nối Supabase để dạy thật
1. Supabase (có thể dùng chung project của site IELTS Speaking): SQL Editor → dán `setup.sql` → Run.
2. Authentication → Users → Add user (email + mật khẩu của cô). Chạy:
   `insert into public.teachers(email) values ('email-cua-co');`
3. Project Settings → API: chép `Project URL` và `anon public key` vào `config.js`.
4. Mở `#teacher`, đăng nhập, tạo lớp và cấp mã.

## Sửa nội dung bài học
Toàn bộ bài học nằm trong `lessons.js`. Tuần 1 đã soạn đầy đủ; tuần 2–10 là khung bài.

## Lưu ý
- Đáp án L/R/V/G nằm trong mã nguồn trang.
- Listening mặc định dùng giọng đọc của trình duyệt; có thể dán link mp3 tự thu âm vào `LISTENING_AUDIO` trong `config.js`.
- Đề là đề luyện tập tự soạn; số liệu Writing Task 1 là số liệu minh họa.
