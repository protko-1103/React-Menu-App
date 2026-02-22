//Maps data from outer array and then passes to Menu
//Here we have to get the names of each specific menu (dinner/dessert), we need the menu items too but dealing with them individually happens elsewhere.
//This is moreso meant to help us differentiate between the two menus and ensuring the correct items are placed underneath them.
import Menu from "../Menu"

const MenuApp = ({data}) => {
  return (
    <div>
    {data.map((menu) => <Menu 
        menuName={menu.menuName}
        menuItems={menu.menuItems}>
    </Menu>)}
    </div>
  )
}
export default MenuApp


