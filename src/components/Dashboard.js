import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Hero from './Hero';
import ContentRows from './ContentRows';
import './Dashboard.css';

const Dashboard = () => {
  const { profile } = useParams();
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState(null);

  const profileConfigs = {
    recruiter: {
      name: 'Professional Portfolio',
      hero: {
        title: 'DevOps & AWS | Full Stack Developer',
        description: 'Computer Science Engineering student specializing in Cloud Computing. Experienced in AWS, automation, and full-stack development with a robust foundation in designing innovative solutions.',
        videoUrl: 'https://player.vimeo.com/video/158148793?autoplay=1&muted=1&loop=1',
        buttons: [
          { text: 'Resume', type: 'primary', action: 'resume' },
          { text: 'LinkedIn', type: 'secondary', action: 'linkedin' }
        ]
      },
      rows: [
        {
          title: 'Featured Projects',
          items: [
            { title: 'AWS Resource Tracker', tech: 'Shell Scripting, EC2, CLI, IAM', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=225&fit=crop' },
            { title: 'Crowd Analysis System', tech: 'Python, MySQL, Terminal Interface', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=225&fit=crop' },
            { title: 'Sentiment Analysis Pipeline', tech: 'Python, Pandas, ETL', image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=225&fit=crop' },
            { title: 'Blockchain Voting Platform', tech: 'Next.js, Solidity, DAO', image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=225&fit=crop' },
            { title: 'API Testing Pipeline', tech: 'AWS, CloudFormation, SAM', image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=400&h=225&fit=crop' }
          ]
        },
        {
          title: 'Experience & Education',
          items: [
            { title: 'Cloud Computing', tech: 'Amazon Web Services (AWS)', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=225&fit=crop' },
            { title: 'DevOps', tech: 'Linux, Ansible, CI/CD', image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=400&h=225&fit=crop' },
            { title: 'Programming', tech: 'C++, Python, JavaScript', image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=225&fit=crop' },
            { title: 'Database Management', tech: 'MySQL, SQLite, MongoDB', image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=225&fit=crop' },
            { title: 'Development Tools', tech: 'GitHub, Android Studio, Figma', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=225&fit=crop' }
          ]
        }
      ]
    },
    friends: {
      name: 'The Fun Side',
      hero: {
        title: 'AWS Cloud Clubs Vice President',
        description: 'Leading 35 cloud enthusiasts at MIT ADT University. B.Tech in Computer Science with Cloud Computing specialization. CGPA 8.06 and growing!',
        videoUrl: 'https://player.vimeo.com/video/158148793?autoplay=1&muted=1&loop=1',
        buttons: [
          { text: 'Fun Resume', type: 'primary', action: 'fun-resume' },
          { text: 'Instagram', type: 'secondary', action: 'instagram' }
        ]
      },
      rows: [
        {
          title: 'Work Experience',
          items: [
            { title: 'Automation Engineer', tech: 'DocLens.AI, Bengaluru (June-Sep 2025)', image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=400&h=225&fit=crop' },
            { title: 'Vice President', tech: 'AWS Cloud Clubs (March 2025-Present)', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=225&fit=crop' },
            { title: 'Frontend Developer', tech: 'AccelChain, MIT ADT (July-Sep 2024)', image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=225&fit=crop' }
          ]
        },
        {
          title: 'Certifications & Learning',
          items: [
            { title: 'AWS Cloud Practitioner', tech: 'AWS Academy Cloud Foundations', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=225&fit=crop' },
            { title: 'Linux Foundations', tech: 'Coursera Certification', image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=400&h=225&fit=crop' },
            { title: 'MySQL Database', tech: 'Google Project Execution', image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=225&fit=crop' }
          ]
        }
      ]
    },
    family: {
      name: 'Personal Achievements',
      hero: {
        title: 'MIT ADT University Student',
        description: 'B.Tech Computer Science & Engineering, Cloud Computing Specialization. CGPA 8.06. Contact: 7058463304 | sidharthkumarpawar@gmail.com | Pune',
        videoUrl: 'https://player.vimeo.com/video/158148793?autoplay=1&muted=1&loop=1',
        buttons: [
          { text: 'Achievements', type: 'primary', action: 'achievements' },
          { text: 'Contact', type: 'secondary', action: 'contact' }
        ]
      },
      rows: [
        {
          title: 'Education & Certifications',
          items: [
            { title: 'Computer Science Degree', tech: 'University Graduate', image: 'https://via.placeholder.com/300x200/e50914/ffffff?text=Degree' },
            { title: 'AWS Certified', tech: 'Cloud Practitioner', image: 'https://via.placeholder.com/300x200/e50914/ffffff?text=AWS' },
            { title: 'Google Analytics', tech: 'Digital Marketing', image: 'https://via.placeholder.com/300x200/e50914/ffffff?text=Analytics' }
          ]
        },
        {
          title: 'Personal Milestones',
          items: [
            { title: 'First Job', tech: 'Software Developer', image: 'https://via.placeholder.com/300x200/e50914/ffffff?text=Job' },
            { title: 'Open Source', tech: 'GitHub Contributions', image: 'https://via.placeholder.com/300x200/e50914/ffffff?text=GitHub' },
            { title: 'Mentoring', tech: 'Helping Others Learn', image: 'https://via.placeholder.com/300x200/e50914/ffffff?text=Mentor' }
          ]
        }
      ]
    }
  };

  useEffect(() => {
    if (profileConfigs[profile]) {
      setProfileData(profileConfigs[profile]);
    }
  }, [profile]);

  const handleAction = (action) => {
    switch (action) {
      case 'resume':
      case 'fun-resume':
        window.open('#', '_blank'); // Replace with actual resume URL
        break;
      case 'linkedin':
        window.open('https://linkedin.com/in/your-profile', '_blank');
        break;
      case 'instagram':
        window.open('https://instagram.com/your-profile', '_blank');
        break;
      case 'achievements':
        // Scroll to achievements section or open modal
        break;
      case 'contact':
        // Open contact modal or scroll to contact section
        break;
      default:
        break;
    }
  };

  if (!profileData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="nav-left">
          <h1 className="netflix-logo" onClick={() => navigate('/')}>SIDHARTHKUMAR</h1>
          <ul className="nav-menu">
            <li><a href="#projects">Projects</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div className="nav-right">
          <div className="nav-icons">
            <button className="nav-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M21 21L16.514 16.506M19 10.5C19 15.194 15.194 19 10.5 19S2 15.194 2 10.5 5.806 2 10.5 2 19 5.806 19 10.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="nav-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 8C18 6.17 16.83 5 15 5H9C7.17 5 6 6.17 6 8V11C6 12.11 6.89 13 8 13H9L12 16L15 13H16C17.11 13 18 12.11 18 11V8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          <div className="profile-menu">
            <img src={profileData.name === 'Professional Portfolio' ? 'https://i.imgur.com/6VBx3io.png' : profileData.name === 'The Fun Side' ? 'https://i.imgur.com/7D0wqep.png' : 'https://i.imgur.com/X3QOy0u.png'} alt="Profile" className="profile-avatar-nav" onClick={() => navigate('/')} />
            <svg className="dropdown-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </nav>
      
      <Hero 
        data={profileData.hero} 
        onAction={handleAction}
      />
      
      <ContentRows rows={profileData.rows} />
    </div>
  );
};

export default Dashboard;