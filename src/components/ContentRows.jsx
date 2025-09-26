import React from 'react';
import './ContentRows.css';

const ContentRows = ({ rows }) => {
  return (
    <div className="content-rows">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="content-row">
          <h2 className="row-title">{row.title}</h2>
          <div className="row-items">
            {row.items.map((item, itemIndex) => (
              <div key={itemIndex} className="content-card">
                <div className="card-image">
                  <img className="card-emoji" src={item.image} alt={item.title} />
                </div>
                <div className="card-info">
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-tech">{item.tech}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContentRows;