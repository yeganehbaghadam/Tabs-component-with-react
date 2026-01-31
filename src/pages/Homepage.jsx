import React from 'react';
import "./Homepage.css";
import Content from '../components/Content';

const Homepage = () => {
    return (
       <div>
           <div className="header">
               <h1>
                    Tabs Component with react
              </h1>
              <nav>
                  <button>TAB1</button>
                  <button>TAB2</button>
                  <button>TAB3</button>
                  <button>TAB4</button>
              </nav>
          </div>
           <Content />
      </div>
    );
};

export default Homepage;