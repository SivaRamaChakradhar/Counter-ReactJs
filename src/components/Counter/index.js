import {Component} from 'react'
import './index.css'

class Counter extends Component {
  state = {count: 0}
  onIncrement = () => {
    this.setState(prevState => {
      return {count: prevState.count + 1}
    })
  }
  onReset = () => {
    this.setState(() => {
      return {count: 0}
    })
  }
  onDecrement = () => {
    this.setState(prevState => {
      return {count: prevState.count - 1}
    })
  }
  render() {
    const {count} = this.state
    return (
      <div className="container">
        <div class="counter-container">
          <h1 className="heading">Counter</h1>
          <p className="count">{count}</p>
          <div className="button-group">
            <button onClick={this.onIncrement} className="button">
              Increase
            </button>
            <button onClick={this.onReset} className="button">
              Reset
            </button>
            <button onClick={this.onDecrement} className="button">
              Decrease
            </button>
          </div>
        </div>
      </div>
    )
  }
}
export default Counter
