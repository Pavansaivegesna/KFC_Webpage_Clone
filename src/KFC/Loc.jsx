import React,{Component} from "react";
export default class Loc extends Component{
    render(){
        return  <div id="loc">
          <img src="https://media.istockphoto.com/id/1148705812/vector/location-icon-vector-pin-sign-isolated-on-white-background-navigation-map-gps-direction.jpg?s=612x612&w=0&k=20&c=lqEIzW3QedZfytsX30NoBJbHxZZbWnlLsvEiwOSbaow=" alt="" />
          <p>Allow location access for local store menu and promos</p>
          <button>Set Location</button>
        </div>
    }
}