import React from 'react'

const VideoPlayer = ({vid}) => {
  return (
    <div>
          <video height={1000} width={1500} controls autoPlay muted src={vid}></video>

    </div>
  )
}

export default VideoPlayer