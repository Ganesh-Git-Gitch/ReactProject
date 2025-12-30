import { Component } from "react";
export default class OfferSection extends Component{
    constructor(props){
        super(props);
    }
    render(){
        return<>
        <div id="offersection">
            <div>
                <img  style={{width:"300px", height:"auto"}} src={this.props.imgsrc} alt={this.props.title} />
            </div>
            <div id='offertext'>
            <div style={{height:'55px',textAlign:'center'}}><h3>{this.props.title}</h3></div>
            <p id="MinOrder">Min.Order Value{this.props.minOrderValue}</p><br />
            <p style={{position:'relative',left:'88px',top:'50px'}}><a style={{color:'black'}} href="{this.props.details}">View Details</a></p>
            <button id="offer-button">{this.props.button}</button>
            </div>
            
        </div>
        </>
    }
}