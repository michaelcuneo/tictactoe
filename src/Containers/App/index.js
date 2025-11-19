import React from 'react';
import { BrowserRouter, Route } from 'react-router-dom';
import './App.css';

import GamePage from '../GamePage';

class App extends React.Component {
  render() {
    return (
      <div className="App">
        <BrowserRouter basename={'/old_web/games/tictactoe'}>
	        <Route path={`${process.env.PUBLIC_URL}/`} component={GamePage} />
	      </BrowserRouter>
      </div>
    );
  }
}

export default App;
