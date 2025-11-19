import React from 'react';
import Game from './Game';
import Score from './Score';

class GamePage extends React.PureComponent {
  render() {
    return (
      <div>
        <Game />
        <Score />
      </div>
    )
  }
}

export default GamePage;
