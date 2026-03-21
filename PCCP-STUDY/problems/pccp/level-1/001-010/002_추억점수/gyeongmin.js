function solution(name, yearning, photo) {
  // 점수를 바로 꺼내어 사용 가능하도록 객체형태로 변환
  const map = {};
  name.forEach((userName, idx) => {
    map[userName] = yearning[idx];
  });

  // 총 점수를 담아 놓을 빈 배열 생성
  const scores = [];

  // 점수를 계산하여 scores에 넣어주기 위해 이중 반복문 실행
  for (let i = 0; i < photo.length; i++) {
    let score = 0; // 사진 한장의 점수
    for (let j = 0; j < photo[i].length; j++) {
      // 사진속 인물이 미리 만들어둔 객체 map에 있는지 확인 있다면 점수를 score에 더해줌
      if (map[photo[i][j]]) {
        score += map[photo[i][j]];
      }
    }
    // 사진 한장에 있는 인물을 다 확인 한 후에 최종적으로 나온 사진의 score 값을 scores에 push
    scores.push(score);
  }
  // 사진들의 총합 점수를 반환
  return scores;
}

//출력예시 1
const names = ["may", "kein", "kain", "radi"];
const yearning = [5, 10, 1, 3];
const photo = [
  ["may", "kein", "kain", "radi"],
  ["may", "kein", "brin", "deny"],
  ["kon", "kain", "may", "coni"],
];

console.log(solution(names, yearning, photo));

//실행 명령어
//node PCCP-STUDY/problems/pccp/level-1/001-010/002_추억점수/gyeongmin.js
