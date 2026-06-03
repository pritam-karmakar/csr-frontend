import React,{useState} from 'react'
import Notification from './Notification'
import SearchBar from './SearchBar'
import Message from './Messag'
import Users from './User'
import { UL } from '../../../AbstractElements'
const RightHeader = () => {
  const [active, setActive] = useState()
  return (
    <div className="simple-list nav-right col-4 pull-right right-header p-0">
    <UL attrUL={{className:"  nav-menus"}} >
    {/* <SearchBar /> */}
    {/* <Bookmark/> */}
    {/* <DarkMode/> */}
  
    {/* <Message active={active} setActive={setActive}/> */}
     {/* <Maximizes/> */}
     {/* <Language/> */}
     <Notification active={active} setActive={setActive}/>
    <Users/>
    </UL>
  </div>
  )
}

export default RightHeader