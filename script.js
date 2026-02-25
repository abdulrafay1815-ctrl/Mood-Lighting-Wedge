(function(){

  let currentIndex = 0;

  const moodButton = document.getElementById("moodBtn");

  moodButton.addEventListener("click", function(){

      // 🔒 Color list function ke andar locked hai
      const colors = ["lightblue", "lightgreen", "lightcoral"];

      document.body.style.backgroundColor = colors[currentIndex];

      currentIndex++;

      if(currentIndex >= colors.length){
          currentIndex = 0;
      }

  });

})();