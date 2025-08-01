
import './App.css';

import React, { Component } from 'react';
import Navbar from './Components/Navbar';
import News from './Components/News';

import PropTypes from 'prop-types';



import {
  Route,
  BrowserRouter as Router,
  Switch
} from "react-router-dom";






export default class App extends Component {

  static defaultProps={
    country: "us",
    pageSize: 12,
    category: "sports"
  }
  
  static propTypes ={
    country:PropTypes.string,
    pageSize:PropTypes.number,
    category:PropTypes.string
  }
  a="akhil";
  render() {
    return (
      <div>

        <Router>
        <Navbar></Navbar>
        <Switch>
          <Route exact path='/' > <News country="us" pageSize={12} category="general" key="general"></News></Route>
          <Route exact path='/business' > <News country="us" pageSize={12} category="business" key="business"></News></Route>
          <Route exact path='/entertainment' > <News country="us" pageSize={12} category="entertaiment" key="entertaiment"></News></Route>
          <Route exact path='/health' > <News country="us" pageSize={12} category="health" key="health"></News></Route>
          <Route exact path='/science' > <News country="us" pageSize={12} category="science" key="science"></News></Route>
          <Route exact path='/sports' > <News country="us" pageSize={12} category="sports" key="sports"></News></Route>
          <Route exact path='/technology' > <News country="us" pageSize={12} category="technology" key="technology"></News></Route>
        </Switch>
        </Router>
        
        
      </div>
    )
  }
}


