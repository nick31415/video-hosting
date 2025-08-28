import { useState } from 'react';
import './Video.css'


function Video(props){
    const {title,chanellName,img} = props;
    // let likesCount=0;
    const [likesCount, setLikesCount] = useState(0)
    const increaseLikesByOne = ()=>{
        setLikesCount(likesCount+1);
        // console.log(title,likesCount);  
    };
    return (
    <div className='video'>
            <img className='video-img' src={img} alt="video image" />
            <p>{title}</p>
             <p>{chanellName}</p>
             <div className='video-footer'>
              <p>Luckas: {likesCount}</p>
              <button onClick={increaseLikesByOne}>Luckas</button>
             </div>
            </div>
            )
}
export default Video;