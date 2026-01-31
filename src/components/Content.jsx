import React from 'react';
import "./Content.css";

const Content = ({id}) => {
    return (
        <div className="contentpages">
           <h3>
                Content {id}
          </h3>
           <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero consectetur ad nobis quasi itaque totam voluptatem, minima nam dolor. Quidem placeat maxime, sed distinctio voluptate beatae ipsum exercitationem unde facere.
          </p>
      </div>
    );
};

export default Content;