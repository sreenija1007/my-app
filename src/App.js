import React, { Component } from 'react';
import './App.css';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';

/* The list of produce that is passed into the FilteredList component */
const produce = [
    {name: "Apple", type: "Fruit"},
    {name: "Pineapple", type: "Fruit"},
    {name: "Banana", type: "Fruit"},
    {name: "Pear", type: "Fruit"},
    {name: "Strawberry", type: "Fruit"},
    {name: "Orange", type: "Fruit"},
    {name: "Lettuce", type: "Vegetable"},
    {name: "Cucumber", type: "Vegetable"},
    {name: "Eggplant", type: "Vegetable"},
    {name: "Squash", type: "Vegetable"},
    {name: "Bell pepper", type: "Vegetable"},
    {name: "Onion", type: "Vegetable"},
];

class App extends Component {
    render() {
        return (
            <div className="App">
                {/* 1. HelloWorld Component */}
                <HelloWorld name={'Sreenija'} />

                {/* 2. Counter Component */}
                <Counter />
                
                <hr />

                {/* 3. FilteredList Component with produce data */}
                <FilteredList items={produce} />
            </div>
        );
    }
}

export default App;