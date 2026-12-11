# 디자인 채점기

디자인 이미지를 일곱 항목(대비, 색 조화, 균형, 여백, 복잡도, 정렬, 위계)으로 픽셀 단위 측정해 항목별 점수와 가중 평균 총점을 내는 도구입니다. 이미지는 브라우저 또는 앱 안에서만 분석되고 외부로 전송되지 않습니다.

- 다운로드 페이지: https://design-scorer.vercel.app
- 웹 버전: https://design-scorer.vercel.app/app/
- 실행 파일: [Releases](https://github.com/chobuhyeon-cmyk/design-scorer/releases)

## 폴더 구성

| 경로 | 내용 |
|---|---|
| `index.html` | 채점기 본체 (단일 HTML 파일) |
| `desktop/` | Windows 앱(Electron) 프로젝트 |
| `site/` | 다운로드 페이지 (Vercel 배포) — `site/app/`에 웹 버전 사본 |

## Windows 앱 빌드

```
cd desktop
npm install
npm start        # 미리 보기
npm run dist     # dist/ 에 설치 파일과 포터블 exe 생성
```

`npm run dist`와 `npm start`는 루트의 `index.html`을 `desktop/app/`으로 복사한 뒤 실행합니다. 웹 사이트의 사본은 `cp index.html site/app/index.html`로 맞춥니다.
