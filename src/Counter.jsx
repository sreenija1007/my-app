import React, { Component } from 'react';

class Counter extends Component {
    constructor(props) {
        super(props);
        this.state = {
            count: 5 // Initial count set to 5 [cite: 70]
        };
    }

    incrementCount = () => {
        // Increment the count by 1 [cite: 76]
        this.setState({
            count: this.state.count + 1
        });
    }
  
    render() {
        return (
            <div className="counter">
                <h1>{this.state.count}</h1>
                <button onClick={this.incrementCount}>Increment</button>
            </div>
        );
    }
}

export default Counter;