# FIT5 현우 코치
기존 FIT5 기록장 기능을 유지하면서 운동 추천·음성 코칭 흐름을 추가한 독립 PWA입니다.
- 홈: 부위, 난이도, 장소, 시간 선택 후 운동 추천; 30초 준비 이후 음성으로 운동 및 휴식 안내
- 운동 기록: 세트별 중량·반복횟수, 편집, 휴식 타이머, 통계, JSON 백업
- 데이터: IndexedDB `fit5-hyunwoo-device-storage`에만 저장. 기존 FIT5 데이터와 분리.
- 서비스워커 범위: `/HYEOK/hyunwoo/`, 캐시: `fit5-hyunwoo-v1`
- 실제 워밍업은 별도로 필요; 30초 준비 타이머는 워밍업이 아닙니다.
- 음성 안내는 기기 설정·브라우저 TTS에 의존하며 화면이 잠기면 중단될 수 있습니다.
- 설치: https://ykhbenefit.github.io/HYEOK/hyunwoo/
