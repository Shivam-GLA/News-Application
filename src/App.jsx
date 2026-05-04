import './App.css'
import { Component } from 'react'
import Navbar from './components/Navbar'
import News from './components/News'
import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom'
import LoadingBar from "react-top-loading-bar";

export default class App extends Component {
  pageSize = 6;
  country = 'us'
  apiKey = '1ac8b94cb6104322bc4465a425e740c6'

  state = {
    progress: 0
  }

  setProgress = (progress) => {
    this.setState({
      progress: progress
    })
  }

  render() {
    return (
      <>
        <Router>
          <Navbar />
          <LoadingBar
            height={3}
            color="#f11946"
            progress={this.state.progress}
          />
          <Routes>
            <Route exact path='/' element={<News key='general' setProgress={this.setProgress} country={this.country} category='general' pageSize={this.pageSize} apiKey={this.apiKey} />}></Route>
            <Route exact path='/business' element={<News key='business' setProgress={this.setProgress} country={this.country} category='business' pageSize={this.pageSize} apiKey={this.apiKey} />}></Route>
            <Route exact path='/entertainment' element={<News key='entertainment' setProgress={this.setProgress} country={this.country} category='entertainment' pageSize={this.pageSize} apiKey={this.apiKey} />}></Route>
            <Route exact path='/general' element={<News key='general' setProgress={this.setProgress} country={this.country} category='general' pageSize={this.pageSize} apiKey={this.apiKey} />}></Route>
            <Route exact path='/health' element={<News key='health' setProgress={this.setProgress} country={this.country} category='health' pageSize={this.pageSize} apiKey={this.apiKey} />}></Route>
            <Route exact path='/science' element={<News key='science' setProgress={this.setProgress} country={this.country} category='science' pageSize={this.pageSize} apiKey={this.apiKey} />}></Route>
            <Route exact path='/sports' element={<News key='sports' setProgress={this.setProgress} country={this.country} category='sports' pageSize={this.pageSize} apiKey={this.apiKey} />}></Route>
            <Route exact path='/technology' element={<News key='technology' setProgress={this.setProgress} country={this.country} category='technology' pageSize={this.pageSize} apiKey={this.apiKey} />}></Route>
          </Routes>
        </Router>
      </>
    )
  }
}
