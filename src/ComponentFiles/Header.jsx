import { Component } from "react";
export default class Header extends Component{
    render(){
        return <>
        <div id="header-bar">
            <div className="header-left"><img src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg" alt="KFC Logo" />
            <div id="menu">Menu</div>
            <div id="menu">Deals</div></div>
            <div id="header-right">
                <img id="login-icon" src="https://images.ctfassets.net/wtodlh47qxpt/6bJdGLRkksNvWP4LI9ZiFF/cb89d6393492fd093e0f99980abfa39e/Account_Icon.svg?h=36&w=36&fm=webp&fit=fill" alt="Login Logo" />
                <span id="sign-in">Sign In</span>
                <hr className="header-hr"/>
                <div className="kfcbutton">
                 0
                </div>
            </div>
        </div>
        <hr id="line" />
        </>
    }
}