# SEE Lab 홈페이지 설치 및 관리

공식 명칭은 SEE Lab, 시각적 워드마크는 See입니다.

## 1. 설치 전
ZIP을 풀고 index.html을 더블클릭하여 미리 확인하세요. 기존 저장소의 파일과 변경 내용을 백업하고, 공개 가능한 연구실 사진과 동영상만 추가하세요.

## 2. 기존 GitHub Pages 저장소에 설치
- 저장소: https://github.com/SEE-AI-Lab/see-ai-lab.github.io
- 홈페이지 주소: https://see-ai-lab.github.io/
- 압축을 푼 파일과 assets 폴더를 기존 저장소의 root에 복사합니다. ZIP 자체나 ZIP이 들어 있는 바깥 폴더를 업로드하지 마세요. 기존에 다른 프로젝트 파일이 있다면 삭제하지 마세요.
- 기존 index.html의 교체만 의도된 변경입니다. 다른 파일이 이미 있으면 비교 후 병합하세요.
- 숨김 파일 .nojekyll도 포함하면 됩니다.
- GitHub Settings → Pages → Source: Deploy from a branch → main → /(root) → Save. 이미 같은 설정이 적용되어 있다면 변경할 필요 없습니다.
- Commit 후 Actions/Pages 상태를 확인하세요. 공식 홈페이지 및 GitHub 조직 프로필에 새 URL을 추가할 수 있습니다.

## 3. 앞으로 관리하는 방법
- 로컬 복사본에서 editor.html을 열어 activity, people, publications를 수정합니다.
- 행사 사진과 3–5초 무음 MP4/WebM 예고편은 assets/media/에 저장하고 editor에서 해당 상대경로를 지정합니다. YouTube 링크만으로는 자동 재생되지 않습니다.
- content.js 다운로드 후 기존 파일을 교체하고 새 미디어와 함께 GitHub에 commit합니다.
- 한 번 추가한 activity가 자동으로 홈 영화 필름과 활동 기록, 사진/영상 탭에 반영됩니다.
- 로고의 최신 버전은 assets/SEE_Cinematic_Wordmark.zip입니다. 구버전의 발표 템플릿은 해당 로고를 새 로고로 교체한 뒤 사용하세요.

현재 등록된 연구 자료와 학생 명단은 이전 홈페이지 초안에서 가져온 것이므로 공개 전 확인하세요. 실제 GitHub에는 아직 배포되지 않았습니다.
