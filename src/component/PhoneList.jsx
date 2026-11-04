import { Component } from "react";
import PhoneItem from "./PhoneItem";

class PhoneList extends Component{
  render(){
    const {data, onRemove} = this.props
    return(
      <div>
        <h3>[[PhoneList]]</h3>
        {
          data.map((info)=>{
                  return(
                    <PhoneItem info = {info}
                     key = {info.id} onRemove={onRemove}/>
                  )

          })
        }
      
      </div>
    )
  }

}
export default PhoneList