const fs = require('fs');

const template = fs.readFileSync('c:/Users/4-410/Desktop/new/detail.html', 'utf-8');

const movies = [
    {
        id: "lalaland",
        img: "https://mblogthumb-phinf.pstatic.net/MjAxNzAxMTdfMjcx/MDAxNDg0NjMyMzY1NTE5.Se3DarDUe06FmIIRxnzq4ZUMXBohi_vo9bggKYtvUB4g.1e3VagLIM5K7xDje0NTorE98HfrHGl_YcL7QVuPLN-Mg.PNG.slivermoon85/LALA_LAND-1.png?type=w800",
        title: "라라랜드 (La La Land) 한정판 OST 포함 패키지",
        authors: "데이미언 셔젤 (감독) | 라이언 고슬링, 엠마 스톤 (주연) | 2016년 개봉",
        tags_html: `<span class="tag">#로맨스</span>
                        <span class="tag">#뮤지컬</span>
                        <span class="tag">#음악</span>
                        <span class="tag">#명작</span>
                        <span class="tag">#LA</span>
                        <span class="tag hidden-tag" style="display:none;">#꿈</span>
                        <span class="tag hidden-tag" style="display:none;">#명곡</span>
                        <button class="tag-more-btn" onclick="this.parentElement.querySelectorAll('.hidden-tag').forEach(t => t.style.display='inline-block'); this.style.display='none';">+ 더보기</button>`,
        val_strike: "29,800원",
        val_sell: "25,000원",
        plot: `<h3>작품소개 및 줄거리</h3>
                    <p><strong style="font-size:18px; color:var(--primary-color);">"꿈을 꾸는 바보들을 위하여"</strong></p>
                    <p>꿈을 꾸는 사람들을 위한 별들의 도시 '라라랜드'.</p>
                    <p>재즈 피아니스트 '세바스찬'과 배우 지망생 '미아'는 인생에서 가장 혼란스럽고 빛나는 순간 어느 로맨틱한 파티에서 만난다.</p>
                    <p>서로의 무대를 완성해가는 두 사람의 아름다운 음악과 사랑의 과정이 눈과 귀를 황홀하게 해준다.</p>`
    },
    {
        id: "dune",
        img: "https://i.namu.wiki/i/1ZOJDCSjLBR4E0u7zMvv1puGcSQ_GhvjLnvO4lYOnnVWch8LBNMQKvjislmbYghU4kjS_2E0Kz-_3e7NmiovVw.webp",
        title: "듄 (Dune: Part One) 블루레이 초회한정판 아웃케이스",
        authors: "드니 빌뇌브 (감독) | 티모시 샬라메 (주연) | 2021년 개봉",
        tags_html: `<span class="tag">#SF</span>
                        <span class="tag">#우주오페라</span>
                        <span class="tag">#모험</span>
                        <span class="tag">#명작</span>
                        <span class="tag">#아라키스</span>
                        <span class="tag hidden-tag" style="display:none;">#압도적영상미</span>
                        <button class="tag-more-btn" onclick="this.parentElement.querySelectorAll('.hidden-tag').forEach(t => t.style.display='inline-block'); this.style.display='none';">+ 더보기</button>`,
        val_strike: "35,000원",
        val_sell: "31,500원",
        plot: `<h3>작품소개 및 줄거리</h3>
                    <p><strong style="font-size:18px; color:var(--primary-color);">"스파이스를 지배하는 자가 우주를 지배한다"</strong></p>
                    <p>우주에서 가장 비싼 물질인 스파이스의 유일한 생산지 아라키스(모래행성).</p>
                    <p>아트레이데스 가문의 후계자 폴은 예지력을 지닌 채 성장하며 위대한 운명을 맞이하게 되지만, 황제의 질투와 거대한 음모 속에서 가문은 멸망의 위기에 처하게 되는데.</p>
                    <p>경이로운 우주와 압도적 영상 화질을 4K로 만나보자.</p>`
    },
    {
        id: "titanic",
        img: "https://i.namu.wiki/i/J-AwFq-6xzVxDQpE3q3CwCL_QBzYfL6MPINXL1kWPeNlZXWNjayXfzXqqyi8luo4m4GM9Bsh_nhy9Ig3m5a8FQ.webp",
        title: "타이타닉 (Titanic) 25주년 리마스터링 합본 CD",
        authors: "제임스 카메론 (감독) | 레오나르도 디카프리오, 케이트 윈슬렛 (주연) | 1998년 개봉",
        tags_html: `<span class="tag">#로맨스</span>
                        <span class="tag">#재난</span>
                        <span class="tag">#실화바탕</span>
                        <span class="tag">#명작</span>
                        <span class="tag">#제임스카메론</span>
                        <span class="tag hidden-tag" style="display:none;">#세기의사랑</span>
                        <button class="tag-more-btn" onclick="this.parentElement.querySelectorAll('.hidden-tag').forEach(t => t.style.display='inline-block'); this.style.display='none';">+ 더보기</button>`,
        val_strike: "30,000원",
        val_sell: "25,000원",
        plot: `<h3>작품소개 및 줄거리</h3>
                    <p><strong style="font-size:18px; color:var(--primary-color);">"세기를 초월한 가슴 시린 사랑"</strong></p>
                    <p>우연한 기회로 티켓을 구해 타이타닉호에 올라탄 자유로운 영혼의 화가 '잭'.</p>
                    <p>막강한 재력의 약혼자와 함께 1등실에 승선한 귀족 여인 '로즈'. 두 사람은 배 안에서 운명처럼 사랑에 빠지게 되는데...</p>
                    <p>25주년 기념 완전히 새로워진 4K 리마스터링 퀄리티!</p>`
    },
    {
        id: "deadpool",
        img: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
        title: "데드풀 4K 스틸북 풀슬립",
        authors: "팀 밀러 (감독) | 라이언 레이놀즈 (주연) | 마블스튜디오",
        tags_html: `<span class="tag rated-19">#+19</span>
                        <span class="tag">#액션</span>
                        <span class="tag">#코미디</span>
                        <span class="tag">#안티히어로</span>
                        <span class="tag hidden-tag" style="display:none;">#마블</span>
                        <span class="tag hidden-tag" style="display:none;">#제4의벽선넘기</span>
                        <button class="tag-more-btn" onclick="this.parentElement.querySelectorAll('.hidden-tag').forEach(t => t.style.display='inline-block'); this.style.display='none';">+ 더보기</button>`,
        val_strike: "40,000원",
        val_sell: "33,000원",
        plot: `<h3>작품소개 및 줄거리</h3>
                    <p><strong style="font-size:18px; color:var(--primary-color);">"끝내주는 안티히어로의 탄생!"</strong></p>
                    <p>불치병 치료를 위해 비밀 실험에 참여한 후, 강력한 힐링팩터를 지닌 슈퍼히어로 데드풀로 거듭난 웨이드 윌슨.</p>
                    <p>흉측하게 일그러진 얼굴을 숨긴 채 자신을 이 따위로 만든 놈을 찾아 복수하러 떠난다!</p>
                    <p>제4의 벽을 넘나드는 드립과 시원시원하고 거침없는 액션 명작!</p>`
    },
    {
        id: "cyberpunk",
        img: "https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
        title: "사이버펑크 컬렉션 4K 세트",
        authors: "워쇼스키 자매 (감독) | 키아누 리브스 (주연)",
        tags_html: `<span class="tag">#SF</span>
                        <span class="tag">#액션</span>
                        <span class="tag">#사이버펑크</span>
                        <span class="tag">#철학적</span>
                        <span class="tag hidden-tag" style="display:none;">#명작</span>
                        <span class="tag hidden-tag" style="display:none;">#키아누리브스</span>
                        <button class="tag-more-btn" onclick="this.parentElement.querySelectorAll('.hidden-tag').forEach(t => t.style.display='inline-block'); this.style.display='none';">+ 더보기</button>`,
        val_strike: "109,000원",
        val_sell: "89,000원",
        plot: `<h3>작품소개 및 줄거리</h3>
                    <p><strong style="font-size:18px; color:var(--primary-color);">"파란 약을 먹을 것인가, 빨간 약을 먹을 것인가"</strong></p>
                    <p>인간 통제용 가상현실인 '매트릭스' 안에서 진정한 현실을 깨닫게 되는 사이버펑크 세계관.</p>
                    <p>SF 장르의 바이블로 불리는 전설적인 시리즈를 콜렉터스 4K 화질로 감상하세요.</p>`
    }
];

