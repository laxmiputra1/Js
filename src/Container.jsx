import React from 'react'
import VideoList from './VideoList'
import VideoPlayer from './VideoPlayer'

const Container = ({state,vid,fun}) => {
  return (
    <div>    
         <article>
            <aside>
                     <VideoPlayer vid={vid}></VideoPlayer>
            </aside>
 {/* ========================================================================== */}
            <aside>
                       {
                        state.map((lio)=>{



                             return <VideoList fun={fun}  lio={lio} ></VideoList>

                        })
                       }
            </aside>
         </article>


    </div>
  )
}

export default Container