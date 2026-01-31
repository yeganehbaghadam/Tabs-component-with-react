import React, { useState } from 'react';
import "./Homepage.css";
import Content from '../components/Content';

const Homepage = () => {
    const [pages , setPages] = useState([
       {id : 1 , content : "content1"},
       {id : 2 , content : "content2"},
       {id : 3 , content : "content3"},
       {id : 4 , content : "content4"},
    ]);
    const [activeId , setActiveId] = useState(1);
    return (
       <div>
           <div className="header">
               <h1>
                    Tabs Component with react
              </h1>
              <nav>
                  {pages.map((item) => (
                     <button key={item.id} onClick={(() => setActiveId(item.id))}>
                        TAB{item.id}
                     </button>
                  ))}
              </nav>
          </div>
           <Content id={activeId}/>
      </div>
    );
};

export default Homepage;