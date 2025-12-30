import React from 'react'

const Newsitem = ({title,description,image,url}) => {
  return (
    <div onClick={() => window.open(url,"_blank")} style={{border:"1px solid black",padding:"10px",cursor:'pointer'}}>
        <img src={image || "https://www.dummyimage.com/600x400/000/fff"} alt="NEWS" style={{width:'100%',height:'180px',objectFit:'cover'}}/>
        <h3>{title}</h3>
        <p>{description || 'No description for this news'}</p>
    </div>
  )
}

export default Newsitem