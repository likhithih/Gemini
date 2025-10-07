import React, { useState } from "react";
import "./Sidebar.css";
import { assets } from "../../assets/assets";

function Sidebar() {
  const [extend, setExtend] = useState(false);

  return (
    <div className="sidebar">
      <div className="top">
        <img className="menu" onClick={()=>setExtend(prev=>!prev)} src={assets.menu_icon} alt="" />
        <div className="new-chat">
          <img src={assets.plus_icon} alt="" />
          {extend ? <p>New Chat</p> : null}
        </div>
        {extend ? (
          <div className="recent">
            <p className="recent-title">Recent</p>
            <div className="recent-entry">
              <img onClick={()=>setExtend(prev=>!prev)} src={assets.message_icon} alt="" />
              <p>what is react...</p>
            </div>
          </div>
        ) : null}
      </div>

      {/* we use 2 div here  */}

      <div className="buttom">
        <div className="buttom-item recent-entry">
          <img src={assets.question_icon} alt="" />
         {extend?<p>Help</p>:null} 
        </div>
        <div className="buttom-item recent-entry">
          <img src={assets.history_icon} alt="" />
          {extend?<p>Activity</p>:null}
        </div>
        <div className="buttom-item recent-entry">
          <img src={assets.setting_icon} alt="" />
          {extend?<p>Settings</p>:null}
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
