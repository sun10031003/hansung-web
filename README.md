# 김영서 프로필 홈페이지 — 경험을 가치로, 배움을 미래로

한성대학교 AI소프트웨어학과 / 융합행정학과 · 학번 2406002 · 기말과제 (HTML + CSS + JavaScript)

## 페이지 구성
| 파일 | 메뉴 |
|---|---|
| index.html | 홈 (메인 화면) |
| about.html | 자기소개 · 개인 정보 · 핵심 가치 |
| gallery.html | 사진 (분류 필터, 크게 보기) |
| interests.html | 관심사 |
| academics.html | 학과소개 (복수전공) |
| career.html | 하는 일 · 경력 |
| contribution.html | 사회공헌 · 봉사활동 (추가 메뉴) |
| vision.html | 미래 비전 (추가 메뉴) |
| timetable.html | 시간표 |
| signup.html | 회원가입 |
| 상단 메뉴 · 하단 링크 | 학교 홈페이지 (https://www.hansung.ac.kr) |

## 폼 입력 요소 (회원가입)
text, password, email, tel, date, select, **radio**(회원 구분), **checkbox**(관심 분야·약관 동의), range, color, file, textarea — 총 12종

## 사용한 이벤트
| 이벤트 | 사용 위치 |
|---|---|
| DOMContentLoaded | 모든 페이지 초기화 |
| click | 모바일 메뉴, 맨 위로, 사진 필터·크게 보기, 관심사 더 보기, 로드맵 단계, 시간표 과목 상세 |
| scroll | 헤더 그림자, 맨 위로 버튼, 스크롤 등장 효과, 숫자 카운트업 |
| keydown | 사진 ← → 넘기기, ESC 닫기 |
| mouseover / mouseout | 시간표 같은 과목 강조, 학과 벤다이어그램 |
| mouseenter / mouseleave | 카드 아이콘 색 변경 |
| dblclick | 관심사 목록 전체 펼치기 |
| focus / blur | 회원가입 입력칸 강조 및 검사 |
| input | 전화번호 자동 하이픈, 비밀번호 강도, 글자 수, 미리보기 |
| change | 라디오·체크박스·선택상자·파일·색상 |
| submit / reset | 회원가입 검사·완료 창 / 초기화 |
| error | 사진 파일이 없을 때 자리표시 유지 |

## 사진 넣는 방법
`images` 폴더에 아래 이름으로 파일을 넣으면 자동으로 표시됩니다 (없으면 '사진 삽입' 자리표시).
- profile.jpg — 본인 사진 (홈·자기소개)
- photo1.jpg ~ photo9.jpg — 사진 메뉴 (일상, 대학생활, 학교·지역사회, 직업, 봉사, 여행, 환경정화, 자원순환, 탄소중립)
- act1.jpg ~ act4.jpg — 사회공헌 주요 활동

## 시간표 수정
`js/timetable.js` 맨 위의 `courses` 배열만 실제 수강 과목으로 바꾸면 표와 학점 합계가 자동으로 바뀝니다.
