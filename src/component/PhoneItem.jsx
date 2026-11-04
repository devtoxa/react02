import { Component } from "react";

class PhoneItem extends Component {
    handleRemove = () => {
        const {info, onRemove} = this.props
        console.log(info.id);
        onRemove(info.id)
    }
    render() {
        const { info } = this.props
        // const {id, name, phone} = this.props.info
        return (
            <div>
                <div>id : {info.id}</div>
                <div>name : {info.name}</div>
                <div>phone : {info.phone}</div>
                <button onClick={this.handleRemove}>삭제</button>
            </div>
        )
    }
}

export default PhoneItem