movies.forEach(m => {
    let new_html = template;
    new_html = new_html.replace(/<img src="[^"]*" alt="[^\"]*" class="detail-cover">/, `<img src="${m.img}" alt="${m.title}" class="detail-cover">`);
    new_html = new_html.replace(/<title>.*?<\/title>/, `<title>NO24 MOVIE - ${m.title}</title>`);
    new_html = new_html.replace(/<h2>.*?<\/h2>/, `<h2>${m.title}</h2>`);
    new_html = new_html.replace(/<p class="authors">.*?<\/p>/, `<p class="authors">${m.authors}</p>`);
    new_html = new_html.replace(/<div class="movie-tags" style="margin-top: 15px;">[\s\S]*?<\/div>/, `<div class="movie-tags" style="margin-top: 15px;">\n${m.tags_html}\n</div>`);
    new_html = new_html.replace(/<span class="val strike">.*?<\/span>/, `<span class="val strike">${m.val_strike}</span>`);
    new_html = new_html.replace(/<span class="val sell-price">.*?<span/, `<span class="val sell-price">${m.val_sell} <span`);
    new_html = new_html.replace(/총 상품금액 별도 <strong.*?>.*?<\/strong>/, `총 상품금액 별도 <strong style="color:var(--primary-color);">${m.val_sell}</strong>`);
    new_html = new_html.replace(/<div class="movie-plot">[\s\S]*?<\/div>/, `<div class="movie-plot">\n${m.plot}\n</div>`);
    
    fs.writeFileSync(`c:/Users/4-410/Desktop/new/detail_${m.id}.html`, new_html, 'utf-8');
});

// Update links
const update_links = (filepath) => {
    let content = fs.readFileSync(filepath, 'utf-8');
    const link_map = [
        {alt: 'alt="라라랜드"', file: 'detail_lalaland.html'},
        {alt: 'alt="듄"', file: 'detail_dune.html'},
        {alt: 'alt="타이타닉"', file: 'detail_titanic.html'},
        {alt: 'alt="SF영화커버"', file: 'detail_cyberpunk.html'},
        {alt: 'alt="액션오락"', file: 'detail_deadpool.html'}
    ];
    
    link_map.forEach(mapping => {
        let parts = content.split(mapping.alt);
        if (parts.length > 1) {
            for (let i=0; i<parts.length-1; i++) {
                let idx = parts[i].lastIndexOf('detail.html');
                if (idx !== -1) {
                    parts[i] = parts[i].substring(0, idx) + mapping.file + parts[i].substring(idx + 11);
                }
            }
            content = parts.join(mapping.alt);
        }
    });

    fs.writeFileSync(filepath, content, 'utf-8');
};

update_links('c:/Users/4-410/Desktop/new/foreign.html');
update_links('c:/Users/4-410/Desktop/new/4k_bluray.html');
update_links('c:/Users/4-410/Desktop/new/index.html');

console.log("Success");
