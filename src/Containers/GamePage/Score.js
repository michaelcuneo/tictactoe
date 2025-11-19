import React from 'react';
import ScoreBoard from './ScoreBoard';

class Score extends React.Component {
  constructor(props) {
    super(props);
    this.noLineFeed = {
      display: 'inline-block',
    };
    this.style = {
      width: '30vh',
      display: 'inline-block',
      border: '1px solid yellow',
      fontSize: '20vh',
      color: 'grey',
    };
  }

  reset() {
    document.getElementById('player_1_score').innerHTML = 0;
    document.getElementById('player_2_score').innerHTML = 0;
  }

  render() {
    return (
      <ScoreBoard>
        <div>Score:</div>
        Player 1 - <div id='player_1_score' style={this.noLineFeed}>0</div>
        <div />
        Player 2 - <div id='player_2_score' style={this.noLineFeed}>0</div>
        <div />
        <button onClick={this.reset} style={{ fontSize: '2.5vh' }}>Reset</button>
      </ScoreBoard>
    );
  }
}

export default Score;
