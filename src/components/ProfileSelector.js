import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ProfileSelector.css';

const ProfileSelector = () => {
  const navigate = useNavigate();

  const profiles = [
    {
      id: 'recruiter',
      name: 'Recruiter',
      avatar: 'https://i.imgur.com/6VBx3io.png'
    },
    {
      id: 'friends',
      name: 'Friends',
      avatar: 'https://i.imgur.com/7D0wqep.png'
    },
    {
      id: 'family',
      name: 'Family',
      avatar: 'https://i.imgur.com/X3QOy0u.png'
    }
  ];

  const handleProfileSelect = (profileId) => {
    navigate(`/dashboard/${profileId}`);
  };

  return (
    <div className="profile-selector">
      <div className="profile-header">
        <h1 className="netflix-logo">SIDHARTHKUMAR</h1>
      </div>
      
      <div className="profile-content">
        <h2 className="profile-title">Who's watching?</h2>
        
        <div className="profiles-grid">
          {profiles.map((profile) => (
            <div
              key={profile.id}
              className="profile-card"
              onClick={() => handleProfileSelect(profile.id)}
            >
              <div className="profile-avatar">
                <img className="avatar-emoji" src={profile.avatar} alt={profile.name} />
              </div>
              <h3 className="profile-name">{profile.name}</h3>
            </div>
          ))}
        </div>
        
        <div className="manage-profiles">
          <button className="btn-secondary">Manage Profiles</button>
        </div>
      </div>
    </div>
  );
};

export default ProfileSelector;