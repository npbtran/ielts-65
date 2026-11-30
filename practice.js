// Ngân hàng luyện tập Nghe – Đọc (ghép từ src/practice-listening.js và src/practice-reading.js).
window.IELTS65_PRACTICE = {
L: (function () { var module = {};
// NGÂN HÀNG LUYỆN NGHE (10 bài × 10 câu). Đề tự soạn theo format IELTS.
// Gap: ans = [đáp án chấp nhận]; MCQ: o + a (chỉ số); chọn chữ cái: c (danh sách) + a (chữ cái).
module.exports = [
{ id: "pl01", topic: "Housing", title: "Thuê căn hộ", part: "Part 1", type: "Form completion", book: "Cambridge IELTS 13 – Test 1, Section 1 (tr. 10)",
  script: [
   ["A", "Good morning, Parkside Lettings. How can I help you?"],
   ["B", "Hi, I'm looking for a flat to rent, and a colleague of mine said you were very helpful. I didn't find you online, actually, it was her recommendation."],
   ["A", "That's nice to hear. Let me take some details. What's your surname?"],
   ["B", "It's Delaney. D, E, L, A, N, E, Y."],
   ["A", "Thank you. And which part of town are you interested in?"],
   ["B", "Well, I thought about the city centre, but it's far too noisy. Somewhere near the river would be ideal."],
   ["A", "OK. And how many bedrooms?"],
   ["B", "A one-bedroom flat would be cheaper, but my brother may come and stay for a few months, so I need two."],
   ["A", "Two bedrooms. And what's your maximum budget per month?"],
   ["B", "I told the last agency eight hundred, but I've looked at prices since then, so let's say not more than eight hundred and fifty pounds."],
   ["A", "Fine. Any particular features you're looking for?"],
   ["B", "A garden isn't necessary, but I'd really like a balcony, somewhere to sit outside in the evening."],
   ["A", "And would you prefer it furnished?"],
   ["B", "No, I've got all my own furniture, so unfurnished, please."],
   ["A", "When would you like to move in?"],
   ["B", "My current contract ends on the second of September, so from the third."],
   ["A", "And may I ask what you do for a living?"],
   ["B", "I'm a nurse at the City Hospital. I work shifts, so I can't always answer the phone."],
   ["A", "What's the best way to contact you, then? Email?"],
   ["B", "I don't check my email very often. The best way is by text."]
  ],
  groups: [{ instr: "Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.", heading: "PARKSIDE LETTINGS – CLIENT DETAILS", items: [
   { id: 1, q: "Surname: ____", ans: ["delaney"], exp: "Đánh vần D-E-L-A-N-E-Y." },
   { id: 2, q: "Preferred area: near the ____", ans: ["river"], exp: "City centre bị loại vì quá ồn." },
   { id: 3, q: "Number of bedrooms: ____", ans: ["2", "two"], exp: "Một phòng rẻ hơn nhưng em trai có thể đến ở, nên cần 2." },
   { id: 4, q: "Maximum rent per month: £ ____", ans: ["850"], exp: "800 là con số cũ; con số cuối cùng là 850." },
   { id: 5, q: "Would like a ____", ans: ["balcony"], exp: "Garden không cần thiết." },
   { id: 6, q: "Flat should be: ____", ans: ["unfurnished"], exp: "Đã có đồ nội thất riêng." },
   { id: 7, q: "Moving date: ____ September", ans: ["3", "3rd", "third", "the 3rd", "the third"], exp: "Hợp đồng cũ hết ngày 2, chuyển từ ngày 3." },
   { id: 8, q: "Occupation: ____", ans: ["nurse"], exp: "I'm a nurse at the City Hospital." },
   { id: 9, q: "Best way to contact: by ____", ans: ["text", "text message"], exp: "Không hay kiểm tra email." },
   { id: 10, q: "Heard about the agency from a ____", ans: ["colleague"], exp: "Không phải tìm trên mạng." }
  ]}]
},
{ id: "pl02", topic: "Travel", title: "Đặt tour du lịch biển", part: "Part 1", type: "Note completion", book: "Cambridge IELTS 13 – Test 2, Section 1",
  script: [
   ["A", "Coastal Discovery Tours, Emma speaking."],
   ["B", "Hello. I'd like some information about your day trips, please."],
   ["A", "Certainly. Our most popular trip goes to Kelby Island. That's K, E, L, B, Y."],
   ["B", "And where does it leave from? The bus station?"],
   ["A", "No, everyone meets at the harbour. The boat leaves at a quarter past eight, so please arrive by eight."],
   ["B", "How much is it?"],
   ["A", "Last year it was thirty-eight pounds for adults, but it's now forty-two."],
   ["B", "And is lunch included?"],
   ["A", "Yes. Lunch is served in an old lighthouse on the island, which has been turned into a restaurant."],
   ["B", "Lovely. Is there anything we should bring?"],
   ["A", "We sell sun cream on board, but you must bring a waterproof jacket. The weather can change very quickly at sea."],
   ["B", "How big are the groups?"],
   ["A", "We never take more than sixteen people, so it's quite personal."],
   ["B", "I'll be bringing my children. Are there discounts?"],
   ["A", "Children under five travel free, and older children pay half price."],
   ["B", "And what do you do in the afternoon?"],
   ["A", "We go seal watching. Some people hope to see dolphins, but to be honest they're quite rare around the island."],
   ["B", "That sounds great. I'd like to book for Saturday."],
   ["A", "Lovely. Your booking reference is K, T, 4, 0, 9."]
  ],
  groups: [{ instr: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.", heading: "COASTAL DISCOVERY TOURS", items: [
   { id: 1, q: "Destination: ____ Island", ans: ["kelby"], exp: "Đánh vần K-E-L-B-Y." },
   { id: 2, q: "Meeting point: the ____", ans: ["harbour", "harbor"], exp: "Không phải bus station." },
   { id: 3, q: "Departure time: ____ am", ans: ["8.15", "8:15", "quarter past eight", "a quarter past eight"], exp: "8 giờ là giờ nên có mặt; tàu chạy 8:15." },
   { id: 4, q: "Adult ticket: £ ____", ans: ["42", "forty-two", "forty two"], exp: "38 là giá năm ngoái." },
   { id: 5, q: "Lunch in an old ____", ans: ["lighthouse"], exp: "Ngọn hải đăng đã thành nhà hàng." },
   { id: 6, q: "Bring a waterproof ____", ans: ["jacket"], exp: "Sun cream có bán trên tàu." },
   { id: 7, q: "Maximum group size: ____", ans: ["16", "sixteen"], exp: "Never more than sixteen." },
   { id: 8, q: "Children under ____ travel free", ans: ["5", "five"], exp: "Trẻ lớn hơn trả nửa giá." },
   { id: 9, q: "Afternoon activity: ____ watching", ans: ["seal"], exp: "Cá heo hiếm khi xuất hiện." },
   { id: 10, q: "Booking reference: ____", ans: ["kt409", "kt 409"], exp: "K, T, 4, 0, 9." }
  ]}]
},
{ id: "pl03", topic: "Sport & Leisure", title: "Giới thiệu trung tâm thể thao", part: "Part 2", type: "Multiple choice", book: "Cambridge IELTS 13 – Test 4, Section 2 (The Snow Centre, tr. 77)",
  script: [
   ["A", "Good evening, and welcome to Riverside Sports Centre. I'm Paul, the membership manager, and I'll explain how things work here."],
   ["A", "The centre opened in 2009. Most people think it was built for the regional games, but in fact it was paid for by the local council to replace the old swimming baths, which had become unsafe."],
   ["A", "Our opening hours have changed this month. We used to close at ten at night, and we still do on Fridays, but from Monday to Thursday we now stay open until eleven, because so many people asked for later sessions."],
   ["A", "Many of you have asked about the gym. You don't need to book a session, and you don't need your own trainer, but you do have to complete a short induction with a member of staff before your first visit. That takes about thirty minutes."],
   ["A", "For swimming, the main pool is divided into lanes. The fast lane is for experienced swimmers, but please note that the slow lane is not only for beginners; it's for anyone who prefers a gentler pace."],
   ["A", "Now, lockers. The old coin lockers have gone. We considered key cards, but in the end we chose lockers that you open with your own four-digit code."],
   ["A", "Parking is free for members, but only for up to three hours. If you stay longer, you'll need to pay at the machine by reception."],
   ["A", "Our café has been very popular. It doesn't serve hot meals in the evening, but it's well known for its fruit smoothies, which are made fresh every day."],
   ["A", "Members can bring a guest. This used to cost five pounds, and it's still five pounds at weekends, but on weekdays guests can now come in free of charge."],
   ["A", "If you'd like to cancel a class, please do it through our app. Telephone cancellations are no longer accepted, and you can't cancel at reception either."],
   ["A", "Finally, many people ask about the climbing wall. It's not new, but it has just been made taller, and next month we'll start offering evening courses for complete beginners."]
  ],
  groups: [{ instr: "Choose the correct letter, A, B or C.", items: [
   { id: 1, q: "The sports centre was built to", o: ["host a regional sports competition.", "replace an older swimming facility.", "attract new residents to the area."], a: 1, exp: "Thay thế bể bơi cũ không còn an toàn." },
   { id: 2, q: "From Monday to Thursday, the centre now closes at", o: ["10 pm.", "10.30 pm.", "11 pm."], a: 2, exp: "10 giờ chỉ còn áp dụng cho thứ Sáu." },
   { id: 3, q: "Before using the gym for the first time, members must", o: ["book a session.", "complete an induction.", "hire a personal trainer."], a: 1 },
   { id: 4, q: "What does the speaker say about the slow lane?", o: ["It is only for beginners.", "It is for anyone who prefers to swim slowly.", "It is closed in the evenings."], a: 1 },
   { id: 5, q: "The lockers are opened with", o: ["a coin.", "a key card.", "a personal code."], a: 2 },
   { id: 6, q: "Members can park free of charge for", o: ["up to two hours.", "up to three hours.", "as long as they like."], a: 1 },
   { id: 7, q: "The café is best known for its", o: ["hot evening meals.", "fresh smoothies.", "homemade cakes."], a: 1 },
   { id: 8, q: "Guests can come in free", o: ["on weekdays.", "at weekends.", "on their first visit only."], a: 0 },
   { id: 9, q: "Classes must be cancelled", o: ["by phone.", "at reception.", "using the app."], a: 2 },
   { id: 10, q: "What is happening to the climbing wall?", o: ["It has been made higher.", "It will close next month.", "It is being moved outside."], a: 0 }
  ]}]
},
{ id: "pl04", topic: "Places", title: "Bản đồ bảo tàng Harbourside", part: "Part 2", type: "Map labelling + note completion", book: "Cambridge IELTS 13 – Test 1, Section 2 (tr. 11)",
  map: `<svg viewBox="0 0 600 380" class="mapsvg" role="img" aria-label="Floor plan of Harbourside Museum, places A to H">
<rect x="10" y="10" width="580" height="340" rx="8" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>
<rect x="230" y="150" width="140" height="80" rx="6" fill="none" stroke="var(--mute)" stroke-dasharray="5 5"/><text x="300" y="195" font-size="13" text-anchor="middle" fill="var(--mute)">Main Hall</text>
<line x1="300" y1="350" x2="300" y2="230" stroke="var(--mute)" stroke-width="5" opacity=".5"/>
<text x="300" y="372" font-size="13" text-anchor="middle" font-weight="600" fill="var(--ink)">Main entrance ▲</text>
<rect x="20" y="20" width="120" height="70" fill="none" stroke="var(--line)"/><text x="80" y="60" font-size="12" text-anchor="middle" fill="var(--mute)">Stairs</text>
<rect x="470" y="20" width="110" height="70" fill="none" stroke="var(--line)"/><text x="525" y="60" font-size="12" text-anchor="middle" fill="var(--mute)">Lift</text>
<text x="34" y="340" font-size="13" font-weight="700" fill="var(--ink)">N ↑</text>
<g font-size="15" font-weight="800" text-anchor="middle" fill="var(--ink)">
<circle cx="200" cy="300" r="15" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><text x="200" y="305">A</text>
<circle cx="400" cy="300" r="15" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><text x="400" y="305">B</text>
<circle cx="120" cy="190" r="15" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><text x="120" y="195">C</text>
<circle cx="480" cy="190" r="15" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><text x="480" y="195">D</text>
<circle cx="300" cy="80" r="15" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><text x="300" y="85">E</text>
<circle cx="200" cy="110" r="15" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><text x="200" y="115">F</text>
<circle cx="400" cy="110" r="15" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><text x="400" y="115">G</text>
<circle cx="540" cy="300" r="15" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><text x="540" y="305">H</text>
</g></svg>`,
  script: [
   ["A", "Welcome to Harbourside Museum. Before you explore, let me show you around the ground floor using the plan in your leaflet. We're standing at the main entrance, at the bottom of the plan, and straight ahead of you is the Main Hall."],
   ["A", "As you walk in, the first room on your left is the cloakroom, where you can leave coats and bags. Opposite that, on your right, is the shop, which sells books and souvenirs."],
   ["A", "If you go into the Main Hall and turn right, you'll come to the café, in the middle of the east wall. It's very popular, so it's best to visit before twelve."],
   ["A", "On the other side, in the middle of the west wall, is the Children's Discovery Room. It used to be upstairs, but it moved down here last year."],
   ["A", "Our most famous exhibit, the old fishing boat, is right at the back of the building, directly behind the Main Hall, on the north wall."],
   ["A", "The toilets are in the north-east corner, between the boat gallery and the lift."],
   ["A", "Now a few other things. Audio guides are available in six languages and cost three pounds. Photography is allowed everywhere except in the map room on the first floor, because the old maps are easily damaged by light."],
   ["A", "We run free guided tours every day at two o'clock, starting from the information desk. And if you'd like to come back, an annual pass costs twenty-five pounds, which is cheaper than three single visits."]
  ],
  groups: [
   { map: true, instr: "Label the plan. Choose the correct letter, A–H.", heading: "Harbourside Museum – Ground floor", items: [
    { id: 1, q: "Cloakroom", c: "ABCDEFGH", a: "A", exp: "Phòng đầu tiên bên trái khi đi vào." },
    { id: 2, q: "Shop", c: "ABCDEFGH", a: "B", exp: "Đối diện cloakroom, bên phải." },
    { id: 3, q: "Café", c: "ABCDEFGH", a: "D", exp: "Giữa bức tường phía đông." },
    { id: 4, q: "Children's Discovery Room", c: "ABCDEFGH", a: "C", exp: "Giữa bức tường phía tây." },
    { id: 5, q: "Fishing boat gallery", c: "ABCDEFGH", a: "E", exp: "Phía sau Main Hall, tường phía bắc." },
    { id: 6, q: "Toilets", c: "ABCDEFGH", a: "G", exp: "Góc đông bắc, giữa phòng thuyền và thang máy." }
   ]},
   { instr: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.", items: [
    { id: 7, q: "Audio guides cost £ ____", ans: ["3", "three"] },
    { id: 8, q: "No photography in the ____ room", ans: ["map"] },
    { id: 9, q: "Free guided tours start at ____ o'clock", ans: ["2", "two"] },
    { id: 10, q: "Annual pass: £ ____", ans: ["25", "twenty-five", "twenty five"] }
   ]}
  ]
},
{ id: "pl05", topic: "Culture & Events", title: "Chương trình lễ hội mùa hè", part: "Part 2", type: "Matching", book: "Cambridge IELTS 13 – Test 3, Section 2 (tr. 55)",
  script: [
   ["A", "Hello everyone, I'm Kate from the Westbridge Summer Festival, and I'm here to tell you about this year's programme."],
   ["A", "We open on Friday evening with the lantern parade. Everyone is welcome to join in, and it costs nothing, although donations are appreciated."],
   ["A", "On Saturday morning there's the craft market. It's in the old corn exchange this year, so it'll go ahead even if it rains."],
   ["A", "Also on Saturday, we have the cookery workshop with a local chef. Places are very limited, only twelve per session, so you'll need to sign up quickly."],
   ["A", "Then there's the puppet show. It's aimed at children aged three to six, and it's always a favourite with families."],
   ["A", "Something we've never done before is the silent disco on the beach. It's the first time we've tried it, so we'd love to hear what you think."],
   ["A", "The open-air concert on Saturday night is free to attend. You don't need a ticket, just bring something to sit on."],
   ["A", "For the history walk on Sunday morning, you must book in advance through our website, because the guide needs to know numbers."],
   ["A", "The street food fair, also on Sunday, takes place inside the sports hall this year, because the park is being repaired."],
   ["A", "The storytelling tent is designed for younger children, with picture books and songs."],
   ["A", "And finally, the festival closes with the boat race on the river. Like several of our events, this one is free for spectators."]
  ],
  groups: [{ instr: "What does the speaker say about each event? Choose the correct letter, A–F. You may use any letter more than once.",
   box: ["A It is free.", "B It takes place indoors.", "C It has a limited number of places.", "D It is suitable for young children.", "E It is new this year.", "F Booking is required."],
   items: [
    { id: 1, q: "Lantern parade", c: "ABCDEF", a: "A", exp: "Costs nothing." },
    { id: 2, q: "Craft market", c: "ABCDEF", a: "B", exp: "In the old corn exchange, kể cả khi mưa." },
    { id: 3, q: "Cookery workshop", c: "ABCDEF", a: "C", exp: "Only twelve per session." },
    { id: 4, q: "Puppet show", c: "ABCDEF", a: "D", exp: "Children aged three to six." },
    { id: 5, q: "Silent disco", c: "ABCDEF", a: "E", exp: "First time we've tried it." },
    { id: 6, q: "Open-air concert", c: "ABCDEF", a: "A", exp: "Free to attend." },
    { id: 7, q: "History walk", c: "ABCDEF", a: "F", exp: "Must book in advance." },
    { id: 8, q: "Street food fair", c: "ABCDEF", a: "B", exp: "Inside the sports hall." },
    { id: 9, q: "Storytelling tent", c: "ABCDEF", a: "D", exp: "Designed for younger children." },
    { id: 10, q: "Boat race", c: "ABCDEF", a: "A", exp: "Free for spectators." }
   ]}]
},
{ id: "pl06", topic: "Education", title: "Thảo luận bài thuyết trình về học trực tuyến", part: "Part 3", type: "Multiple choice", book: "Cambridge IELTS 13 – Test 1, Section 3",
  script: [
   ["B", "Hi Dr Hughes. Mia and I wanted to talk about our presentation on online learning."],
   ["A", "Of course, Jack. How have you organised it?"],
   ["B", "We were going to start with the history of distance learning, but we decided that would take too long. So we're beginning with a short survey of our own classmates."],
   ["A", "Good idea. How many people did you survey?"],
   ["B", "We sent it to sixty students, but only twenty-two replied, which was a bit disappointing."],
   ["A", "That's quite normal. What surprised you in the results?"],
   ["B", "We expected people to complain about internet problems, but hardly anyone did. The main complaint was that they felt isolated from other students."],
   ["A", "Interesting. And what about the advantages?"],
   ["B", "Most people liked being able to replay lectures. Saving travel time came second, and cost wasn't mentioned much at all."],
   ["A", "Mia, you were going to look at the research literature."],
   ["B", "Yes. I found a lot of studies, but many were quite old, from before video calls became common, so I've focused on research from the last five years."],
   ["A", "Sensible. Now, how are you planning to present the survey data?"],
   ["B", "We thought about a table, but there are too many numbers. So we're going to use a few simple bar charts."],
   ["A", "Good. One thing I'd suggest is that you spend less time on description and more on explaining why students feel the way they do."],
   ["B", "OK. We'll cut the section on different software platforms then. It's not really necessary."],
   ["A", "And how will you share the work between you?"],
   ["B", "Jack will present the survey, and I'll do the literature, but we'll both answer questions at the end."],
   ["A", "Fine. When's the presentation?"],
   ["B", "It was going to be next Monday, but it's been moved to Wednesday, which gives us a bit more time to practise."]
  ],
  groups: [{ instr: "Choose the correct letter, A, B or C.", items: [
   { id: 1, q: "The students decided to begin their presentation with", o: ["the history of distance learning.", "results from their own survey.", "a demonstration of software."], a: 1 },
   { id: 2, q: "How many students replied to the survey?", o: ["22", "60", "38"], a: 0 },
   { id: 3, q: "The students were surprised that classmates mainly complained about", o: ["internet problems.", "feeling isolated.", "the cost of courses."], a: 1 },
   { id: 4, q: "The most popular advantage of online learning was", o: ["saving travel time.", "lower costs.", "being able to replay lectures."], a: 2 },
   { id: 5, q: "Mia decided to focus on research that was", o: ["recent.", "based on large surveys.", "carried out in Asia."], a: 0 },
   { id: 6, q: "The survey data will be presented using", o: ["a table.", "bar charts.", "a pie chart."], a: 1 },
   { id: 7, q: "The tutor suggests that the students should", o: ["add more description.", "explain reasons for students' feelings.", "include more statistics."], a: 1 },
   { id: 8, q: "Which section will the students remove?", o: ["software platforms", "the literature review", "the survey results"], a: 0 },
   { id: 9, q: "At the end of the presentation,", o: ["Jack will answer questions alone.", "Mia will answer questions alone.", "both students will answer questions."], a: 2 },
   { id: 10, q: "The presentation will now take place on", o: ["Monday.", "Tuesday.", "Wednesday."], a: 2 }
  ]}]
},
{ id: "pl07", topic: "Environment", title: "Dự án tái chế ở ký túc xá", part: "Part 3", type: "Flow-chart + matching", book: "Cambridge IELTS 13 – Test 2, Section 3",
  script: [
   ["A", "So, Leo, our project is about improving recycling in the student halls. Let's agree on the steps first."],
   ["B", "OK. I think we should begin by observing the bins for a week, to see what people actually throw away."],
   ["A", "Agreed. And we should photograph the bins every evening, rather than just writing notes."],
   ["B", "Then we'll interview some residents. We said ten, but I think fifteen would give us better data."],
   ["A", "Fifteen it is. After that, we design new labels for the bins, using pictures rather than words, because so many residents are international students."],
   ["B", "Then we test the labels in one building for a month."],
   ["A", "And finally we compare the amount of waste that ends up in the wrong bin, before and after."],
   ["B", "Now, sources. What about the council's annual waste report?"],
   ["A", "That's really useful. It should be our main source."],
   ["B", "And the article about recycling in Japan?"],
   ["A", "It's interesting, but the situation there is so different. Let's use it only for background in the introduction."],
   ["B", "What about the student newspaper survey?"],
   ["A", "I looked at it, and only nine people took part. We can't rely on that, so let's leave it out."],
   ["B", "The university's sustainability website?"],
   ["A", "It has the most recent figures for our campus, so I'd make that a main source too."],
   ["B", "And the TV documentary about plastic?"],
   ["A", "It's well made, but it's not really about recycling systems. I'd mention it in the background section, nothing more."]
  ],
  groups: [
   { flow: true, instr: "Complete the flow-chart. Write ONE WORD OR A NUMBER for each answer.", heading: "Recycling project: method", items: [
    { id: 1, q: "Observe the bins for one ____", ans: ["week"] },
    { id: 2, q: "Take ____ of the bins every evening", ans: ["photographs", "photos", "pictures", "photograph"] },
    { id: 3, q: "Interview ____ residents", ans: ["15", "fifteen"], exp: "Ban đầu nói 10, quyết định 15." },
    { id: 4, q: "Design new labels using ____ instead of words", ans: ["pictures", "images"] },
    { id: 5, q: "Test the labels in one building for a ____", ans: ["month"] }
   ]},
   { instr: "What do the students decide about each source? Choose A, B or C.", box: ["A use as a main source", "B use for background only", "C do not use"], items: [
    { id: 6, q: "Council's annual waste report", c: "ABC", a: "A" },
    { id: 7, q: "Article about recycling in Japan", c: "ABC", a: "B" },
    { id: 8, q: "Student newspaper survey", c: "ABC", a: "C", exp: "Chỉ có 9 người tham gia." },
    { id: 9, q: "University sustainability website", c: "ABC", a: "A" },
    { id: 10, q: "TV documentary about plastic", c: "ABC", a: "B" }
   ]}
  ]
},
{ id: "pl08", topic: "Health", title: "Bài giảng: Giấc ngủ và trí nhớ", part: "Part 4", type: "Note completion", book: "Cambridge IELTS 13 – Test 3, Section 4",
  script: [
   ["B", "Today I want to look at the relationship between sleep and memory. For a long time, sleep was seen as a period when the brain simply rests. We now know that the brain is extremely active during sleep, and that one of its most important jobs at night is to process the information we have taken in during the day."],
   ["B", "Researchers usually distinguish between two main types of sleep. The first is deep sleep, sometimes called slow-wave sleep. During this stage, information that has been stored temporarily in a part of the brain called the hippocampus is gradually transferred to the cortex, where it can be kept for much longer. You can think of the hippocampus as a kind of inbox, and the cortex as a filing cabinet."],
   ["B", "The second type is REM sleep, the stage when most dreaming happens. REM sleep seems to be particularly important for skills, that is, for learning how to do things, such as playing a musical instrument, rather than for remembering facts."],
   ["B", "One well-known experiment asked students to learn a list of word pairs in the evening. Half of them slept normally, and half stayed awake all night. The next day, the students who had slept remembered around forty per cent more words than those who hadn't."],
   ["B", "Interestingly, even short periods of sleep can help. In one study, a nap of just six minutes improved recall, although longer naps of around an hour produced bigger benefits."],
   ["B", "Timing also matters. People who studied shortly before going to bed remembered more than people who studied in the morning, probably because there was less interference from new information before sleep."],
   ["B", "What about the effect of age? Older adults tend to get less deep sleep, and this may partly explain why they find it harder to form new memories."],
   ["B", "So what are the practical implications for students? First, staying up all night before an exam is likely to be counterproductive. Second, reviewing material in the evening may be more effective than many people assume. And third, regular sleep habits matter: going to bed and getting up at the same time each day helps to protect the deep sleep that memory depends on."]
  ],
  groups: [{ instr: "Complete the notes. Write ONE WORD ONLY for each answer.", heading: "Sleep and memory", items: [
   { id: 1, q: "During sleep the brain processes ____ taken in during the day", ans: ["information"] },
   { id: 2, q: "Deep sleep is also called ____ sleep", ans: ["slow-wave", "slow wave"] },
   { id: 3, q: "Memories move from the hippocampus to the ____", ans: ["cortex"] },
   { id: 4, q: "The hippocampus is compared to an ____", ans: ["inbox"] },
   { id: 5, q: "REM sleep helps with learning ____, e.g. playing music", ans: ["skills"] },
   { id: 6, q: "Students who slept remembered about ____ per cent more word pairs", ans: ["40", "forty"] },
   { id: 7, q: "A nap of only ____ minutes improved recall", ans: ["6", "six"] },
   { id: 8, q: "Studying before bed reduces ____ from new information", ans: ["interference"] },
   { id: 9, q: "Older adults get less ____ sleep", ans: ["deep"] },
   { id: 10, q: "Regular sleep ____ protect deep sleep", ans: ["habits"] }
  ]}]
},
{ id: "pl09", topic: "History & Technology", title: "Bài giảng: Lịch sử xe đạp", part: "Part 4", type: "Note completion", book: "Cambridge IELTS 13 – Test 2, Section 4",
  script: [
   ["B", "In this lecture I'll trace the development of the bicycle, an invention that changed transport, society and even fashion."],
   ["B", "The earliest ancestor of the bicycle appeared in Germany in 1817. It was called the running machine, because it had no pedals at all. The rider sat on a wooden frame and pushed along the ground with their feet. It was invented partly in response to a shortage of horses after a series of bad harvests."],
   ["B", "In the 1860s, pedals were attached directly to the front wheel. These machines were nicknamed boneshakers, because their iron tyres made the ride extremely uncomfortable on the cobbled streets of the time."],
   ["B", "The next stage was the high-wheeler, often known in Britain as the penny-farthing. Because the pedals turned the front wheel directly, a larger wheel meant a higher speed, so front wheels became enormous. However, these bicycles were dangerous, and riding them was mainly a hobby for wealthy young men."],
   ["B", "The real breakthrough came in the 1880s with the so-called safety bicycle. It had two wheels of equal size, and the pedals drove the back wheel by means of a chain. Soon afterwards, air-filled tyres, invented by John Dunlop, made riding far more comfortable."],
   ["B", "The impact on society was remarkable. For the first time, ordinary working people could travel several miles to find work. The bicycle also played a role in the movement for women's independence, and it even changed clothing, as women began to wear looser and more practical outfits for cycling."],
   ["B", "Manufacturing the bicycle also had long-term effects on industry. Techniques such as the use of ball bearings and mass production of standard parts were later adopted by the early car industry."],
   ["B", "Today, bicycles are experiencing a revival in many cities, partly because of concerns about pollution and partly because electric bicycles have made cycling possible for people who live in hilly areas."]
  ],
  groups: [{ instr: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.", heading: "The development of the bicycle", items: [
   { id: 1, q: "First version appeared in Germany in ____", ans: ["1817"] },
   { id: 2, q: "The running machine had no ____", ans: ["pedals"] },
   { id: 3, q: "It was partly a response to a shortage of ____", ans: ["horses"] },
   { id: 4, q: "Boneshakers had ____ tyres", ans: ["iron"] },
   { id: 5, q: "High-wheelers were mainly ridden by ____ young men", ans: ["wealthy", "rich"] },
   { id: 6, q: "In the safety bicycle, a ____ drove the back wheel", ans: ["chain"] },
   { id: 7, q: "Air-filled tyres made riding more ____", ans: ["comfortable"] },
   { id: 8, q: "Workers could travel further to find ____", ans: ["work", "jobs", "employment"] },
   { id: 9, q: "Women started wearing more practical ____", ans: ["clothing", "clothes", "outfits"] },
   { id: 10, q: "Electric bikes help people in ____ areas", ans: ["hilly"] }
  ]}]
},
{ id: "pl10", topic: "Nature", title: "Bài giảng: Rạn san hô", part: "Part 4", type: "Sentence completion", book: "Cambridge IELTS 13 – Test 4, Section 4",
  script: [
   ["B", "Good morning. Today's topic is coral reefs, which are often described as the rainforests of the sea. Although they cover less than one per cent of the ocean floor, they support around a quarter of all marine species."],
   ["B", "Many people assume that coral is a kind of rock or plant, but it is actually an animal. Each coral is made up of thousands of tiny creatures called polyps, which build hard skeletons out of calcium carbonate."],
   ["B", "Corals have a close partnership with microscopic algae that live inside their tissues. The algae produce food through photosynthesis, and in return the coral provides them with shelter. The algae are also responsible for the bright colours of healthy reefs."],
   ["B", "Because of this partnership, most reef-building corals need clear, shallow water, so that enough sunlight can reach the algae."],
   ["B", "When the water becomes too warm, the coral expels the algae, and it turns white. This process is known as bleaching. A bleached coral is not dead, but if high temperatures continue for several weeks, it may starve."],
   ["B", "Rising temperatures are not the only threat. As the ocean absorbs more carbon dioxide, it becomes more acidic, which makes it harder for corals to build their skeletons. Pollution from farms, which carries fertiliser into the sea, also encourages the growth of seaweed that can smother reefs."],
   ["B", "Reefs matter to people as well as to marine life. They protect coastlines by reducing the energy of waves during storms, and they support fishing and tourism industries worth billions of dollars."],
   ["B", "There is some good news. Scientists are experimenting with growing corals in underwater nurseries and then transplanting them onto damaged reefs. Researchers are also identifying corals that are naturally more tolerant of heat, in the hope that they can be used to restore reefs in the future."]
  ],
  groups: [{ instr: "Complete the sentences. Write ONE WORD ONLY for each answer.", items: [
   { id: 1, q: "Coral reefs support about a ____ of all marine species.", ans: ["quarter"] },
   { id: 2, q: "Coral is not a plant but an ____.", ans: ["animal"] },
   { id: 3, q: "Coral is made up of tiny creatures called ____.", ans: ["polyps"] },
   { id: 4, q: "The algae give healthy reefs their bright ____.", ans: ["colours", "colors"] },
   { id: 5, q: "Most reef-building corals need clear and ____ water.", ans: ["shallow"] },
   { id: 6, q: "When corals lose their algae, the process is called ____.", ans: ["bleaching"] },
   { id: 7, q: "More acidic water makes it harder to build ____.", ans: ["skeletons"] },
   { id: 8, q: "Fertiliser encourages the growth of ____.", ans: ["seaweed"] },
   { id: 9, q: "Reefs protect coastlines by reducing the energy of ____.", ans: ["waves"] },
   { id: 10, q: "Young corals are grown in underwater ____.", ans: ["nurseries"] }
  ]}]
}
];

