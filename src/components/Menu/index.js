//Mapping menu items -> MenuItem array
//need to loop through this using map(): professor gave us a sample to work with - <MenuItem {...this.props.menuItems[0]}></MenuItem>
//printing specified menu title and the respective items by looping through the array
import React from "react"
import MenuItem from "../MenuItem"
export default class Menu extends React.Component {
  render() {
        return( <div>
                <h1>{this.props.menuName} Menu</h1> 
                 {this.props.menuItems.map((item) => <MenuItem items={item} ></MenuItem>)}
                </div>
            )
    }
  }
