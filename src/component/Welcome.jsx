import { Component } from "react";
class Welcome extends Component {

    render() {
        const { name, heroName } = this.props
        return (
            <div>
                {name} : {heroName}
            </div>
        )
    }
}
export default Welcome