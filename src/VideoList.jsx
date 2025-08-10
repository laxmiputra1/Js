import React from 'react'

const VideoList = (props) => {
let changevideo=props.fun
let {thumbnailUrl,title}=props.lio


  return (
    <div>
    <div className="video-item" onClick={() => { changevideo(props.lio) }}>
    <img src={thumbnailUrl} alt={title} />
    <h1>{title}</h1>
</div>



    </div>
  )
}

export default VideoList