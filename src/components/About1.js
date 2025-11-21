//  import React, { useState } from 'react'
 
 export default function About1(props) {
    // const [myStyle,setMyStyle] = useState({
    //     color:'#042743',
    //     backgroundColor:'white'

    // })

    let myStyle={
      color: props.mode ==='dark'?'white':'black',
      backgroundColor:props.mode ==='dark'?'rgb(36 74 104)':'white',
      // border:'2px solid',
      // borderColor:props.mode ==='dark'?'rgba(36 74 104)':'White'
    }


    // const [btntext,setBtntext] = useState("Enable Dark mode")

    // const togglestyle = () =>{
    //     if(myStyle.color ==='#042743') {
    //         setMyStyle({
    //             color:'white',
    //             backgroundColor:'#042743',
    //             border:'1px solid white'
    //         })
    //         setBtntext("Enable Light mode");
    //     }
    //     else{
    //         setMyStyle({
    //             color:'#042743',
    //             backgroundColor:'white'

    //         })
    //         setBtntext("Enable Dark mode");
    //     }
    // }
   return (
     <div className='Container' style = {myStyle}>
        <h1 className='my-3' style ={{color:props.mode==='dark'?'white':'black'}}>About Us</h1>
        <div className="accordion" id="accordionExample">
  <div className="accordion-item" >
    <h2 className="accordion-header">
      <button className="accordion-button" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
       <strong>Analyze your text</strong> 
      </button>
    </h2>
    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
      <div className="accordion-body" style={myStyle}>
        TextUtilis gives you a way to analyze your text quickly and efficiently. Be it word count, character count or
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
       <strong>Free to use</strong>
      </button>
    </h2>
    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body" style={myStyle}>
        It is a charcter ocunt tool that provides instant character count & word count statistics for a given text. It responds for number of words and the characters. Thus it is suitable for writing text with word /character limit.
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
     <strong>Browser compatible</strong>
      </button>
    </h2>
    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body" style={myStyle}>
        This word counter software works in any web browsers such as Chrome,Firefox, Internet explorer, Safari and Opera. It suits to count character in Facebook, blog, books, excel document, pdf document, essays etc.
      </div>
    </div>
  </div>
</div>
<div className='Container my-3'>
    {/* <button onClick = {togglestyle} type="button" className="btn btn-primary">{btntext}</button> */}
     </div>
     </div>
   )

}
 