import { Component } from "react";
export default class Navbar extends Component{
    render(){
        return <nav>
        <div id="location-bar">
            <img src="https://online.kfc.co.in/static/media/Search_Pin.e88a4d93.svg" alt="location-map" />
            <div className="location-text">Allow location access for local store menu and promos</div>
            <button className='set-location-btn'>Set Location</button>
        </div>
        <hr className="location-bar-hr" />
        </nav>
    }
} 