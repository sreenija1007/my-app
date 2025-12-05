import React, { Component } from 'react';
import { DropdownButton, Dropdown } from 'react-bootstrap'; 
import List from './List';

class FilteredList extends Component {
  constructor(props) {
    super(props);

    // Initial state [cite: 92, 105]
    this.state = {
      search: "",
      type: "all" 
    };
  }

  // Updates state when user types in search [cite: 92]
  onSearch = (event) => {
    this.setState({search: event.target.value.trim().toLowerCase()});
  }

  // Updates state when user selects a dropdown item [cite: 106]
  onFilter = (eventKey) => {
    this.setState({ type: eventKey });
  }

  // Filters the list based on search term AND type [cite: 103, 106]
  filterItem = (item) => {
      const isNameMatch = item.name.toLowerCase().search(this.state.search) !== -1;
      const isTypeMatch = (this.state.type === "all") || (item.type === this.state.type);
      
      return isNameMatch && isTypeMatch;
  }

  render(){
    return (
        <div className = "filter-list">
          <h1>Produce Search</h1>
          
          {/* Dropdown Menu for filtering [cite: 102] */}
          <DropdownButton id="typeDropdown" title={"Type"} onSelect={this.onFilter}>
            <Dropdown.Item eventKey="all">All </Dropdown.Item>
            <Dropdown.Item eventKey="Fruit">Fruit </Dropdown.Item>
            <Dropdown.Item eventKey="Vegetable">Vegetables </Dropdown.Item>
          </DropdownButton>
          
          <input type = "text" placeholder = "Search" onChange = {this.onSearch} />
          
          {/* Renders the filtered list [cite: 92] */}
          <List items = {this.props.items.filter(this.filterItem)} />
        </div>
    );
  }
}

export default FilteredList;