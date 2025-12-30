import { Component } from "react";

export default class Menu extends Component{
    render(){
        return <>
        <div className="menu-div">
            <div id="menu-text">LET'S ORDER FOR DELIVERY,PICK UP,OR DINE IN</div>
            <button id="start-order-btn">start order</button>
        </div>
        </>
    }
}