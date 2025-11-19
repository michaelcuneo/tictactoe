import React from 'react';
import GameBoard from './GameBoard';

class Game extends React.Component {
  constructor(props) {
    super(props);
    this.blank = {
      display: 'none',
    };
    this.noLineFeed = {
      display: 'inline-block',
    };
    this.squareStyle = {
      height: '27.5vh',
      width: '24vw',
      display: 'inline-block',
      border: '1px solid yellow',
      fontSize: '20vh',
      color: 'grey',
    };
  }

  onClick(e) {
    const cp = document.getElementById('current_player');
    const botmode = document.getElementById('botmode').innerHTML;
    const tl = document.getElementById('tl');
    const tc = document.getElementById('tc');
    const tr = document.getElementById('tr');
    const ml = document.getElementById('ml');
    const mc = document.getElementById('mc');
    const mr = document.getElementById('mr');
    const bl = document.getElementById('bl');
    const bc = document.getElementById('bc');
    const br = document.getElementById('br');
    if (e.target.innerHTML === 'A' && (cp.innerHTML === 'X' || cp.innerHTML === 'O')) {
      e.target.innerHTML = cp.innerHTML;
      e.target.style.color = 'white';
      if (botmode === 'OFF') {
        cp.innerHTML = cp.innerHTML === 'X' ? 'O' : 'X'
      } else {
        const b = {
          '0,0': tl.innerHTML,
          '1,0': tc.innerHTML,
          '2,0': tr.innerHTML,
          '0,1': ml.innerHTML,
          '1,1': mc.innerHTML,
          '2,1': mr.innerHTML,
          '0,2': bl.innerHTML,
          '1,2': bc.innerHTML,
          '2,2': br.innerHTML,
        };
        console.log(b);
        for (var y = 0; y < 3; y++) {
          for (var x = 0; x < 3; x++) {
            console.log("For loop iterated.");
          }
        }
        if (b['0,0'] === 'A') {
          tl.innerHTML = 'O';
          tl.style.color = 'white';
        }
      }
    } else if (
      !(cp.innerHTML === 'X' || cp.innerHTML === 'O') ||
      (
        (tl.innerHTML !== 'A') &&
        (tc.innerHTML !== 'A') &&
        (tr.innerHTML !== 'A') &&
        (ml.innerHTML !== 'A') &&
        (mc.innerHTML !== 'A') &&
        (mr.innerHTML !== 'A') &&
        (bl.innerHTML !== 'A') &&
        (bc.innerHTML !== 'A') &&
        (br.innerHTML !== 'A')
      )
    ) {
      document.getElementById('tl').innerHTML = 'A';
      document.getElementById('tc').innerHTML = 'A';
      document.getElementById('tr').innerHTML = 'A';
      document.getElementById('ml').innerHTML = 'A';
      document.getElementById('mc').innerHTML = 'A';
      document.getElementById('mr').innerHTML = 'A';
      document.getElementById('bl').innerHTML = 'A';
      document.getElementById('bc').innerHTML = 'A';
      document.getElementById('br').innerHTML = 'A';
      document.getElementById('tl').style.color = 'grey';
      document.getElementById('tc').style.color = 'grey';
      document.getElementById('tr').style.color = 'grey';
      document.getElementById('ml').style.color = 'grey';
      document.getElementById('mc').style.color = 'grey';
      document.getElementById('mr').style.color = 'grey';
      document.getElementById('bl').style.color = 'grey';
      document.getElementById('bc').style.color = 'grey';
      document.getElementById('br').style.color = 'grey';
      document.getElementById('current_player').innerHTML = 'X';
    }
    const c = {};
    c.tl = document.getElementById('tl').innerHTML;
    c.tc = document.getElementById('tc').innerHTML;
    c.tr = document.getElementById('tr').innerHTML;
    c.ml = document.getElementById('ml').innerHTML;
    c.mc = document.getElementById('mc').innerHTML;
    c.mr = document.getElementById('mr').innerHTML;
    c.bl = document.getElementById('bl').innerHTML;
    c.bc = document.getElementById('bc').innerHTML;
    c.br = document.getElementById('br').innerHTML;
    var i = 0;
    var player = "A";
    while (i < 2) {
      player = i === 0 ? "X" : "O";
      if (
        (c.tl === player && c.tc === player && c.tr === player) ||
        (c.ml === player && c.mc === player && c.mr === player) ||
        (c.bl === player && c.bc === player && c.br === player) ||
        (c.tl === player && c.ml === player && c.bl === player) ||
        (c.tc === player && c.mc === player && c.bc === player) ||
        (c.tr === player && c.mr === player && c.br === player) ||
        (c.tl === player && c.mc === player && c.br === player) ||
        (c.tr === player && c.mc === player && c.bl === player)
      ) {
        cp.innerHTML = 'Player ' + (i+1) + ' wins!';
        const p = document.getElementById('player_' + (i+1) + '_score');
        p.innerHTML = parseInt(p.innerHTML) + 1;
      }
      i += 1;
    }
  }

  toggleBotMode() {
    const botmode = document.getElementById('botmode');
    botmode.innerHTML = botmode.innerHTML === 'ON' ? 'OFF' : 'ON';
  }

  render() {
    return (
      <GameBoard>
        Botmode: <div id='botmode' style={this.noLineFeed}>OFF</div>
        <div />
        <div id='current_player'>X</div>
        <div id='tl' onClick={(e) => this.onClick(e)} style={this.squareStyle}>A</div>
        <div id='tc' onClick={(e) => this.onClick(e)} style={this.squareStyle}>A</div>
        <div id='tr' onClick={(e) => this.onClick(e)} style={this.squareStyle}>A</div>
        <div />
        <div id='ml' onClick={(e) => this.onClick(e)} style={this.squareStyle}>A</div>
        <div id='mc' onClick={(e) => this.onClick(e)} style={this.squareStyle}>A</div>
        <div id='mr' onClick={(e) => this.onClick(e)} style={this.squareStyle}>A</div>
        <div />
        <div id='bl' onClick={(e) => this.onClick(e)} style={this.squareStyle}>A</div>
        <div id='bc' onClick={(e) => this.onClick(e)} style={this.squareStyle}>A</div>
        <div id='br' onClick={(e) => this.onClick(e)} style={this.squareStyle}>A</div>
        <div />
        <button onClick={this.toggleBotMode} style={{ fontSize: '3.5vh' }}>Toggle botmode</button>
      </GameBoard>
    );
  }
}

export default Game;
