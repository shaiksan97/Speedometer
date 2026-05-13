import './index.css'

import {Component} from 'react'

class Speedometer extends Component {
  state = {inc: 0}

  Increase = () => {
    this.setState(prevState => {
      if (prevState.inc < 200) {
        return {
          inc: prevState.inc + 10,
        }
      }

      return null
    })
  }

  Decrease = () => {
    this.setState(prevState => {
      if (prevState.inc > 0) {
        return {
          inc: prevState.inc - 10,
        }
      }

      return null
    })
  }

  render() {
    const {inc} = this.state

    return (
      <div className="container">
        <div>
          <h1 className="heading">SPEEDOMETER</h1>

          <img
            src="https://assets.ccbp.in/frontend/react-js/speedometer-img.png"
            className="img1"
            alt="speedometer"
          />

          <h1 className="heading2">Speed is {inc}mph</h1>

          <p className="paragraph">Min limit is 0mph, Max limit is 200mph</p>

          <div className="buttons-container">
            <button className="button" onClick={this.Increase} type="button">
              Accelerate
            </button>

            <button className="button2" onClick={this.Decrease} type="button">
              Apply Brake
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default Speedometer
