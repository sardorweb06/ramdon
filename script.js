const num = document.querySelectorAll(".num");
const interval = 5000;

num.forEach((number) => {
  let startValue = 0;
  let endValue = parseInt(number.getAttribute("data-val"));
  console.log(endValue);
  let duration = Math.floor(interval / endValue);
  let counter = setInterval(() => {
    startValue += 1;
    number.textContent = startValue;
    if (startValue == endValue) {
      clearInterval(counter);
    }
  });
});
