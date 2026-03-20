function solution(cards1, cards2, goal) {
  let idx1 = 0; // cards1 의 인덱스 위치 비교 및 저장을 위한 변수
  let idx2 = 0; // cards2 의 인덱스 위치 비교 및 저장을 위한 변수

  // 정답이 되는 goal를 for...of 반복문을 사용하여 순회
  for (const word of goal) {
    // word와 cards1의 idx1의 위치에 있는 단어를 비교 같으면 idx1에 1을 더함(cards1 카드 뭉치의 다음 단어를 비교하기 위함)
    if (idx1 < cards1.length && word === cards1[idx1]) {
      idx1++;
      // 위의 방법과 동일하게 cards2를 비교
    } else if (idx2 < cards2.length && word === cards2[idx2]) {
      idx2++;
      // 만약 cards1, cards2 의 단어와 word가 동일하지 않다면 곧바로 종료하고 No를 리턴
    } else return "No";
  }
  //성공적으로 위의 반복문을 빠져나오면 Yes를 리턴
  return "Yes";
}

// 문제 예시 1번
const cards1 = ["i", "drink", "water"];
const cards2 = ["want", "to"];
const word = ["i", "want", "to", "drink", "water"];

console.log(solution(cards1, cards2, word));

// 문제 예시 2번
const cards2_1 = ["i", "water", "drink"];
const cards2_2 = ["want", "to"];
const word2 = ["i", "want", "to", "drink", "water"];

console.log(solution(cards2_1, cards2_2, word2));

// 실행 명령어
// node PCCP-STUDY/problems/pccp/level-1/001-010/001_카드뭉치/gyeongmin.js