return module.exports; })(),
R: (function () { var module = {};
// NGÂN HÀNG LUYỆN ĐỌC (10 bài × 10 câu). Bài đọc tự soạn theo format IELTS Academic.
const TFNG = ["TRUE", "FALSE", "NOT GIVEN"], YNNG = ["YES", "NO", "NOT GIVEN"];
module.exports = [
{ id: "pr01", topic: "Environment", title: "Urban gardens", type: "True/False/Not Given + note completion", book: "Cambridge IELTS 13 – Test 1, Reading Passage 1 (Tourism New Zealand, tr. 15)",
  passage: [
   ["", "In the past two decades, community gardens have appeared on rooftops, vacant lots and even former car parks in cities around the world. Although urban farming is often presented as a recent trend, cities have always grown some of their own food. During the Second World War, for example, so-called victory gardens in Britain and the United States produced a significant share of the vegetables eaten by city residents."],
   ["", "Today's gardens have a wider range of aims. Supporters argue that they improve access to fresh food in neighbourhoods where supermarkets are scarce, a situation sometimes described as a food desert. Studies in several American cities have found that people who take part in community gardens eat more fruit and vegetables than their neighbours, although it is not clear whether gardening causes this or whether people who already eat healthily are more likely to join."],
   ["", "The environmental benefits are also debated. Plants on rooftops can reduce the temperature of buildings in summer, cutting the need for air conditioning. Gardens also absorb rainwater that would otherwise flow into overloaded drains. However, critics point out that small urban plots cannot match the efficiency of large farms, and that transporting soil, compost and water into the city has its own environmental cost."],
   ["", "Perhaps the clearest benefits are social. Many gardeners say that the main reason they take part is to meet people. In one survey in Toronto, more than two thirds of participants said they had made new friends through their garden, and a similar proportion said they felt safer in their neighbourhood. Some cities now use gardens deliberately as a way to bring together residents from different cultural backgrounds."],
   ["", "The biggest challenge is land. Because urban land is so valuable, many gardens operate on temporary agreements and may be closed when the owner decides to build. In Berlin, a well-known garden on a former airfield survived only after residents voted against development plans. Experts argue that if cities want gardens to last, they must be included in long-term planning rather than treated as a temporary use of empty space."]
  ],
  groups: [
   { instr: "Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.", items: [
    { id: 1, q: "Growing food in cities is a completely new idea.", o: TFNG, a: 1, exp: "Cities have always grown some of their own food." },
    { id: 2, q: "Victory gardens provided a large proportion of vegetables for some city residents.", o: TFNG, a: 0, exp: "A significant share of the vegetables." },
    { id: 3, q: "Research has proved that gardening makes people eat more healthily.", o: TFNG, a: 1, exp: "Not clear whether gardening causes this." },
    { id: 4, q: "Rooftop gardens can lower building temperatures in summer.", o: TFNG, a: 0 },
    { id: 5, q: "Urban gardens produce food more efficiently than large farms.", o: TFNG, a: 1, exp: "Cannot match the efficiency of large farms." },
    { id: 6, q: "Most Toronto gardeners were women.", o: TFNG, a: 2, exp: "Bài không nói về giới tính." }
   ]},
   { instr: "Complete the notes. Choose ONE WORD ONLY from the passage for each answer.", items: [
    { id: 7, q: "Areas with few supermarkets are called food ____", ans: ["deserts", "desert"] },
    { id: 8, q: "Gardens absorb ____ that would overload drains", ans: ["rainwater"] },
    { id: 9, q: "Main reason many people garden: to meet ____", ans: ["people"] },
    { id: 10, q: "Berlin garden survived after residents ____ against development", ans: ["voted"] }
   ]}
  ]
},
{ id: "pr02", topic: "Work", title: "The future of the office", type: "Yes/No/Not Given + multiple choice", book: "Cambridge IELTS 13 – Test 2, Reading Passage 1 (cinnamon, tr. 37) – luyện tiếp dạng câu hỏi trong sách",
  passage: [
   ["", "When large numbers of employees were sent home to work in 2020, many commentators predicted the end of the office. Several years later, that prediction looks premature. Most large companies have settled on a hybrid model, with staff spending two or three days a week in the workplace. In my view, this compromise is likely to last, but not for the reasons usually given."],
   ["", "The standard argument for the office is that people are more productive when they are supervised. The evidence for this is weak. Many studies have found that individual tasks, such as writing reports or analysing data, are completed just as quickly at home, and sometimes faster, because there are fewer interruptions. Managers who insist on daily attendance in order to check on their staff are, I would argue, confusing presence with performance."],
   ["", "The real value of the office lies elsewhere. Junior employees, in particular, learn a great deal by overhearing how experienced colleagues handle problems, a process that is very difficult to reproduce on a video call. Young workers who have spent most of their careers at home often report that they feel less confident and less connected to their organisation."],
   ["", "Innovation is another area where physical proximity matters. Research on scientific collaboration suggests that new ideas often emerge from unplanned conversations between people from different departments. Online meetings, by contrast, tend to be scheduled, focused and limited to people who already work together."],
   ["", "This does not mean that companies should force everyone back five days a week. Long commutes impose real costs on employees, and the flexibility of remote work has allowed many parents and carers to remain in jobs they would otherwise have left. The challenge for employers is to make office days genuinely useful, by scheduling them for collaboration and training rather than for tasks that could be done anywhere."],
   ["", "Ultimately, the office is unlikely to disappear, but its purpose is changing. It is becoming less a place where work is done and more a place where people learn from each other."]
  ],
  groups: [
   { instr: "Do the following statements agree with the views of the writer? Choose YES, NO or NOT GIVEN.", items: [
    { id: 1, q: "Predictions that offices would disappear were made too early.", o: YNNG, a: 0, exp: "That prediction looks premature." },
    { id: 2, q: "Employees work more efficiently when a manager can see them.", o: YNNG, a: 1, exp: "The evidence for this is weak; confusing presence with performance." },
    { id: 3, q: "Reports are often written faster at home.", o: YNNG, a: 0 },
    { id: 4, q: "Video calls are a good substitute for learning from colleagues in person.", o: YNNG, a: 1 },
    { id: 5, q: "Hybrid working has reduced company profits.", o: YNNG, a: 2 },
    { id: 6, q: "Companies should require staff to be in the office every day.", o: YNNG, a: 1 }
   ]},
   { instr: "Choose the correct letter, A, B, C or D.", items: [
    { id: 7, q: "According to the writer, who benefits most from being in the office?", o: ["managers", "junior employees", "parents and carers", "data analysts"], a: 1 },
    { id: 8, q: "New ideas often come from", o: ["scheduled meetings.", "individual work at home.", "unplanned conversations.", "training courses."], a: 2 },
    { id: 9, q: "The writer suggests office days should be used for", o: ["writing reports.", "collaboration and training.", "supervising staff.", "reducing commuting costs."], a: 1 },
    { id: 10, q: "What is the writer's main conclusion?", o: ["Offices will soon disappear.", "Remote work is less productive.", "The purpose of the office is changing.", "Everyone should return full-time."], a: 2 }
   ]}
  ]
},
{ id: "pr03", topic: "History & Food", title: "A short history of chocolate", type: "Matching headings + sentence completion", book: "Cambridge IELTS 13 – Test 2, Reading Passage 1 (Bringing cinnamon to Europe, tr. 37)",
  passage: [
   ["A", "Long before chocolate became a sweet treat, it was a bitter drink. The cacao tree grows naturally in the tropical forests of Central and South America, and archaeologists have found traces of cacao in pottery that is more than three thousand years old. The Olmec and later the Maya ground the roasted beans and mixed them with water, chilli and maize to make a frothy, spicy drink."],
   ["B", "For the Aztecs, who could not grow cacao in their highland capital, the beans were so valuable that they were used as money. Historical records show that a rabbit could be bought for around ten beans. Drinking chocolate was largely reserved for nobles, warriors and priests, and it played an important role in religious ceremonies."],
   ["C", "Spanish explorers brought cacao to Europe in the sixteenth century. At first, Europeans found the drink unpleasant, but once sugar and cinnamon were added in place of chilli, it became fashionable among the wealthy. Chocolate houses opened in London in the seventeenth century, where customers met to drink chocolate, discuss politics and do business."],
   ["D", "The chocolate that most people eat today is the result of a series of nineteenth-century inventions. In 1828, a Dutch chemist developed a press that separated cocoa butter from the beans, producing a powder that mixed easily with water. In 1847, a British company created the first solid chocolate bar, and in the 1870s Swiss manufacturers added condensed milk to produce milk chocolate."],
   ["E", "The growth of the chocolate industry had a darker side. Much of the world's cacao is now grown in West Africa, often on small family farms, where incomes are low and child labour remains a serious problem. Several major manufacturers have promised to end these practices, but progress has been slow."],
   ["F", "Today, scientists are also studying the health effects of chocolate. Dark chocolate contains compounds called flavanols, which may help to lower blood pressure. However, most commercial chocolate contains large amounts of sugar and fat, so researchers warn against treating it as a health food."]
  ],
  groups: [
   { instr: "Choose the correct heading for each paragraph from the list of headings.", box: ["i  A product for the rich in a new continent", "ii  Technology transforms a drink into a food", "iii  Possible benefits, with a warning", "iv  An ancient and bitter origin", "v  Currency and ceremony", "vi  The problems behind production", "vii  How cacao trees are grown"], items: [
    { id: 1, q: "Paragraph A", c: ["i", "ii", "iii", "iv", "v", "vi", "vii"], a: "iv" },
    { id: 2, q: "Paragraph B", c: ["i", "ii", "iii", "iv", "v", "vi", "vii"], a: "v" },
    { id: 3, q: "Paragraph C", c: ["i", "ii", "iii", "iv", "v", "vi", "vii"], a: "i" },
    { id: 4, q: "Paragraph D", c: ["i", "ii", "iii", "iv", "v", "vi", "vii"], a: "ii" },
    { id: 5, q: "Paragraph E", c: ["i", "ii", "iii", "iv", "v", "vi", "vii"], a: "vi" },
    { id: 6, q: "Paragraph F", c: ["i", "ii", "iii", "iv", "v", "vi", "vii"], a: "iii", exp: "Heading vii là bẫy: bài không mô tả cách trồng cây." }
   ]},
   { instr: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the passage for each answer.", items: [
    { id: 7, q: "The Aztecs used cacao beans as ____.", ans: ["money"] },
    { id: 8, q: "In Europe, sugar and ____ replaced chilli.", ans: ["cinnamon"] },
    { id: 9, q: "In 1828 a press was used to separate ____ from the beans.", ans: ["cocoa butter"] },
    { id: 10, q: "Dark chocolate contains compounds called ____.", ans: ["flavanols"] }
   ]}
  ]
},
{ id: "pr04", topic: "Health", title: "Why teenagers sleep late", type: "Matching information + summary completion", book: "Cambridge IELTS 13 – Test 3, Reading Passage 2",
  passage: [
   ["A", "Parents have long complained that teenagers stay up late and are impossible to wake in the morning. For many years, this behaviour was blamed on laziness or on the attractions of television and, later, smartphones. Research over the past three decades has shown that biology plays a much larger role than was once believed."],
   ["B", "During adolescence, the body's internal clock shifts. The hormone melatonin, which makes us feel sleepy, is released about two hours later in the evening than in younger children. As a result, a typical teenager does not feel tired until around eleven o'clock at night, even if they have been awake since early morning."],
   ["C", "At the same time, teenagers still need around nine hours of sleep a night. When school starts early, many students simply cannot get enough. Surveys in the United States suggest that fewer than one in five secondary school students sleep for eight hours or more on school nights."],
   ["D", "The consequences go beyond tiredness. Lack of sleep has been linked to poorer concentration, lower exam results, and higher rates of anxiety and depression. Sleepy teenage drivers are also more likely to have road accidents, especially in the early morning."],
   ["E", "Some schools have responded by starting the day later. In one well-known experiment in Seattle, secondary schools moved their start time from 7.50 to 8.45. Students slept on average 34 minutes longer, attendance improved, and grades in biology classes rose by four and a half per cent."],
   ["F", "Not everyone is convinced. Later start times can be expensive, because bus timetables have to be changed, and they may make it harder for students to take part in after-school sports or part-time jobs. Some parents also worry that teenagers will simply go to bed even later."],
   ["G", "Experts agree that technology does make the problem worse. The blue light from screens can delay the release of melatonin even further. Many sleep researchers therefore recommend that teenagers switch off their devices at least an hour before bed."]
  ],
  groups: [
   { instr: "Which paragraph contains the following information? Write the correct letter, A–G.", items: [
    { id: 1, q: "the results of a change to the school timetable", c: "ABCDEFG", a: "E" },
    { id: 2, q: "a link between lack of sleep and mental health", c: "ABCDEFG", a: "D" },
    { id: 3, q: "how a hormone affects teenagers' bedtimes", c: "ABCDEFG", a: "B" },
    { id: 4, q: "the financial cost of a proposed solution", c: "ABCDEFG", a: "F" },
    { id: 5, q: "an explanation that was accepted in the past", c: "ABCDEFG", a: "A" },
    { id: 6, q: "advice about using electronic devices", c: "ABCDEFG", a: "G" }
   ]},
   { instr: "Complete the summary. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.", items: [
    { id: 7, q: "Teenagers need about ____ hours of sleep each night.", ans: ["9", "nine"] },
    { id: 8, q: "In Seattle, the school day started at 8.45 instead of ____.", ans: ["7.50", "7:50"] },
    { id: 9, q: "Students slept an extra ____ minutes on average.", ans: ["34"] },
    { id: 10, q: "Blue ____ from screens can delay melatonin.", ans: ["light"] }
   ]}
  ]
},
{ id: "pr05", topic: "Science & Animals", title: "How desert ants find their way home", type: "Summary completion (word box) + TFNG", book: "Cambridge IELTS 13 – Test 3, Reading Passage 1 (The coconut palm, tr. 59)",
  passage: [
   ["", "The Sahara desert ant, Cataglyphis, faces a remarkable challenge. To find food, it must travel up to two hundred metres from its nest across featureless sand, in temperatures that can exceed fifty degrees Celsius. Having found a dead insect, it then returns home in an almost straight line, rather than retracing its winding outward route. How does it do this?"],
   ["", "Part of the answer is a kind of compass based on the sky. The ant can detect patterns of polarised light that are invisible to humans, and uses them to judge the direction it is travelling in, even when the sun itself is hidden."],
   ["", "Knowing direction is not enough, however; the ant must also know how far it has gone. In a famous experiment, Swiss researchers attached tiny stilts made from pig bristles to the legs of ants that had just reached a food source. On the way home, these ants overshot their nest. Ants whose legs had been shortened, by contrast, stopped too early. This showed that the ants measure distance by counting their steps, rather than by timing their journey."],
   ["", "Desert ants also use landmarks when they are available. When researchers placed black cylinders around a nest, the ants learnt their positions and relied on them to find the entrance. If the cylinders were moved, the ants searched in the wrong place."],
   ["", "Close to home, smell becomes important. Experiments have shown that ants can recognise the particular odour of their own nest entrance and use it during the final few centimetres of the journey."],
   ["", "These findings have attracted the interest of engineers. Some robots designed to work in places without satellite signals, such as underground or on other planets, now use navigation systems inspired by the desert ant."]
  ],
  groups: [
   { instr: "Complete the summary using the list of words below. Choose the correct word for each gap.", box: ["sun", "steps", "smell", "time", "landmarks", "polarised light", "sound", "satellites"], items: [
    { id: 1, q: "Desert ants judge direction using patterns of ____ in the sky.", c: ["sun", "steps", "smell", "time", "landmarks", "polarised light", "sound", "satellites"], a: "polarised light" },
    { id: 2, q: "They calculate distance by counting their ____.", c: ["sun", "steps", "smell", "time", "landmarks", "polarised light", "sound", "satellites"], a: "steps" },
    { id: 3, q: "They do not measure distance using ____.", c: ["sun", "steps", "smell", "time", "landmarks", "polarised light", "sound", "satellites"], a: "time" },
    { id: 4, q: "When available, they also learn the position of ____.", c: ["sun", "steps", "smell", "time", "landmarks", "polarised light", "sound", "satellites"], a: "landmarks" },
    { id: 5, q: "In the final centimetres, they rely on ____.", c: ["sun", "steps", "smell", "time", "landmarks", "polarised light", "sound", "satellites"], a: "smell" }
   ]},
   { instr: "Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.", items: [
    { id: 6, q: "The ants return to the nest along the same route they took outwards.", o: TFNG, a: 1, exp: "Almost straight line, rather than retracing." },
    { id: 7, q: "Ants on stilts walked past their nest.", o: TFNG, a: 0, exp: "Overshot their nest." },
    { id: 8, q: "The stilts experiment was carried out in Switzerland.", o: TFNG, a: 2, exp: "Researchers are Swiss, but the location is not stated." },
    { id: 9, q: "When landmarks were moved, the ants searched in the wrong place.", o: TFNG, a: 0 },
    { id: 10, q: "Ant-inspired navigation systems are already used on Mars.", o: TFNG, a: 2 }
   ]}
  ]
},
{ id: "pr06", topic: "Education", title: "Learning a second language in childhood", type: "Multiple choice + YNNG", book: "Cambridge IELTS 13 – Test 4, Reading Passage 2",
  passage: [
   ["", "It is widely believed that children learn languages more easily than adults. Parents often enrol their children in language classes at a very young age in the hope of giving them an advantage. The research, however, presents a more complicated picture than the popular view suggests."],
   ["", "There is good evidence that young children are better at acquiring native-like pronunciation. Studies of immigrants have found that those who arrived in a new country before the age of about seven usually speak without a foreign accent, while those who arrived as adults rarely do, even after many years."],
   ["", "When it comes to grammar and vocabulary, the advantage is less clear. In the short term, older learners often make faster progress, because they can use their knowledge of their first language and apply strategies such as memorising rules. A Spanish study comparing children who began English at eight with those who began at eleven found that, after the same number of classroom hours, the older group performed better."],
   ["", "The key difference seems to be the type of exposure. Young immigrant children are surrounded by the new language for many hours every day, at school and with friends. Children in a typical school programme, by contrast, may receive only two or three hours a week, which is not enough to make use of any natural advantage they may have."],
   ["", "In my opinion, this suggests that schools should be cautious about introducing foreign languages very early if they cannot provide enough teaching time or well-trained teachers. A small amount of poor-quality teaching may do little good. Resources might be better spent on more intensive programmes later, when students can benefit from more efficient learning strategies."],
   ["", "This does not mean that early language learning has no value. Young learners often develop positive attitudes towards other cultures, and they tend to be less anxious about speaking. These benefits, however, depend far more on the quality of the experience than on the age at which it begins."]
  ],
  groups: [
   { instr: "Choose the correct letter, A, B, C or D.", items: [
    { id: 1, q: "According to the passage, children who start young have a clear advantage in", o: ["grammar.", "vocabulary.", "pronunciation.", "reading."], a: 2 },
    { id: 2, q: "Immigrants who arrive as adults", o: ["usually lose their accent quickly.", "rarely lose their foreign accent.", "learn grammar more slowly.", "prefer to speak their first language."], a: 1 },
    { id: 3, q: "Older learners may progress faster at first because they", o: ["have more free time.", "are less anxious.", "can apply learning strategies.", "have better teachers."], a: 2 },
    { id: 4, q: "In the Spanish study, the group that did better", o: ["started at eight.", "started at eleven.", "had more classroom hours.", "lived abroad."], a: 1 },
    { id: 5, q: "The main problem with typical school programmes is", o: ["too little exposure.", "too much grammar.", "large classes.", "expensive materials."], a: 0 }
   ]},
   { instr: "Do the following statements agree with the views of the writer? Choose YES, NO or NOT GIVEN.", items: [
    { id: 6, q: "The popular view of children and language learning is too simple.", o: YNNG, a: 0 },
    { id: 7, q: "Schools should always introduce foreign languages as early as possible.", o: YNNG, a: 1 },
    { id: 8, q: "Poor-quality early teaching may have little benefit.", o: YNNG, a: 0 },
    { id: 9, q: "Private language schools achieve better results than state schools.", o: YNNG, a: 2 },
    { id: 10, q: "Early language learning can help children feel less nervous about speaking.", o: YNNG, a: 0 }
   ]}
  ]
},
{ id: "pr07", topic: "Technology", title: "3D printing in medicine", type: "Sentence completion + flow-chart", book: "Cambridge IELTS 13 – Test 1, Reading Passage 3",
  passage: [
   ["", "Three-dimensional printing, in which objects are built up layer by layer from a digital design, was first developed in the 1980s for making prototypes in industry. In the last twenty years, however, it has found some of its most exciting applications in medicine."],
   ["", "One of the earliest uses was in dentistry. Dental laboratories now routinely print crowns and aligners that are designed to fit an individual patient's mouth exactly, using a digital scan rather than a traditional plaster mould."],
   ["", "Surgeons have also begun to use printed models of organs to plan complex operations. Before separating twins joined at the head, for example, a medical team can print an exact copy of the shared blood vessels, allowing them to rehearse the procedure and reduce the time the patients spend under anaesthetic."],
   ["", "Perhaps the most widely used medical application is in prosthetics. A traditional artificial hand can cost thousands of dollars, which is a particular problem for children, who outgrow them quickly. Printed hands made from plastic can be produced for a fraction of the price and replaced as the child grows."],
   ["", "The process of making a printed implant typically follows several stages. First, the patient's body is scanned using CT or MRI. The scan is then converted into a three-dimensional model on a computer, and engineers adjust the design to suit the patient. The object is printed, usually in titanium or a special plastic, and finally it is sterilised before it can be used in surgery."],
   ["", "The most ambitious goal is bioprinting: using living cells as an 'ink' to create tissues and, eventually, whole organs. Researchers have already printed simple structures such as skin and cartilage. Printing a complex organ such as a kidney, however, remains a distant prospect, largely because it is extremely difficult to create the network of blood vessels that such organs need."]
  ],
  groups: [
   { instr: "Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.", items: [
    { id: 1, q: "3D printing was first used in industry to make ____.", ans: ["prototypes"] },
    { id: 2, q: "Dental crowns are now designed from a digital ____.", ans: ["scan"] },
    { id: 3, q: "Printed models allow surgeons to ____ difficult operations.", ans: ["rehearse", "plan"] },
    { id: 4, q: "Traditional artificial hands are a problem for children because they ____ them quickly.", ans: ["outgrow"] },
    { id: 5, q: "Printed hands are usually made from ____.", ans: ["plastic"] }
   ]},
   { flow: true, instr: "Complete the flow-chart. Choose ONE WORD ONLY from the passage for each answer.", heading: "Making a printed implant", items: [
    { id: 6, q: "The patient is ____ using CT or MRI", ans: ["scanned"] },
    { id: 7, q: "The scan is converted into a 3D ____", ans: ["model"] },
    { id: 8, q: "Engineers adjust the ____", ans: ["design"] },
    { id: 9, q: "The implant is printed in plastic or ____", ans: ["titanium"] },
    { id: 10, q: "Finally, the implant is ____", ans: ["sterilised", "sterilized"] }
   ]}
  ]
},
{ id: "pr08", topic: "Psychology", title: "What makes people happy?", type: "Matching features + TFNG", book: "Cambridge IELTS 13 – Test 4, Reading Passage 3",
  passage: [
   ["", "For most of the twentieth century, psychology focused on mental illness rather than on wellbeing. That began to change in the late 1990s, when Martin Seligman, then president of the American Psychological Association, called for a 'positive psychology' that would study what makes life worth living."],
   ["", "One of the most influential findings came from Ed Diener, who spent decades measuring life satisfaction in different countries. Diener found that money matters for happiness, but mainly up to the point where basic needs are met. Beyond that, extra income makes a much smaller difference."],
   ["", "Sonja Lyubomirsky proposed that happiness is shaped by three factors: genetic set point, life circumstances, and intentional activities. Her most quoted claim is that a substantial part of our happiness depends on what we choose to do, such as practising gratitude or performing acts of kindness."],
   ["", "Daniel Kahneman, a psychologist who won the Nobel Prize in economics, drew attention to the difference between how people feel from moment to moment and how they evaluate their lives as a whole. He found, for example, that people often remember a painful experience mainly by its worst moment and how it ended, rather than by how long it lasted."],
   ["", "Robert Waldinger directs one of the longest studies of adult life ever conducted, which has followed the same group of men since 1938. His conclusion is that the quality of close relationships predicts long-term health and happiness better than wealth, fame or social class."],
   ["", "Not all researchers accept these conclusions. Some critics argue that happiness questionnaires are strongly influenced by culture, since people in some countries are more willing than others to describe themselves as happy."]
  ],
  groups: [
   { instr: "Match each statement with the correct researcher, A–E.", box: ["A Martin Seligman", "B Ed Diener", "C Sonja Lyubomirsky", "D Daniel Kahneman", "E Robert Waldinger"], items: [
    { id: 1, q: "Relationships are a better predictor of wellbeing than money.", c: "ABCDE", a: "E" },
    { id: 2, q: "People judge past experiences by their most intense point and their ending.", c: "ABCDE", a: "D" },
    { id: 3, q: "Psychology should investigate what makes life worthwhile.", c: "ABCDE", a: "A" },
    { id: 4, q: "Deliberate actions can increase happiness.", c: "ABCDE", a: "C" },
    { id: 5, q: "Higher income has limited effect once basic needs are satisfied.", c: "ABCDE", a: "B" },
    { id: 6, q: "There is a difference between momentary feelings and overall life judgements.", c: "ABCDE", a: "D" }
   ]},
   { instr: "Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.", items: [
    { id: 7, q: "Psychology has always focused mainly on wellbeing.", o: TFNG, a: 1 },
    { id: 8, q: "Kahneman won a Nobel Prize in psychology.", o: TFNG, a: 1, exp: "Nobel Prize in economics." },
    { id: 9, q: "Waldinger's study has included women since it began.", o: TFNG, a: 1, exp: "Followed the same group of men." },
    { id: 10, q: "Critics believe culture can affect how people answer happiness surveys.", o: TFNG, a: 0 }
   ]}
  ]
},
{ id: "pr09", topic: "Tourism", title: "When tourism becomes too much", type: "Sentence endings + MCQ", book: "Cambridge IELTS 13 – Test 1, Reading Passage 1 (Tourism New Zealand, tr. 15)",
  passage: [
   ["", "In recent years, the word 'overtourism' has entered the vocabulary of city planners. It describes the situation in which the number of visitors to a place becomes so large that it damages the quality of life of residents and the experience of tourists themselves."],
   ["", "Venice is the best-known example. With a historic centre of fewer than fifty thousand residents, the city receives more than twenty million visitors a year. Cruise ships, which once sailed directly past St Mark's Square, were banned from the city's main canal in 2021 after years of protests about pollution and damage to foundations."],
   ["", "Barcelona has faced different pressures. The rapid growth of short-term holiday rentals pushed up rents in central neighbourhoods, forcing many long-term residents to move out. The city responded by refusing new licences for tourist flats and fining online platforms that advertised unlicensed properties."],
   ["", "Other destinations have chosen to limit numbers directly. Machu Picchu in Peru now sells timed tickets, and visitors must enter with a licensed guide. Some islands, such as those of the Galápagos, have long controlled the number of visitors in order to protect wildlife."],
   ["", "Charging tourists is another approach. Amsterdam has one of the highest tourist taxes in Europe, and Venice has introduced an entry fee for day-trippers on busy days. Supporters argue that the money can be used to maintain infrastructure, but critics doubt that a few euros will discourage many visitors."],
   ["", "Some experts believe the real solution is to spread tourists more evenly, both across the year and across different areas. Campaigns that promote lesser-known towns and off-season travel can reduce pressure on famous sites while bringing income to places that need it."]
  ],
  groups: [
   { instr: "Complete each sentence with the correct ending, A–G.", box: ["A was the result of complaints about the environment.", "B made housing more expensive for local people.", "C must be visited with an official guide.", "D may not reduce visitor numbers significantly.", "E has been used to protect animals.", "F was introduced to attract more tourists.", "G could benefit less famous places."], items: [
    { id: 1, q: "The ban on cruise ships in Venice", c: "ABCDEFG", a: "A" },
    { id: 2, q: "The growth of holiday rentals in Barcelona", c: "ABCDEFG", a: "B" },
    { id: 3, q: "Machu Picchu", c: "ABCDEFG", a: "C" },
    { id: 4, q: "Limiting visitor numbers in the Galápagos", c: "ABCDEFG", a: "E" },
    { id: 5, q: "A small tourist tax", c: "ABCDEFG", a: "D" },
    { id: 6, q: "Promoting off-season travel", c: "ABCDEFG", a: "G" }
   ]},
   { instr: "Choose the correct letter, A, B, C or D.", items: [
    { id: 7, q: "Overtourism affects", o: ["only residents.", "only tourists.", "both residents and tourists.", "mainly city planners."], a: 2 },
    { id: 8, q: "How did Barcelona respond to the problem?", o: ["It banned cruise ships.", "It stopped issuing new licences for tourist flats.", "It introduced timed tickets.", "It raised its tourist tax."], a: 1 },
    { id: 9, q: "Venice's entry fee applies to", o: ["all visitors every day.", "residents of the city.", "day-trippers on busy days.", "cruise passengers only."], a: 2 },
    { id: 10, q: "What do some experts see as the best solution?", o: ["higher taxes", "spreading visitors more evenly", "closing famous sites", "banning holiday rentals"], a: 1 }
   ]}
  ]
},
{ id: "pr10", topic: "Environment", title: "Plastic in the oceans", type: "Mixed: TFNG + summary + MCQ", book: "Cambridge IELTS 13 – Test 3, Reading Passage 3",
  passage: [
   ["", "Every year, millions of tonnes of plastic enter the world's oceans. Most of it does not come from ships but from land, carried by rivers, washed from beaches or blown from poorly managed rubbish dumps. A small number of large rivers, mainly in Asia and Africa, are thought to carry a high proportion of this waste to the sea."],
   ["", "The image most people have of ocean plastic is of floating bottles and bags. In fact, much of the plastic in the sea consists of tiny fragments known as microplastics, less than five millimetres across. Some are produced when larger items are broken down by sunlight and waves; others come from synthetic clothing, which releases fibres every time it is washed."],
   ["", "The so-called Great Pacific Garbage Patch is often described as an island of rubbish. This is misleading. Rather than a solid mass, it is an area of ocean in which the concentration of plastic is unusually high, much of it too small to be seen from a boat."],
   ["", "The effects on wildlife are well documented. Turtles mistake plastic bags for jellyfish, and seabirds feed pieces of plastic to their chicks. Less is known about the effects on human health, although microplastics have been found in seafood, salt and drinking water."],
   ["", "Cleaning up the oceans is extremely difficult. Projects that use large floating barriers to collect plastic have attracted attention, but they can only capture larger items, and they may also trap marine animals. Most scientists therefore argue that the priority must be to stop plastic reaching the sea in the first place, by improving waste collection in developing countries and reducing the use of single-use packaging."],
   ["", "There are signs of progress. More than a hundred countries have introduced bans or charges on plastic bags, and several major companies have committed to using recycled materials. Whether these measures will be enough, however, remains uncertain."]
  ],
  groups: [
   { instr: "Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.", items: [
    { id: 1, q: "Most ocean plastic comes from ships.", o: TFNG, a: 1 },
    { id: 2, q: "Washing synthetic clothes releases plastic fibres.", o: TFNG, a: 0 },
    { id: 3, q: "The Great Pacific Garbage Patch is a solid floating island.", o: TFNG, a: 1 },
    { id: 4, q: "Microplastics have been proven to cause cancer in humans.", o: TFNG, a: 2, exp: "Less is known about the effects on human health." }
   ]},
   { instr: "Complete the summary. Choose ONE WORD ONLY from the passage for each answer.", items: [
    { id: 5, q: "Microplastics are smaller than five ____.", ans: ["millimetres", "millimeters"] },
    { id: 6, q: "Larger items are broken down by sunlight and ____.", ans: ["waves"] },
    { id: 7, q: "Turtles confuse plastic bags with ____.", ans: ["jellyfish"] },
    { id: 8, q: "Floating barriers may also trap marine ____.", ans: ["animals"] }
   ]},
   { instr: "Choose the correct letter, A, B, C or D.", items: [
    { id: 9, q: "According to most scientists, the priority should be to", o: ["build more floating barriers.", "stop plastic entering the sea.", "study effects on human health.", "clean beaches more often."], a: 1 },
    { id: 10, q: "What is the writer's view of current measures?", o: ["They have solved the problem.", "They are a waste of money.", "It is unclear whether they will be sufficient.", "They should be abandoned."], a: 2 }
   ]}
  ]
}
];

return module.exports; })()
};
