import {Component} from 'react';
export default class Footer extends Component{
    constructor(props){
        super(props)
    }
    render(){
        return <>
            <div id='footer-text'>
                <h4 style={{marginBottom:'13px'}} >{this.props.heading}</h4>
               {this.props.links.map((link)=><p style={{marginBottom:'13px'}}>{link}</p>)}
            </div>
        </>
    }
}