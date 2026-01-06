import React, { Component } from "react";
import "./Profile.css";

export default class Profile extends Component {
  state = { secondsSinceMount: 0 };

 componentDidMount() {
  const MAX = 50;

  this.intervalId = setInterval(() => {
    this.setState((prev) => ({
      secondsSinceMount: prev.secondsSinceMount >= MAX ? 0 : prev.secondsSinceMount + 1,
    }));
  }, 1000);
}

  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  render() {
    const { person } = this.props;
    const { secondsSinceMount } = this.state;

    return (
      <div className="profile">
        <img className="profile__img" src={person.imgSrc} alt={person.fullName} />
        <h2 className="profile__name">{person.fullName}</h2>
        <p><strong>Profession:</strong> {person.profession}</p>
        <p><strong>Bio:</strong> {person.bio}</p>
        <p className="profile__time">
          <strong>Temps depuis montage:</strong> {secondsSinceMount}s
        </p>
      </div>
    );
  }
}