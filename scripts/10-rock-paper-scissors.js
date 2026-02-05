let score = JSON.parse(localStorage.getItem('score'));

    if (!score) {
      score = {
        wins: 0,
        losses: 0,
        ties: 0
      };
    }

  

    updateScore();

     // Computer move deciding function
      function pickComputerMove() {
        let computerMove = '';

        const randomNumber = Math.random();

        if (randomNumber >=0 && randomNumber < 1/3){
          computerMove = 'paper';
        }
        else if(randomNumber >= 1/3 && randomNumber < 2/3){
          computerMove = 'rock';
        }
        else if (randomNumber > 2/3 && randomNumber < 1){
          computerMove = 'scissors';
        }

        return computerMove;
      }

      function updateScore() {
        document.querySelector('.js-score')
         .innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;


      }

    
    //Result deciding function
    function playGame(playerMove) {

      let computerMove = pickComputerMove();
      
      let result = '';
      
      //If player move is scissors
      if (playerMove === 'scissors'){ 
        if (computerMove === 'scissors') {
          result = 'tie';
        }
        else if (computerMove === 'rock'){
          result = 'oops you lose,try again';
        }
        else if (computerMove === 'paper'){
          result = 'Hihi you win!';
        }
      }

      //If player move is rock
      else if (playerMove === 'rock'){
        if (computerMove === 'scissors') {
          result = 'Hihi you win!';
        }
        else if (computerMove === 'rock'){
          result = 'tie';
        }
        else if (computerMove === 'paper'){
          result = 'oops you lose,try again';
        }
      }

      //If player move is paper
      else if (playerMove === 'paper'){
        if (computerMove === 'scissors') {
              result = 'oops you lose,try again';
        }
        else if (computerMove === 'rock'){
              result = 'Hihi you win!';
        }
        else if (computerMove === 'paper'){
              result = 'tie';
        }
      }

      //Score updation condition
      if (result === 'Hihi you win!'){
        score.wins += 1;
      } else if (result === 'oops you lose,try again'){
        score.losses += 1;
      } else if (result === 'tie'){
        score.ties += 1;
      }

      localStorage.setItem('score',JSON.stringify(score));

      updateScore();
        
      document.querySelector('.js-result')
        .innerHTML = result;
      
      document.querySelector('.js-moves')
        .innerHTML = `You 
          <img src="images/${playerMove}-emoji.png" class="move-icon"> 
          <img src="images/${computerMove}-emoji.png" class="move-icon"> 
          Computer`;
            
    } 
