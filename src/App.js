import React from 'react';
import './App.css';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: 'John Doe',
        bio: 'Software developer passionate about React and modern web technologies.',
        imgSrc: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
        profession: 'Full Stack Developer'
      },
      show: false,
      mountedTime: null
    };
  }

  componentDidMount() {
    const mounted = new Date();
    this.setState({ mountedTime: mounted });
    
    this.intervalId = setInterval(() => {
      this.forceUpdate();
    }, 1000);
  }

  componentWillUnmount() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  toggleShow = () => {
    this.setState(prevState => ({
      show: !prevState.show
    }));
  };

  getTimeSinceMounted = () => {
    if (!this.state.mountedTime) return '0 seconds';
    
    const now = new Date();
    const diff = Math.floor((now - this.state.mountedTime) / 1000);
    
    if (diff < 60) return `${diff} seconds`;
    if (diff < 3600) return `${Math.floor(diff / 60)} minutes ${diff % 60} seconds`;
    return `${Math.floor(diff / 3600)} hours ${Math.floor((diff % 3600) / 60)} minutes`;
  };

  render() {
    const { person, show } = this.state;

    return (
      <div className="app-container">
        <div className="content-wrapper">
          <div className="card">
            <h1 className="title">Class-Based Component Checkpoint</h1>
            
            <div className="timer-box">
              <p className="timer-text">
                <span className="timer-label">Time since mounted:</span> {this.getTimeSinceMounted()}
              </p>
            </div>

            <div className="button-container">
              <button onClick={this.toggleShow} className="toggle-button">
                {show ? 'Hide Profile' : 'Show Profile'}
              </button>
            </div>

            {show && (
              <div className="profile-card">
                <div className="profile-content">
                  <img
                    src={person.imgSrc}
                    alt={person.fullName}
                    className="profile-image"
                  />
                  <h2 className="profile-name">{person.fullName}</h2>
                  <p className="profile-profession">{person.profession}</p>
                  <p className="profile-bio">{person.bio}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default App;