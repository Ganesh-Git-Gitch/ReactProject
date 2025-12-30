import { Component } from 'react'
import Navbar from './ComponentFiles/Navbar.jsx'
import Header from './ComponentFiles/Header.jsx'
import Menu from './ComponentFiles/Menu.jsx'
import Body from './ComponentFiles/Body.jsx'
import Footer from './ComponentFiles/Footer.jsx'
import OfferSection from './ComponentFiles/OfferSection.jsx'
import { offerData,footerData } from './data.js'
import './App.css'

class App extends Component {
  render(){
    return <>
      <div style={{position:'sticky', top:'0px'}}>
        <Navbar />
       <Header /> 
      </div>
      <Menu></Menu>
      <Body></Body>
      <div id="colorContainer">
        <div id='colorBox'></div>
        <div id='colorBox'></div>
        <div id='colorBox'></div>
      </div>
      <h1 id='offer-Heading'>SAVE MORE AS YOU ORDER</h1>
      <div style={{display:"flex",flexWrap:"wrap",gap:'19px' }}>
      {offerData.map((items)=><OfferSection imgsrc={items.bannerImage} title={items.title} minOrderValue={items.minOrderValue} details={items.detailsLink} button={items.ctaText}></OfferSection>)}
      <div id="Footer-Container">
        <div>
          <img  style={{width:'66px'}} src="https://images.seeklogo.com/logo-png/42/1/kfc-logo-png_seeklogo-425726.png" alt="Kfc" />
        </div>
        {footerData.columns.map((items)=><Footer heading={items.heading} links={items.links} ></Footer>)}
        <div>
          <img src="https://online.kfc.co.in/static/media/Search_Pin.e88a4d93.svg" alt="location-map" />
          <span>{footerData.extras.findStore.text}</span>
        </div>
        <div>
          <div id="Footer-Links">
            <img src="" alt="" />
            <span style={{fontSize:'10px'}}>Get It on </span><br /><span> Google Play</span>
          </div>
          <div id="Footer-Links">
            <img src="" alt="" />
            <span style={{fontSize:'10px'}}>Download On The</span> <br /><span>PLAY STORE</span>
          </div>
        </div>
        <p id='copyright'>{footerData.copyright}</p>
      </div>
      </div>
      
    </>
  }
}
export default App
