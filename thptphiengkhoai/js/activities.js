const TIMETABLE_DAYS = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];
const TIMETABLE_CLASSES = ['10A1', '10A2', '10A3', '10A4', '11A1', '11A2', '11A3', '11A4', '12A1', '12A2', '12A3', '12A4'];
const TIMETABLE_SUBJECTS = ['Toán', 'Ngữ văn', 'Tiếng Anh', 'Vật lí', 'Hóa học', 'Sinh học', 'Lịch sử', 'Địa lí', 'Tin học', 'GDKT&PL'];

function buildTimetableData() {
    return {
        days: TIMETABLE_DAYS,
        rows: TIMETABLE_CLASSES.map(function (className, classIndex) {
            return {
                label: className,
                slots: TIMETABLE_DAYS.map(function (day, dayIndex) {
                    const start = (classIndex * 2 + dayIndex * 3) % TIMETABLE_SUBJECTS.length;
                    return [0, 1, 2, 3, 4].map(function (offset) {
                        return TIMETABLE_SUBJECTS[(start + offset) % TIMETABLE_SUBJECTS.length];
                    });
                })
            };
        })
    };
}

const activityData = {
    'hoc-tap': {
        title: 'Học tập và thi cử',
        intro: 'Chọn một mục bên dưới để xem chi tiết.',
        sections: [
            {
                title: 'Thời khóa biểu',
                paragraphs: [
                    'Thời khóa biểu từ thứ 2 đến thứ 6 cho các lớp 10A1 – 12A4. Dữ liệu mẫu, sẽ cập nhật theo tuần.'
                ],
                table: buildTimetableData()
            },
            {
                title: 'Lịch thi',
                paragraphs: [
                    'Lịch kiểm tra định kỳ, thi học kỳ I, học kỳ II và các kỳ thi quan trọng được thông báo trước tới học sinh và phụ huynh.',
                    'Lịch thi chi tiết đang được cập nhật.'
                ]
            },
            {
                title: 'Kết quả thi cấp trường theo từng năm',
                years: [
                    {
                        label: 'Năm học 2025 – 2026',
                        paragraphs: ['Kết quả thi cấp trường năm học 2025 – 2026 đang được cập nhật.']
                    },
                    {
                        label: 'Năm học 2024 – 2025',
                        paragraphs: ['Kết quả thi cấp trường năm học 2024 – 2025 đang được cập nhật.']
                    },
                    {
                        label: 'Năm học 2023 – 2024',
                        paragraphs: ['Kết quả thi cấp trường năm học 2023 – 2024 đang được cập nhật.']
                    }
                ]
            }
        ]
    },
    'doan-doi': {
        title: 'Hoạt động Đoàn – Đội',
        intro: 'Hoạt động của đoàn viên, thanh niên theo các ngày kỷ niệm trong năm. Bấm vào từng mốc để xem chi tiết.',
        sections: [
            {
                title: '26/3 – Ngày thành lập Đoàn TNCS Hồ Chí Minh',
                paragraphs: [
                    'Kỷ niệm Ngày thành lập Đoàn Thanh niên Cộng sản Hồ Chí Minh (26/3/1931), Đoàn trường tổ chức lễ kỷ niệm, sinh hoạt truyền thống và kết nạp đoàn viên mới.',
                    'Trong Tháng Thanh niên, các hoạt động văn nghệ, thi đua học tập và ngày hội thanh niên được tổ chức sôi nổi.'
                ]
            },
            {
                title: '15/10 – Ngày truyền thống Hội Liên hiệp Thanh niên Việt Nam',
                paragraphs: [
                    'Học sinh tham gia các hoạt động tập thể, giao lưu và rèn luyện kỹ năng do Đoàn trường phối hợp tổ chức nhân ngày truyền thống Hội LHTN Việt Nam (15/10/1956).'
                ]
            },
            {
                title: '19/5 – Kỷ niệm ngày sinh Chủ tịch Hồ Chí Minh',
                paragraphs: [
                    'Đoàn trường tổ chức sinh hoạt chuyên đề, kể chuyện về Bác và các hoạt động học tập, làm theo tấm gương đạo đức Hồ Chí Minh.'
                ]
            },
            {
                title: '22/12 – Ngày thành lập Quân đội nhân dân Việt Nam',
                paragraphs: [
                    'Các hoạt động về nguồn, thăm hỏi gia đình chính sách và giao lưu truyền thống được tổ chức nhân Ngày thành lập Quân đội nhân dân Việt Nam (22/12/1944).'
                ]
            },
            {
                title: '20/11 – Ngày Nhà giáo Việt Nam',
                paragraphs: [
                    'Đoàn trường phát động phong trào thi đua "Dạy tốt – Học tốt", tổ chức văn nghệ và các hoạt động tri ân thầy cô giáo.'
                ]
            }
        ]
    },
    'cau-lac-bo': {
        title: 'Câu lạc bộ và thể thao',
        paragraphs: [
            'Nhà trường khuyến khích học sinh tham gia câu lạc bộ học thuật, văn nghệ, thể thao để phát triển toàn diện.',
            'Các giải thể thao, hội diễn văn nghệ được tổ chức vào các dịp lễ, tạo sân chơi lành mạnh cho học sinh.',
            'CLB Công nghệ số tuyên truyền về chiến dịch "Không một mình 2026" qua các video và bài viết trên Facebook.'
        ],
        links: [
            {
                label: 'CLB Công nghệ số trên Facebook',
                url: 'https://www.facebook.com/share/v/1EFRXaSz5V/'
            },
            {
                label: 'Chiến dịch "Không một mình 2026"',
                url: 'https://www.facebook.com/share/v/18vYzzmEHb/'
            }
        ]
    }
};

