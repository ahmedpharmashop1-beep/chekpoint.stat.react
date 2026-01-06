import React, { Component } from "react";
import "./App.css";
import Profile from "./components/Profile/Profile";

export default class App extends Component {
  state = {
    person: {
      fullName: "Mike Tyson",
      bio: "Mike Tyson, né le 30 juin 1966 à Brooklyn, est un ancien boxeur professionnel américain, surnommé « Iron Mike », célèbre pour être devenu le plus jeune champion du monde poids lourds à 20 ans, consolidant sa légende par sa puissance et son style agressif, mais aussi pour sa vie controversée marquée par des problèmes légaux, une peine de prison, et des défis financiers malgré des gains considérables. ",
      imgSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Mike_Tyson_in_1987_cropped.jpg/250px-Mike_Tyson_in_1987_cropped.jpg",
      profession: "Boxeur professionnel",
    },
    show: false,
  };

  toggleShow = () => {
    this.setState((prev) => ({ show: !prev.show }));
  };

  render() {
    const { person, show } = this.state;

    return (
      <div className="app">
        <h1>Checkpoint</h1>

        <button className="btn" onClick={this.toggleShow}>
          {show ? "Cacher le profil" : "Afficher le profil"}
        </button>

        {show ? <Profile person={person} /> : <p className="hint">Profil masqué.</p>}
      </div>
    );
  }
}
