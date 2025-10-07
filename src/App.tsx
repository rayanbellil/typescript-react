import React, { Component } from "react";

// ✅ Define the props interface (empty for now)
interface CounterProps {
  count: 0,
}

// ✅ Define the state interface
interface CounterState {
  count: number;
}

// ✅ Class Component with generic types <Props, State>
class Counter extends Component<CounterProps, CounterState> {
  // ✅ Initialize the state with correct type
  state: CounterState = {
    count: 0,
  };

  // ✅ Method with explicit void return type
  increment = (): void => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  // ✅ Render JSX correctly
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
