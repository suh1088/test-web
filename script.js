person={

}

person.name = "park";
person.age=23;

console.log(person);

// 1. 대상 요소 선택 (.lorem 클래스 내부의 h2)
const targetText = document.querySelector('.lorem h2');

let hue = 0; // 색상값 초기화 (0~360)

function animateRainbow() {
  // 2. HSL 색상 적용 (색상, 채도 100%, 밝기 50%)
  targetText.style.color = `hsl(${hue}, 80%, 50%)`;
  
  // 3. 색상값 증가 (숫자가 낮을수록 천천히 변함)
  hue+=2;
  
  // 4. 360도가 넘어가면 다시 0으로 리셋
  if (hue > 360) {
    hue = 0;
  }
  
  // 5. 다음 프레임에 함수 실행 (부드러운 애니메이션)
  requestAnimationFrame(animateRainbow);
}

// 애니메이션 시작
animateRainbow();