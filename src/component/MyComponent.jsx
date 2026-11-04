
// class MyComponent extends Component {

//     render() {
//         const { name, type , children} = this.props
//         return (
//             <div>
//                 {name} , {type} , {children}

//             </div>
//         )
//     }
// }
// function MyComponent({ name, type, children }) {
//     return (
//         <div>
//             MyComponent {name} , {type} , {children}
//         </div>
//     )
// }


// const MyComponent = (props) => {
//     return (
//         <div>
//             <p>function형2    MyComponent</p>
//             MyComponent : {props.name} / {props.type}
//             / {props.children}
//         </div>
//     )
// }

const MyComponent = ({ name, type, children }) => {
    return (
        <div>
            MyComponent {name} , {type} , {children}
        </div>
    )
}
export default MyComponent

