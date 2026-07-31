# ct-web — 입체도시건축학회(TSVCA) 홈페이지 디자인

홈페이지 디자인 전체 페이지를 정적 사이트로 묶은 저장소입니다.
빌드 단계 없이 HTML · CSS · JS 로만 동작합니다.

## 페이지

| 파일 | 페이지 |
|---|---|
| `index.html` | 메인 |
| `about.html` | 학회 소개 |
| `journal.html` | 저널 |
| `submit.html` | 논문 투고 |
| `archive.html` | 아카이브 |
| `events.html` | 학술행사 |
| `news.html` | 소식 |
| `membership.html` | 회원가입 |

`index-standalone-src.html` 은 네비게이션에 연결되지 않은 단독 실행용 소스 변형본입니다.

## 구성

| 경로 | 내용 |
|---|---|
| `tsvca.css` | 메인 스타일 |
| `sub.css` | 서브페이지 스타일 |
| `script.js` | 공통 스크립트 |
| `assets/` | 로고, 카드 아트/썸네일, 라인아트 |
| `generated_images/` | CSS 에서 참조하는 생성 이미지 |
| `uploads/` | 원본 로고 SVG·참고 스크린샷 (페이지에서 직접 참조하지는 않음) |

## 로컬에서 보기

```bash
python3 -m http.server 8080
# http://localhost:8080
```

## Cloudtype 배포

`main` 브랜치에 푸시하면 배포됩니다. 스펙은 `.cloudtype/app.yaml` 에 있습니다.

- 프리셋: **Static (정적 사이트)**
- 서브 디렉토리: `/` (루트)
- 빌드 명령어: 없음 (비워둠)
- 배포 디렉토리: `/` (루트 — `index.html` 위치)
