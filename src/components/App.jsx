import React, { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import Card from "./Card";
import { useRef } from "react";
function App()
{
  const buttonref = useRef(null)

  const binref = useRef(null)

  const [draggingidx , setdraggingidx] = useState(null)

  const [showelem , setshowelem] = useState([])

  const [lastpos , setlastpos] = useState([])

  const [pos, setpos] = useState({  nx: 100,  ny: 100});

  const offsetRef = useRef({ x: 0, y: 0});

  useEffect(() => {
    const handleMove = (e) => {
      if (draggingidx === null) return;

      setshowelem(prev => {
        const copy = [...prev];

        copy[draggingidx] = {
          x: e.clientX - offsetRef.current.x,
          y: e.clientY - offsetRef.current.y
        };

        return copy;
      });
    let leftpos= e.clientX - offsetRef.current.x
      let toppos = e.clientY - offsetRef.current.y
      if((leftpos+50 > binl && leftpos <binr )&&( toppos +50 > bint && toppos < binb) )
      {
        setshowelem(prev => {
          
        const copy = [...prev];

        copy[draggingidx] = {
          x: lastpos[draggingidx].x,
          y: lastpos[draggingidx].y
        };

        return copy;
      });
      setdraggingidx(null);
      return;
      }
     } ;

    window.addEventListener("mousemove", handleMove);

    return () => {
      window.removeEventListener("mousemove", handleMove);
    };
  }, [draggingidx]);

  useEffect(() => {
    const stopDrag = () => {
      if (draggingidx === null) return;
      let leftpos= showelem[draggingidx].x
      let toppos = showelem[draggingidx].y
      if((leftpos+50 > binl && leftpos <binr )&&( toppos +50 > bint && toppos < binb) )
      {
        setshowelem(prev => {
          
        const copy = [...prev];

        copy[draggingidx] = {
          x: lastpos[draggingidx].x,
          y: lastpos[draggingidx].y
        };

        return copy;
      });
      }
      else
      {
        setlastpos(prev => {
        const copy = [...prev];

        copy[draggingidx] = {
          x: leftpos,
          y: toppos
        };

        return copy;
      });
      }
      
      setdraggingidx(null);
    };

    window.addEventListener("mouseup", stopDrag);

    return () => {
      window.removeEventListener("mouseup", stopDrag);
    };
  },[draggingidx ,showelem,  lastpos] );

  let buttonx = 0;
  let buttony = 0;

  if(buttonref.current != null)
  {
  const buttonstats = buttonref.current.getBoundingClientRect()
    buttony = buttonstats.bottom
    buttonx = buttonstats.right
  }

  let bint = 0;
  let binl = 0;
  let binr = 0;
  let binb = 0;

  if(binref.current != null)
  {
  const binstats = binref.current.getBoundingClientRect()
    binb = binstats.bottom
    binl = binstats.left
    binr = binstats.right
    bint = binstats.top

  }

  const bucketsref = useRef({})
  const buckets = bucketsref.current


  return(
    <div className=''>
<button className='flex bg-black text-white rounded m-3 p-2 active:scale-95' onClick={function(){
console.log("Clicked")
let varx = 0;
 let vary = 0;

  let overlap = 1;

  let leftbucket = 0;
  let rightbucket = 0;

while(overlap == 1){
  overlap = 0;
  do {
  varx = Math.floor(Math.random()*(window.innerWidth+1));
  vary = Math.floor(Math.random()*(window.innerHeight+1));
  }
  while((varx < buttonx && vary < buttony) || ((varx+50 > binl && varx <binr )&&( vary +50 > bint && vary < binb)))

    
  leftbucket = Math.floor(varx/50);
   rightbucket = Math.floor((varx+50)/50);
  
 console.log(leftbucket, buckets[leftbucket]);
  (buckets[leftbucket] || []).forEach(element => {
    if(element.x < varx+50 && element.x+50 >varx)
    {
      if(element.y < vary + 50 && element.y + 50 > vary)
      overlap = 1;
    }
  });

  (buckets[rightbucket]|| []).forEach(element => {
    if(element.x < varx+50 && element.x+50 >varx)
    {
      if(element.y < vary + 50 && element.y + 50 > vary)
      overlap = 1;
    }
  })

}

buckets[leftbucket] = [...(buckets[leftbucket] ||[] ), {x:varx , y:vary}]
buckets[rightbucket] = [...(buckets[rightbucket] ||[] ), {x:varx , y:vary}]
setlastpos(prev =>[...prev , {x:varx , y:vary}]);
setshowelem(prev => [
  ...prev,
  { x: varx, y: vary }
]);
}} ref={buttonref}>Add element</button>
   
   <div  className=''>{showelem.map((elem , idx) => {
     return (<div key={idx} className='active:scale-95' onMouseDown={(e)=>{setdraggingidx(idx)
      offsetRef.current = {
    x: e.clientX - elem.x,
    y: e.clientY - elem.y
  };
  console.log("DOWN", idx);
     } } 
         style={{left : elem.x, top: elem.y , position:"absolute"}
    } onDragStart={(e) => e.preventDefault()}><Card   card={elem} /></div>)
})}
</div>
    <div ref={binref} className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-50 h-50'>
      <div className=' flex bg-yellow-500 w-full h-full rounded text-black-700 font-bold justify-center items-center'>RESPAWN BIN</div>
    </div>
    </div>
  )
}
export default App