const modal = document.getElementById('activity-modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

function buildTimetable(table) {
    const box = document.createElement('div');
    box.className = 'timetable-box';

    const wrap = document.createElement('div');
    wrap.className = 'timetable-wrap';

    const tbl = document.createElement('table');
    tbl.className = 'timetable';

    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');
    const corner = document.createElement('th');
    corner.textContent = 'Lớp';
    headRow.appendChild(corner);
    table.days.forEach(function (day) {
        const th = document.createElement('th');
        th.textContent = day;
        headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    tbl.appendChild(thead);

    const tbody = document.createElement('tbody');
    table.rows.forEach(function (row) {
        const tr = document.createElement('tr');
        const th = document.createElement('th');
        th.textContent = row.label;
        tr.appendChild(th);
        row.slots.forEach(function (slots) {
            const td = document.createElement('td');
            const ol = document.createElement('ol');
            slots.forEach(function (subject) {
                const li = document.createElement('li');
                li.textContent = subject;
                ol.appendChild(li);
            });
            td.appendChild(ol);
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    wrap.appendChild(tbl);

    const leftBtn = document.createElement('button');
    leftBtn.type = 'button';
    leftBtn.className = 'scroll-btn left';
    leftBtn.setAttribute('aria-label', 'Lướt sang trái');
    leftBtn.textContent = '‹';
    leftBtn.addEventListener('click', function () {
        wrap.scrollBy({ left: -240, behavior: 'smooth' });
    });

    const rightBtn = document.createElement('button');
    rightBtn.type = 'button';
    rightBtn.className = 'scroll-btn right';
    rightBtn.setAttribute('aria-label', 'Lướt sang phải');
    rightBtn.textContent = '›';
    rightBtn.addEventListener('click', function () {
        wrap.scrollBy({ left: 240, behavior: 'smooth' });
    });

    box.appendChild(leftBtn);
    box.appendChild(wrap);
    box.appendChild(rightBtn);
    return box;
}

function buildDetails(section) {
    const details = document.createElement('details');
    details.className = 'activity-section';
    const summary = document.createElement('summary');
    summary.textContent = section.title;
    details.appendChild(summary);
    (section.paragraphs || []).forEach(function (text) {
        const p = document.createElement('p');
        p.textContent = text;
        details.appendChild(p);
    });
    if (section.table) {
        details.appendChild(buildTimetable(section.table));
        const hint = document.createElement('p');
        hint.className = 'timetable-hint';
        hint.textContent = 'Lướt ngang hoặc bấm mũi tên để xem đầy đủ các ngày.';
        details.appendChild(hint);
    }
    (section.years || []).forEach(function (year) {
        const sub = document.createElement('details');
        sub.className = 'year-section';
        const subSummary = document.createElement('summary');
        subSummary.textContent = year.label;
        sub.appendChild(subSummary);
        year.paragraphs.forEach(function (text) {
            const p = document.createElement('p');
            p.textContent = text;
            sub.appendChild(p);
        });
        details.appendChild(sub);
    });
    return details;
}

document.querySelectorAll('.activity-row[data-activity]').forEach(function (card) {
    card.addEventListener('click', function () {
        const data = activityData[card.dataset.activity];
        if (!data) return;
        modalTitle.textContent = data.title;
        modalBody.innerHTML = '';
        if (data.intro) {
            const intro = document.createElement('p');
            intro.textContent = data.intro;
            modalBody.appendChild(intro);
        }
        if (data.sections) {
            data.sections.forEach(function (section) {
                modalBody.appendChild(buildDetails(section));
            });
        } else {
            data.paragraphs.forEach(function (text) {
                const p = document.createElement('p');
                p.textContent = text;
                modalBody.appendChild(p);
            });
        }
        (data.links || []).forEach(function (item) {
            const link = document.createElement('a');
            link.className = 'modal-link';
            link.href = item.url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = item.label;
            modalBody.appendChild(link);
        });
        const hasTable = !!(data.sections && data.sections.some(function (section) { return section.table; }));
        modal.classList.toggle('modal-wide', hasTable);
        modal.showModal();
    });
});

modalClose.addEventListener('click', function () {
    modal.close();
});

modal.addEventListener('click', function (event) {
    if (event.target === modal) modal.close();
});
